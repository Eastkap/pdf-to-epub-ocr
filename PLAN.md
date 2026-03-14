# PLAN.md — PDF to EPUB OCR Converter

## Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind v4 + CSS custom properties
- shadcn/ui (Button, Card, Badge, Input, Separator)
- lucide-react icons
- Google Fonts: Lora (serif headings), Inter (body), JetBrains Mono (monospace)

## Color Tokens (globals.css)
```css
:root {
  --primary: #E8D5B0;       /* warm parchment */
  --accent: #C97D4E;         /* burnt amber */
  --background: #111010;     /* near-black warm */
  --surface: #1C1A18;        /* cards/panels */
  --muted: #6B6258;          /* secondary labels */
  --success: #5C8A5E;        /* forest green */
}
```

## File Structure
```
/
├── app/
│   ├── layout.tsx          # dark class on html, Lora + Inter fonts
│   ├── page.tsx            # hero + features + app section + footer
│   ├── globals.css         # color tokens, animations
│   └── blog/
│       ├── page.tsx        # blog index
│       └── [slug]/
│           └── page.tsx    # article renderer
├── components/
│   ├── hero-section.tsx    # full-width hero
│   ├── features-grid.tsx   # 4 feature cards
│   ├── converter-app.tsx   # main converter table + drop zone
│   ├── empty-state.tsx     # BookPlus drop zone
│   ├── conversion-table.tsx# demo data table with progress
│   └── footer.tsx          # footer
├── lib/
│   └── demo-data.ts        # 5 demo conversion entries
└── components.json         # shadcn config
```

## Section Specs

### Hero Section
- `py-24 px-4`, centered, `max-w-4xl mx-auto`
- H1: Lora serif, `text-5xl md:text-6xl font-bold`, primary color
- Subheadline: Inter, `text-xl text-muted-foreground`
- CTA: shadcn Button lg, accent bg, "Convert My PDF"
- Subtle gradient overlay bottom fading to background

### Features Grid
- `py-16 px-4`, `max-w-6xl mx-auto`
- 3-col grid on desktop (grid-cols-1 md:grid-cols-3), actually 4 features so 2x2 on desktop or use lg:grid-cols-4
- Each card: shadcn Card, `bg-surface border-muted/20`, lucide icon + title + description
- Icons: ScanText, Layers, ImageOff, BookOpen

### Converter App Section (Demo/Interactive)
- `py-16 px-4`, `max-w-5xl mx-auto`
- Drop zone area (styled dashed border, amber tint) + file input
- Conversion table showing demo data:
  - Columns: Filename (mono), Output Format (Badge), Pages, OCR (Badge), Size, Status
  - 4 complete rows with success status + checkmark
  - 1 "Processing…" row with animated amber progress bar
  - Filename column: mono font, truncated with ellipsis
  - Status column: green "Complete" badge or animated amber progress
- Click on drop zone triggers hidden file input

### Empty State (when no conversions)
- Centered, `py-24`
- BookPlus icon at 64px, primary color
- "No books yet." headline
- Subtext with invite copy
- Format chips row: PDF · Scanned PDF · Image PDF (shadcn Badge variant="outline")

### Blog Routes
- `/blog` — index with article card linking to `/blog/pdf-to-epub-converter`
- `/blog/[slug]` — renders BLOG.md content with prose styling:
  - Article wrapper: `max-w-3xl mx-auto py-16 px-4`
  - Prose classes: Lora headings, proper spacing, code blocks with JetBrains Mono
  - Frontmatter parsed for title, description, tags (displayed as badges)

### Footer
- `py-12 px-4 border-t border-muted/20`
- Product name + tagline
- "Made by Jacobo with love ❤️" 
- Link to /blog

## Implementation Order
1. Initialize Next.js app + shadcn + deps
2. Set up globals.css with color tokens + fonts
3. Build layout.tsx (dark mode, fonts)
4. Create demo-data.ts
5. Build hero-section.tsx
6. Build features-grid.tsx
7. Build empty-state.tsx
8. Build conversion-table.tsx
9. Build converter-app.tsx (orchestrator)
10. Build footer.tsx
11. Assemble page.tsx
12. Blog routes (/blog + /blog/[slug])
13. Verify build
14. Deploy
