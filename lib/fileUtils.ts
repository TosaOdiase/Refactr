import fs from 'fs/promises';
import path from 'path';

// fileUtils: Utility functions for file handling (cleanup, ZIP creation) in Refactr backend. Implement file deletion and ZIP logic here.

export async function cleanupTempFiles(files: string[]) {
  // Placeholder: delete files from temp storage
  for (const file of files) {
    try { await fs.unlink(file); } catch {}
  }
}

export async function createZip(files: string[], outputPath: string) {
  // Placeholder: implement ZIP creation with archiver
  return outputPath;
} 