"use client";

import { Badge } from "@/components/ui/badge";
import { ConversionEntry } from "@/lib/demo-data";
import { Check, Loader2 } from "lucide-react";

interface ConversionTableProps {
  entries: ConversionEntry[];
}

export function ConversionTable({ entries }: ConversionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[#2A2622]">
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider pr-4">
              Filename
            </th>
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider pr-4">
              Format
            </th>
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider pr-4 hidden sm:table-cell">
              Pages
            </th>
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider pr-4 hidden md:table-cell">
              OCR
            </th>
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider pr-4 hidden lg:table-cell">
              Size
            </th>
            <th className="pb-3 text-xs font-medium text-[#6B6258] uppercase tracking-wider text-right">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr
              key={entry.id}
              className="border-b border-[#2A2622]/50 last:border-0"
            >
              <td className="py-4 pr-4">
                <span className="font-mono text-sm text-[#E8D5B0] truncate block max-w-[200px] md:max-w-[280px]">
                  {entry.filename}
                </span>
              </td>
              <td className="py-4 pr-4">
                <Badge
                  variant="outline"
                  className={
                    entry.outputFormat === "EPUB"
                      ? "border-[#5C8A5E]/40 text-[#5C8A5E]"
                      : "border-[#C97D4E]/40 text-[#C97D4E]"
                  }
                >
                  {entry.outputFormat}
                </Badge>
              </td>
              <td className="py-4 pr-4 text-sm text-[#6B6258] hidden sm:table-cell">
                {entry.pages} pp
              </td>
              <td className="py-4 pr-4 hidden md:table-cell">
                {entry.ocrUsed ? (
                  <Badge
                    variant="outline"
                    className="border-[#C97D4E]/30 text-[#C97D4E] text-xs"
                  >
                    Yes
                  </Badge>
                ) : (
                  <span className="text-sm text-[#6B6258]">No</span>
                )}
              </td>
              <td className="py-4 pr-4 text-sm text-[#6B6258] hidden lg:table-cell font-mono">
                {entry.inputSize} → {entry.outputSize}
              </td>
              <td className="py-4 text-right">
                {entry.status === "complete" ? (
                  <span className="inline-flex items-center gap-1.5 text-[#5C8A5E] text-sm">
                    <Check className="w-4 h-4" />
                    Complete
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#C97D4E] text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing…
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
