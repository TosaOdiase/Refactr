import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import sharp from 'sharp';

// Assume you have this function available
export async function convertImageToFormatBuffer(inputPath: string, outputFormat: 'png' | 'jpeg'): Promise<Buffer> {
  return sharp(inputPath)[outputFormat]().toBuffer();
}

async function imageToPdf(imagePath: string, outputPdf: string) {
  const pdfDoc = await PDFDocument.create();

  let imageBytes: Buffer;
  let ext = imagePath.split('.').pop()?.toLowerCase();

  if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
    imageBytes = fs.readFileSync(imagePath);
  } else {
    // Convert to PNG using your function
    const converted = await convertImageToFormatBuffer(imagePath, 'png');
    imageBytes = Buffer.isBuffer(converted) ? converted : Buffer.from(converted, 'base64');
    ext = 'png';
  }

  let image;
  if (ext === 'png') {
    image = await pdfDoc.embedPng(imageBytes);
  } else {
    image = await pdfDoc.embedJpg(imageBytes);
  }

  const page = pdfDoc.addPage([image.width, image.height]);
  page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(outputPdf, pdfBytes);
}
