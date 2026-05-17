"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Clock, FileText, List, Loader2, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createPackage, updatePackage } from "@/lib/actions/packages";
import { useState, useRef } from "react";

interface PackageFormProps {
  initialData?: {
    id?: string;
    title: string;
    duration: string;
    price: string;
    destinations: number;
    tag?: string;
    desc?: string;
    details?: string;
    images?: string[];
    image_url?: string | null;
    itinerary?: { day: string; activity: string }[];
  };
  type: "create" | "edit";
}

export function PackageForm({ initialData, type }: PackageFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const itineraryText = initialData?.itinerary
    ?.map((i) => `${i.day}: ${i.activity}`)
    .join("\n");

  // Multiple images state
  const initialImages = (initialData?.images as string[] | undefined) ||
    (initialData?.image_url ? [initialData.image_url] : []);
  const [existingImages, setExistingImages] = useState<string[]>(initialImages);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [newPreviews, setNewPreviews] = useState<string[]>([]);
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalImages = existingImages.length + newFiles.length;

  const handleAddImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const validFiles: File[] = [];
    const validPreviews: string[] = [];

    for (const file of files) {
      if (file.size > 1 * 1024 * 1024) {
        toast.error(`"${file.name}" is too large`, { description: "Maximum file size is 1MB per image." });
        continue;
      }
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        toast.error(`"${file.name}" is invalid`, { description: "Only JPEG, PNG, and WebP are allowed." });
        continue;
      }
      if (totalImages + validFiles.length >= 10) {
        toast.error("Maximum 10 images allowed");
        break;
      }
      validFiles.push(file);
    }

    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        validPreviews.push(reader.result as string);
        if (validPreviews.length === validFiles.length) {
          setNewPreviews((prev) => [...prev, ...validPreviews]);
        }
      };
      reader.readAsDataURL(file);
    });

    setNewFiles((prev) => [...prev, ...validFiles]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRemoveExisting = (url: string) => {
    setExistingImages((prev) => prev.filter((img) => img !== url));
    setRemovedImages((prev) => [...prev, url]);
  };

  const handleRemoveNew = (index: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setNewPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      formData.delete("images_input");

      // Add new image files
      newFiles.forEach((file) => {
        formData.append("new_images", file);
      });

      // Add existing images to keep
      formData.set("existing_images", JSON.stringify(existingImages));

      // Add removed images for cleanup
      formData.set("removed_images", JSON.stringify(removedImages));

      if (type === "edit" && initialData?.id) {
        await updatePackage(initialData.id, formData);
      } else {
        await createPackage(formData);
      }

      toast.success(type === "create" ? "Package created!" : "Package updated!", {
        description: "Package details have been saved.",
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
    <div className="mx-auto max-w-4xl pb-20">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-navy"
      >
        <ArrowLeft className="size-4" /> Back to list
      </button>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <FileText className="size-5 text-ocean" /> Package Information
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-bold text-navy">Package Title</label>
                <input
                  id="title"
                  name="title"
                  required
                  defaultValue={initialData?.title}
                  placeholder="e.g. Tamil Nadu Temple Tour"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="desc" className="text-sm font-bold text-navy">Short Summary (Locations)</label>
                <input
                  id="desc"
                  name="desc"
                  required
                  defaultValue={initialData?.desc}
                  placeholder="e.g. Madurai · Rameshwaram · Trichy"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="text-sm font-bold text-navy">Detailed Overview</label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  defaultValue={initialData?.details}
                  placeholder="Provide a detailed description of what makes this tour special..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Images Upload Section */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <ImagePlus className="size-5 text-ocean" /> Package Images
            </h2>
            <p className="mb-6 text-xs text-muted-foreground">
              Upload up to 10 images. First image is used as the cover. Max 1MB each.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {existingImages.map((url, idx) => (
                <div key={url} className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <img src={url} alt={`Package ${idx + 1}`} className="size-full object-cover" />
                  {idx === 0 && (
                    <span className="absolute top-2 left-2 rounded-md bg-navy/80 px-2 py-0.5 text-[9px] font-bold text-white uppercase">
                      Cover
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveExisting(url)}
                    className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg bg-red-500 text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}

              {newPreviews.map((preview, idx) => (
                <div key={`new-${idx}`} className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <img src={preview} alt={`New ${idx + 1}`} className="size-full object-cover" />
                  {existingImages.length === 0 && idx === 0 && (
                    <span className="absolute top-2 left-2 rounded-md bg-navy/80 px-2 py-0.5 text-[9px] font-bold text-white uppercase">
                      Cover
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveNew(idx)}
                    className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-lg bg-red-500 text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}

              {totalImages < 10 && (
                <label
                  htmlFor="images_input"
                  className="flex flex-col items-center justify-center aspect-[4/3] rounded-xl border-2 border-dashed border-border bg-secondary/20 cursor-pointer transition-all hover:border-ocean/40 hover:bg-ocean/5"
                >
                  <ImagePlus className="size-8 text-muted-foreground mb-2" />
                  <span className="text-[11px] font-medium text-muted-foreground">Add Image</span>
                  <span className="text-[9px] text-muted-foreground mt-0.5">{totalImages}/10</span>
                </label>
              )}
            </div>

            <input
              ref={fileInputRef}
              id="images_input"
              name="images_input"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAddImages}
              className="hidden"
            />
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <List className="size-5 text-ocean" /> Daily Itinerary
            </h2>
            <div className="space-y-2">
              <label htmlFor="itinerary" className="text-sm font-bold text-navy flex items-center justify-between">
                Itinerary Steps
                <span className="text-[10px] text-muted-foreground font-normal">
                  Format: Day 1: Activity...
                </span>
              </label>
              <textarea
                id="itinerary"
                name="itinerary"
                rows={8}
                defaultValue={itineraryText}
                placeholder={"Day 1: Arrival & Sightseeing\nDay 2: Temple Visits..."}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Clock className="size-5 text-ocean" /> Logistics & Pricing
            </h2>
            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="tag" className="text-sm font-bold text-navy">Category / Tag</label>
                <select
                  id="tag"
                  name="tag"
                  defaultValue={initialData?.tag || "Pilgrimage"}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                >
                  <option value="Pilgrimage">Pilgrimage</option>
                  <option value="Hill station">Hill station</option>
                  <option value="Coastal">Coastal</option>
                  <option value="Local">Local</option>
                  <option value="Tailored">Tailored</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="duration" className="text-sm font-bold text-navy">Duration</label>
                <input
                  id="duration"
                  name="duration"
                  required
                  defaultValue={initialData?.duration}
                  placeholder="e.g. 5 Days"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="price" className="text-sm font-bold text-navy">Price (INR)</label>
                <input
                  id="price"
                  name="price"
                  required
                  defaultValue={initialData?.price}
                  placeholder="e.g. 12,500"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="destinations" className="text-sm font-bold text-navy">Destinations (Count)</label>
                <input
                  id="destinations"
                  name="destinations"
                  required
                  type="number"
                  defaultValue={initialData?.destinations}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>

            <div className="mt-8 space-y-4 pt-8 border-t border-border">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-ocean disabled:opacity-60"
              >
                {loading ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {type === "create" ? "Create Package" : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard/packages")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 text-sm font-bold text-navy transition hover:bg-secondary"
              >
                <X className="size-4" /> Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
