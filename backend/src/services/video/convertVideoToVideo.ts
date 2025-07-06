// services/video/convertVideoToVideo.ts

import path from 'path';
import fs from 'fs';
import ffmpeg from 'fluent-ffmpeg';
import { AllowedVideoFormat } from '../../utils/constants';

/**
 * Converts a video file to another format using FFmpeg.
 *
 * @param inputPath - The absolute path to the input video file.
 * @param outputFormat - The desired output format (e.g., 'mp4', 'avi', 'webm').
 * @returns A Promise that resolves with the path to the converted video file.
 */
export async function convertVideoToVideo(
  inputPath: string,
  outputFormat: AllowedVideoFormat
): Promise<string> {
  // Parse the input file to extract its directory and name
  const { dir, name } = path.parse(inputPath);

  // Build the output file path using the new format
  const outputPath = path.join(dir, `${name}_converted.${outputFormat}`);

  // Wrap FFmpeg operation in a Promise to make it awaitable
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .toFormat(outputFormat) // Set the target format
      .on('error', (err) => {
        // If FFmpeg fails, reject the promise with an error
        console.error('❌ FFmpeg error:', err);
        reject(new Error(`Video conversion failed: ${err.message}`));
      })
      .on('end', () => {
        // On success, resolve the promise with the output path
        console.log(`✅ Video converted to ${outputFormat}: ${outputPath}`);
        resolve(outputPath);
      })
      .save(outputPath); // Start processing and save to the output path
  });
}
