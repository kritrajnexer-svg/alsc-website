import Link from "next/link";
import { SITE } from "@/data/site";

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
    <section className="py-20 lg:py-28 bg-brand-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-navy-800 to-teal-700" />
      <div className="absolute inset-0 bg-[url('/images/cta-bg.jpg')] bg-cover bg-center opacity-10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
          {title}
        </h2>
        <p className="text-navy-200 text-lg max-w-2xl mx-auto mb-10">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center px-8 py-4 bg-brand-teal text-white font-semibold rounded-full hover:bg-teal-600 transition-all duration-300 shadow-lg shadow-brand-teal/25"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}