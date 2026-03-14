"use client";

import { Badge } from "@/components/ui/badge";
import { BookPlus } from "lucide-react";

const formatTypes = ["PDF", "Scanned PDF", "Image PDF"];

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4">
      <div className="dropzone-idle border-2 border-dashed border-[#C97D4E]/30 rounded-2xl p-16 text-center max-w-lg w-full hover:border-[#C97D4E]/60 transition-colors cursor-pointer">
        <BookPlus className="w-16 h-16 text-[#E8D5B0] mx-auto mb-6" />
        <h3 className="text-2xl font-semibold text-[#E8D5B0] mb-3 font-[var(--font-serif)]">
          No books yet.
        </h3>
        <p className="text-[#6B6258] mb-6 leading-relaxed">
          Drop a PDF here, or click to browse.
          <br />
          Scanned, image-only, or messy — we&apos;ll sort it out.
        </p>
        <div className="flex items-center justify-center gap-3">
          {formatTypes.map((format) => (
            <Badge
              key={format}
              variant="outline"
              className="border-[#2A2622] text-[#6B6258] hover:border-[#C97D4E]/40"
            >
              {format}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
