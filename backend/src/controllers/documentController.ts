import { Request, Response } from "express";
import fs from 'fs';
import path from 'path';
import { convertDocToFormat } from "../services/document/convertDocToFormat";
import { convertPdfToDocx } from "../services/document/convertPdfToDocx";
import { convertImageToPdf } from "../services/document/convertImageToPdf";
import { AllowedDocFormat, ACCEPTED_DOC_FORMATS } from "../utils/constants";

export const convertDocument = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  if (!Array.isArray(formats)) formats = [formats];
  if (!formats || !files || files.length === 0 || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];
        if (!ACCEPTED_DOC_FORMATS.includes(format)) {
          throw new Error(`Unsupported format: ${format}`);
        }

        if (file.mimetype === 'application/pdf' && format === 'docx') {
          return await convertPdfToDocx(file.path);
        }

        if (file.mimetype.startsWith('image/') && format === 'pdf') {
          return await convertImageToPdf(file.path);
        }

        return await convertDocToFormat(file.path, format as AllowedDocFormat);
      })
    );

    const filePath = convertedPaths.flat()[0];
    const filename = path.basename(filePath);
    const buffer = fs.readFileSync(filePath);

    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.send(buffer);

    // Clean up temp files
    convertedPaths.flat().forEach(file => {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    });
    files.forEach(file => {
      if (fs.existsSync(file.path)) {
        fs.unlinkSync(file.path); // delete the original uploaded file
      }
    });

  } catch (error: any) {
    console.error('Error converting documents: ', error);
    res.status(400).json({ error: error.message || 'Failed to convert documents' });
  }
};
