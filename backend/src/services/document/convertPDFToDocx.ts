import fs from 'fs';
import path from 'path';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import { convertPdfToDocxTesseract } from './convertPdfToDocxTesseract';

const pdf = require('pdf-parse');

/**
 * Converts a PDF to DOCX using text extraction or OCR fallback if needed.
 */
export async function convertPdfToDocx(pdfPath: string): Promise<string> {
  if (!fs.existsSync(pdfPath)) {
    throw new Error(`PDF file not found: ${pdfPath}`);
  }

  const { dir, name } = path.parse(pdfPath);
  const outputPath = path.join(dir, `${name}.docx`);

  try {
    const dataBuffer = await fs.promises.readFile(pdfPath);
    const pdfData = await pdf(dataBuffer);

    // If there's no text, fallback to OCR
    if (!pdfData.text.trim()) {
      console.warn("⚠️ No text found in PDF. Falling back to OCR...");
      return await convertPdfToDocxTesseract(pdfPath);
    }

    const paragraphs = pdfData.text.split('\n').map((line: string) => {
      const trimmed = line.trim();
      return new Paragraph({ children: [new TextRun(trimmed || ' ')] });
    });

    const doc = new Document({ sections: [{ children: paragraphs }] });
    const buffer = await Packer.toBuffer(doc);
    await fs.promises.writeFile(outputPath, buffer);

    return outputPath;
  } catch (error: any) {
    console.error("❌ PDF to DOCX conversion failed:", error);
    throw new Error(error.message || "Unknown error during PDF to DOCX conversion");
  }
}
