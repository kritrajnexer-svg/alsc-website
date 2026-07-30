import Link from "next/link";
import { SITE, FOOTER_LINKS, SOCIAL_LINKS } from "@/data/site";

const socialIcons: Record<string, React.ReactNode> = {
  linkedin: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  ),
  twitter: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
  ),
  youtube: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
  ),
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white" role="contentinfo">
      {/* Main footer */}
      <div className="container-wide pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-11 h-11 bg-brand-teal rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="text-white font-display font-bold text-lg">A</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block leading-tight">ALSC</span>
                <span className="text-[0.625rem] text-navy-400 tracking-widest uppercase">Private Limited</span>
              </div>
            </Link>
            <p className="text-navy-400 text-body-sm leading-relaxed mb-6 max-w-sm">
              Precision specialty chemical manufacturing based in Saykha GIDC, Gujarat. 
              Delivering quality solutions to industries worldwide.
            </p>
            <div className="flex gap-3">
              {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  aria-label={platform}
                  className="w-9 h-9 rounded-lg bg-navy-700/50 hover:bg-brand-teal flex items-center justify-center transition-all duration-300 text-navy-400 hover:text-white"
                >
                  {socialIcons[platform] || <span className="text-xs font-bold">{platform[0].toUpperCase()}</span>}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="lg:col-span-1">
              <h3 className="font-display font-semibold text-sm text-white tracking-wider uppercase mb-5">
                {section}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-navy-400 text-body-sm hover:text-brand-teal transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="lg:col-span-1">
            <h3 className="font-display font-semibold text-sm text-white tracking-wider uppercase mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${SITE.phone}`} className="text-navy-400 text-body-sm hover:text-brand-teal transition-colors block">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="text-navy-400 text-body-sm hover:text-brand-teal transition-colors block">
                  {SITE.email}
                </a>
              </li>
              <li>
                <span className="text-navy-400 text-body-sm block">{SITE.address}</span>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-brand-teal text-sm font-semibold hover:text-teal-400 transition-colors"
                >
                  Get Directions
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-700/50">
        <div className="container-wide py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-navy-500 text-body-xs">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-navy-500 text-body-xs hover:text-navy-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="text-navy-500 text-body-xs hover:text-navy-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/" className="text-navy-500 text-body-xs hover:text-navy-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
