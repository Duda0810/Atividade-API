import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import courseRoutes from './routes/courseRoutes';
import studentRoutes from './routes/studentRoutes';

const app = express();
app.use(express.json());

app.use('/courses', courseRoutes);
app.use('/students', studentRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

export default app;