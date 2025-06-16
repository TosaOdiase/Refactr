import { Request, Response } from "express";
import { convertImageToFormat } from "../services/image/convertImageToFormat";
import { AllowedImageFormat, ACCEPTED_IMAGE_FORMATS } from "../utils/constants";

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
      files.map((file, idx) => {
        const format = formats[idx];
        
        if (!ACCEPTED_IMAGE_FORMATS.includes(format)) {
          throw new Error(`Unsupported format: ${format}`);
        }
        return convertImageToFormat(file.path, format as AllowedImageFormat);
      })
    );

    res.status(200).json({ convertedFiles: convertedPaths });
  } catch (error: any) {
    console.error('Error converting images: ', error);
    res.status(400).json({ error: error.message || 'Failed to convert images' });
  }
};
