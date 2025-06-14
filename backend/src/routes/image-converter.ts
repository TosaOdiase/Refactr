import express, { Request, Response } from 'express';
import multer from 'multer';
import { convertImageBackend } from '../services/convertImage';


const router = express.Router();
const upload = multer();

const allowedFormats = ['jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff']; // svg is input only

// Route handler for image conversion
export async function imageConverterRouter(req: Request, res: Response) {
  try {
    if (!req.file || !req.body.format) {
      return res.status(400).json({ error: "Image file and format are required." });
    }

    const fileBuffer = req.file.buffer;
    const format = req.body.format as typeof allowedFormats[number];

    // Validate the format
    if (!allowedFormats.includes(format)) {
      return res.status(400).json({ error: `Invalid format. Use one of: ${allowedFormats.join(', ')}` });
    }

    const convertedBuffer = await convertImageBackend(fileBuffer, format);

    // Set appropriate content type based on the format
    res.set('Content-Type', `image/${format === 'jpeg' ? 'jpeg' : format}`);
    res.send(convertedBuffer);
  } catch (error) {
    console.error('Image conversion error:', error);
    res.status(500).json({ error: (error as Error).message });
  }
}

router.post('/convert-image', upload.single('image'), imageConverterRouter);

export default router;


