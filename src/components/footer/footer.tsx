import React from "react";
import Link from "next/link";
import { config } from "@/data/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#242427] border-t border-white/10 px-6 md:px-10 py-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
        <p>
          © {year} {config.author} · Built by {config.author}
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="/blogs"
            className="hover:text-white transition-colors"
          >
            Blog
          </Link>
          <a
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={config.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={config.social.codolio}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Codolio
          </a>
          <a
            href={config.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
