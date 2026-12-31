import Link from "next/link";
import { ArrowUpRight, AtSign, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <Link className="wordmark wordmark--footer" href="/">
            Aura Element
          </Link>
          <p>
            Parfum-grade fragrances for people who would rather leave an
            impression than blend in.
          </p>
          <a
            className="text-link"
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <AtSign size={17} />
            @auraelement.in
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="site-footer__column">
          <h2>Explore</h2>
          <Link href="/products">Shop All</Link>
          <Link href="/find-your-scent">Find Your Scent</Link>
          <Link href="/our-story">Our Story</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="site-footer__column">
          <h2>Help</h2>
          <Link href="/policies/shipping">Shipping</Link>
          <Link href="/policies/returns">Returns &amp; refunds</Link>
          <Link href="/policies/privacy">Privacy policy</Link>
          <Link href="/policies/terms">Terms of service</Link>
        </div>

        <div className="site-footer__column">
          <h2>Say hello</h2>
          <a href={`mailto:${site.email}`}>
            <Mail size={15} />
            {site.email}
          </a>
          <a href={`tel:${site.phoneHref}`}>
            <Phone size={15} />
            {site.phone}
          </a>
          <span>
            <MapPin size={15} />
            {site.city}, India
          </span>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© Aura Element. All rights reserved.</p>
        <p>Made with intention in Pune.</p>
      </div>
    </footer>
  );
}