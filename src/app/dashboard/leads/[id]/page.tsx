import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { getLeadById } from "@/lib/actions/leads";
import { notFound } from "next/navigation";
import { Phone, MapPin, Calendar, Clock, Car, MessageSquare, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import { LeadDetailActions } from "./LeadDetailActions";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lead = await getLeadById(id);

  if (!lead) {
    notFound();
  }

  return (
    <>
      <DashboardHeader title="Lead Details" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/dashboard/leads"
            className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
          >
            <ArrowLeft className="size-4" /> Back to leads
          </Link>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Card */}
              <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex size-14 items-center justify-center rounded-full bg-navy text-white font-bold text-lg">
                    {lead.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy">{lead.name}</h2>
                    <a href={`tel:${lead.phone}`} className="flex items-center gap-1.5 text-sm text-ocean hover:underline">
                      <Phone className="size-3.5" /> {lead.phone}
                    </a>
                  </div>
                  <span
                    className={`ml-auto inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider ${
                      lead.status === "New"
                        ? "bg-blue-50 text-blue-600"
                        : lead.status === "Contacted"
                          ? "bg-amber-50 text-amber-600"
                          : lead.status === "Converted"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                    }`}
                  >
                    {lead.status}
                  </span>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Trip Details</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <DetailItem icon={MapPin} label="Pickup Location" value={lead.pickup} color="text-ocean" />
                    <DetailItem icon={MapPin} label="Destination" value={lead.destination} color="text-emerald-500" />
                    <DetailItem icon={Calendar} label="Travel Date" value={lead.travel_date ? new Date(lead.travel_date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null} color="text-ocean" />
                    <DetailItem icon={Clock} label="Duration" value={lead.duration} color="text-ocean" />
                    <DetailItem icon={Car} label="Vehicle Type" value={lead.vehicle_type} color="text-ocean" />
                    <DetailItem icon={User} label="Received On" value={new Date(lead.created_at).toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })} color="text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Message */}
              {lead.message && (
                <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-navy mb-4">
                    <MessageSquare className="size-4 text-ocean" /> Customer Message
                  </h3>
                  <div className="rounded-xl bg-secondary/30 p-5">
                    <p className="text-sm leading-relaxed text-charcoal whitespace-pre-wrap">{lead.message}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Actions */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <h3 className="font-bold text-navy mb-4">Quick Actions</h3>
                <LeadDetailActions id={lead.id} currentStatus={lead.status} phone={lead.phone} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function DetailItem({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string | null; color: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl bg-secondary/30 p-4">
      <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm`}>
        <Icon className={`size-4 ${color}`} />
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm font-bold text-navy mt-0.5">{value}</div>
      </div>
    </div>
  );
}
