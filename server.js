import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './db.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// PART 4 – API Health Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API running"
  });
});

// PART 1 & 2 – Mood Routes
app.get('/api/mood', async (req, res) => {
  try {
    // 🔴 BUG #3: Binago ang 'name_moods' sa 'mood_logs' para mag-trigger ng error
    const [rows] = await db.query('SELECT * FROM mood_logs ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    // Dito lalabas ang error message sa terminal/console
    console.error("SQL Error detected:", err.message); 
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/mood', async (req, res) => {
  const { full_name, mood_text } = req.body;
  const ai_response = `I hear that you're feeling ${mood_text}. Remember to take a deep breath!`;

  try {
    const [result] = await db.query(
      'INSERT INTO name_moods (user_name, message, ai_response) VALUES (?, ?, ?)',
      [full_name, mood_text, ai_response]
    );
    res.status(201).json({ id: result.insertId, message: 'Mood saved!' });
  } catch (err) {
    console.error("Post Error Log:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});