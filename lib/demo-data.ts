export interface ConversionEntry {
  id: string;
  filename: string;
  outputFormat: "EPUB" | "Mobi";
  pages: number;
  ocrUsed: boolean;
  inputSize: string;
  outputSize: string;
  status: "complete" | "processing";
}

export const demoConversions: ConversionEntry[] = [
  {
    id: "1",
    filename: "Stoic_Meditations_Marcus_Aurelius.pdf",
    outputFormat: "EPUB",
    pages: 312,
    ocrUsed: false,
    inputSize: "4.2 MB",
    outputSize: "890 KB",
    status: "complete",
  },
  {
    id: "2",
    filename: "The_Art_of_War_Sun_Tzu_scan.pdf",
    outputFormat: "EPUB",
    pages: 68,
    ocrUsed: true,
    inputSize: "11.4 MB",
    outputSize: "1.1 MB",
    status: "complete",
  },
  {
    id: "3",
    filename: "Feynman_Lectures_Vol1_scan.pdf",
    outputFormat: "EPUB",
    pages: 560,
    ocrUsed: true,
    inputSize: "87.3 MB",
    outputSize: "14.2 MB",
    status: "complete",
  },
  {
    id: "4",
    filename: "Dune_Frank_Herbert_1965.pdf",
    outputFormat: "Mobi",
    pages: 896,
    ocrUsed: false,
    inputSize: "6.8 MB",
    outputSize: "2.3 MB",
    status: "complete",
  },
  {
    id: "5",
    filename: "My_Research_Notes_handwritten.pdf",
    outputFormat: "EPUB",
    pages: 24,
    ocrUsed: true,
    inputSize: "9.1 MB",
    outputSize: "3.7 MB",
    status: "processing",
  },
];
