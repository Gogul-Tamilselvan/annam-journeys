import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Users, 
  Car, 
  Map, 
  TrendingUp,
  ArrowUpRight,
  Clock,
  Briefcase
} from "lucide-react";

const stats = [
  { label: "Total Vehicles", value: "24", icon: Car, trend: "+2 this month", color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Active Packages", value: "12", icon: Map, trend: "+4 this week", color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Total Services", value: "8", icon: Briefcase, trend: "Consistent", color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Recent Enquiries", value: "148", icon: Users, trend: "+12% vs last month", color: "text-purple-600", bg: "bg-purple-50" },
];

export const metadata = {
  title: "Dashboard Overview | Sree Annam Travels",
  description: "Manage your travel business operations from one central dashboard.",
};

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader title="Overview" />
      <main className="p-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="group rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-300 hover:shadow-glow hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className={`flex size-12 items-center justify-center rounded-xl ${s.bg}`}>
                  <s.icon className={`size-6 ${s.color}`} />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <TrendingUp className="size-3 text-emerald-500" />
                  {s.trend}
                </div>
              </div>
              <div className="mt-4">
                <div className="text-3xl font-extrabold text-navy leading-none">{s.value}</div>
                <div className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Recent Enquiries / Activity */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg font-bold text-navy">Recent Enquiries</h2>
              <button className="text-xs font-bold uppercase tracking-wider text-ocean hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-border bg-secondary/20 p-4 transition hover:bg-secondary/40">
                  <div className="flex items-center gap-4">
                    <div className="flex size-10 items-center justify-center rounded-full bg-white font-bold text-navy shadow-sm ring-1 ring-border">
                      JD
                    </div>
                    <div>
                      <div className="text-sm font-bold text-navy">John Doe</div>
                      <div className="text-xs text-muted-foreground">Enquiry for Ooty Package</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                      <Clock className="size-3" /> 2h ago
                    </div>
                    <button className="mt-1 text-[10px] font-bold text-ocean">Process</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-navy mb-6">Quick Management</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Add New Vehicle", icon: Car, href: "/dashboard/vehicles" },
                { label: "New Package", icon: Map, href: "/dashboard/packages" },
                { label: "Update Services", icon: Briefcase, href: "/dashboard/services" },
                { label: "Manage Pricing", icon: TrendingUp, href: "/dashboard/tariff" },
              ].map((action) => (
                <button key={action.label} className="flex flex-col items-center justify-center rounded-2xl border border-border bg-secondary/10 p-6 transition-all hover:bg-navy hover:text-white group">
                  <action.icon className="size-6 mb-3 text-ocean group-hover:text-cyan" />
                  <span className="text-xs font-bold text-center">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
