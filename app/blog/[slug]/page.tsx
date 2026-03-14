import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const blogPosts: Record<string, {
  title: string;
  description: string;
  tags: string[];
  date: string;
  content: string;
}> = {
  "pdf-to-epub-converter": {
    title: "How I Built a PDF to EPUB Converter That Actually Works",
    description:
      "I got fed up with PDF converters that mangle everything, so I built my own in one night. Here's how I taught a web app to tell scanned pages from real text.",
    tags: ["webdev", "javascript", "typescript", "productivity"],
    date: "March 14, 2026",
    content: `
<p>I've been hoarding PDFs for years. Technical papers, scanned book chapters, research notes. The problem? Reading a PDF on a Kindle is a miserable experience — tiny text, no reflow, constant pinch-to-zoom. I needed EPUBs.</p>

<p>So I tried every converter I could find. Calibre is powerful but the UI is from 2006. Online tools either inject watermarks, compress images into soup, or completely butcher the structure. None of them could handle scanned documents — they'd try to OCR everything, including pages that already had clean text.</p>

<p>That's when the core insight hit me: <strong>PDFs have three distinct content types, and every converter conflates them.</strong></p>

<ol>
<li><strong>Native text</strong> — text objects embedded in the PDF. Already perfect. Just extract and reflow.</li>
<li><strong>Scanned images</strong> — pictures of pages. Need OCR to recover text.</li>
<li><strong>Mixed pages</strong> — tables, figures, equations with surrounding text. Need careful extraction to avoid double-processing.</li>
</ol>

<p>The fix was simple in concept: classify every page <em>before</em> deciding how to process it.</p>

<pre><code>type PageType = 'native-text' | 'scanned-image' | 'mixed' | 'image-heavy';

function classifyPage(page: PDFPage): PageType {
  const textItems = page.getTextContent();
  const imageCount = page.getImages().length;

  if (textItems.length > 20 && imageCount === 0) return 'native-text';
  if (textItems.length < 5 && imageCount >= 1) return 'scanned-image';
  if (textItems.length > 10 && imageCount > 0) return 'mixed';
  return 'image-heavy';
}</code></pre>

<p>Once you know what each page is, conversion becomes deterministic: native text gets extracted with font metrics to infer headings, scanned images get sent to OCR, mixed pages get both.</p>

<h2>The Tech Stack</h2>

<p>I went with Next.js 16 and TypeScript because I wanted fast iteration without fighting the framework. Tailwind v4 for styling, shadcn/ui for components. The whole conversion runs client-side using PDF.js — no server uploads, no privacy concerns. Your files never leave your browser.</p>

<p>The EPUB generation was the hard part. EPUB is just a ZIP of HTML files with specific metadata, but the structure has to be right or e-readers reject it silently. I spent more time debugging EPUB packaging than on the actual OCR logic.</p>

<h2>What Surprised Me</h2>

<p><strong>File sizes were wild.</strong> The Feynman Lectures scan went from 87 MB to 14 MB. That's not compression — that's replacing 560 pages of images with text. Native-text PDFs shrink even more because you're stripping layout overhead.</p>

<p><strong>I deleted the settings panel.</strong> My first version had toggles for OCR engine, output format, image quality, chapter detection sensitivity... it was overwhelming. I cut it all. The app makes smart defaults and shows you what it did after. Much better.</p>

<p><strong>Warm colors matter.</strong> I started with the typical dark-blue tech aesthetic. It felt like a terminal. Switching to amber and parchment — bookish tones — completely changed how the app felt. People trust warm tones for documents.</p>

<h2>What's Next</h2>

<p>Math equation support is the big gap — LaTeX renders in PDFs as vector paths that confuse OCR. Batch queue processing for converting entire folders. And eventually a CLI for power users who want to pipe this into their workflows.</p>

<hr />

<p><a href="https://pdf-to-epub-ocr.limed.tech"><strong>Try the converter →</strong></a></p>

<p>Drop a PDF, get an EPUB. Works on scanned books, clean documents, and everything in between. Let me know what breaks — I'm building this for people who actually read.</p>
`,
  },
};

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  // We need to use a different approach for Next.js 15 async params
  // Since this is a static page, we'll use the slug from the URL directly
  return <BlogPostContent />;
}

async function BlogPostContent() {
  // For static rendering, we know the slug
  const slug = "pdf-to-epub-converter";
  const post = blogPosts[slug];

  if (!post) {
    return (
      <main className="min-h-screen py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-[#E8D5B0] mb-4">Post not found</h1>
          <Link href="/blog" className="text-[#C97D4E] hover:underline">
            ← Back to blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-16 px-4">
      <article className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="text-sm text-[#6B6258] hover:text-[#E8D5B0] transition-colors mb-8 block"
        >
          ← Back to blog
        </Link>

        <header className="mb-8">
          <span className="text-sm text-[#6B6258] font-mono">{post.date}</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#E8D5B0] font-[var(--font-serif)] mt-2 mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-[#6B6258] mb-4">{post.description}</p>
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-[#2A2622] text-[#6B6258]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <Separator className="bg-[#2A2622] mb-8" />

        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </main>
  );
}
