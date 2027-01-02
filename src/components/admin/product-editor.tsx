/* eslint-disable @next/next/no-img-element */
"use client";

import { Save, Upload, X } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Product } from "@/data/products";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function blankProduct(): Product {
  return {
    id: "",
    slug: "",
    title: "",
    tagline: "",
    shortDescription: "",
    description: "",
    mrpPrice: 1199,
    salePrice: 799,
    mainImage: "",
    secondaryImage: "",
    gallery: [],
    concentration: 25,
    volume: "50 ml",
    longevity: "14+ hours",
    gender: "Unisex",
    mood: "Fresh",
    notes: { top: [], heart: [], base: [] },
    bundleEligible: true,
    inStock: true,
  };
}

type ProductEditorProps = {
  product: Product | null;
  saving: boolean;
  onSave: (product: Product) => Promise<void>;
  onCancel: () => void;
  onUpload: (file: File, folder?: string) => Promise<string>;
};

export function ProductEditor({
  product,
  saving,
  onSave,
  onCancel,
  onUpload,
}: ProductEditorProps) {
  const [form, setForm] = useState<Product>(product ?? blankProduct());
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof Product>(key: K, value: Product[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const slug = form.slug || slugify(form.title);
    if (!form.title.trim() || !slug) {
      setError("Product name is required.");
      return;
    }
    if (form.salePrice < 0 || form.mrpPrice < 0) {
      setError("Prices cannot be negative.");
      return;
    }
    await onSave({
      ...form,
      slug,
      gallery: form.gallery.filter(Boolean),
    });
  }

  async function upload(file: File, field: "mainImage" | "secondaryImage") {
    setUploading(true);
    setError("");
    try {
      const url = await onUpload(file);
      update(field, url);
      if (field === "mainImage" && form.gallery.length === 0) {
        update("gallery", [url]);
      }
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Image upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  async function uploadGallery(files: FileList) {
    setUploading(true);
    setError("");
    try {
      const urls = await Promise.all(Array.from(files).map((file) => onUpload(file)));
      update("gallery", [...form.gallery, ...urls]);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Image upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="admin-editor">
      <div className="admin-editor__header">
        <div>
          <span className="eyebrow">Product editor</span>
          <h2>{product?.id ? `Edit ${product.title}` : "Add a new perfume"}</h2>
        </div>
        <button className="icon-button" type="button" onClick={onCancel} aria-label="Close editor">
          <X size={22} />
        </button>
      </div>

      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label>
            Product name *
            <input
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              onBlur={() => {
                if (!form.slug) update("slug", slugify(form.title));
              }}
              required
            />
          </label>
          <label>
            URL slug *
            <input
              value={form.slug}
              onChange={(event) => update("slug", slugify(event.target.value))}
              placeholder="new-perfume"
              required
            />
          </label>
          <label>
            Tagline
            <input
              value={form.tagline}
              onChange={(event) => update("tagline", event.target.value)}
              placeholder="A short memorable line"
            />
          </label>
          <label>
            Mood
            <select
              value={form.mood}
              onChange={(event) => update("mood", event.target.value as Product["mood"])}
            >
              <option>Fresh</option>
              <option>Bold</option>
              <option>Floral</option>
              <option>Tropical</option>
            </select>
          </label>
          <label>
            MRP (₹)
            <input
              type="number"
              min="0"
              value={form.mrpPrice}
              onChange={(event) => update("mrpPrice", Number(event.target.value))}
              required
            />
          </label>
          <label>
            Selling price (₹)
            <input
              type="number"
              min="0"
              value={form.salePrice}
              onChange={(event) => update("salePrice", Number(event.target.value))}
              required
            />
          </label>
          <label>
            Oil concentration (%)
            <input
              type="number"
              min="0"
              max="100"
              value={form.concentration}
              onChange={(event) => update("concentration", Number(event.target.value))}
            />
          </label>
          <label>
            Volume
            <input
              value={form.volume}
              onChange={(event) => update("volume", event.target.value)}
            />
          </label>
          <label>
            Longevity
            <input
              value={form.longevity}
              onChange={(event) => update("longevity", event.target.value)}
            />
          </label>
          <label>
            Gender
            <input value="Unisex" readOnly />
          </label>
        </div>

        <label className="admin-form-full">
          Short description
          <textarea
            rows={2}
            value={form.shortDescription}
            onChange={(event) => update("shortDescription", event.target.value)}
            placeholder="One or two lines shown on product cards"
          />
        </label>
        <label className="admin-form-full">
          Full description
          <textarea
            rows={5}
            value={form.description}
            onChange={(event) => update("description", event.target.value)}
          />
        </label>

        <div className="admin-form-grid admin-form-grid--three">
          <label>
            Top notes (comma separated)
            <textarea
              rows={3}
              value={form.notes.top.join(", ")}
              onChange={(event) =>
                update("notes", {
                  ...form.notes,
                  top: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                })
              }
            />
          </label>
          <label>
            Heart notes
            <textarea
              rows={3}
              value={form.notes.heart.join(", ")}
              onChange={(event) =>
                update("notes", {
                  ...form.notes,
                  heart: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                })
              }
            />
          </label>
          <label>
            Base notes
            <textarea
              rows={3}
              value={form.notes.base.join(", ")}
              onChange={(event) =>
                update("notes", {
                  ...form.notes,
                  base: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                })
              }
            />
          </label>
        </div>

        <div className="admin-form-grid">
          <label>
            Main image URL
            <input
              value={form.mainImage}
              onChange={(event) => update("mainImage", event.target.value)}
              placeholder="https://…"
            />
            <span className="admin-upload">
              <Upload size={14} />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const file = event.target.files?.[0];
                  if (file) void upload(file, "mainImage");
                }}
              />
            </span>
          </label>
          <label>
            Secondary image URL
            <input
              value={form.secondaryImage}
              onChange={(event) => update("secondaryImage", event.target.value)}
              placeholder="https://…"
            />
            <span className="admin-upload">
              <Upload size={14} />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void upload(file, "secondaryImage");
                }}
              />
            </span>
          </label>
        </div>

        <label className="admin-form-full">
          Gallery image URLs (one per line)
          <textarea
            rows={4}
            value={form.gallery.join("\n")}
            onChange={(event) =>
              update(
                "gallery",
                event.target.value.split("\n").map((item) => item.trim()).filter(Boolean),
              )
            }
          />
          <span className="admin-upload">
            <Upload size={14} /> Upload multiple gallery images
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={(event) => {
                if (event.target.files?.length) {
                  void uploadGallery(event.target.files);
                }
              }}
            />
          </span>
        </label>

        {(form.mainImage || form.secondaryImage) && (
          <div className="admin-image-preview">
            {form.mainImage && <img src={form.mainImage} alt="Main product preview" />}
            {form.secondaryImage && <img src={form.secondaryImage} alt="Secondary product preview" />}
          </div>
        )}

        <div className="admin-checkboxes">
          <label>
            <input
              type="checkbox"
              checked={form.inStock}
              onChange={(event) => update("inStock", event.target.checked)}
            />
            In stock
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.bundleEligible}
              onChange={(event) => update("bundleEligible", event.target.checked)}
            />
            Eligible for any 2 for ₹999
          </label>
        </div>

        <div className="admin-editor__actions">
          <button className="button button--outline" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="button button--dark" type="submit" disabled={saving || uploading}>
            <Save size={16} />
            {saving ? "Saving…" : uploading ? "Uploading…" : "Save product"}
          </button>
        </div>
      </form>
    </section>
  );
}

export { blankProduct };