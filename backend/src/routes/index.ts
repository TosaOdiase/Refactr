import express from 'express';
import imageRoutes from './image';
import documentRoutes from './document';
import audioRoutes from './audio';
import videoRoutes from './video';

const router = express.Router();

router.use('/image', imageRoutes);
router.use('/document', documentRoutes);
router.use('/audio', audioRoutes);
router.use('/video', videoRoutes);

export default router;