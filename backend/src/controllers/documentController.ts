import { Request, Response } from "express";
import { convertDocToFormat } from "../services/document/convertDocToFormat";
import { convertPDFToDocx } from "../services/document/convertPDFToDocx"; // <-- import your PDF to DOCX function
import { AllowedDocFormat, ACCEPTED_DOC_FORMATS } from "../utils/constants";
import { convertPDFToPDF } from "../services/document/convertPDFToPDF";

/**
 * Converts uploaded documents to a specified format calling the document conversion service.
 * @param {Request} req - The request object containing the document files and desired format.
 * @param {Response} res - The response object to send back the converted documents or an error message.
 * @returns {Promise<void>} - A promise that resolves when the operation is complete.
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

        // Edge case: PDF to PDF
        if (file.mimetype === 'application/pdf' && format === 'pdf') {
          return convertPDFToPDF(file.path)
        }

        // Special handling for PDF to DOCX
        if (file.mimetype === 'application/pdf' && format === 'docx') {
          return convertPDFToDocx(file.path);
        }

        // All other conversions
        return convertDocToFormat(file.path, format as AllowedDocFormat);
      })
    );

    res.status(200).json({ convertedFiles: convertedPaths });
  } catch (error: any) {
    console.error('Error converting documents: ', error);
    res.status(400).json({ error: error.message || 'Failed to convert documents' });
  }
};
