import fs from 'fs';
import path from 'path';
import { fromPath } from 'pdf2pic';

/**
 * Converts a PDF file to images (one per page).
 * @param {string} pdfPath - The path to the PDF file.
 * @param {string} outputDir - The directory to save the images.
 * @param {string} format - The image format ('png' or 'jpeg').
 * @returns {Promise<string[]>} - Array of output image file paths.
 */
export async function convertPdfToImage(
  pdfPath: string,
  outputDir: string,
  format: 'png' | 'jpeg' = 'png'
): Promise<string[]> {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const options = {
    density: 150,
    saveFilename: path.parse(pdfPath).name,
    savePath: outputDir,
    format,
    width: 1024,
    height: 1024,
    preserveAspectRatio: true
  };

  const convert = fromPath(pdfPath, options);

  try {
    // Convert all pages using bulk conversion
    const results = await convert.bulk(-1, { responseType: "image" });
    
    // Extract file paths from results
    const outputFiles = results.map((result: any) => result.path);
    
    return outputFiles;
  } catch (error) {
    console.error('Error converting PDF to images:', error);
    throw error;
  }
}


