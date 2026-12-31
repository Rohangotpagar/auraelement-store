import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about an Aura Element fragrance or your order? Contact our Pune-based team by WhatsApp, phone or email.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Aura Element",
    description: "Get help with fragrances, gifting and orders.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <span className="eyebrow">We are here to help</span>
        <h1>Let’s talk fragrance.</h1>
        <p>
          Need help choosing a scent, planning a gift or checking an order?
          Send us a note and our team will take it from there.
        </p>
      </section>

      <section className="contact-layout">
        <ContactForm />

        <aside className="contact-details">
          <div>
            <h2>Reach us directly</h2>
            <p>Monday to Saturday, 10 am–6 pm IST.</p>
          </div>
          <a href={`mailto:${site.email}`}>
            <Mail size={19} />
            <span>
              <small>Email</small>
              {site.email}
            </span>
          </a>
          <a href={`tel:${site.phoneHref}`}>
            <Phone size={19} />
            <span>
              <small>Phone</small>
              {site.phone}
            </span>
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <Clock size={19} />
            <span>
              <small>WhatsApp</small>
              Chat with our team
            </span>
          </a>
          <div className="contact-details__address">
            <MapPin size={19} />
            <span>
              <small>Studio</small>
              Aura Element
              <br />
              {site.city}, India
            </span>
          </div>
        </aside>
      </section>
    </>
  );
}