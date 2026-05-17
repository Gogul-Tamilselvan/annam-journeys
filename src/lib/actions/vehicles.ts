"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getVehicles() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .order("capacity", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getVehicleById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

async function uploadSingleImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: File,
  slug: string
): Promise<string> {
  // Validate file size (1MB limit)
  if (file.size > 1 * 1024 * 1024) {
    throw new Error("Each image must be less than 1MB");
  }

  // Validate file type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPEG, PNG, and WebP images are allowed");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const fileName = `vehicles/${slug}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from("images")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw new Error(`Image upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from("images")
    .getPublicUrl(fileName);

  return urlData.publicUrl;
}

async function deleteImageFromStorage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  imageUrl: string
) {
  try {
    const url = new URL(imageUrl);
    const pathParts = url.pathname.split("/storage/v1/object/public/images/");
    if (pathParts.length > 1) {
      await supabase.storage.from("images").remove([pathParts[1]]);
    }
  } catch {
    // Best-effort cleanup
  }
}

export async function createVehicle(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const plate = formData.get("plate") as string;
  const capacity = parseInt(formData.get("capacity") as string) || 0;
  const status = formData.get("status") as string;
  const description = formData.get("description") as string;
  const featuresRaw = formData.get("features") as string;
  const features = featuresRaw
    ? featuresRaw.split("\n").filter((f) => f.trim())
    : [];

  const specs = {
    engine: formData.get("engine") as string,
    entertainment: formData.get("entertainment") as string,
    safety: formData.get("safety") as string,
    comfort: formData.get("comfort") as string,
  };

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  // Handle multiple image uploads
  const newImageFiles = formData.getAll("new_images") as File[];
  const uploadedUrls: string[] = [];

  for (const file of newImageFiles) {
    if (file.size > 0) {
      const url = await uploadSingleImage(supabase, file, slug);
      uploadedUrls.push(url);
    }
  }

  // First image becomes the main image_url
  const image_url = uploadedUrls[0] || null;

  const { error } = await supabase.from("vehicles").insert({
    name,
    slug,
    plate,
    capacity,
    status,
    description,
    features,
    specs,
    image_url,
    images: uploadedUrls,
  });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/vehicles");
  revalidatePath("/bus-types");
  redirect("/dashboard/vehicles");
}

export async function updateVehicle(id: string, formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const plate = formData.get("plate") as string;
  const capacity = parseInt(formData.get("capacity") as string) || 0;
  const status = formData.get("status") as string;
  const description = formData.get("description") as string;
  const featuresRaw = formData.get("features") as string;
  const features = featuresRaw
    ? featuresRaw.split("\n").filter((f) => f.trim())
    : [];

  const specs = {
    engine: formData.get("engine") as string,
    entertainment: formData.get("entertainment") as string,
    safety: formData.get("safety") as string,
    comfort: formData.get("comfort") as string,
  };

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  // Get existing images to keep
  const existingImages: string[] = JSON.parse(
    (formData.get("existing_images") as string) || "[]"
  );

  // Get removed images for cleanup
  const removedImages: string[] = JSON.parse(
    (formData.get("removed_images") as string) || "[]"
  );

  // Delete removed images from storage
  for (const url of removedImages) {
    await deleteImageFromStorage(supabase, url);
  }

  // Upload new images
  const newImageFiles = formData.getAll("new_images") as File[];
  const newUploadedUrls: string[] = [];

  for (const file of newImageFiles) {
    if (file.size > 0) {
      const url = await uploadSingleImage(supabase, file, slug);
      newUploadedUrls.push(url);
    }
  }

  // Combine: existing (kept) + newly uploaded
  const allImages = [...existingImages, ...newUploadedUrls];

  // First image is the main thumbnail
  const image_url = allImages[0] || null;

  const { error } = await supabase
    .from("vehicles")
    .update({
      name,
      slug,
      plate,
      capacity,
      status,
      description,
      features,
      specs,
      image_url,
      images: allImages,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/vehicles");
  revalidatePath("/bus-types");
  redirect("/dashboard/vehicles");
}

export async function deleteVehicle(id: string) {
  const supabase = await createClient();

  // Get vehicle to delete its images
  const { data: vehicle } = await supabase
    .from("vehicles")
    .select("images")
    .eq("id", id)
    .single();

  // Delete all images from storage
  const images = (vehicle?.images as string[]) || [];
  for (const url of images) {
    await deleteImageFromStorage(supabase, url);
  }

  const { error } = await supabase.from("vehicles").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/vehicles");
  revalidatePath("/bus-types");
}
