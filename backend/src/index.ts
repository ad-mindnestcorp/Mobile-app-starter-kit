import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import pushTokenRouter from './routes/push-token';

dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────────────────────────
// TODO: Add your API routes here
// Example:
// import itemsRouter from './routes/items';
// app.use('/api/items', itemsRouter);

app.use('/api/push-token', pushTokenRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler for API routes
app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
