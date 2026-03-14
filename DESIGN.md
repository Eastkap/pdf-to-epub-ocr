# DESIGN.md — PDF to EPUB OCR Converter

---

## 1. HERO

**Headline:** Your PDFs, finally readable anywhere.

**Subheadline:** Drop a scanned PDF and get a clean, reflowable EPUB in seconds — structure preserved, layout garbage gone.

**Primary CTA:** Convert My PDF

---

## 2. FEATURES

| Icon (lucide-react) | Feature | Description |
|---|---|---|
| `ScanText` | Smart OCR Detection | Automatically distinguishes real text from image-rendered text so nothing gets double-processed or lost. |
| `Layers` | Structure Preservation | Headings, chapters, and paragraphs survive the conversion — just freed from their rigid PDF grid. |
| `ImageOff` | Image Extraction | Inline images are pulled out cleanly and re-embedded in the EPUB rather than flattened into text soup. |
| `BookOpen` | Universal Output | Export to EPUB 3 or Mobi — works on Kindle, Kobo, Apple Books, and every reading app that matters. |

---

## 3. VISUAL

**Approach:** Dark-first.

| Role | Hex | Notes |
|---|---|---|
| Primary | `#E8D5B0` | Warm parchment |
| Accent | `#C97D4E` | Burnt amber — CTAs, progress |
| Background | `#111010` | Near-black, slight warmth |
| Surface | `#1C1A18` | Cards, panels |
| Muted text | `#6B6258` | Secondary labels |
| Success | `#5C8A5E` | Muted forest green |

Typography: serif headings (Lora), monospace for filenames/metadata, sans-serif body.

---

## 4. EMPTY STATE

Centered drop zone filling most of the viewport:
- Large dashed border (rounded, amber tint) with subtle pulse on hover
- `BookPlus` icon at ~64px, parchment color
- Headline: **"No books yet."**
- Subtext: *"Drop a PDF here, or click to browse. Scanned, image-only, or messy — we'll sort it out."*
- Row of format chips below: `PDF` · `Scanned PDF` · `Image PDF`
- No table, no empty rows. The drop zone IS the UI until there's data.

---

## 5. DEMO DATA

| # | Input Filename | Output | Pages | OCR Used | Size (in → out) | Status |
|---|---|---|---|---|---|---|
| 1 | `Stoic_Meditations_Marcus_Aurelius.pdf` | EPUB | 312 pp | No | 4.2 MB → 890 KB | Complete |
| 2 | `The_Art_of_War_Sun_Tzu_scan.pdf` | EPUB | 68 pp | Yes | 11.4 MB → 1.1 MB | Complete |
| 3 | `Feynman_Lectures_Vol1_scan.pdf` | EPUB | 560 pp | Yes | 87.3 MB → 14.2 MB | Complete |
| 4 | `Dune_Frank_Herbert_1965.pdf` | Mobi | 896 pp | No | 6.8 MB → 2.3 MB | Complete |
| 5 | `My_Research_Notes_handwritten.pdf` | EPUB | 24 pp | Yes | 9.1 MB → 3.7 MB | **Processing…** |

Entry #5 renders as actively converting — animated progress bar, amber accent — to show the tool mid-work.

---

## 6. TONE

- **Warm** — amber and parchment, not cold blues or sterile grays
- **Focused** — minimal chrome, the conversion is the whole product
- **Trustworthy** — honest file size deltas, no dark patterns
- **Bookish** — serif touches, paper-tone palette; feels like a tool for readers, by readers
- **Unhurried** — generous whitespace, no aggressive pop-ups
- **Capable** — OCR mode, page count, compression ratio visible but secondary; power implied, not shouted
