import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-[#2A2622]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-[#C97D4E]" />
          <div>
            <span className="text-[#E8D5B0] font-semibold">PDF to EPUB</span>
            <p className="text-sm text-[#6B6258]">
              Clean conversions, no compromises.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/blog"
            className="text-sm text-[#6B6258] hover:text-[#E8D5B0] transition-colors"
          >
            Blog
          </Link>
          <span className="text-sm text-[#6B6258]">
            Made by Jacobo with love ❤️
          </span>
        </div>
      </div>
    </footer>
  );
}
