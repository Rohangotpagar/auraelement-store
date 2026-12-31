import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Droplets,
  Leaf,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import { defaultOgImage, site } from "@/lib/site";

const moodCards = [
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

const faqs = [
  {
    question: "What makes Aura Element parfum-grade?",
    answer:
      "Each fragrance contains 25% fragrance oil. The collection is designed for strong presence and long-lasting wear on skin and clothing.",
  },
  {
    question: "Can I mix fragrances in the bundle offer?",
    answer:
      "Yes. Add any two eligible bottles to your bag and the two-for-₹999 price is applied automatically. You can choose different scents.",
  },
  {
    question: "How long will my fragrance last?",
    answer:
      "Our formulas are designed for 14+ hours. Longevity varies with skin type, weather, application and fabric, so we recommend testing on your own skin.",
  },
  {
    question: "How does delivery work?",
    answer:
      "Delivery is free on orders with two or more bottles. A ₹70 delivery fee applies to single-bottle orders. Contact us for help with an existing order.",
  },
];

export const metadata: Metadata = {
  title: {
    absolute: "Aura Element Perfume | Long-Lasting Apparel Perfumes India",
  },
  description:
    "Shop Aura Element Perfume — handcrafted, long-lasting apparel perfumes with 25% oil concentration engineered for all-day persistence on clothes. Made in India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Aura Element",
    title: "Aura Element Perfume | Long-Lasting Apparel Perfumes India",
    description:
      "Shop Aura Element Perfume — handcrafted, long-lasting apparel perfumes with 25% oil concentration engineered for all-day persistence on clothes. Made in India.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Aura Element Perfume",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Parfum-grade · Made for every day</span>
          <h1>
            Find the scent that feels like <em>you.</em>
          </h1>
          <p className="hero__lead">
            Aura Element Perfume is made with 25% oil concentration for
            long-lasting wear on clothes. Four distinct signatures, one very
            easy way to make an entrance.
          </p>
          <div className="hero__actions">
            <Link className="button button--dark" href="/products">
              Shop all fragrances
              <ArrowRight size={17} />
            </Link>
            <Link className="button button--text" href="/find-your-scent">
              Find your match
              <ChevronRight size={17} />
            </Link>
          </div>
          <div className="hero__proof">
            <span>
              <Check size={15} /> 25% oil concentration
            </span>
            <span>
              <Check size={15} /> Designed for 14+ hours
            </span>
            <span>
              <Check size={15} /> Unisex</span>
          </div>
        </div>

        <div className="hero__visual">
          <Image
            src={site.heroImage}
            alt="Aura Element fragrance collection"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
            className="hero__image"
          />
          <div className="hero__offer">
            <span>The easy yes</span>
            <strong>Any 2 for ₹999</strong>
            <small>Mix, match and save ₹599.</small>
          </div>
        </div>
      </section>

      <section className="benefit-strip" aria-label="Product benefits">
        <div>
          <Droplets size={20} />
          <span>25% fragrance oil</span>
        </div>
        <div>
          <Sparkles size={20} />
          <span>Four signature moods</span>
        </div>
        <div>
          <Leaf size={20} />
          <span>Cruelty-free</span>
        </div>
        <div>
          <PackageCheck size={20} />
          <span>Free delivery on 2+</span>
        </div>
      </section>

      <section className="section section--products" id="collection">
        <div className="section-heading section-heading--split">
          <div>
            <span className="eyebrow">The launch collection</span>
            <h2>Pick your signature.</h2>
          </div>
          <p>
            Each bottle is ₹799. Add any two and pay ₹999.
            <Link href="/products">
              Shop all <ArrowRight size={15} />
            </Link>
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bundle-banner">
        <div className="bundle-banner__copy">
          <span className="eyebrow">A little commitment issue? Perfect.</span>
          <h2>Two scents. One very good decision.</h2>
          <p>
            Choose any two eligible fragrances and the bundle price is applied
            automatically. No code, no maths, no awkward decisions.
          </p>
          <Link className="button button--light" href="/products">
            Build your duo
            <ArrowRight size={17} />
          </Link>
        </div>
        <div className="bundle-banner__price" aria-label="Any two bottles for 999 rupees">
          <span>Any 2</span>
          <strong>₹999</strong>
          <small>Save ₹599</small>
        </div>
      </section>

      <section className="section scent-finder" id="find-your-scent">
        <div className="section-heading">
          <span className="eyebrow">Follow your nose</span>
          <h2>What are you in the mood for?</h2>
          <p>Start with a feeling. We will point you to the bottle.</p>
        </div>
        <div className="mood-grid">
          {moodCards.map(({ mood, line, product, color }) => (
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

      <section className="story-section">
        <div className="story-section__image">
          <Image
            src={products[2].secondaryImage}
            alt="Aura Element fragrance, worn every day"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="story-section__content">
          <span className="eyebrow">Our philosophy</span>
          <h2>Scent is the most personal thing you wear.</h2>
          <p>
            Not an occasion-only afterthought. Not a cloud that disappears by
            lunch. Aura Element makes expressive, long-lasting fragrance for
            the days you want to feel entirely like yourself.
          </p>
          <ul className="check-list">
            <li>
              <Check size={17} /> High-concentration formulas
            </li>
            <li>
              <Check size={17} /> Distinct top, heart and base notes
            </li>
            <li>
              <Check size={17} /> Made for skin and clothing
            </li>
          </ul>
          <Link className="button button--outline" href="/our-story">
            Read our story
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading">
          <span className="eyebrow">Questions, answered</span>
          <h2>Before you spritz.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <ChevronRight size={19} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="instagram-cta">
        <span className="eyebrow">Come say hello</span>
        <h2>Your next signature is all over our grid.</h2>
        <a
          className="button button--dark"
          href={site.instagram}
          target="_blank"
          rel="noreferrer"
        >
          Follow @auraelement.in
          <ArrowRight size={17} />
        </a>
      </section>
    </>
  );
}