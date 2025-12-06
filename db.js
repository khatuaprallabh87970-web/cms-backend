// db.js
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

function initDb() {
  if (!fs.existsSync(DB_FILE)) {
    const bcrypt = require('bcryptjs');
    const hashed = bcrypt.hashSync(process.env.ADMIN_DEFAULT_PASSWORD || 'admin123', 10);

    const initialData = {
      users: [
        {
          id: 1,
          username: 'admin',
          password: hashed
        }
      ],
      about: {
        id: 1,
        name: 'Your Name',
        title: 'Developer',
        description: 'This is my portfolio website built with my own CMS.'
      },
      skills: [],
      projects: [],
      blogs: [],
      experience: [],
      testimonials: [],
      services: [],
      messages: [],
      media: []
    };

    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
}

function readDb() {
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = {
  initDb,
  readDb,
  writeDb
};
