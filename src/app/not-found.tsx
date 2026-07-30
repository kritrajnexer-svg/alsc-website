import Link from "next/link";

export const metadata = {
  title: "404 - Page Not Found | ALSC Private Limited",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-50 px-4">
      <div className="text-center max-w-lg">
        <div className="text-8xl font-display font-extrabold text-brand-blue/20 mb-4">404</div>
        <h1 className="font-display font-bold text-3xl text-navy-900 mb-4">Page Not Found</h1>
        <p className="text-navy-500 mb-8">
          The page you are looking for might have been moved, deleted, or never existed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-8 py-4 bg-brand-blue text-white rounded-full font-semibold hover:bg-navy-800 transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}