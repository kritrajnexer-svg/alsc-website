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
    <section className="relative h-dvh min-h-[640px] max-h-[960px] flex items-center overflow-hidden bg-navy-900" aria-label="Hero">
      {/* Cinematic background with slow zoom */}
      <div className="absolute inset-0">
        <div
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${loaded ? "hero-bg-zoom" : "scale-110"}`}
          style={{ backgroundImage: `url(${IMAGES.hero.bg})`, filter: "saturate(1.05) brightness(0.85)" }}
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Ambient glows */}
        <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] rounded-full bg-brand-teal/10 blur-[120px] glow-pulse" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-teal/5 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative container-wide z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-8 backdrop-blur-md transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
            <span className="text-navy-100 text-xs font-medium tracking-wide">{SITE.address}</span>
          </div>

          {/* Headline with staggered entrance */}
          <h1
            className={`font-display text-display-xl text-white mb-6 transition-all duration-1000 delay-150 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Where Chemistry
            <br />
            <span className="gradient-text-teal">Becomes Industry</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-body-lg text-navy-200 max-w-2xl mb-10 leading-relaxed transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            From molecules to market — ALSC delivers high-purity specialty chemicals with
            uncompromising precision, so your formulations always perform. {SITE.tagline}.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-450 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Link
              href="/contact"
              className="btn-primary glow-pulse shadow-lg shadow-brand-teal/25 hover:shadow-xl hover:shadow-brand-teal/30"
            >
              Request a Quote
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link href="/products" className="btn-outline-light">
              Explore Our Chemistry
            </Link>
          </div>

          {/* Trust strip */}
          <div
            className={`mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 transition-all duration-1000 delay-600 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          >
            {["ISO-compliant processes", "cGMP-aligned QC", "Batch traceability"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-navy-300 text-body-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 delay-1000 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        <span className="text-navy-400 text-[0.625rem] tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-navy-500/50 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-brand-teal/70 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
