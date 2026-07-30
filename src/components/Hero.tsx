"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { IMAGES } from "@/data/images";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-dvh min-h-[600px] max-h-[900px] flex items-center overflow-hidden bg-navy-900" aria-label="Hero">
      {/* Video / image background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${IMAGES.hero.bg})`, filter: "saturate(1.1)" }}
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Ambient glow */}
        <div className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] rounded-full bg-brand-teal/5 blur-[120px]" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-teal/5 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative container-wide z-10">
        <div className={`max-w-4xl transition-all duration-1000 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
            <span className="text-navy-200 text-xs font-medium tracking-wide">
              {SITE.address}
            </span>
          </div>

          <h1 className="font-display text-display-xl text-white mb-6 max-w-5xl">
            Precision Specialty
            <br />
            <span className="text-brand-teal">Chemical Manufacturing</span>
          </h1>

          <p className="text-body-lg text-navy-200 max-w-2xl mb-10 leading-relaxed">
            {SITE.tagline}. From custom synthesis to large-scale production, we deliver quality, 
            reliability, and technical excellence to industries worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="btn-primary shadow-lg shadow-brand-teal/20 hover:shadow-xl hover:shadow-brand-teal/25"
            >
              Request a Quote
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/products"
              className="btn-outline-light"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
        <span className="text-navy-400 text-[0.625rem] tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-navy-500/50 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-brand-teal/70 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
