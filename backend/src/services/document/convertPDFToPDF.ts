import fs from 'fs/promises';
import path from 'path';

/**
 * Copies a PDF file to a new location with a specified name.
 * @param {string} inputPath - The path to the input PDF file.
 * @returns {Promise<string>} - The path to the copied PDF file.
 */
export async function convertPDFToPDF(inputPath: string): Promise<string> {
    const { dir, name } = path.parse(inputPath);
    const outputPath = path.join(dir, `${name}_copy.pdf`);
    await fs.copyFile(inputPath, outputPath);
    return outputPath;
}