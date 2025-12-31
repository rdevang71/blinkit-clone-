const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const connectDB = require('./config/db');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log('Backend running on', PORT));
}).catch(err => {
  console.error('MongoDB connection failed:', err.message);
  console.log('Make sure MongoDB is running on your machine or cloud');
  process.exit(1);
});
