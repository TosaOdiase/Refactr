import { Request, Response } from "express";
import { convertImageToFormat } from "../services/image/convertImageToFormat";
import { convertPdfToImage } from "../services/image/convertPdfToImage";
import { AllowedImageFormat, ACCEPTED_IMAGE_FORMATS } from "../utils/constants";
import path from "path";
import fs from "fs";
import { zipFolder } from "../utils/zipFolder";

export const convertImage = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  if (!Array.isArray(formats)) formats = [formats];
  if (!formats || !files || files.length === 0 || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  try {
    // Only process one file at a time (current logic)
    const file = files[0];
    const format = formats[0];

    if (!ACCEPTED_IMAGE_FORMATS.includes(format)) {
      res.status(400).json({ error: `Unsupported format: ${format}` });
      return;
    }

    // PDF → multi-image → ZIP
    if (file.mimetype === "application/pdf") {
      const baseName = path.parse(file.originalname || file.filename).name;
      const outputDir = path.join(path.dirname(file.path), `${baseName}_images`);

      if (format !== "png" && format !== "jpeg") {
        res.status(400).json({ error: `Unsupported PDF to image format: ${format}. Only 'png' and 'jpeg' are supported.` });
        return;
      }

      await convertPdfToImage(file.path, outputDir, format as "png" | "jpeg");

      const zipPath = path.join(path.dirname(outputDir), `${baseName}.zip`);
      await zipFolder(outputDir, zipPath);

      const buffer = fs.readFileSync(zipPath);
      const filename = `${baseName}.zip`;

      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Type', 'application/zip');
      res.send(buffer);

      // Clean up temp files
      [zipPath, file.path].forEach(tempFile => {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      });
      if (fs.existsSync(outputDir)) {
        fs.rmdirSync(outputDir, { recursive: true });
      }
      return;
    }

    // Image → image
    if (file.mimetype.startsWith("image/")) {
      const convertedPath = await convertImageToFormat(file.path, format as AllowedImageFormat);
      const buffer = fs.readFileSync(convertedPath);
      const filename = path.basename(convertedPath);

      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      // Set correct MIME type for the output format
      let mimeType = 'application/octet-stream';
      if (format === "jpeg" || format === "jpg") mimeType = "image/jpeg";
      if (format === "png") mimeType = "image/png";
      if (format === "webp") mimeType = "image/webp";
      if (format === "gif") mimeType = "image/gif";
      if (format === "tiff") mimeType = "image/tiff";
      res.setHeader('Content-Type', mimeType);

      res.send(buffer);

      // Clean up temp files
      [convertedPath, file.path].forEach(tempFile => {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      });
      return;
    }

    // Unsupported file type
    res.status(400).json({ error: `Unsupported file type: ${file.mimetype}` });
  } catch (error: any) {
    console.error('Error converting image:', error);
    res.status(500).json({ error: error.message || 'Failed to convert image' });
  }
};