const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API routes placeholder (for future AI processing)
app.post('/api/process', (req, res) => {
  // Placeholder for AI processing logic
  const { action, code, language } = req.body;
  // For now, return a mock response
  res.json({
    success: true,
    result: `Processed ${action} for ${language} code: ${code.substring(0, 50)}...`
  });
});

// Catch all handler: send back index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`AI Student Helper server running on http://localhost:${port}`);
});
