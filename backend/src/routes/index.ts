import express from 'express';
import imageConverterRouter from './image-converter';

const app = express();

app.use(express.json());
app.use('/api', imageConverterRouter);

export default app;