import fs from 'fs';
import path from 'path';
import { fromPath } from 'pdf2pic';
import Tesseract from 'tesseract.js';
import { Document, Packer, Paragraph, TextRun } from 'docx';

/**
 * Converts a scanned/image-based PDF into a DOCX using OCR.
 */
export async function convertPdfToDocxTesseract(pdfPath: string): Promise<string> {
  const { dir, name } = path.parse(pdfPath);
  const outputDocxPath = path.join(dir, `${name}_ocr.docx`);
  const imageOutputDir = path.join(dir, `${name}_ocr_images`);

  if (!fs.existsSync(imageOutputDir)) {
    fs.mkdirSync(imageOutputDir, { recursive: true });
  }

  const converter = fromPath(pdfPath, {
    density: 150,
    savePath: imageOutputDir,
    format: "png",
    width: 1200,
    height: 1600,
    preserveAspectRatio: true,
  });

  try {
    const imageResponses = await converter.bulk(-1); // no options needed
    const images = imageResponses.map((res: any) => res.path);

    const paragraphs: Paragraph[] = [];

    for (const imagePath of images) {
      const result = await Tesseract.recognize(imagePath, "eng", {
        logger: m => console.log(`[OCR] ${m.status}: ${m.progress?.toFixed(2)}`),
      });

      const lines = result.data.text.split('\n');
      lines.forEach((line) => {
        paragraphs.push(new Paragraph({ children: [new TextRun(line.trim() || ' ')] }));
      });
    }

    const doc = new Document({ sections: [{ children: paragraphs }] });
    const buffer = await Packer.toBuffer(doc);
    await fs.promises.writeFile(outputDocxPath, buffer);

    // Optional: Clean up images
    await fs.promises.rm(imageOutputDir, { recursive: true, force: true });

    return outputDocxPath;
  } catch (err) {
    console.error("OCR conversion failed:", err);
    throw new Error("OCR-based PDF to DOCX failed");
  }
}
