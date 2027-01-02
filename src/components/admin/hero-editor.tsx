/* eslint-disable @next/next/no-img-element */
"use client";

import { Save, Upload, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { SiteSettings } from "@/data/site-settings";

type HeroEditorProps = {
  settings: SiteSettings;
  saving: boolean;
  error?: string;
  onSave: (settings: SiteSettings) => Promise<void>;
  onCancel: () => void;
  onUpload: (file: File, folder?: string) => Promise<string>;
};

export function HeroEditor({
  settings,
  saving,
  error,
  onSave,
  onCancel,
  onUpload,
}: HeroEditorProps) {
  const [form, setForm] = useState<SiteSettings>(settings);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  function update<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSave(form);
  }

  async function uploadImage(file: File) {
    setUploading(true);
    setUploadError("");
    try {
      const url = await onUpload(file, "hero");
      update("heroImage", url);
    } catch (uploadFailure) {
      setUploadError(
        uploadFailure instanceof Error
          ? uploadFailure.message
          : "Image upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="admin-editor">
      <div className="admin-editor__header">
        <div>
          <span className="eyebrow">Homepage hero</span>
          <h2>Edit the first thing visitors see</h2>
          <p>Update the headline, supporting text, offer label and hero image.</p>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={onCancel}
          aria-label="Close hero editor"
        >
          <X size={22} />
        </button>
      </div>

      {(error || uploadError) && (
        <p className="admin-alert admin-alert--error">{error || uploadError}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="admin-form-grid">
          <label>
            Eyebrow text
            <input
              value={form.heroEyebrow}
              onChange={(event) => update("heroEyebrow", event.target.value)}
            />
          </label>
          <label>
            Offer label
            <input
              value={form.heroOfferLabel}
              onChange={(event) => update("heroOfferLabel", event.target.value)}
            />
          </label>
          <label>
            Headline
            <input
              value={form.heroTitle}
              onChange={(event) => update("heroTitle", event.target.value)}
              required
            />
          </label>
          <label>
            Italic highlighted words
            <input
              value={form.heroTitleEmphasis}
              onChange={(event) =>
                update("heroTitleEmphasis", event.target.value)
              }
            />
          </label>
          <label>
            Offer title
            <input
              value={form.heroOfferTitle}
              onChange={(event) => update("heroOfferTitle", event.target.value)}
            />
          </label>
          <label>
            Offer subtitle
            <input
              value={form.heroOfferSubtitle}
              onChange={(event) =>
                update("heroOfferSubtitle", event.target.value)
              }
            />
          </label>
        </div>

        <label className="admin-form-full">
          Hero description
          <textarea
            rows={4}
            value={form.heroLead}
            onChange={(event) => update("heroLead", event.target.value)}
          />
        </label>

        <label className="admin-form-full">
          Hero image URL
          <input
            value={form.heroImage}
            onChange={(event) => update("heroImage", event.target.value)}
            placeholder="https://…"
          />
          <span className="admin-upload">
            <Upload size={14} /> Upload an image from your device
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void uploadImage(file);
              }}
            />
          </span>
        </label>

        {form.heroImage && (
          <div className="admin-hero-preview">
            <img src={form.heroImage} alt="Homepage hero preview" />
          </div>
        )}

        <div className="admin-editor__actions">
          <button
            className="button button--outline"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="button button--dark"
            type="submit"
            disabled={saving || uploading}
          >
            <Save size={16} />
            {saving ? "Saving…" : uploading ? "Uploading…" : "Save homepage hero"}
          </button>
        </div>
      </form>
    </section>
  );
}