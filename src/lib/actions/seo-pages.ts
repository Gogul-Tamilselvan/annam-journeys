"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getSeoPages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("seo_pages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function getSeoPageById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("seo_pages")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function getSeoPageBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("seo_pages")
    .select("*")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (error) return null;
  return data;
}

async function uploadImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: File,
  slug: string
): Promise<string> {
  if (file.size > 1 * 1024 * 1024) {
    throw new Error("Image must be less than 1MB");
  }
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPEG, PNG, and WebP images are allowed");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const fileName = `seo-pages/${slug}-${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("images")
    .upload(fileName, file, { cacheControl: "3600", upsert: false });

  if (error) throw new Error(`Image upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage.from("images").getPublicUrl(fileName);
  return urlData.publicUrl;
}

async function deleteImage(supabase: Awaited<ReturnType<typeof createClient>>, imageUrl: string) {
  try {
    const url = new URL(imageUrl);
    const pathParts = url.pathname.split("/storage/v1/object/public/images/");
    if (pathParts.length > 1) {
      await supabase.storage.from("images").remove([pathParts[1]]);
    }
  } catch {
    // Best-effort
  }
}

export async function createSeoPage(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const meta_title = formData.get("meta_title") as string;
  const meta_description = formData.get("meta_description") as string;
  const keywords = formData.get("keywords") as string;
  const location = formData.get("location") as string;
  const heading = formData.get("heading") as string;
  const subheading = formData.get("subheading") as string;
  const content = formData.get("content") as string;
  const cta_text = formData.get("cta_text") as string;
  const cta_link = formData.get("cta_link") as string;
  const status = formData.get("status") as string;
  const faq_raw = formData.get("faq") as string;

  const slug = (formData.get("slug") as string) ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const faq = faq_raw ? parseFaq(faq_raw) : [];

  // Handle image
  let image_url: string | null = null;
  const imageFile = formData.get("image") as File | null;
  if (imageFile && imageFile.size > 0) {
    image_url = await uploadImage(supabase, imageFile, slug);
  }

  const { error } = await supabase.from("seo_pages").insert({
    title,
    slug,
    meta_title: meta_title || title,
    meta_description,
    keywords,
    location,
    heading,
    subheading,
    content,
    cta_text,
    cta_link,
    status: status || "Draft",
    faq,
    image_url,
  });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/seo-pages");
  redirect("/dashboard/seo-pages");
}

export async function updateSeoPage(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const meta_title = formData.get("meta_title") as string;
  const meta_description = formData.get("meta_description") as string;
  const keywords = formData.get("keywords") as string;
  const location = formData.get("location") as string;
  const heading = formData.get("heading") as string;
  const subheading = formData.get("subheading") as string;
  const content = formData.get("content") as string;
  const cta_text = formData.get("cta_text") as string;
  const cta_link = formData.get("cta_link") as string;
  const status = formData.get("status") as string;
  const faq_raw = formData.get("faq") as string;

  const slug = (formData.get("slug") as string) ||
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const faq = faq_raw ? parseFaq(faq_raw) : [];

  // Handle image
  const imageFile = formData.get("image") as File | null;
  const removeImage = formData.get("remove_image") === "true";
  const existingUrl = formData.get("existing_image_url") as string;
  let image_url: string | null | undefined = undefined;

  if (removeImage) {
    if (existingUrl) await deleteImage(supabase, existingUrl);
    image_url = null;
  } else if (imageFile && imageFile.size > 0) {
    if (existingUrl) await deleteImage(supabase, existingUrl);
    image_url = await uploadImage(supabase, imageFile, slug);
  }

  const updateData: Record<string, unknown> = {
    title,
    slug,
    meta_title: meta_title || title,
    meta_description,
    keywords,
    location,
    heading,
    subheading,
    content,
    cta_text,
    cta_link,
    status: status || "Draft",
    faq,
  };

  if (image_url !== undefined) {
    updateData.image_url = image_url;
  }

  const { error } = await supabase
    .from("seo_pages")
    .update(updateData)
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/seo-pages");
  revalidatePath(`/${slug}`);
  redirect("/dashboard/seo-pages");
}

export async function deleteSeoPage(id: string) {
  const supabase = await createClient();

  const { data: page } = await supabase
    .from("seo_pages")
    .select("image_url")
    .eq("id", id)
    .single();

  if (page?.image_url) {
    await deleteImage(supabase, page.image_url);
  }

  const { error } = await supabase.from("seo_pages").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/seo-pages");
}

function parseFaq(raw: string): { question: string; answer: string }[] {
  const lines = raw.split("\n").filter((l) => l.trim());
  const faq: { question: string; answer: string }[] = [];
  let currentQ = "";

  for (const line of lines) {
    if (line.startsWith("Q:") || line.startsWith("q:")) {
      if (currentQ) {
        faq.push({ question: currentQ, answer: "" });
      }
      currentQ = line.slice(2).trim();
    } else if (line.startsWith("A:") || line.startsWith("a:")) {
      faq.push({ question: currentQ, answer: line.slice(2).trim() });
      currentQ = "";
    }
  }

  if (currentQ) {
    faq.push({ question: currentQ, answer: "" });
  }

  return faq;
}
