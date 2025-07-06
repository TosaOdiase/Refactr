import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import { AllowedAudioFormat } from '../../utils/constants';

/**
 * Extracts audio from a video file and outputs it in the given audio format.
 * @param inputPath - Full path to the input video file.
 * @param format - Desired audio format (e.g. mp3, wav).
 * @returns Path to the converted audio file.
 */
export function convertVideoToAudio(inputPath: string, format: AllowedAudioFormat): Promise<string> {
  const { dir, name } = path.parse(inputPath);
  const outputPath = path.join(dir, `${name}_converted.${format}`);

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .noVideo()
      .audioCodec('libmp3lame') // mp3 is default; others switch as needed
      .toFormat(format)
      .on('end', () => {
        console.log(`✅ Video to audio conversion successful: ${inputPath} → ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', err => reject(new Error(`FFmpeg video-to-audio failed: ${err.message}`)))
      .save(outputPath);
  });
}
