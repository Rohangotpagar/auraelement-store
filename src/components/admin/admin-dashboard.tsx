/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { Image as ImageIcon, LogOut, Pencil, Plus, RefreshCw, Trash2, Upload } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { products as staticProducts, type Product } from "@/data/products";
import {
  defaultSiteSettings,
  rowToSiteSettings,
  siteSettingsToRow,
  type SiteSettings,
  type SiteSettingsRow,
} from "@/data/site-settings";
import { productToRow, rowToProduct, type ProductRow } from "@/lib/product-mapper";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/supabase/config";
import { HeroEditor } from "./hero-editor";
import { ProductEditor } from "./product-editor";

type AdminStatus = "loading" | "admin" | "denied";

export function AdminDashboard() {
  const supabase = getSupabaseBrowserClient();
  const [session, setSession] = useState<unknown>(null);
  const [adminStatus, setAdminStatus] = useState<AdminStatus>("loading");
  const [products, setProducts] = useState<Product[]>([]);
  const [heroSettings, setHeroSettings] = useState<SiteSettings>(
    defaultSiteSettings,
  );
  const [heroEditorOpen, setHeroEditorOpen] = useState(false);
  const [savingHero, setSavingHero] = useState(false);
  const [heroError, setHeroError] = useState("");
  const [editorProduct, setEditorProduct] = useState<Product | null | undefined>(
    undefined,
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    if (!supabase) return;
    setLoadingProducts(true);
    const { data, error: loadError } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (loadError) {
      setError(loadError.message);
    } else {
      setProducts(((data ?? []) as ProductRow[]).map(rowToProduct));
    }
    setLoadingProducts(false);
  }, [supabase]);

  const loadSiteSettings = useCallback(async () => {
    if (!supabase) return;
    const { data, error: settingsError } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "home")
      .maybeSingle();

    if (settingsError) {
      setHeroError(
        `Homepage settings are not ready: ${settingsError.message}. Run supabase/hero-settings.sql in Supabase.`,
      );
    } else {
      setHeroSettings(rowToSiteSettings(data as SiteSettingsRow | null));
      setHeroError("");
    }
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;

    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) {
        setAdminStatus("loading");
        setProducts([]);
      }
    });

    return () => data.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session) return;
    let active = true;

    void supabase.rpc("is_admin").then(({ data, error: adminError }) => {
      if (!active) return;
      if (adminError) {
        setError(
          `Unable to check admin access: ${adminError.message}. Make sure supabase/schema.sql has been run.`,
        );
        setAdminStatus("denied");
        return;
      }

      const allowed = data === true;
      setAdminStatus(allowed ? "admin" : "denied");
      if (allowed) {
        void loadProducts();
        void loadSiteSettings();
      }
    });

    return () => {
      active = false;
    };
  }, [supabase, session, loadProducts, loadSiteSettings]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setError("");
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (loginError) {
      setError(loginError.message);
      return;
    }
    setAdminStatus("loading");
    setPassword("");
  }

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setEditorProduct(undefined);
    setHeroEditorOpen(false);
  }

  async function handleSave(product: Product) {
    if (!supabase) return;
    setSaving(true);
    setError("");

    const row = productToRow(product);
    const result = product.id
      ? await supabase.from("products").update(row).eq("id", product.id)
      : await supabase.from("products").insert(row);

    if (result.error) {
      setError(result.error.message);
    } else {
      setEditorProduct(undefined);
      await loadProducts();
    }
    setSaving(false);
  }

  async function handleSaveHero(settings: SiteSettings) {
    if (!supabase) return;
    setSavingHero(true);
    setError("");

    const { error: saveError } = await supabase
      .from("site_settings")
      .upsert({ id: "home", ...siteSettingsToRow(settings) });

    if (saveError) {
      setHeroError(saveError.message);
      setError(saveError.message);
    } else {
      setHeroSettings(settings);
      setHeroError("");
      setHeroEditorOpen(false);
    }
    setSavingHero(false);
  }

  async function handleDelete(product: Product) {
    if (!supabase) return;
    if (!window.confirm(`Delete ${product.title}? This cannot be undone.`)) return;

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (deleteError) {
      setError(deleteError.message);
    } else {
      await loadProducts();
    }
  }

  async function handleImport() {
    if (!supabase) return;
    setImporting(true);
    setError("");
    const { error: importError } = await supabase
      .from("products")
      .insert(staticProducts.map(productToRow));

    if (importError) {
      setError(importError.message);
    } else {
      await loadProducts();
    }
    setImporting(false);
  }

  async function handleUpload(file: File, folder = "products") {
    if (!supabase) throw new Error("Supabase is not configured.");
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeName = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 50);
    const path = `${folder}/${Date.now()}-${safeName}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(path, file, { upsert: false });

    if (uploadError) throw new Error(uploadError.message);

    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  }

  if (!supabaseConfigured) {
    return (
      <section className="admin-setup">
        <span className="eyebrow">Admin setup required</span>
        <h1>Connect Supabase to manage products.</h1>
        <p>
          Add the Supabase project URL and anon key to the environment, then run
          <code>supabase/schema.sql</code> in the Supabase SQL Editor. Full
          setup steps are in the project README.
        </p>
        <Link className="button button--dark" href="/products">
          View storefront
        </Link>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="admin-login">
        <form onSubmit={handleLogin}>
          <span className="eyebrow">Store admin</span>
          <h1>Sign in to manage products.</h1>
          <p>Use the email and password created in Supabase Authentication.</p>
          {error && <p className="admin-alert admin-alert--error">{error}</p>}
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button className="button button--dark button--full" type="submit">
            Sign in
          </button>
        </form>
      </section>
    );
  }

  if (adminStatus === "loading") {
    return (
      <section className="admin-setup">
        <p>Checking admin access…</p>
      </section>
    );
  }

  if (adminStatus === "denied") {
    return (
      <section className="admin-setup">
        <span className="eyebrow">Access denied</span>
        <h1>This account is not a store admin.</h1>
        {error && <p className="admin-alert admin-alert--error">{error}</p>}
        <p>
          Add this user’s ID to the <code>admin_users</code> table using the SQL
          snippet at the bottom of <code>supabase/schema.sql</code>.
        </p>
        <button className="button button--dark" type="button" onClick={handleSignOut}>
          Sign out
        </button>
      </section>
    );
  }

  return (
    <section className="admin-dashboard">
      <div className="admin-dashboard__header">
        <div>
          <span className="eyebrow">Store admin</span>
          <h1>Products</h1>
          <p>Add, edit, upload images and manage stock without touching code.</p>
        </div>
        <div className="admin-dashboard__actions">
          <Link className="button button--outline" href="/products">
            View store
          </Link>
          <button className="button button--outline" type="button" onClick={() => { void loadProducts(); void loadSiteSettings(); }}>
            <RefreshCw size={15} /> Refresh
          </button>
          <button className="button button--outline" type="button" onClick={() => setHeroEditorOpen(true)}>
            <ImageIcon size={15} /> Homepage hero
          </button>
          <button className="button button--dark" type="button" onClick={() => setEditorProduct(null)}>
            <Plus size={16} /> Add product
          </button>
          <button className="icon-button" type="button" onClick={handleSignOut} aria-label="Sign out">
            <LogOut size={19} />
          </button>
        </div>
      </div>

      {error && <p className="admin-alert admin-alert--error">{error}</p>}

      {heroEditorOpen && (
        <HeroEditor
          settings={heroSettings}
          saving={savingHero}
          error={heroError}
          onSave={handleSaveHero}
          onCancel={() => setHeroEditorOpen(false)}
          onUpload={handleUpload}
        />
      )}

      {editorProduct !== undefined && (
        <ProductEditor
          key={editorProduct?.id ?? "new"}
          product={editorProduct}
          saving={saving}
          onSave={handleSave}
          onCancel={() => setEditorProduct(undefined)}
          onUpload={handleUpload}
        />
      )}

      {products.length === 0 && !loadingProducts && (
        <div className="admin-empty">
          <h2>Your product table is empty.</h2>
          <p>Import the four products currently on the website, then edit them here.</p>
          <button className="button button--dark" type="button" onClick={handleImport} disabled={importing}>
            <Upload size={16} />
            {importing ? "Importing…" : "Import current website products"}
          </button>
        </div>
      )}

      {loadingProducts ? (
        <p>Loading products…</p>
      ) : (
        <div className="admin-product-list">
          {products.map((product) => (
            <article key={product.id || product.slug}>
              <div className="admin-product-list__image">
                {product.mainImage && <img src={product.mainImage} alt="" />}
              </div>
              <div className="admin-product-list__info">
                <span className="eyebrow">{product.mood} · {product.volume}</span>
                <h2>{product.title}</h2>
                <p>/products/{product.slug}</p>
              </div>
              <div className="admin-product-list__price">
                <strong>₹{product.salePrice.toLocaleString("en-IN")}</strong>
                <span>{product.inStock ? "In stock" : "Out of stock"}</span>
              </div>
              <div className="admin-product-list__buttons">
                <button type="button" onClick={() => setEditorProduct(product)} aria-label={`Edit ${product.title}`}>
                  <Pencil size={16} />
                </button>
                <button type="button" onClick={() => void handleDelete(product)} aria-label={`Delete ${product.title}`}>
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}