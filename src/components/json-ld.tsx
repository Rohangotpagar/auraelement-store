import { siteUrl } from "@/lib/site";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aura Element",
    url: siteUrl,
    logo: `${siteUrl}/favicon.png`,
    email: "auraelement.in@gmail.com",
    telephone: "+91 98500 59812",
    sameAs: ["https://www.instagram.com/auraelement.in"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressCountry: "IN",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aura Element",
    url: siteUrl,
    description:
      "Parfum-grade fragrances with 25% oil concentration, made for every day.",
    inLanguage: "en-IN",
  };
}