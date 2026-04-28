// index.js

const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json())

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'yo cartier' });
});

// Listen
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});