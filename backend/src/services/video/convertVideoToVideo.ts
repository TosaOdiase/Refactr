import path from 'path';
import ffmpeg from 'fluent-ffmpeg';
import { AllowedVideoFormat } from '../../utils/constants';

/**
 * Converts a video file to another format using FFmpeg.
 *
 * @param inputPath - Path to the input video file.
 * @param outputFormat - Desired output format (e.g., 'mp4', 'mkv').
 * @returns Path to the converted video file.
 */
export function convertVideoToVideo(
  inputPath: string,
  outputFormat: AllowedVideoFormat
): Promise<string> {
  const { dir, name } = path.parse(inputPath);
  const outputPath = path.join(dir, `${name}_converted.${outputFormat}`);

  // Map formats to supported video codecs
  const codecMap: Record<AllowedVideoFormat, string> = {
    mp4: 'libx264',
    avi: 'mpeg4',
    mov: 'libx264',
    webm: 'libvpx',
  };

  const codec = codecMap[outputFormat];

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .videoCodec(codec)
      .toFormat(outputFormat)
      .on('error', (err) => {
        console.error('❌ FFmpeg error:', err.message);
        reject(new Error(`Video conversion failed: ${err.message}`));
      })
      .on('end', () => {
        console.log(`✅ Video converted to ${outputFormat}: ${outputPath}`);
        resolve(outputPath);
      })
      .save(outputPath);
  });
}
