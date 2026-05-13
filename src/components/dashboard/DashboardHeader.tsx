import { Bell, Search, User } from "lucide-react";
import { brand } from "@/lib/brand";

export function DashboardHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-white/80 px-8 backdrop-blur-md dark:bg-navy/80">
      <h1 className="font-display text-xl font-bold text-navy dark:text-white">{title}</h1>
      
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="h-10 w-64 rounded-full border border-input bg-secondary/50 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ocean/20 transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative flex size-10 items-center justify-center rounded-full border border-border transition hover:bg-secondary">
          <Bell className="size-5 text-charcoal" />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 rounded-full border border-border p-1 pr-4 transition hover:bg-secondary">
          <div className="flex size-8 items-center justify-center rounded-full bg-gradient-ocean text-white font-bold text-xs shadow-glow">
            SA
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold leading-none text-navy">Admin</div>
            <div className="mt-0.5 text-[10px] text-muted-foreground leading-none">{brand.name}</div>
          </div>
        </button>
      </div>
    </header>
  );
}
