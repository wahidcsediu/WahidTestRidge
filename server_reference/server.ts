// ---------------------------------------------------------
// NOTE: This code is for the Backend Server setup.
// It does not run in the browser. Copy this to your Node.js project.
// ---------------------------------------------------------

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes (you would create a routes file linking to controllers)
// import authRoutes from './routes/auth';
// import customerRoutes from './routes/customers';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ridgepark')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

// Routes Placeholder
// app.use('/api/auth', authRoutes);
// app.use('/api/customers', customerRoutes);

app.get('/', (req, res) => {
  res.send('Ridge Park CRM API Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});