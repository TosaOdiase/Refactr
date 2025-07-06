import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import { AllowedAudioFormat } from '../../utils/constants';

/**
 * Converts an audio file to another format using FFmpeg.
 * @param inputPath - Path to the original audio file
 * @param format - Desired output format
 * @returns - Path to the converted audio file
 */
export function convertAudioToAudio(inputPath: string, format: AllowedAudioFormat): Promise<string> {
  const { dir, name } = path.parse(inputPath);
  const outputPath = path.join(dir, `${name}_converted.${format}`);

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .toFormat(format)
      .on('end', () => {
        console.log(`✅ Audio converted: ${inputPath} → ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', (err) => reject(new Error(`FFmpeg audio conversion failed: ${err.message}`)))
      .save(outputPath);
  });
}
