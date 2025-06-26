import express from 'express';
import upload from '../middleware/upload';
import { convertDocument } from '../controllers/documentController'

// Create a new router instance for document-related routes
const router = express.Router();

router.post('/convert', upload, convertDocument);

export default router;
