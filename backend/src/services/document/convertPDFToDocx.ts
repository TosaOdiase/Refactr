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


/*
// Fixed version with proper TypeScript types
import fs from 'fs';
import path from 'path';
import { Document, Packer, Paragraph, TextRun } from 'docx';

// Import pdf-parse with proper typing
const pdf = require('pdf-parse');

// Type definitions for pdf-parse
interface PDFData {
    numpages: number;
    numrender: number;
    info: any;
    metadata: any;
    text: string;
    version: string;
}


export async function convertPDFToDocx(pdfPath: string): Promise<string> {
    const { dir, name } = path.parse(pdfPath);
    const outputPath = path.join(dir, `${name}.docx`);
    
    try {
        // Read PDF file
        const dataBuffer = fs.readFileSync(pdfPath);
        
        // Extract text from PDF
        const pdfData: PDFData = await pdf(dataBuffer);
        const text = pdfData.text;
        
        if (!text.trim()) {
            throw new Error('No text content found in PDF');
        }
        
        console.log(`Extracted ${text.length} characters from PDF`);
        console.log(`Number of pages: ${pdfData.numpages}`);
        
        // Split text into lines and create paragraphs
        const lines = text.split('\n');
        const paragraphs = lines.map((line: string) => 
            new Paragraph({
                children: [new TextRun(line.trim() || ' ')], // Use space for empty lines
            })
        );
        
        // Create DOCX document
        const doc = new Document({
            sections: [{
                properties: {},
                children: paragraphs,
            }],
        });
        
        // Generate DOCX buffer
        const buffer = await Packer.toBuffer(doc);
        
        // Write to file
        fs.writeFileSync(outputPath, buffer);
        
        console.log(`Successfully created DOCX: ${outputPath}`);
        return outputPath;
        
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        throw new Error(`PDF to DOCX conversion failed: ${errorMessage}`);
    }
}
*/