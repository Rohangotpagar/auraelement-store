"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "./cart-context";

const links = [
  { href: "/products", label: "Shop All" },
  { href: "/find-your-scent", label: "Find Your Scent" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { pricing, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          className="icon-button site-header__menu"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link className="wordmark" href="/" aria-label="Aura Element home">
          Aura Element
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "is-active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="cart-button"
          type="button"
          onClick={openCart}
          aria-label={`Open shopping bag with ${pricing.totalQuantity} items`}
        >
          <ShoppingBag size={21} strokeWidth={1.7} />
          <span className="cart-button__label">Bag</span>
          {pricing.totalQuantity > 0 && (
            <span className="cart-button__count">{pricing.totalQuantity}</span>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p>Parfum-grade fragrance, made for every day.</p>
        </div>
      )}
    </header>
  );
}