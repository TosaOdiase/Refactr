import express from 'express';
import imageRoutes from './image';
import documentRoutes from './document';

const router = express.Router();

router.use('/image', imageRoutes);
router.use('/document', documentRoutes);

export default router;