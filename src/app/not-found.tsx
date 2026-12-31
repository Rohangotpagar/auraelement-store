import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">404 · Lost in the notes</span>
      <h1>This page has left no trail.</h1>
      <p>The page may have moved, or the link may be out of date.</p>
      <div>
        <Link className="button button--dark" href="/products">
          Shop fragrances
          <ArrowRight size={17} />
        </Link>
        <Link className="button button--text" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}