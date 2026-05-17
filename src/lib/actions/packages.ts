"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getPackages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function getPackageById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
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
  if (file.size > 1 * 1024 * 1024) {
    throw new Error("Each image must be less than 1MB");
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPEG, PNG, and WebP images are allowed");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const fileName = `packages/${slug}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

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

export async function createPackage(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const duration = formData.get("duration") as string;
  const price = formData.get("price") as string;
  const destinations = parseInt(formData.get("destinations") as string) || 0;
  const tag = formData.get("tag") as string;
  const desc = formData.get("desc") as string;
  const details = formData.get("details") as string;
  const itineraryRaw = formData.get("itinerary") as string;

  const itinerary = itineraryRaw
    ? itineraryRaw
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => {
          const [day, ...rest] = line.split(":");
          return { day: day.trim(), activity: rest.join(":").trim() };
        })
    : [];

  const slug = title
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

  const image_url = uploadedUrls[0] || null;

  const { error } = await supabase.from("packages").insert({
    title,
    slug,
    duration,
    price,
    destinations,
    tag,
    "desc": desc,
    details,
    itinerary,
    image_url,
    images: uploadedUrls,
  });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/packages");
  revalidatePath("/packages");
  redirect("/dashboard/packages");
}

export async function updatePackage(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const duration = formData.get("duration") as string;
  const price = formData.get("price") as string;
  const destinations = parseInt(formData.get("destinations") as string) || 0;
  const tag = formData.get("tag") as string;
  const desc = formData.get("desc") as string;
  const details = formData.get("details") as string;
  const itineraryRaw = formData.get("itinerary") as string;

  const itinerary = itineraryRaw
    ? itineraryRaw
        .split("\n")
        .filter((line) => line.trim())
        .map((line) => {
          const [day, ...rest] = line.split(":");
          return { day: day.trim(), activity: rest.join(":").trim() };
        })
    : [];

  const slug = title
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
  const image_url = allImages[0] || null;

  const { error } = await supabase
    .from("packages")
    .update({
      title,
      slug,
      duration,
      price,
      destinations,
      tag,
      "desc": desc,
      details,
      itinerary,
      image_url,
      images: allImages,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/packages");
  revalidatePath("/packages");
  redirect("/dashboard/packages");
}

export async function deletePackage(id: string) {
  const supabase = await createClient();

  // Get package to delete its images
  const { data: pkg } = await supabase
    .from("packages")
    .select("images")
    .eq("id", id)
    .single();

  const images = (pkg?.images as string[]) || [];
  for (const url of images) {
    await deleteImageFromStorage(supabase, url);
  }

  const { error } = await supabase.from("packages").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/packages");
  revalidatePath("/packages");
}
