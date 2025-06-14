import express, { Request, Response } from 'express';
import imageConverterRouter from './routes/image-converter'; 

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use('/api', imageConverterRouter); 

app.get('/', (_req: Request, res: Response) => {
  res.send('Hello from backend!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});