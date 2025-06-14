import express, { Request, Response } from 'express';
import multer from 'multer';
import { convertDocumentBackend } from '../services/convertDocument';

const router = express.Router();
// Middleware to handle file uploads
const upload = multer();

const allowedFormats = ['pdf', 'docx', 'txt', 'rtf', 'odt']; // Add more formats as needed

// Route handler for document conversion
export async function handleDocumentConversion(req: Request, res: Response) {
  try {
    if (!req.file || !req.body.format){
      return res.status(400).json({ error: "Document file and format are required."});
    }

    const fileBuffer = req.file.buffer;
    const format = req.body.format;

    // Validate the format
    if (!allowedFormats.includes(format)){
      return res.status(400).json({ error: `Invalid format. Use one of: ${allowedFormats.join(', ')}` });
    }

    const typedFormat = format as 'pdf' | 'docx' | 'txt' | 'rtf' | 'odt';
    const convertedBuffer = await convertDocumentBackend(fileBuffer, typedFormat);

    res.set('Content-Type', `application/${format === 'docx' ? 'vnd.openxmlformats-officedocument.wordprocessingml.document' : format}`);
    res.send()

    // Set appropriate content type based on the format
    res.set('Content-Type', `application/${format}`);
    res.send(convertedBuffer);
  } catch (error) {
    console.error('Error during document conversion:', error);
    res.status(500).json({ error: 'An error occurred during document conversion.' });
  }
}

router.post('/convert-document', upload.single('document'), handleDocumentConversion);

export default router;