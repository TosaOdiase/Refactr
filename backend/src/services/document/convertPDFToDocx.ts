import path from 'path';

// COMPLETE FUNCTION IT IS NOT DONE YET
export async function convertPDFToDocx(pdfPath: string): Promise<string> {
    const { dir, name } = path.parse(pdfPath);
    const outputPath = path.join(dir, `${name}.docx`);

    return outputPath;
}
