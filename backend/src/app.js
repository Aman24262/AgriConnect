import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: frontendUrl, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', message: 'AgriConnect API is running' });
});

export default app;
