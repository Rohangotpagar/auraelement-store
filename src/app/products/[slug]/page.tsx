import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Package, RotateCcw, Truck } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { PurchasePanel } from "@/components/purchase-panel";
import {
  discountPercent,
  formatPrice,
} from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { siteUrl } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Fragrance not found" };
  }

  const title = `${product.title} | ${product.tagline}`;
  const description = `${product.shortDescription} ${product.volume}, ${product.concentration}% oil concentration. ${formatPrice(product.salePrice)} with the any-2-for-₹1,199 offer.`;
  const url = `/products/${product.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [
        {
          url: product.mainImage,
          alt: `${product.title} by Aura Element`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.mainImage],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    getProductBySlug(slug),
    getAllProducts(),
  ]);

  if (!product) notFound();

  const related = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);
  const discount = discountPercent(product);
  const productUrl = `${siteUrl}/products/${product.slug}`;
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.gallery,
    description: product.description,
    sku: product.slug.toUpperCase(),
    category: "Parfum-grade fragrance",
    brand: {
      "@type": "Brand",
      name: "Aura Element",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.salePrice,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Aura Element",
      },
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Fragrances",
        item: `${siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[productSchema, breadcrumbSchema]} />

      <div className="product-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={13} />
          <Link href="/products">Fragrances</Link>
          <ChevronRight size={13} />
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className="product-page__grid">
          <ProductGallery product={product} />

          <div className="product-info">
            <span className="eyebrow">{product.tagline}</span>
            <h1>{product.title}</h1>
            <p className="product-info__short">{product.shortDescription}</p>

            <div className="product-info__price">
              <strong>{formatPrice(product.salePrice)}</strong>
              <del>{formatPrice(product.mrpPrice)}</del>
              <span>{discount}% off</span>
            </div>
            <p className="tax-note">Inclusive of all taxes.</p>

            <div className="offer-box">
              <strong>Any 2 for ₹1,199</strong>
              <p>
                Add another eligible fragrance and save ₹399. The offer is
                applied automatically in your bag.
              </p>
            </div>

            <dl className="product-facts">
              <div>
                <dt>Concentration</dt>
                <dd>{product.concentration}%</dd>
              </div>
              <div>
                <dt>Volume</dt>
                <dd>{product.volume}</dd>
              </div>
              <div>
                <dt>Longevity</dt>
                <dd>{product.longevity}</dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>{product.gender}</dd>
              </div>
            </dl>

            <PurchasePanel product={product} />

            <div className="delivery-points">
              <span>
                <Truck size={17} /> Free delivery on 2+ bottles
              </span>
              <span>
                <Package size={17} /> Packed with care in Pune
              </span>
              <span>
                <RotateCcw size={17} /> Help for damaged or incorrect orders
              </span>
            </div>

            <div className="fragrance-notes">
              <h2>Fragrance notes</h2>
              <dl>
                <div>
                  <dt>Top</dt>
                  <dd>{product.notes.top.join(" · ")}</dd>
                </div>
                <div>
                  <dt>Heart</dt>
                  <dd>{product.notes.heart.join(" · ")}</dd>
                </div>
                <div>
                  <dt>Base</dt>
                  <dd>{product.notes.base.join(" · ")}</dd>
                </div>
              </dl>
            </div>

            <div className="product-description">
              <h2>About this scent</h2>
              <p>{product.description}</p>
              <ul className="check-list">
                <li>
                  <Check size={16} /> Parfum-grade, {product.concentration}%
                  oil concentration
                </li>
                <li>
                  <Check size={16} /> Designed for skin and clothing
                </li>
                <li>
                  <Check size={16} /> Unisex and made for everyday wear
                </li>
              </ul>
            </div>
          </div>
        </div>

        <section className="section related-products">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">Keep exploring</span>
              <h2>Complete your aura.</h2>
            </div>
            <p>Add any two eligible bottles for ₹1,199.</p>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}