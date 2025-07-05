import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { convertDocToFormat } from "../services/document/convertDocToFormat";
import { convertPdfToDocx } from "../services/document/convertPDFToDocx";
import { convertImageToPdf } from "../services/document/convertImageToPdf";
import { cleanupTemp } from "../utils/cleanUpTemp";
import { AllowedDocFormat, ACCEPTED_DOC_FORMATS } from "../utils/constants";

export const convertDocument = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  if (!Array.isArray(formats)) formats = [formats];
  if (!formats || !files || files.length === 0 || formats.length !== files.length) {
    res.status(400).json({ error: "Missing or mismatched formats/files" });
    return;
  }

  const cleanupPaths: string[] = [...files.map(f => f.path)];

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];
        if (!ACCEPTED_DOC_FORMATS.includes(format)) {
          throw new Error(`Unsupported format: ${format}`);
        }

        let convertedPath: string;

        if (file.mimetype === "application/pdf") {
          if (format === "docx") {
            convertedPath = await convertPdfToDocx(file.path);
          } else {
            // Step 1: Convert PDF → DOCX (with OCR fallback)
            const docxPath = await convertPdfToDocx(file.path);
            cleanupPaths.push(docxPath); // also delete this later

            // Step 2: Convert DOCX → rtf/odt/txt
            convertedPath = await convertDocToFormat(docxPath, format as AllowedDocFormat);
          }
        } else if (file.mimetype.startsWith("image/") && format === "pdf") {
          convertedPath = await convertImageToPdf(file.path);
        } else {
          convertedPath = await convertDocToFormat(file.path, format as AllowedDocFormat);
        }

        cleanupPaths.push(convertedPath);
        return convertedPath;
      })
    );

    const filePath = convertedPaths.flat()[0];
    const filename = path.basename(filePath);
    const buffer = fs.readFileSync(filePath);

    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Content-Type", "application/octet-stream");
    res.send(buffer);
  } catch (error: any) {
    console.error("Error converting documents: ", error);
    res.status(400).json({ error: error.message || "Failed to convert documents" });
  } finally {
    cleanupTemp(cleanupPaths);
  }
};
