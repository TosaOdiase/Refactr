import express from 'express';
import upload from '../middleware/upload';
import { convertAudio } from '../controllers/audioController';

// Create a new router instance for audio-related routes
const router = express.Router();

router.post('/convert', upload, convertAudio);

export default router;