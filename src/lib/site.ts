export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.auraelement.in"
).replace(/\/$/, "");

export const site = {
  name: "Aura Element",
  shortName: "Aura",
  description:
    "Long-lasting, parfum-grade fragrances with 25% oil concentration. Discover four signature scents, made to be worn every day.",
  email: "auraelement.in@gmail.com",
  supportEmail: "support@auraelement.in",
  phone: "+91 98500 59812",
  phoneHref: "+919850059812",
  whatsapp: "919850059812",
  instagram: "https://www.instagram.com/auraelement.in",
  city: "Pune",
  country: "IN",
  heroImage:
    "https://i.postimg.cc/SKmknBDz/Firefly-Gemini-Flash-(3).png",
};

export const defaultOgImage = site.heroImage;