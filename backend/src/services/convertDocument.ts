import {Buffer} from 'buffer';
import libre from 'libreoffice-convert';
// Document conversion logic
export async function convertDocumentBackend(file: Buffer, format: 'pdf' | 'docx' | 'txt' | 'rtf' | 'odt') {
  return new Promise((resolve, reject) => {
    // libreoffice-convert expects the format as a file extension (e.g., 'pdf')
    libre.convert(file, format, undefined, (err, done) => {
      if (err) {
        return reject(new Error('Document conversion failed: ' + err.message));
      }
      resolve(done as Buffer);
    });
  });
}