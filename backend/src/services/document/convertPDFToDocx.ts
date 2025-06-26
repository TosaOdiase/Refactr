import fs from 'fs';
import path from 'path';
import { Document, Packer, Paragraph, TextRun } from 'docx';

const pdf = require('pdf-parse'); // Import pdf-parse

/**
 * Converts a PDF file to a DOCX file by extracting its text content.
 * @param pdfPath - Path to the input PDF file.
 * @returns Path to the generated DOCX file.
 */
export async function convertPdfToDocx(pdfPath: string): Promise<string> {
    // Validate input file exists
    if (!fs.existsSync(pdfPath)) {
        throw new Error(`PDF file not found: ${pdfPath}`);
    }

    // Output DOCX will be saved in the same directory as the PDF
    const { dir, name } = path.parse(pdfPath);
    const outputPath = path.join(dir, `${name}.docx`);

    try {
        // Read and parse the PDF
        const dataBuffer = await fs.promises.readFile(pdfPath);
        const pdfData = await pdf(dataBuffer);

        // Check for text content
        if (!pdfData.text.trim()) throw new Error('No text content found in PDF');

        // Convert each line of text to a DOCX paragraph, preserving meaningful empty lines
        const paragraphs = pdfData.text.split('\n').map((line: string) => {
            const trimmedLine = line.trim();
            return new Paragraph({ 
                children: [new TextRun(trimmedLine || ' ')] 
            });
        });

        // Create and write the DOCX file
        const doc = new Document({ sections: [{ children: paragraphs }] });
        const buffer = await Packer.toBuffer(doc);
        await fs.promises.writeFile(outputPath, buffer);

        return outputPath;
    } catch (error) {
        throw new Error(
            `PDF to DOCX conversion failed: ${error instanceof Error ? error.message : String(error)}`
        );
    }
}
