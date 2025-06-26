import { Request, Response } from "express";
import { convertImageToFormat } from "../services/image/convertImageToFormat";
import { convertPdfToImage } from "../services/image/convertPdfToImage";
import { AllowedImageFormat, ACCEPTED_IMAGE_FORMATS } from "../utils/constants";
import path from "path";

/**
 * Converts uploaded images to a specified format calling the image conversion service.
 * @param {Request} req - The request object containing the image files and desired format.
 * @param {Response} res - The response object to send back the converted images or an error message.
 * @returns {Promise<void>} - A promise that resolves when the operation is complete.
 */
export const convertImage = async (req: Request, res: Response): Promise<void> => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  if (!Array.isArray(formats)) {
    formats = [formats];
  }

  if (!formats || !files || files.length === 0 || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];

        if (!ACCEPTED_IMAGE_FORMATS.includes(format)) {
          throw new Error(`Unsupported format: ${format}`);
        }

        if (file.mimetype === "application/pdf") {
          // Change where the converted files are saved
          // Convert PDF to images (one per page)
          // Save images in a directory named after the original file
          const baseName = path.parse(file.originalname || file.filename).name;
          const outputDir = path.join(path.dirname(file.path), `${baseName}_images`);
          // Only allow 'png' or 'jpeg' for PDF conversion
          if (format !== "png" && format !== "jpeg") {
            throw new Error(`Unsupported PDF to image format: ${format}. Only 'png' and 'jpeg' are supported.`);
          }
          return await convertPdfToImage(file.path, outputDir, format as "png" | "jpeg");
        } 
        
        else if (file.mimetype.startsWith("image/")) {
          // Convert image to another image format
          return await convertImageToFormat(file.path, format as AllowedImageFormat);
        } 
        
        else {
          throw new Error(`Unsupported file type: ${file.mimetype}`);
        }
      })
    );

    res.status(200).json({ convertedFiles: convertedPaths.flat() });
  } catch (error: any) {
    console.error('Error converting images: ', error);
    res.status(400).json({ error: error.message || 'Failed to convert images' });
  }
};
