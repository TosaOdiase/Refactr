import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import sharp from 'sharp';
import path from 'path';

/**
 * Converts an image to PDF and saves it in the temp folder with the same base name.
 * @param imagePath Path to the input image file.
 * @returns The output PDF file path.
 */
export async function convertImageToPdf(imagePath: string): Promise<string> {
  try {
    // Validate input file exists
    if (!fs.existsSync(imagePath)) {
      throw new Error(`Input image file does not exist: ${imagePath}`);
    }

    // Use the temp folder for output
    const tempDir = path.resolve(__dirname, '../../../temp');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    const { name } = path.parse(imagePath);
    const outputPdf = path.join(tempDir, `${name}.pdf`);

    // Create a new PDF document
    // Use pdf-lib to create a PDF document and embed the image
    const pdfDoc = await PDFDocument.create();
    let imageBytes: Buffer;
    let ext = path.extname(imagePath).toLowerCase().replace('.', '');

    // Handle different image formats
    if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
      imageBytes = fs.readFileSync(imagePath);
    } else {
      // Convert unsupported formats to PNG first
      console.log(`Converting ${ext} to PNG for PDF embedding`);
      imageBytes = await convertImageToPng(imagePath);
      ext = 'png';
    }

    // Embed image based on format
    let image;
    try {
      if (ext === 'png') {
        image = await pdfDoc.embedPng(imageBytes);
      } else if (ext === 'jpg' || ext === 'jpeg') {
        image = await pdfDoc.embedJpg(imageBytes);
      } else {
        throw new Error(`Unsupported image format after conversion: ${ext}`);
      }
    } catch (embedError) {
      // If embedding fails, try converting to PNG and embedding again
      console.log(`Failed to embed ${ext}, converting to PNG...`);
      const pngBytes = await sharp(imageBytes).png().toBuffer();
      image = await pdfDoc.embedPng(pngBytes);
    }

    // Create page with image dimensions, but add some size limits
    const maxWidth = 612; // 8.5 inches at 72 DPI (standard letter width)
    const maxHeight = 792; // 11 inches at 72 DPI (standard letter height)
    let { width, height } = image;

    // Scale down if image is too large
    if (width > maxWidth || height > maxHeight) {
      const widthRatio = maxWidth / width;
      const heightRatio = maxHeight / height;
      const scaleFactor = Math.min(widthRatio, heightRatio);
      width = width * scaleFactor;
      height = height * scaleFactor;
    }

    const page = pdfDoc.addPage([width, height]);
    page.drawImage(image, { x: 0, y: 0, width, height });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPdf, pdfBytes);
    console.log(`Successfully converted ${imagePath} to ${outputPdf}`);
    return outputPdf;

  } catch (error) {
    throw new Error(`Failed to convert image to PDF: ${error}`);
  }
}

/**
 * Converts an image to PNG format.
 * @param inputPath Path to the input image file.
 * @returns A promise that resolves to the PNG image buffer.
 */
export async function convertImageToPng(inputPath: string): Promise<Buffer> {
  try {
    return await sharp(inputPath).png().toBuffer();
  } catch (error) {
    throw new Error(`Failed to convert image to PNG: ${error}`);
  }
}

// /**
//  * Convert multiple images to a single PDF
//  * @param imagePaths Array of image file paths
//  * @param outputPdf Output PDF file path
//  */
// export async function convertImagesToPdf(imagePaths: string[], outputPdf: string): Promise<void> {
//   try {
//     // Ensure output directory exists
//     const outputDir = path.dirname(outputPdf);
//     if (!fs.existsSync(outputDir)) {
//       fs.mkdirSync(outputDir, { recursive: true });
//     }

//     const pdfDoc = await PDFDocument.create();
//     const maxWidth = 612;
//     const maxHeight = 792;

//     for (const imagePath of imagePaths) {
//       if (!fs.existsSync(imagePath)) {
//         console.warn(`Skipping non-existent file: ${imagePath}`);
//         continue;
//       }

//       let imageBytes: Buffer;
//       let ext = path.extname(imagePath).toLowerCase().replace('.', '');

//       // Handle different image formats
//       if (ext === 'png' || ext === 'jpg' || ext === 'jpeg') {
//         imageBytes = fs.readFileSync(imagePath);
//       } else {
//         imageBytes = await convertImageToPng(imagePath);
//         ext = 'png';
//       }

//       // Embed image
//       let image;
//       try {
//         if (ext === 'png') {
//           image = await pdfDoc.embedPng(imageBytes);
//         } else {
//           image = await pdfDoc.embedJpg(imageBytes);
//         }
//       } catch (embedError) {
//         const pngBytes = await sharp(imageBytes).png().toBuffer();
//         image = await pdfDoc.embedPng(pngBytes);
//       }

//       // Scale image if needed
//       let { width, height } = image;
//       if (width > maxWidth || height > maxHeight) {
//         const widthRatio = maxWidth / width;
//         const heightRatio = maxHeight / height;
//         const scaleFactor = Math.min(widthRatio, heightRatio);
        
//         width = width * scaleFactor;
//         height = height * scaleFactor;
//       }

//       const page = pdfDoc.addPage([width, height]);
//       page.drawImage(image, { x: 0, y: 0, width, height });
//     }

//     const pdfBytes = await pdfDoc.save();
//     fs.writeFileSync(outputPdf, pdfBytes);
    
//     console.log(`Successfully converted ${imagePaths.length} images to ${outputPdf}`);
    
//   } catch (error) {
//     throw new Error(`Failed to convert images to PDF: ${error}`);
//   }
// }
