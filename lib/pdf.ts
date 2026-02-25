// @ts-expect-error -- pdf-parse has no type declarations
import pdfParse from "pdf-parse";

export async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  const result = await pdfParse(buffer);
  return result.text.slice(0, 8000);
}

