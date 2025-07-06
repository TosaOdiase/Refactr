import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { convertAudioToAudio } from '../services/audio/convertAudioToAudio';
import { convertVideoToAudio } from '../services/audio/convertVideoToAudio';
import { cleanupTemp } from '../utils/cleanUpTemp';
import { AllowedAudioFormat, ACCEPTED_AUDIO_FORMATS } from '../utils/constants';

/**
 * Handles conversion of uploaded files *to* audio formats.
 * Supports both audio-to-audio and video-to-audio using FFmpeg.
 */
export const convertAudio = async (req: Request, res: Response) => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  // Normalize format input
  if (!Array.isArray(formats)) formats = [formats];

  // Validate inputs
  if (!formats || !files || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  const cleanupPaths: string[] = [...files.map(f => f.path)];

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];

        // Validate target format
        if (!ACCEPTED_AUDIO_FORMATS.includes(format)) {
          throw new Error(`Unsupported audio format: ${format}`);
        }

        // Convert based on input type (video → audio or audio → audio)
        const convertedPath = file.mimetype.startsWith('video/')
          ? await convertVideoToAudio(file.path, format as AllowedAudioFormat)
          : await convertAudioToAudio(file.path, format as AllowedAudioFormat);

        cleanupPaths.push(convertedPath);
        return convertedPath;
      })
    );

    // Send only the first result for now
    const resultPath = convertedPaths[0];
    const filename = path.basename(resultPath);
    const buffer = fs.readFileSync(resultPath);

    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', `audio/${path.extname(resultPath).slice(1)}`);
    res.send(buffer);

    // Log success
    console.log(`✅ Successfully converted and sent audio file: ${filename}`);
  } catch (error: any) {
    console.error('❌ Error converting to audio:', error);
    res.status(500).json({ error: error.message || 'Failed to convert to audio' });
  } finally {
    cleanupTemp(cleanupPaths);
  }
};
