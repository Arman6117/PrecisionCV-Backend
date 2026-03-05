import express, { Application } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
// import authRoutes from './modules/auth/auth.routes';
// import { errorHandler } from './middlewares/errorHandler';

const app: Application = express();

// 1. Global Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

// 2. Mount Feature Routes
// app.use('/api/auth', authRoutes);
// Later you will add: app.use('/api/resumes', resumeRoutes);

// 3. Global Error Handler (Must be last)
// app.use(errorHandler);

export default app;