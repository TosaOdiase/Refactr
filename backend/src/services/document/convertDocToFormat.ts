import path from 'path';
import fs from 'fs/promises';
import libre from 'libreoffice-convert';
import { AllowedDocFormat } from '../../utils/constants';

/**
 * Converts a document to a specified format using libreoffice-convert.
 * @param {string} inputPath - The path to the input document file.
 * @param {AllowedDocFormat} outputFormat - The desired output document format.
 * @returns {Promise<string>} - The path to the converted document file.
 */

export async function convertDocToFormat(inputPath: string, outputFormat: AllowedDocFormat): Promise<string> {
    const { dir, name } = path.parse(inputPath);
    const outputPath = path.join(dir, `${name}_converted.${outputFormat}`);

    const docBuffer = await fs.readFile(inputPath);

    const convertedBuffer = await new Promise<Buffer>((resolve, reject) => {
        libre.convert(docBuffer, outputFormat, undefined, (err, done) => {
            if (err) {
                return reject(new Error('Document conversion failed: ' + err.message));
            }
            resolve(done as Buffer);
        });
    });

    await fs.writeFile(outputPath, convertedBuffer);
    console.log(`Converted document to ${outputFormat} format: ${outputPath}`);

    return outputPath;
}