// routes/upload.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { readDb, writeDb } = require('../db');
const authRequired = require('../authMiddleware');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + file.originalname.replace(/\s+/g, '_');
    cb(null, unique);
  }
});

const upload = multer({ storage });

router.post('/image', authRequired, upload.single('image'), (req, res) => {
  const db = readDb();
  const file = req.file;
  if (!file) return res.status(400).json({ message: 'No file uploaded' });

  const urlPath = `/uploads/${file.filename}`;
  const record = {
    id: Date.now(),
    filename: file.originalname,
    path: urlPath,
    createdAt: new Date().toISOString()
  };

  db.media.push(record);
  writeDb(db);

  res.json(record);
});

router.get('/media', (req, res) => {
  const db = readDb();
  res.json(db.media);
});

module.exports = router;
