import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { getAllProducts } from "@/lib/products";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop All Fragrances",
  description:
    "Shop Ocean Rush, Primal Storm, Velvet Blossom and Rio Glow. Long-lasting parfum-grade fragrances at ₹799, or any two for ₹1,199.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Shop Aura Element Fragrances",
    description:
      "Four signature scents. Twenty-five percent oil concentration. Any two for ₹1,199.",
    url: "/products",
  },
};

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <>
      <section className="collection-hero">
        <span className="eyebrow">Four scents · Zero boring days</span>
        <h1>Find your next signature.</h1>
        <p>
          Fresh, bold, floral or tropical. Every bottle is 50 ml, parfum-grade
          and ready for every day.
        </p>
      </section>

      <section className="section section--products">
        <div className="collection-toolbar">
          <p>
            <strong>{products.length}</strong> fragrances
          </p>
          <p>Any 2 for ₹1,199 · Free delivery on 2+</p>
        </div>
        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p>New fragrances are being prepared. Please check back soon.</p>
        )}
      </section>
    </>
  );
}