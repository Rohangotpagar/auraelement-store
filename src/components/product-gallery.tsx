"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";

export function ProductGallery({ product }: { product: Product }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <Image
          src={product.gallery[selected]}
          alt={`${product.title} fragrance, view ${selected + 1}`}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 55vw"
          className="product-gallery__image"
        />
      </div>
      <div className="product-gallery__thumbs" aria-label="Product images">
        {product.gallery.map((image, index) => (
          <button
            type="button"
            key={image}
            className={selected === index ? "is-selected" : undefined}
            onClick={() => setSelected(index)}
            aria-label={`Show image ${index + 1}`}
            aria-pressed={selected === index}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="80px"
              className="product-gallery__thumb-image"
            />
          </button>
        ))}
      </div>
    </div>
  );
}