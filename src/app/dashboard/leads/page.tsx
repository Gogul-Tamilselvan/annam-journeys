import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Search, Phone, MapPin, Calendar, Car, Clock, MessageSquare } from "lucide-react";
import { getLeads } from "@/lib/actions/leads";
import Link from "next/link";

export const metadata = {
  title: "Contact Leads | Sree Annam Travels",
};

export default async function LeadsPage() {
  const leads = await getLeads();

  const newCount = leads.filter((l) => l.status === "New").length;
  const contactedCount = leads.filter((l) => l.status === "Contacted").length;
  const convertedCount = leads.filter((l) => l.status === "Converted").length;

  return (
    <>
      <DashboardHeader title="Contact Leads" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <div className="text-2xl font-extrabold text-navy">{leads.length}</div>
              <div className="text-xs text-muted-foreground mt-1">Total Leads</div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <div className="text-2xl font-extrabold text-blue-600">{newCount}</div>
              <div className="text-xs text-muted-foreground mt-1">New</div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <div className="text-2xl font-extrabold text-amber-600">{contactedCount}</div>
              <div className="text-xs text-muted-foreground mt-1">Contacted</div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <div className="text-2xl font-extrabold text-emerald-600">{convertedCount}</div>
              <div className="text-xs text-muted-foreground mt-1">Converted</div>
            </div>
          </div>

          {/* Leads Table */}
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
            <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[700px]">
              <thead className="bg-secondary/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Route</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Received</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leads.map((lead) => (
                  <tr key={lead.id} className="group transition hover:bg-secondary/20">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-full bg-navy text-white font-bold text-[10px]">
                          {lead.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-navy">{lead.name}</div>
                          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Phone className="size-3" /> {lead.phone}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-charcoal">
                        {lead.pickup && <span className="flex items-center gap-1"><MapPin className="size-3 text-ocean" />{lead.pickup}</span>}
                        {lead.destination && <span className="flex items-center gap-1 mt-0.5"><MapPin className="size-3 text-emerald-500" />{lead.destination}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {lead.travel_date ? (
                        <span className="flex items-center gap-1 text-xs text-charcoal">
                          <Calendar className="size-3 text-ocean" />
                          {new Date(lead.travel_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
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
                    </td>
                    <td className="px-6 py-4 text-xs text-muted-foreground">
                      {new Date(lead.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/dashboard/leads/${lead.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-4 py-2 text-xs font-bold text-navy transition hover:bg-secondary hover:text-ocean"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <MessageSquare className="size-10 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-bold text-navy">No leads yet</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Enquiries from the contact form will appear here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
