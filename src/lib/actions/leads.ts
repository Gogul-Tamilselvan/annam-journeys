"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getLeads() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

export async function getLeadById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function updateLeadStatus(id: string, status: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/leads");
}

export async function deleteLead(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("leads").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/leads");
}

export async function submitLead(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const pickup = formData.get("pickup") as string;
  const destination = formData.get("destination") as string;
  const date = formData.get("date") as string;
  const days = formData.get("days") as string;
  const vehicle = formData.get("vehicle") as string;
  const message = formData.get("message") as string;

  const { error } = await supabase.from("leads").insert({
    name,
    phone,
    pickup,
    destination,
    travel_date: date || null,
    duration: days,
    vehicle_type: vehicle,
    message,
    status: "New",
  });

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard/leads");
}
