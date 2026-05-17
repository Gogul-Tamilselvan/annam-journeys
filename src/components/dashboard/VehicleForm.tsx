"use client";
import { useRouter } from "next/navigation";
import { Save, X, ArrowLeft, Info, Settings, ListChecks, Loader2, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createVehicle, updateVehicle } from "@/lib/actions/vehicles";
import { useState, useRef } from "react";

interface VehicleFormProps {
  initialData?: {
    id?: string;
    name: string;
    plate: string;
    capacity: string | number;
    status: string;
    description?: string;
    features?: string[];
    image_url?: string | null;
    images?: string[];
    specs?: {
      engine?: string;
      entertainment?: string;
      safety?: string;
      comfort?: string;
    };
  };
  type: "create" | "edit";
}

export function VehicleForm({ initialData, type }: VehicleFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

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

    // Generate previews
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

    // Reset input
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

      // Remove the file input's default value — we'll add files manually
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
        await updateVehicle(initialData.id, formData);
      } else {
        await createVehicle(formData);
      }

      toast.success(type === "create" ? "Vehicle added!" : "Vehicle updated!", {
        description: "Fleet data has been saved.",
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
        <ArrowLeft className="size-4" /> Back to fleet
      </button>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Info className="size-5 text-ocean" /> Basic Information
            </h2>

            <div className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-navy">Vehicle Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    defaultValue={initialData?.name}
                    placeholder="e.g. Tempo Traveller (AC)"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="plate" className="text-sm font-bold text-navy">Plate Number</label>
                  <input
                    id="plate"
                    name="plate"
                    required
                    defaultValue={initialData?.plate}
                    placeholder="e.g. TN-01-AB-1234"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-bold text-navy">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  defaultValue={initialData?.description}
                  placeholder="Tell us about this vehicle's best features..."
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="features" className="text-sm font-bold text-navy flex items-center justify-between">
                  Features
                  <span className="text-[10px] text-muted-foreground font-normal">One per line</span>
                </label>
                <textarea
                  id="features"
                  name="features"
                  rows={3}
                  defaultValue={initialData?.features?.join("\n")}
                  placeholder={"Push-back seats\nLED lighting\nMusic system"}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Multiple Images Upload Section */}
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <ImagePlus className="size-5 text-ocean" /> Vehicle Images
            </h2>
            <p className="mb-6 text-xs text-muted-foreground">
              Upload up to 10 images. First image is used as the main thumbnail. Max 1MB each.
            </p>

            {/* Image Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* Existing images */}
              {existingImages.map((url, idx) => (
                <div key={url} className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <img src={url} alt={`Vehicle ${idx + 1}`} className="size-full object-cover" />
                  {idx === 0 && (
                    <span className="absolute top-2 left-2 rounded-md bg-navy/80 px-2 py-0.5 text-[9px] font-bold text-white uppercase">
                      Main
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

              {/* New image previews */}
              {newPreviews.map((preview, idx) => (
                <div key={`new-${idx}`} className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <img src={preview} alt={`New ${idx + 1}`} className="size-full object-cover" />
                  {existingImages.length === 0 && idx === 0 && (
                    <span className="absolute top-2 left-2 rounded-md bg-navy/80 px-2 py-0.5 text-[9px] font-bold text-white uppercase">
                      Main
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

              {/* Add more button */}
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
              <Settings className="size-5 text-ocean" /> Technical Specifications
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="engine" className="text-sm font-bold text-navy">Engine</label>
                <input
                  id="engine"
                  name="engine"
                  defaultValue={initialData?.specs?.engine}
                  placeholder="e.g. 2.6L Turbo Diesel"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="entertainment" className="text-sm font-bold text-navy">Entertainment</label>
                <input
                  id="entertainment"
                  name="entertainment"
                  defaultValue={initialData?.specs?.entertainment}
                  placeholder="e.g. LCD TV + Music System"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="safety" className="text-sm font-bold text-navy">Safety</label>
                <input
                  id="safety"
                  name="safety"
                  defaultValue={initialData?.specs?.safety}
                  placeholder="e.g. GPS Tracking + First Aid"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="comfort" className="text-sm font-bold text-navy">Comfort</label>
                <input
                  id="comfort"
                  name="comfort"
                  defaultValue={initialData?.specs?.comfort}
                  placeholder="e.g. Luxury Pushback Seats"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
            <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold text-navy">
              <ListChecks className="size-5 text-ocean" /> Status & Capacity
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="capacity" className="text-sm font-bold text-navy">Seating Capacity</label>
                <input
                  id="capacity"
                  name="capacity"
                  required
                  type="number"
                  defaultValue={initialData?.capacity}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="status" className="text-sm font-bold text-navy">Current Status</label>
                <select
                  id="status"
                  name="status"
                  defaultValue={initialData?.status || "Available"}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-ocean/10 transition-all"
                >
                  <option value="Available">Available</option>
                  <option value="On Trip">On Trip</option>
                  <option value="Maintenance">Maintenance</option>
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
                {type === "create" ? "Add Vehicle" : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard/vehicles")}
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
