"use client";

import { Button } from "@/components/ui/button";
import { BookOpen, ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#C97D4E]/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-8">
          <BookOpen className="w-8 h-8 text-[#C97D4E]" />
          <span className="text-sm font-mono tracking-wider uppercase text-[#6B6258]">
            PDF to EPUB
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-[var(--font-serif)] text-[#E8D5B0] leading-tight mb-6">
          Your PDFs, finally
          <br />
          readable anywhere.
        </h1>

        <p className="text-xl text-[#6B6258] max-w-2xl mx-auto mb-10 leading-relaxed">
          Drop a scanned PDF and get a clean, reflowable EPUB in seconds —
          structure preserved, layout garbage gone.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-[#C97D4E] hover:bg-[#C97D4E]/90 text-[#111010] font-semibold text-lg px-8 py-6 rounded-lg"
          >
            Convert My PDF
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-[#6B6258] hover:text-[#E8D5B0] text-lg"
            onClick={() =>
              document
                .getElementById("converter")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            See it in action <ArrowDown className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
