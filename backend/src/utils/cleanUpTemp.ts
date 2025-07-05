// utils/cleanup.ts
import fs from 'fs';
import path from 'path';

export function cleanupTemp(paths: string[]) {
  for (const p of paths) {
    if (fs.existsSync(p)) {
      try {
        const stat = fs.statSync(p);
        if (stat.isDirectory()) {
          fs.rmSync(p, { recursive: true, force: true }); // replaces deprecated rmdir
        } else {
          fs.unlinkSync(p);
        }
      } catch (err) {
        console.warn(`Failed to delete temp path: ${p}`, err);
      }
    }
  }
}
