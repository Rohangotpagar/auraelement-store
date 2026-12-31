import type { MetadataRoute } from "next";
import { policies } from "@/data/policies";
import { getAllProducts } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/products`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/find-your-scent`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/our-story`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
    images: product.gallery,
  }));

  const policyPages: MetadataRoute.Sitemap = policies.map((policy) => ({
    url: `${siteUrl}/policies/${policy.slug}`,
    lastModified,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...staticPages, ...productPages, ...policyPages];
}