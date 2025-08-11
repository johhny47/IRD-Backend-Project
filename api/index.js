const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const serverless = require('serverless-http');
const path = require('path');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'https://assignment11-5d0f3.web.app'],
  credentials: true
}));

// Correct DB path relative to this file
const dbPath = path.join(__dirname, '..', 'dua_main.sqlite');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error('Could not connect to database', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Your routes (no /api prefix here)
app.get('/category', (req, res) => {
  db.all('SELECT * FROM category', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ category: rows });
  });
});

app.get('/subcategories/:category_id', (req, res) => {
  const categoryId = req.params.category_id;
  db.all('SELECT * FROM sub_category WHERE cat_id = ?', [categoryId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ subcategories: rows });
  });
});

app.get('/duas/:subcategory_id', (req, res) => {
  const subcategoryId = req.params.subcategory_id;
  db.all('SELECT * FROM dua WHERE subcat_id = ?', [subcategoryId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ duas: rows });
  });
});

module.exports = serverless(app);
