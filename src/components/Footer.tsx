import Link from "next/link";
import { SITE, FOOTER_LINKS, SOCIAL_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white pt-16 pb-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-teal rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">A</span>
              </div>
              <span className="font-display font-bold text-xl">ALSC</span>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6">
              Precision Specialty Chemicals for a Progressive World. Based in Saykha GIDC, Gujarat.
            </p>
            <div className="flex gap-3">
              {Object.entries(SOCIAL_LINKS).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  aria-label={platform}
                  className="w-9 h-9 rounded-full bg-navy-800 hover:bg-brand-teal flex items-center justify-center transition-colors duration-300 text-navy-300 hover:text-white text-sm font-semibold"
                >
                  {platform[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-display font-semibold text-lg mb-4 capitalize">
                {section}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-navy-300 text-sm hover:text-brand-teal transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-navy-400 text-sm">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-navy-400">
            <Link href="/" className="hover:text-brand-teal transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-brand-teal transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}