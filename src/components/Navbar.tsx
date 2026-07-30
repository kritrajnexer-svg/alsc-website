"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { SITE, NAV_ITEMS } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-navy-900/5"
          : "bg-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">A</span>
            </div>
            <span className="font-display font-bold text-xl text-navy-900 hidden sm:block">
              {SITE.name}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-navy-700 hover:text-brand-teal transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-teal transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm font-medium text-navy-700 hover:text-brand-teal transition-colors"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center px-5 py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-full hover:bg-navy-800 transition-all duration-300 shadow-md"
            >
              {SITE.phone}
            </a>
            <a
              href="/contact"
              className={`inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 shadow-md ${
                scrolled
                  ? "bg-brand-teal text-white hover:bg-teal-600"
                  : "bg-brand-teal text-white hover:bg-teal-600"
              }`}
            >
              Get a Quote
            </a>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-navy-900"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <div
              className={`flex flex-col gap-1.5 transition-all ${
                mobileOpen ? "hamburger-active" : ""
              }`}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </div>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-navy-100"
        >
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-navy-700 hover:text-brand-teal hover:bg-navy-50 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-navy-100 flex flex-col gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="px-4 py-3 text-center text-sm font-medium text-brand-blue border border-brand-blue rounded-full hover:bg-brand-blue hover:text-white transition-colors"
              >
                {SITE.email}
              </a>
              <a
                href={`tel:${SITE.phone}`}
                className="px-4 py-3 text-center text-sm font-semibold text-white bg-brand-blue rounded-full hover:bg-navy-800 transition-colors"
              >
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}