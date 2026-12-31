"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const subject = String(form.get("subject") ?? "General enquiry");
    const message = String(form.get("message") ?? "");
    const text = [
      `Hi Aura Element, I'm ${name}.`,
      `Subject: ${subject}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setOpened(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        What can we help with?
        <select name="subject" defaultValue="Product question">
          <option>Product question</option>
          <option>Order enquiry</option>
          <option>Wholesale or gifting</option>
          <option>Press and collaborations</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Your message
        <textarea
          name="message"
          rows={6}
          minLength={10}
          required
          placeholder="Tell us a little more…"
        />
      </label>
      <button className="button button--dark" type="submit">
        Send via WhatsApp
        <ArrowRight size={17} />
      </button>
      <p className="form-note">
        This opens WhatsApp with your message ready to send. You can also email
        us directly at {site.email}.
      </p>
      {opened && (
        <p className="form-success" role="status">
          <Check size={16} /> WhatsApp opened in a new tab. Your message is
          ready for you to send.
        </p>
      )}
    </form>
  );
}