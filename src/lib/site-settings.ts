import "server-only";

import { cache } from "react";
import {
  defaultSiteSettings,
  rowToSiteSettings,
  type SiteSettings,
  type SiteSettingsRow,
} from "@/data/site-settings";
import { getSupabaseServerClient } from "./supabase/server";

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const supabase = getSupabaseServerClient();
  if (!supabase) return defaultSiteSettings;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", "home")
    .maybeSingle();

  if (error) {
    console.error("Unable to load homepage settings:", error.message);
    return defaultSiteSettings;
  }

  return rowToSiteSettings(data as SiteSettingsRow | null);
});