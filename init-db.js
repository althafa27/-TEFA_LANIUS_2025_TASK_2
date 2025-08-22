const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the SQLite database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )`);

  // Insert a sample user (for testing purposes)
  const stmt = db.prepare("INSERT OR IGNORE INTO users (email, password) VALUES (?, ?)");
  stmt.run("test@example.com", "password123", function(err) {
    if (err) {
      console.error("Error inserting sample user:", err.message);
    } else if (this.changes > 0) {
      console.log("Sample user 'test@example.com' inserted.");
    } else {
      console.log("Sample user 'test@example.com' already exists.");
    }
  });
  stmt.finalize();

  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Closed the database connection.');
  });
});