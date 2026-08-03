"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE, NAV_ITEMS } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 8);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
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

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-surface border-b transition-shadow duration-300 ${
        scrolled ? "shadow-nav-scrolled" : "border-outline-variant"
      }`}
    >
      <nav
        className="container-wide flex items-center justify-between h-[var(--nav-height)]"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
          <div className="w-10 h-10 bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg className="w-5 h-5 text-secondary-fixed" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.784.467 3.195 1.915 5.25 3.9M9.75 3.104c-2.6.964-5.416 1.004-7.5.625m14.25 5.94l-3.75-1.875m3.75 1.875L21 12m-5.25-5.921l3.75-1.875m-3.75 1.875v5.344M21 12v3.75" />
            </svg>
          </div>
          <div className="hidden sm:block">
            <span className="font-display font-bold text-base text-primary tracking-tight">
              {SITE.name}
            </span>
            <span className="block text-[0.625rem] text-on-surface-variant tracking-widest uppercase font-mono">
              Industrial Synthesis
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-md">
          {NAV_ITEMS.slice(0, 6).map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`label-caps transition-colors duration-200 focus-ring pt-2 pb-1 border-b-2 ${
                  isActive
                    ? "text-secondary border-secondary"
                    : "text-on-surface-variant hover:text-secondary border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="relative group">
            <button className="label-caps text-on-surface-variant hover:text-secondary transition-colors duration-200 focus-ring flex items-center gap-1 pt-2 pb-1 border-b-2 border-transparent">
              More
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 group-focus-within:translate-y-0">
              <div className="bg-white border border-outline-variant rounded-lg p-2 shadow-nav-scrolled min-w-[200px]">
                {NAV_ITEMS.slice(6).map((item) => {
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block px-4 py-2.5 label-caps rounded transition-colors duration-200 ${
                        isActive
                          ? "text-secondary bg-surface-container"
                          : "text-on-surface-variant hover:text-secondary hover:bg-surface-container-low"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-md py-xs bg-safety-orange text-white label-caps hover:brightness-95 transition-all active:scale-95 focus-ring"
          >
            Request Quote
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-primary"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-60 transition-all duration-400 lg:hidden ${
          mobileOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-400 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-surface border-l border-outline-variant shadow-2xl transition-transform duration-400 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-outline-variant">
            <span className="font-display font-bold text-lg text-primary">Menu</span>
            <button
              className="p-2 text-on-surface-variant hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="p-6 space-y-1 overflow-y-auto max-h-[calc(100vh-80px)]">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`block px-4 py-3 label-caps rounded transition-colors ${
                    isActive
                      ? "text-secondary bg-surface-container"
                      : "text-on-surface-variant hover:text-secondary hover:bg-surface-container-low"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <hr className="border-outline-variant my-4" />
            <a
              href={`tel:${SITE.phone}`}
              className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-secondary transition-colors rounded"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <span className="text-sm">{SITE.phone}</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-secondary transition-colors rounded"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              <span className="text-sm">{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
