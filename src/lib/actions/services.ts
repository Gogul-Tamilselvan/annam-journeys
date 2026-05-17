"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getServices() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function getServiceById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function createService(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const icon = formData.get("icon") as string;
  const status = formData.get("status") as string;

  const { error } = await supabase.from("services").insert({ name, icon, status });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/services");
  revalidatePath("/services");
  redirect("/dashboard/services");
}

export async function updateService(id: string, formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const icon = formData.get("icon") as string;
  const status = formData.get("status") as string;

  const { error } = await supabase
    .from("services")
    .update({ name, icon, status })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/services");
  revalidatePath("/services");
  redirect("/dashboard/services");
}

export async function deleteService(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/services");
  revalidatePath("/services");
}
