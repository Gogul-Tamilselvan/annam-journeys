"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Car, 
  Map, 
  Settings, 
  LogOut, 
  ChevronRight,
  Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Briefcase, label: "Services", href: "/dashboard/services" },
  { icon: Map, label: "Packages", href: "/dashboard/packages" },
  { icon: Car, label: "Vehicles", href: "/dashboard/vehicles" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-white/50 backdrop-blur-xl transition-transform dark:bg-navy/50">
      <div className="flex h-full flex-col px-3 py-4">
        {/* Brand */}
        <div className="mb-10 flex items-center px-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-ocean shadow-glow">
            <Car className="size-6 text-white" />
          </div>
          <div className="ml-3">
            <div className="text-sm font-bold text-navy dark:text-white">{brand.name}</div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-ocean">Dashboard</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  active 
                    ? "bg-navy text-white shadow-soft dark:bg-white dark:text-navy" 
                    : "text-muted-foreground hover:bg-secondary hover:text-navy dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("size-4.5 transition-colors", active ? "text-cyan" : "text-muted-foreground group-hover:text-ocean")} />
                  {item.label}
                </div>
                {active && <ChevronRight className="size-3.5" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="mt-auto border-t border-border pt-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive">
            <LogOut className="size-4.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
