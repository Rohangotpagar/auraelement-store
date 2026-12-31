import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Aura Element makes expressive, long-lasting parfum-grade fragrances for everyday wear. Discover the idea behind our four signature scents.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "The Aura Element Story",
    description: "Fragrance should stay with you. Meet the idea behind Aura Element.",
    url: "/about",
  },
};

const values = [
  {
    number: "01",
    title: "Concentration without compromise",
    body: "Every Aura Element fragrance contains 25% fragrance oil. We build each scent to have a clear presence from the first spray to the final dry-down.",
  },
  {
    number: "02",
    title: "Personality over rules",
    body: "Fresh, bold, floral or tropical: there is no correct way to smell like yourself. Our collection is unisex and made to be worn your way.",
  },
  {
    number: "03",
    title: "Everyday, not occasion-only",
    body: "A good fragrance should not sit on a shelf waiting for a special invitation. These are scents for workdays, weekends and everything between.",
  },
  {
    number: "04",
    title: "Clear choices",
    body: "Four distinct signatures, honest note pyramids and straightforward bundle pricing. Choosing your scent should be the fun part.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div>
          <span className="eyebrow">Our story</span>
          <h1>Luxury should last longer than lunch.</h1>
          <p>
            Aura Element began with a simple frustration: fragrance that makes
            an entrance, then disappears before the day really begins.
          </p>
        </div>
        <div className="about-hero__image">
          <Image
            src={products[1].secondaryImage}
            alt="Primal Storm fragrance by Aura Element"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </div>
      </section>

      <section className="manifesto">
        <span className="eyebrow">Why we exist</span>
        <p>
          We wanted fragrance with presence, personality and staying power.
          Something you could wear to work, to dinner and everywhere after.
        </p>
        <p>
          So we made a focused collection of parfum-grade scents with 25% oil
          concentration. No endless shelf of near-identical bottles. Just four
          distinct moods, each designed to become part of your everyday.
        </p>
      </section>

      <section className="section values-section">
        <div className="section-heading">
          <span className="eyebrow">What guides us</span>
          <h2>The Aura Element standard.</h2>
        </div>
        <div className="values-grid">
          {values.map((value) => (
            <article key={value.number}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-collection">
        <div>
          <span className="eyebrow">The first chapter</span>
          <h2>Four scents. Four different energies.</h2>
          <p>
            Ocean Rush is cool and composed. Primal Storm is warm and
            unapologetic. Velvet Blossom is soft with a pulse. Rio Glow is
            sunshine with somewhere to be.
          </p>
          <Link className="button button--light" href="/products">
            Find your signature
            <ArrowRight size={17} />
          </Link>
        </div>
        <ul className="check-list">
          <li>
            <Check size={17} /> 25% fragrance oil
          </li>
          <li>
            <Check size={17} /> 50 ml bottles
          </li>
          <li>
            <Check size={17} /> Designed for 14+ hours
          </li>
          <li>
            <Check size={17} /> Unisex fragrances
          </li>
        </ul>
      </section>
    </>
  );
}