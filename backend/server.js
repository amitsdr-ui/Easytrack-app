const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const users = [];  // In-memory user store for demo

// Registration API
app.post('/api/auth/register', (req, res) => {
  const { username, password, name } = req.body;
  if (!username || !password || !name) {
    return res.status(400).json({ success: false, message: 'Name, Email, and password required' });
  }
  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(409).json({ success: false, message: 'User already exists' });
  }
  users.push({ username, password, name });
  res.json({ success: true, message: 'Registration successful' });
});

// Login API
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
});

// Current User API (last registered/logged-in user)
app.get('/api/auth/me', (req, res) => {
  if (users.length === 0) {
    return res.status(404).json({ success: false, message: 'No users yet' });
  }
  const currentUser = users[users.length - 1];
  res.json({ success: true, user: currentUser });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
