import Link from "next/link";
import { IMAGES } from "@/data/images";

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
    <section className="relative py-24 lg:py-32 bg-navy-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-brand-teal/20" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: `url(${IMAGES.hero.cta})`, filter: "saturate(1.2)" }}
      />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-teal/5 blur-[100px]" />
      <div className="relative container-wide text-center">
        <span className="inline-block w-10 h-1 bg-brand-teal rounded-full mb-6" />
        <h2 className="font-display text-display-lg text-white mb-6 max-w-3xl mx-auto">
          {title}
        </h2>
        <p className="text-body-lg text-navy-200 max-w-2xl mx-auto mb-10">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="btn-primary shadow-lg shadow-brand-teal/20 hover:shadow-xl hover:shadow-brand-teal/25"
          >
            {primaryLabel}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href={secondaryHref}
            className="btn-outline-light"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
