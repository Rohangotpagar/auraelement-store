"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./product-card";

export function ProductCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const frame = window.requestAnimationFrame(updateArrows);
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, products.length]);

  useEffect(() => {
    return () => {
      if (animationRef.current !== null) {
        window.cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-carousel-item]");
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : track.clientWidth * 0.8;
    const start = track.scrollLeft;
    const target = Math.max(
      0,
      Math.min(
        start + direction * distance,
        track.scrollWidth - track.clientWidth,
      ),
    );

    if (Math.abs(target - start) < 1) return;

    if (animationRef.current !== null) {
      window.cancelAnimationFrame(animationRef.current);
    }

    const duration = 850;
    const startTime = window.performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      track.scrollLeft = start + (target - start) * eased;

      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(step);
      } else {
        animationRef.current = null;
        updateArrows();
      }
    };

    animationRef.current = window.requestAnimationFrame(step);
  }

  return (
    <div className="product-carousel">
      <button
        className="product-carousel__arrow"
        type="button"
        onClick={() => scroll(-1)}
        disabled={!canScrollLeft}
        aria-label="Previous products"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="product-carousel__track" ref={trackRef}>
        {products.map((product) => (
          <div
            className="product-carousel__item"
            data-carousel-item
            key={product.slug}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <button
        className="product-carousel__arrow"
        type="button"
        onClick={() => scroll(1)}
        disabled={!canScrollRight}
        aria-label="Next products"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}