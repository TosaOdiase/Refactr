// controllers/videoController.ts

import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { convertVideoToVideo } from '../services/video/convertVideoToVideo';
import { convertAudioToVideo } from '../services/video/convertAudioToVideo';
import { cleanupTemp } from '../utils/cleanUpTemp';
import { AllowedVideoFormat, ACCEPTED_VIDEO_FORMATS } from '../utils/constants';

/**
 * Express controller to handle file conversions *to* video formats.
 * Supports both audio-to-video and video-to-video conversion.
 */
export const convertVideo = async (req: Request, res: Response) => {
  const files = req.files as Express.Multer.File[];
  let formats = req.body.format;

  // Normalize formats into array
  if (!Array.isArray(formats)) formats = [formats];

  // Validate files and formats
  if (!formats || !files || formats.length !== files.length) {
    res.status(400).json({ error: 'Missing or mismatched formats/files' });
    return;
  }

  // Prepare cleanup list
  const cleanupPaths = files.map((f) => f.path);

  try {
    const convertedPaths = await Promise.all(
      files.map(async (file, idx) => {
        const format = formats[idx];

        if (!ACCEPTED_VIDEO_FORMATS.includes(format)) {
          throw new Error(`Unsupported video format: ${format}`);
        }

        let convertedPath: string;

        if (file.mimetype.startsWith('audio/')) {
          // Convert audio to video (e.g. mp3 → mp4)
          convertedPath = await convertAudioToVideo(file.path, format as AllowedVideoFormat);
        } else if (file.mimetype.startsWith('video/')) {
          // Convert video to video (e.g. mov → mp4)
          convertedPath = await convertVideoToVideo(file.path, format as AllowedVideoFormat);
        } else {
          throw new Error(`Unsupported input file type: ${file.mimetype}`);
        }

        cleanupPaths.push(convertedPath);
        return convertedPath;
      })
    );

    // Send only the first converted result (extendable later for bulk)
    const resultPath = convertedPaths[0];
    const buffer = fs.readFileSync(resultPath);
    const filename = path.basename(resultPath);

    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', 'video/' + path.extname(resultPath).replace('.', ''));
    res.send(buffer);

    // Log success
    console.log(`Successfully converted and sent file: ${filename}`);
  } catch (error: any) {
    console.error('Error converting to video:', error);
    res.status(500).json({ error: error.message || 'Video conversion failed' });
  } finally {
    cleanupTemp(cleanupPaths);
  }
};
