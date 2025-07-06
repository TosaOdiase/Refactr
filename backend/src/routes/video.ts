import express from 'express';
import upload from '../middleware/upload';
import { convertVideo } from '../controllers/videoController';

// Create a new router instance for video-related routes
const router = express.Router();

router.post('/convert', upload, convertVideo);

export default router;