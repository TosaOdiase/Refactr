import sharp from 'sharp';
import path from 'path';
import { AllowedImageFormat } from '../../utils/constants';

/**
 * Converts an image to a specified format using sharp.
 * @param {string} inputPath - The path to the input image file.
 * @param {AllowedImageFormat} outputFormat - The desired output image format.
 * @returns {Promise<string>} - The path to the converted image file.
 */
export async function convertImageToFormat(inputPath: string, outputFormat: AllowedImageFormat): Promise<string>{
    const { dir, name } = path.parse(inputPath); // Parse the input path to get directory and file name
    const outputPath = path.join(dir, `${name}_converted.${outputFormat}`);

    await sharp(inputPath).toFormat(outputFormat).toFile(outputPath); // Convert the image to the specified format and save it
    console.log(`Converted image to ${outputFormat} format: ${outputPath}`); //Debugging log to confirm conversion

    return outputPath; 
}