import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getPolicy, policies } from "@/data/policies";

type PolicyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return policies.map((policy) => ({ slug: policy.slug }));
}

export async function generateMetadata({
  params,
}: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);

  if (!policy) return { title: "Policy not found" };

  return {
    title: policy.title,
    description: policy.description,
    alternates: {
      canonical: `/policies/${policy.slug}`,
    },
  };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  const policy = getPolicy(slug);

  if (!policy) notFound();

  return (
    <article className="policy-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight size={13} />
        <span aria-current="page">{policy.title}</span>
      </nav>

      <header>
        <span className="eyebrow">Store information</span>
        <h1>{policy.title}</h1>
        <p>{policy.description}</p>
      </header>

      <div className="preview-note">
        Preview draft: confirm this policy with the store owner before the
        website goes live.
      </div>

      <div className="policy-page__content">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}