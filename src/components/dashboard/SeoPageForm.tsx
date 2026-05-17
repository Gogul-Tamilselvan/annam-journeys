"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Loader2, Globe, Search, FileText, MapPin, MessageSquare, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createSeoPage, updateSeoPage } from "@/lib/actions/seo-pages";
import { useState, useRef } from "react";

interface SeoPageFormProps {
  initialData?: {
    id?: string;
    title: string;
    slug: string;
    meta_title?: string;
    meta_description?: string;
    keywords?: string;
    location?: string;
    heading?: string;
    subheading?: string;
    content?: string;
    cta_text?: string;
    cta_link?: string;
    status?: string;
    image_url?: string | null;
    faq?: { question: string; answer: string }[];
  };
  type: "create" | "edit";
}

export function SeoPageForm({ initialData, type }: SeoPageFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [metaDescLength, setMetaDescLength] = useState(initialData?.meta_description?.length || 0);
  const [metaTitleLength, setMetaTitleLength] = useState(initialData?.meta_title?.length || 0);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image_url || null);
  const [removeImage, setRemoveImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1 * 1024 * 1024) {
      toast.error("Image too large", { description: "Maximum file size is 1MB." });
      e.target.value = "";
      return;
    }
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Invalid file type", { description: "Only JPEG, PNG, and WebP are allowed." });
      e.target.value = "";
      return;
    }
    setRemoveImage(false);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setRemoveImage(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const faqText = initialData?.faq
    ?.map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      if (removeImage) {
        formData.set("remove_image", "true");
      }
      if (initialData?.image_url) {
        formData.set("existing_image_url", initialData.image_url);
      }

      if (type === "edit" && initialData?.id) {
        await updateSeoPage(initialData.id, formData);
      } else {
        await createSeoPage(formData);
      }

      toast.success(type === "create" ? "SEO page created!" : "SEO page updated!", {
        description: "Changes have been saved.",
      });
    } catch (error: unknown) {
      if (error instanceof Error && error.message === "NEXT_REDIRECT") {
        return;
      }
      toast.error("Something went wrong", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl pb-20">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> Back to SEO Pages
      </button>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* SEO Meta Section */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Search className="size-5 text-ocean" /> SEO Meta Tags
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="meta_title" className="text-sm font-bold text-navy flex items-center justify-between">
                  Meta Title
                  <span className={`text-[10px] font-normal ${metaTitleLength > 60 ? "text-red-500" : "text-muted-foreground"}`}>
                    {metaTitleLength}/60
                  </span>
                </label>
                <input
                  id="meta_title"
                  name="meta_title"
                  defaultValue={initialData?.meta_title}
                  onChange={(e) => setMetaTitleLength(e.target.value.length)}
                  placeholder="e.g. Bus Rental in Chennai | Sree Annam Travels"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
                <p className="text-[10px] text-muted-foreground">Recommended: 50-60 characters. Appears in browser tab & search results.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="meta_description" className="text-sm font-bold text-navy flex items-center justify-between">
                  Meta Description
                  <span className={`text-[10px] font-normal ${metaDescLength > 160 ? "text-red-500" : "text-muted-foreground"}`}>
                    {metaDescLength}/160
                  </span>
                </label>
                <textarea
                  id="meta_description"
                  name="meta_description"
                  rows={3}
                  defaultValue={initialData?.meta_description}
                  onChange={(e) => setMetaDescLength(e.target.value.length)}
                  placeholder="e.g. Book affordable AC & Non-AC tourist buses in Chennai for weddings, corporate events, pilgrimages & family tours. Call 9344010158."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
                <p className="text-[10px] text-muted-foreground">Recommended: 120-160 characters. Shown below title in Google results.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="keywords" className="text-sm font-bold text-navy">
                  Focus Keywords
                </label>
                <input
                  id="keywords"
                  name="keywords"
                  defaultValue={initialData?.keywords}
                  placeholder="e.g. bus rental chennai, tourist bus booking, wedding bus hire"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
                <p className="text-[10px] text-muted-foreground">Comma-separated keywords for this page.</p>
              </div>
            </div>
          </div>

          {/* Page Content Section */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <FileText className="size-5 text-ocean" /> Page Content
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="heading" className="text-sm font-bold text-navy">H1 Heading</label>
                <input
                  id="heading"
                  name="heading"
                  required
                  defaultValue={initialData?.heading}
                  placeholder="e.g. Best Bus Rental Services in Chennai"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subheading" className="text-sm font-bold text-navy">Subheading (H2)</label>
                <input
                  id="subheading"
                  name="subheading"
                  defaultValue={initialData?.subheading}
                  placeholder="e.g. Affordable AC & Non-AC buses for all occasions"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="content" className="text-sm font-bold text-navy flex items-center justify-between">
                  Body Content
                </label>

                {/* Formatting toolbar hint */}
                <div className="rounded-xl border border-ocean/20 bg-ocean/5 p-4 text-xs text-charcoal space-y-2">
                  <p className="font-bold text-navy text-sm">✍️ Formatting Options:</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="flex items-center gap-2">
                      <code className="rounded bg-white px-2 py-0.5 text-[10px] font-mono border border-border">**bold text**</code>
                      <span className="text-muted-foreground">→</span>
                      <strong className="text-navy">bold text</strong>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="rounded bg-white px-2 py-0.5 text-[10px] font-mono border border-border">[link](/packages)</code>
                      <span className="text-muted-foreground">→</span>
                      <span className="text-ocean underline">link</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-1">Separate paragraphs with a blank line. Internal links like <code className="rounded bg-white px-1 py-0.5 font-mono border border-border">[Packages](/packages)</code> help SEO.</p>
                </div>

                <textarea
                  id="content"
                  name="content"
                  rows={12}
                  defaultValue={initialData?.content}
                  placeholder={"Looking for a **reliable bus rental** in Chennai?\n\nSree Annam Travels offers premium buses for all occasions. Check our [Tour Packages](/packages) for curated journeys.\n\nOur **transparent pricing** starts from ₹65/km. View our [Tariff](/tariff) for details."}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-y min-h-[200px] font-mono"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="cta_text" className="text-sm font-bold text-navy">CTA Button Text</label>
                  <input
                    id="cta_text"
                    name="cta_text"
                    defaultValue={initialData?.cta_text || "Get a Free Quote"}
                    placeholder="e.g. Get a Free Quote"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="cta_link" className="text-sm font-bold text-navy">CTA Link</label>
                  <input
                    id="cta_link"
                    name="cta_link"
                    defaultValue={initialData?.cta_link || "/contact"}
                    placeholder="e.g. /contact"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <ImagePlus className="size-5 text-ocean" /> Featured Image
            </h2>
            <p className="mb-6 text-xs text-muted-foreground">
              Displayed above the body content. Recommended: landscape, 1200×600px. Max 1MB.
            </p>

            {imagePreview ? (
              <div className="relative group">
                <img
                  src={imagePreview}
                  alt="Featured preview"
                  className="w-full h-56 object-cover rounded-xl border border-border"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-3 right-3 flex items-center gap-1.5 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="size-3.5" /> Remove
                </button>
              </div>
            ) : (
              <label
                htmlFor="image"
                className="flex flex-col items-center justify-center h-44 rounded-xl border-2 border-dashed border-border bg-secondary/20 cursor-pointer transition-all hover:border-ocean/40 hover:bg-ocean/5"
              >
                <ImagePlus className="size-10 text-muted-foreground mb-3" />
                <span className="text-sm font-medium text-muted-foreground">Click to upload featured image</span>
                <span className="text-[10px] text-muted-foreground mt-1">JPEG, PNG or WebP • Max 1MB</span>
              </label>
            )}

            <input
              ref={fileInputRef}
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />

            {imagePreview && (
              <label
                htmlFor="image"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-navy cursor-pointer transition hover:bg-secondary"
              >
                <ImagePlus className="size-4" /> Change Image
              </label>
            )}
          </div>

          {/* FAQ Section */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <MessageSquare className="size-5 text-ocean" /> FAQ (Schema Markup)
            </h2>
            <p className="mb-6 text-xs text-muted-foreground">
              FAQs generate structured data (JSON-LD) for rich results in Google.
            </p>

            <div className="space-y-2">
              <label htmlFor="faq" className="text-sm font-bold text-navy flex items-center justify-between">
                Questions & Answers
                <span className="text-[10px] text-muted-foreground font-normal">
                  Format: Q: question / A: answer
                </span>
              </label>
              <textarea
                id="faq"
                name="faq"
                rows={10}
                defaultValue={faqText}
                placeholder={"Q: How much does a bus rental cost in Chennai?\nA: Our rates start from ₹65/km for Non-AC and ₹75/km for AC buses.\nQ: Do you provide buses for weddings?\nA: Yes, we offer decorated buses for wedding transport with experienced drivers."}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all font-mono resize-y min-h-[150px]"
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Page Settings */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Globe className="size-5 text-ocean" /> Page Settings
            </h2>
            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-bold text-navy">Page Title</label>
                <input
                  id="title"
                  name="title"
                  required
                  defaultValue={initialData?.title}
                  placeholder="e.g. Bus Rental in Chennai"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="slug" className="text-sm font-bold text-navy">URL Slug</label>
                <div className="flex items-center gap-1 rounded-xl border border-border bg-background px-4 py-3">
                  <span className="text-xs text-muted-foreground">/</span>
                  <input
                    id="slug"
                    name="slug"
                    defaultValue={initialData?.slug}
                    placeholder="bus-rental-chennai"
                    className="flex-1 bg-transparent text-sm outline-none"
                  />
                </div>
                <p className="text-[10px] text-muted-foreground">Auto-generated from title if left empty.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="location" className="text-sm font-bold text-navy flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> Target Location
                </label>
                <input
                  id="location"
                  name="location"
                  defaultValue={initialData?.location}
                  placeholder="e.g. Chennai, Tamil Nadu"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="status" className="text-sm font-bold text-navy">Status</label>
                <select
                  id="status"
                  name="status"
                  defaultValue={initialData?.status || "Draft"}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-4 pt-8 border-t border-border">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean disabled:opacity-60"
              >
                {loading ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {type === "create" ? "Create Page" : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard/seo-pages")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-bold text-navy transition hover:bg-secondary"
              >
                <X className="size-4" /> Cancel
              </button>
            </div>
          </div>

          {/* SEO Preview */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Google Preview</h3>
            <div className="rounded-xl bg-secondary/30 p-4 space-y-1">
              <div className="text-sm font-medium text-blue-700 truncate">
                {initialData?.meta_title || "Your Page Title | Sree Annam Travels"}
              </div>
              <div className="text-[11px] text-emerald-700 truncate">
                www.sreeannamtravels.com/{initialData?.slug || "your-page-slug"}
              </div>
              <div className="text-xs text-muted-foreground line-clamp-2">
                {initialData?.meta_description || "Your meta description will appear here. Keep it under 160 characters for best results."}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
