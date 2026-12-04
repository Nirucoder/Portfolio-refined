import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Nirattay Biswas",
  description: "The page you are looking for does not exist.",
};

export default function NotFoundPage() {
  return (
    <main className="min-h-[80vh] bg-[#111111] text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#38cdfa] mb-3">
        Error 404
      </p>
      <h1 className="font-display text-5xl sm:text-7xl tracking-tight mb-4">
        Page not found.
      </h1>
      <p className="text-white/65 max-w-md mb-8 text-sm sm:text-base">
        The page you requested doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-full bg-white text-[#111111] text-sm font-semibold hover:bg-[#38cdfa] transition-colors"
      >
        Back to home
      </Link>
    </main>
  );
}
