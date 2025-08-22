import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { email, password } = req.body;

    // Open the database
    const db = await open({
      filename: './database.sqlite',
      driver: sqlite3.Database,
    });

    try {
      const user = await db.get('SELECT * FROM users WHERE email = ?', email);

      if (user && user.password === password) {
        // In a real application, you would generate a token/session here
        res.status(200).json({ message: 'Login successful', user: { email: user.email } });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } catch (error) {
      console.error('Database error:', error);
      res.status(500).json({ message: 'Internal server error' });
    } finally {
      await db.close();
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}