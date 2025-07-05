// utils/zipFolder.ts
import archiver from 'archiver';
import fs from 'fs';
import path from 'path';

export const zipFolder = (folderPath: string, zipFilePath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipFilePath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => resolve());
    archive.on('error', err => reject(err));

    archive.pipe(output);
    archive.directory(folderPath, false); // false = don't include root folder
    archive.finalize();
  });
};
