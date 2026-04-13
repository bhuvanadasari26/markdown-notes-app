const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Create database
const db = new sqlite3.Database('./notes.db');

// Create table
db.run(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT
  )
`);

// Get all notes
app.get('/notes', (req, res) => {
  db.all("SELECT * FROM notes", [], (err, rows) => {
    if (err) return res.send(err);
    res.json(rows);
  });
});

// Add note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  db.run(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    [title, content],
    function (err) {
      if (err) return res.send(err);
      res.json({ id: this.lastID });
    }
  );
});

// Delete note
app.delete('/notes/:id', (req, res) => {
  db.run("DELETE FROM notes WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Deleted");
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});