"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { IMAGES } from "@/data/images";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative h-[85dvh] min-h-[560px] flex items-center overflow-hidden bg-primary"
      aria-label="Hero"
    >
      <div className="absolute inset-0 z-0">
        <div
          className={`w-full h-full bg-cover bg-center bg-no-repeat ${loaded ? "hero-bg-zoom" : "scale-110"}`}
          style={{ backgroundImage: `url(${IMAGES.hero.bg})`, filter: "saturate(1.05) brightness(0.75)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/55 to-transparent" />
        <div className="absolute inset-0 technical-grid-dark opacity-40" />
      </div>

      <div className="relative z-10 container-wide w-full">
        <div className="max-w-3xl">
          <span
            className={`inline-block bg-secondary text-white label-caps px-sm py-1 mb-md transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            ISO 9001:2015 Certified
          </span>
          <h1
            className={`font-display text-display-xl text-white mb-md leading-[1.1] transition-all duration-1000 delay-150 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Precision in Chemical
            <br />
            <span className="text-secondary-fixed">Formulation.</span>
          </h1>
          <p
            className={`text-body-lg text-primary-fixed max-w-2xl mb-lg transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {SITE.tagline} — developing high-performance industrial solutions through rigorous
            scientific analysis and sustainable manufacturing practices at Saykha GIDC, Gujarat.
          </p>
          <div
            className={`flex flex-col sm:flex-row gap-sm transition-all duration-1000 delay-450 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Link
              href="/products"
              className="btn-primary glow-pulse"
            >
              Explore Our Solutions
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
