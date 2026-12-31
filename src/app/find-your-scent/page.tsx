import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Find Your Scent",
  description:
    "Find your Aura Element fragrance by mood: fresh, bold, floral or tropical. Compare the notes and choose your signature scent.",
  alternates: {
    canonical: "/find-your-scent",
  },
  openGraph: {
    title: "Find Your Aura Element Scent",
    description:
      "Fresh, bold, floral or tropical. Start with a feeling and find your signature fragrance.",
    url: "/find-your-scent",
  },
};

const moods = [
  {
    mood: "Fresh",
    line: "Clean air, bright citrus and an instant reset.",
    product: products[0],
    color: "mint",
  },
  {
    mood: "Bold",
    line: "Spiced woods and main-character energy.",
    product: products[1],
    color: "lilac",
  },
  {
    mood: "Floral",
    line: "Soft petals with a warm, sugary afterglow.",
    product: products[2],
    color: "blush",
  },
  {
    mood: "Tropical",
    line: "Juicy fruit and golden-hour optimism.",
    product: products[3],
    color: "citrus",
  },
];

export default function FindYourScentPage() {
  return (
    <>
      <section className="collection-hero">
        <span className="eyebrow">Find your scent</span>
        <h1>Start with a feeling.</h1>
        <p>
          Fresh, bold, floral or tropical? Choose the mood you want to wear and
          meet the Aura Element fragrance that matches it.
        </p>
      </section>

      <section className="section scent-finder">
        <div className="section-heading">
          <span className="eyebrow">Follow your nose</span>
          <h2>What are you in the mood for?</h2>
          <p>Each scent has its own personality. Pick one to explore the notes.</p>
        </div>
        <div className="mood-grid">
          {moods.map(({ mood, line, product, color }) => (
            <Link
              className={`mood-card mood-card--${color}`}
              href={`/products/${product.slug}`}
              key={mood}
            >
              <div className="mood-card__content">
                <span>{mood}</span>
                <h3>{product.title}</h3>
                <p>{line}</p>
                <strong>
                  Meet your match <ArrowRight size={16} />
                </strong>
              </div>
              <div className="mood-card__image">
                <Image
                  src={product.mainImage}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 50vw, 25vw"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="instagram-cta">
        <span className="eyebrow">Still deciding?</span>
        <h2>Try two moods and save ₹599.</h2>
        <Link className="button button--dark" href="/products">
          Shop all fragrances
          <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}