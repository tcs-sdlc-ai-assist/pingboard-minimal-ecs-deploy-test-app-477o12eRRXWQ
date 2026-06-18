import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());

let messages = [];
let nextId = 1;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/messages', (req, res) => {
  const sorted = [...messages].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.status(200).json(sorted);
});

app.post('/api/messages', (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({ error: 'Text is required' });
  }

  const message = {
    id: nextId++,
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };

  messages.push(message);
  res.status(201).json(message);
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 80;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
