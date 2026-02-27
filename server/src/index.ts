import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tagRoutes from './routes/tags';
import accountRoutes from './routes/accounts';
import categoryRoutes from './routes/categories';
import transactionRoutes from './routes/transactions';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Tags routes
app.use('/api/tags', tagRoutes);

// Accounts routes
app.use('/api/accounts', accountRoutes);

// Categories routes
app.use('/api/categories', categoryRoutes);

// Transactions routes
app.use('/api/transactions', transactionRoutes);

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
