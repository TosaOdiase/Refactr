import express from 'express';
import upload from '../middleware/upload';
import { convertImage } from '../controllers/imageController';

// Create a new router instance for image-related routes
const router = express.Router();

router.post('/convert', upload, convertImage);

export default router;