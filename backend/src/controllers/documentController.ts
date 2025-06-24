import { Request, Response } from "express";
import fs from 'fs';
import path from 'path';
import { convertDocToFormat } from "../services/document/convertDocToFormat";
import { convertPdfToDocx } from "../services/document/convertPdfToDocx";
import { convertImageToPdf } from "../services/document/convertImageToPdf";
import { AllowedDocFormat, ACCEPTED_DOC_FORMATS } from "../utils/constants";

/**
 * Converts uploaded documents to a specified format calling the document conversion service.
 */
export const convertDocument = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  // Ensure formats is an array
  if (!Array.isArray(formats)) {
    formats = [formats];
  }

  // Validate that formats and files are provided and match in length
  if (!formats || !files || files.length === 0 || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];

        // Validate the file format
        if (!ACCEPTED_DOC_FORMATS.includes(format)) {
          throw new Error(`Unsupported format: ${format}`);
        }

        // Special handling for PDF to DOCX
        if (file.mimetype === 'application/pdf' && format === 'docx') {
          return await convertPdfToDocx(file.path);
        }

        //Change where the converted files are saved
        // Special handling for image to PDF
        if (file.mimetype.startsWith('image/') && format === 'pdf') {
          // Set output PDF path (e.g., in a 'document' folder)
          const outputDir = path.resolve(__dirname, '../../../document');
          if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
          }
          const { name } = path.parse(file.originalname || file.filename);
          const outputPdf = path.join(outputDir, `${name}.pdf`);

          return await convertImageToPdf(file.path, outputPdf);
        }

        // All other conversions
        return await convertDocToFormat(file.path, format as AllowedDocFormat);
      })
    );

    res.status(200).json({ convertedFiles: convertedPaths });
  } catch (error: any) {
    console.error('Error converting documents: ', error);
    res.status(400).json({ error: error.message || 'Failed to convert documents' });
  }
};
