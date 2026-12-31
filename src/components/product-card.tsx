"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  discountPercent,
  formatPrice,
  type Product,
} from "@/data/products";
import { useCart } from "./cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const discount = discountPercent(product);

  function handleAdd() {
    addItem(product);
    openCart();
  }

  return (
    <article className="product-card">
      <Link
        href={`/products/${product.slug}`}
        className="product-card__media"
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.mainImage}
          alt={`${product.title} ${product.volume} parfum`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="product-card__image product-card__image--main"
        />
        <Image
          src={product.secondaryImage}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="product-card__image product-card__image--alternate"
        />
        <span className="product-card__badges">
          <span className="badge badge--dark">{discount}% off</span>
          <span className="badge badge--light">{product.mood}</span>
        </span>
      </Link>

      <div className="product-card__body">
        <div className="product-card__heading">
          <div>
            <h3>
              <Link href={`/products/${product.slug}`}>{product.title}</Link>
            </h3>
            <p>{product.tagline}</p>
          </div>
          <span className="product-card__volume">{product.volume}</span>
        </div>

        <p className="product-card__notes">{product.shortDescription}</p>

        <div className="product-card__footer">
          <div className="price">
            <strong>{formatPrice(product.salePrice)}</strong>
            <del>{formatPrice(product.mrpPrice)}</del>
          </div>
          <button
            className="add-button"
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={`Add ${product.title} to bag`}
          >
            <Plus size={16} />
            <span>{product.inStock ? "Add" : "Sold out"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}