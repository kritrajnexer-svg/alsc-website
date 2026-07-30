"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";
import Link from "next/link";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900" aria-label="Hero">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-900 to-brand-teal/30 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-transparent to-navy-900/80" />
        <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-30" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl -top-48 -left-48 animate-float" />
        <div className="absolute w-80 h-80 bg-brand-teal/10 rounded-full blur-3xl -bottom-40 -right-40 animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl top-1/3 right-1/4 animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
        <div className={`max-w-4xl transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal/10 border border-brand-teal/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
            <span className="text-brand-teal text-sm font-medium">Trusted Chemical Solutions Since Establishment</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] tracking-tight mb-6">
            Precision Specialty
            <span className="block text-brand-teal">Chemicals</span>
            for Forward Industries
          </h1>

          <p className="text-lg sm:text-xl text-navy-200 max-w-2xl mb-10 leading-relaxed">
            {SITE.tagline}. We deliver high-quality chemical solutions with reliability, innovation, and unmatched technical support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand-teal text-white font-semibold rounded-full hover:bg-teal-600 transition-all duration-300 shadow-lg shadow-brand-teal/25"
            >
              Request a Quote
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}