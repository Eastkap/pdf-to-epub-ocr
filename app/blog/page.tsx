import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "pdf-to-epub-converter",
    title: "How I Built a PDF to EPUB Converter That Actually Works",
    description:
      "I got fed up with PDF converters that mangle everything, so I built my own in one night.",
    tags: ["webdev", "javascript", "typescript", "productivity"],
    date: "March 14, 2026",
  },
];

export default function BlogIndex() {
  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <Link
            href="/"
            className="text-sm text-[#6B6258] hover:text-[#E8D5B0] transition-colors mb-4 block"
          >
            ← Back to converter
          </Link>
          <h1 className="text-4xl font-bold text-[#E8D5B0] font-[var(--font-serif)] mb-2">
            Blog
          </h1>
          <p className="text-[#6B6258]">
            How things get built, one night at a time.
          </p>
        </div>

        <div className="space-y-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="bg-[#1C1A18] border-[#2A2622] hover:border-[#C97D4E]/30 transition-colors duration-300 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#6B6258] font-mono">
                      {post.date}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#6B6258]" />
                  </div>
                  <CardTitle className="text-xl text-[#E8D5B0] font-[var(--font-serif)]">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#6B6258] mb-4">{post.description}</p>
                  <div className="flex gap-2">
                    {post.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-[#2A2622] text-[#6B6258] text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
