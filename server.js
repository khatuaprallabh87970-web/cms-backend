// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { initDb } = require('./db');

dotenv.config();
initDb();

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');
const contactRoutes = require('./routes/contact');
const uploadRoutes = require('./routes/upload');

app.use('/auth', authRoutes);
app.use('/content', contentRoutes);
app.use('/contact', contactRoutes);
app.use('/upload', uploadRoutes);

// serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Backend running on port', PORT);
});
