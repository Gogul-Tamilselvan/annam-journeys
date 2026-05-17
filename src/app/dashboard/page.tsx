import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Car,
  Map,
  TrendingUp,
  Clock,
  Briefcase,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Dashboard Overview | Sree Annam Travels",
  description: "Manage your travel business operations from one central dashboard.",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const [vehiclesRes, packagesRes, servicesRes, tariffsRes] = await Promise.all([
    supabase.from("vehicles").select("id", { count: "exact", head: true }),
    supabase.from("packages").select("id", { count: "exact", head: true }),
    supabase.from("services").select("id", { count: "exact", head: true }),
    supabase.from("tariffs").select("id", { count: "exact", head: true }),
  ]);

  const stats = [
    {
      label: "Total Vehicles",
      value: String(vehiclesRes.count ?? 0),
      icon: Car,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Packages",
      value: String(packagesRes.count ?? 0),
      icon: Map,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Total Services",
      value: String(servicesRes.count ?? 0),
      icon: Briefcase,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Tariff Rates",
      value: String(tariffsRes.count ?? 0),
      icon: TrendingUp,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <>
      <DashboardHeader title="Overview" />
      <main className="p-4 md:p-6 lg:p-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="group rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className={`flex size-12 items-center justify-center rounded-xl ${s.bg}`}>
                  <s.icon className={`size-6 ${s.color}`} />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-3xl font-extrabold text-navy leading-none">{s.value}</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-10">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-navy mb-6">Quick Management</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Add New Vehicle", icon: Car, href: "/dashboard/vehicles/new" },
                { label: "New Package", icon: Map, href: "/dashboard/packages/new" },
                { label: "Add Service", icon: Briefcase, href: "/dashboard/services/new" },
                { label: "Add Tariff", icon: TrendingUp, href: "/dashboard/tariff/new" },
              ].map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="flex flex-col items-center justify-center rounded-2xl border border-border bg-secondary/10 p-6 transition-all hover:bg-navy hover:text-white group"
                >
                  <action.icon className="size-6 mb-3 text-ocean group-hover:text-cyan" />
                  <span className="text-xs font-bold text-center">{action.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
