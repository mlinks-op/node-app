// server.js
const express = require('express');
const path = require('path');
const app = express();

// Serve static files (HTML, CSS, JS) from "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Define a route
app.get('/api', (req, res) => {
  res.json({ message: 'Hello from Node.js!' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
