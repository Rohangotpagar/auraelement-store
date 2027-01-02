import { site } from "@/lib/site";

export type SiteSettings = {
  heroEyebrow: string;
  heroTitle: string;
  heroTitleEmphasis: string;
  heroLead: string;
  heroImage: string;
  heroOfferLabel: string;
  heroOfferTitle: string;
  heroOfferSubtitle: string;
};

export type SiteSettingsRow = {
  id: string;
  hero_eyebrow: string;
  hero_title: string;
  hero_title_emphasis: string;
  hero_lead: string;
  hero_image: string;
  hero_offer_label: string;
  hero_offer_title: string;
  hero_offer_subtitle: string;
  updated_at?: string;
};

export const defaultSiteSettings: SiteSettings = {
  heroEyebrow: "Parfum-grade · Made for every day",
  heroTitle: "Find the scent that feels like",
  heroTitleEmphasis: "you.",
  heroLead:
    "Aura Element Perfume is made with 25% oil concentration for long-lasting wear on clothes. Four distinct signatures, one very easy way to make an entrance.",
  heroImage: site.heroImage,
  heroOfferLabel: "The easy yes",
  heroOfferTitle: "Any 2 for ₹999",
  heroOfferSubtitle: "Mix, match and save ₹599.",
};

export function rowToSiteSettings(
  row: Partial<SiteSettingsRow> | null | undefined,
): SiteSettings {
  if (!row) return defaultSiteSettings;

  return {
    heroEyebrow: row.hero_eyebrow || defaultSiteSettings.heroEyebrow,
    heroTitle: row.hero_title || defaultSiteSettings.heroTitle,
    heroTitleEmphasis:
      row.hero_title_emphasis || defaultSiteSettings.heroTitleEmphasis,
    heroLead: row.hero_lead || defaultSiteSettings.heroLead,
    heroImage: row.hero_image || defaultSiteSettings.heroImage,
    heroOfferLabel:
      row.hero_offer_label || defaultSiteSettings.heroOfferLabel,
    heroOfferTitle: row.hero_offer_title || defaultSiteSettings.heroOfferTitle,
    heroOfferSubtitle:
      row.hero_offer_subtitle || defaultSiteSettings.heroOfferSubtitle,
  };
}

export function siteSettingsToRow(settings: SiteSettings) {
  return {
    hero_eyebrow: settings.heroEyebrow,
    hero_title: settings.heroTitle,
    hero_title_emphasis: settings.heroTitleEmphasis,
    hero_lead: settings.heroLead,
    hero_image: settings.heroImage,
    hero_offer_label: settings.heroOfferLabel,
    hero_offer_title: settings.heroOfferTitle,
    hero_offer_subtitle: settings.heroOfferSubtitle,
  };
}