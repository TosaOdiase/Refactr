import express from 'express';
import routes from './routes/index';
import cors from 'cors';
import { errorHandler} from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); // Enable CORS for all routes
app.use(express.json());
app.use('/api', routes); // Use the routes defined in the routes directory
app.use(errorHandler); // Use the error handler middleware if need be

app.get('/', (_req, res) => {
  res.send('Refactr backend is running!'); 
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});