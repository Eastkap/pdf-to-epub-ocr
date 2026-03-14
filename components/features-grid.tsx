import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScanText, Layers, ImageOff, BookOpen } from "lucide-react";

const features = [
  {
    icon: ScanText,
    title: "Smart OCR Detection",
    description:
      "Automatically distinguishes real text from image-rendered text so nothing gets double-processed or lost.",
  },
  {
    icon: Layers,
    title: "Structure Preservation",
    description:
      "Headings, chapters, and paragraphs survive the conversion — just freed from their rigid PDF grid.",
  },
  {
    icon: ImageOff,
    title: "Image Extraction",
    description:
      "Inline images are pulled out cleanly and re-embedded in the EPUB rather than flattened into text soup.",
  },
  {
    icon: BookOpen,
    title: "Universal Output",
    description:
      "Export to EPUB 3 or Mobi — works on Kindle, Kobo, Apple Books, and every reading app that matters.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-[#1C1A18] border-[#2A2622] hover:border-[#C97D4E]/30 transition-colors duration-300"
            >
              <CardHeader className="pb-3">
                <feature.icon className="w-8 h-8 text-[#C97D4E] mb-2" />
                <CardTitle className="text-[#E8D5B0] text-lg font-semibold">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-[#6B6258] leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
