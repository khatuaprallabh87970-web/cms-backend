// routes/content.js
const express = require('express');
const router = express.Router();
const { readDb, writeDb } = require('../db');
const authRequired = require('../authMiddleware');

// helper to generate id
function newId() {
  return Date.now();
}

// ===== ABOUT =====

// public GET
router.get('/about', (req, res) => {
  const db = readDb();
  res.json(db.about);
});

// admin update
router.put('/about', authRequired, (req, res) => {
  const db = readDb();
  const { name, title, description } = req.body;

  db.about = {
    id: 1,
    name: name || db.about.name,
    title: title || db.about.title,
    description: description || db.about.description
  };

  writeDb(db);
  res.json(db.about);
});

// generic CRUD function factory
function makeCrudRoutes(pathName, keyName) {
  // list
  router.get(`/${pathName}`, (req, res) => {
    const db = readDb();
    res.json(db[keyName]);
  });

  // create
  router.post(`/${pathName}`, authRequired, (req, res) => {
    const db = readDb();
    const item = { id: newId(), ...req.body };
    db[keyName].push(item);
    writeDb(db);
    res.json(item);
  });

  // read single
  router.get(`/${pathName}/:id`, (req, res) => {
    const db = readDb();
    const id = Number(req.params.id);
    const item = db[keyName].find(i => i.id === id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  });

  // update
  router.put(`/${pathName}/:id`, authRequired, (req, res) => {
    const db = readDb();
    const id = Number(req.params.id);
    const item = db[keyName].find(i => i.id === id);
    if (!item) return res.status(404).json({ message: 'Not found' });

    Object.assign(item, req.body);
    writeDb(db);
    res.json(item);
  });

  // delete
  router.delete(`/${pathName}/:id`, authRequired, (req, res) => {
    const db = readDb();
    const id = Number(req.params.id);
    db[keyName] = db[keyName].filter(i => i.id !== id);
    writeDb(db);
    res.json({ message: 'Deleted' });
  });
}

// create CRUD for all the collections
makeCrudRoutes('skills', 'skills');
makeCrudRoutes('projects', 'projects');
makeCrudRoutes('blogs', 'blogs');
makeCrudRoutes('experience', 'experience');
makeCrudRoutes('testimonials', 'testimonials');
makeCrudRoutes('services', 'services');

module.exports = router;
