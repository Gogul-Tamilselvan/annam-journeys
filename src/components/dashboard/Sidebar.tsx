"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Car, 
  Map, 
  LogOut, 
  ChevronRight,
  Briefcase,
  Receipt,
  Globe,
  MessageSquare,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: MessageSquare, label: "Leads", href: "/dashboard/leads" },
  { icon: Briefcase, label: "Services", href: "/dashboard/services" },
  { icon: Map, label: "Packages", href: "/dashboard/packages" },
  { icon: Car, label: "Vehicles", href: "/dashboard/vehicles" },
  { icon: Receipt, label: "Tariff", href: "/dashboard/tariff" },
  { icon: Globe, label: "SEO Pages", href: "/dashboard/seo-pages" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-50 flex size-10 items-center justify-center rounded-xl border border-border bg-white shadow-sm lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5 text-navy" />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen w-64 border-r border-border bg-white/95 backdrop-blur-xl transition-transform duration-300 dark:bg-navy/95",
          "lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col px-3 py-4">
          {/* Brand + Close */}
          <div className="mb-10 flex items-center justify-between px-2">
            <div className="flex items-center">
              <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-ocean shadow-glow">
                <Car className="size-6 text-white" />
              </div>
              <div className="ml-3">
                <div className="text-sm font-bold text-navy dark:text-white">{brand.name}</div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-ocean">Dashboard</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary lg:hidden"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto">
            {menuItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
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
            <button 
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="size-4.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
