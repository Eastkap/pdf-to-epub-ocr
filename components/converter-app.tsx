"use client";

import { useState, useCallback, useRef } from "react";
import { demoConversions, ConversionEntry } from "@/lib/demo-data";
import { ConversionTable } from "./conversion-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, BookPlus, FileText } from "lucide-react";

export function ConverterApp() {
  const [entries, setEntries] = useState<ConversionEntry[]>(demoConversions);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // In a real app, this would process the file
    // For demo, we just show a toast-like message
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section id="converter" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Drop Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 mb-8 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? "border-[#C97D4E] bg-[#C97D4E]/5"
              : "border-[#2A2622] hover:border-[#C97D4E]/40 bg-[#1C1A18]/50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={() => {}}
          />
          <div className="flex items-center justify-center gap-3 mb-3">
            <Upload className="w-5 h-5 text-[#C97D4E]" />
            <span className="text-[#E8D5B0] font-medium">
              Drop a PDF here, or click to browse
            </span>
          </div>
          <p className="text-sm text-[#6B6258]">
            Supports scanned, image-only, and text-based PDFs
          </p>
        </div>

        {/* Conversion Table */}
        <div className="bg-[#1C1A18] border border-[#2A2622] rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#C97D4E]" />
              <h3 className="text-lg font-semibold text-[#E8D5B0]">
                Recent Conversions
              </h3>
            </div>
            <Badge
              variant="outline"
              className="border-[#2A2622] text-[#6B6258]"
            >
              {entries.length} files
            </Badge>
          </div>
          <ConversionTable entries={entries} />
        </div>
      </div>
    </section>
  );
}
