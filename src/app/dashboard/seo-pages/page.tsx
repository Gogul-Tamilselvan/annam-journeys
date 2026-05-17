import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Plus, Search, Edit2, Globe, MapPin, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { getSeoPages } from "@/lib/actions/seo-pages";
import { SeoPageDeleteButton } from "./SeoPageDeleteButton";

export const metadata = {
  title: "SEO Pages | Sree Annam Travels",
};

export default async function SeoPagesDashboard() {
  const pages = await getSeoPages();

  return (
    <>
      <DashboardHeader title="SEO Pages" />
      <main className="p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search pages..."
                className="h-11 w-full sm:w-80 rounded-xl border border-border bg-white pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
              />
            </div>
            <Link
              href="/dashboard/seo-pages/new"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean"
            >
              <Plus className="size-4" /> Create SEO Page
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Page</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">URL</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pages.map((page) => (
                  <tr key={page.id} className="group transition hover:bg-secondary/20">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-ocean/10">
                          <Globe className="size-4 text-ocean" />
                        </div>
                        <div>
                          <div className="font-bold text-navy">{page.title}</div>
                          <div className="text-[10px] text-muted-foreground line-clamp-1 max-w-[200px]">
                            {page.meta_description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {page.location && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-charcoal">
                          <MapPin className="size-3 text-ocean" /> {page.location}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono text-muted-foreground">/{page.slug}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          page.status === "Published"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {page.status === "Published" ? (
                          <CheckCircle2 className="size-3" />
                        ) : (
                          <Clock className="size-3" />
                        )}
                        {page.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/seo-pages/${page.id}/edit`}
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-secondary hover:text-ocean"
                        >
                          <Edit2 className="size-4" />
                        </Link>
                        <SeoPageDeleteButton id={page.id} />
                      </div>
                    </td>
                  </tr>
                ))}
                {pages.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      No SEO pages yet. Create your first location-based page.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
