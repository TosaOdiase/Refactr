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

  // Dynamically select audio codec based on format
  const codecMap: Record<AllowedAudioFormat, string> = {
    mp3: 'libmp3lame',
    wav: 'pcm_s16le',
    ogg: 'libvorbis',
    flac: 'flac',
  };

  const codec = codecMap[format];

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .noVideo()
      .audioCodec(codec)
      .toFormat(format)
      .on('end', () => {
        console.log(`✅ Extracted audio (${format}): ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', err => {
        console.error('❌ FFmpeg error:', err.message);
        reject(new Error(`FFmpeg video-to-audio failed: ${err.message}`));
      })
      .save(outputPath);
  });
}
