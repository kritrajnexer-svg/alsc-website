import Link from "next/link";

interface CTAProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export default function CTA({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTAProps) {
  return (
    <section className="py-xl bg-surface-container-high border-y border-outline-variant">
      <div className="container-wide text-center">
        <span className="label-caps text-secondary mb-md block">
          Ready to Innovate?
        </span>
        <h2 className="font-display text-display-lg text-primary mb-md max-w-3xl mx-auto">
          {title}
        </h2>
        <p className="text-body-lg text-on-surface-variant mb-lg max-w-2xl mx-auto">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-md justify-center">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn-secondary">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
