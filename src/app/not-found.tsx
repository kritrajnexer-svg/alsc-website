import Link from "next/link";

export const metadata = {
  title: "404 - Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container-low px-4">
      <div className="text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-secondary-container rounded flex items-center justify-center">
            <svg className="w-12 h-12 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
        </div>
        <span className="label-caps text-secondary uppercase mb-3 block">Error 404</span>
        <h1 className="font-display text-display-lg text-primary mb-4 text-balance">Page Not Found</h1>
        <p className="text-body-lg text-on-surface-variant mb-8">
          The page you are looking for might have been moved, deleted, or never existed.
        </p>
        <Link
          href="/"
          className="btn-primary shadow-lg shadow-secondary/20"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
