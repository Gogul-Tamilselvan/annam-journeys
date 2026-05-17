"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getTariffs() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tariffs")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getTariffById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tariffs")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function createTariff(formData: FormData) {
  const supabase = await createClient();

  const vehicle = formData.get("vehicle") as string;
  const ac = formData.get("ac") as string;
  const non_ac = formData.get("nonAc") as string;

  const { error } = await supabase.from("tariffs").insert({ vehicle, ac, non_ac });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/tariff");
  revalidatePath("/tariff");
  redirect("/dashboard/tariff");
}

export async function updateTariff(id: string, formData: FormData) {
  const supabase = await createClient();

  const vehicle = formData.get("vehicle") as string;
  const ac = formData.get("ac") as string;
  const non_ac = formData.get("nonAc") as string;

  const { error } = await supabase
    .from("tariffs")
    .update({ vehicle, ac, non_ac })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/tariff");
  revalidatePath("/tariff");
  redirect("/dashboard/tariff");
}

export async function deleteTariff(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("tariffs").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/tariff");
  revalidatePath("/tariff");
}
