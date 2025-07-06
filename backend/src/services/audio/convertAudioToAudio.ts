import ffmpeg from 'fluent-ffmpeg';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';
import path from 'path';
import { AllowedAudioFormat } from '../../utils/constants';

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

export function convertAudioToAudio(inputPath: string, format: AllowedAudioFormat): Promise<string> {
  const { dir, name } = path.parse(inputPath);
  const outputPath = path.join(dir, `${name}_converted.${format}`);

  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .toFormat(format)
      .on('start', command => console.log('FFmpeg command:', command))
      .on('end', () => {
        console.log(`✅ Audio converted: ${inputPath} → ${outputPath}`);
        resolve(outputPath);
      })
      .on('error', (err) => {
        console.error('❌ FFmpeg error:', err);
        reject(new Error(`FFmpeg audio conversion failed: ${err.message}`));
      })
      .save(outputPath);
  });
}
