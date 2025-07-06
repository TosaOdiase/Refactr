import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import { AllowedVideoFormat } from '../../utils/constants';

/**
 * Converts an audio file into a video file with a static black screen.
 * @param inputPath - The audio file path.
 * @param format - The output video format (e.g. mp4).
 * @returns Path to the generated video file.
 */
export function convertAudioToVideo(inputPath: string, format: AllowedVideoFormat): Promise<string> {
  const { dir, name } = path.parse(inputPath);
  const outputPath = path.join(dir, `${name}_converted.${format}`);

  return new Promise((resolve, reject) => {
    ffmpeg()
      .input('color=c=black:s=1280x720') // 30s black background
      .inputFormat('lavfi')
      .input(inputPath)
      .audioCodec('aac')
      .videoCodec('libx264')
      .outputOptions('-shortest') // trims video to audio duration
      .on('end', () => {
        console.log(`✅ Audio to video conversion successful: ${inputPath} → ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', (err) => reject(new Error(`FFmpeg audio-to-video failed: ${err.message}`)))
      .save(outputPath);
  });
}
