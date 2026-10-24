const express = require('express');
const path = require('path');
const fs = require('fs');
const aiEngine = require('./lib/ai_architect_engine');

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = __dirname;

// Middleware for parsing JSON bodies
app.use(express.json());

// API Endpoint: Specialized AI Software & Solutions Architect
app.post('/api/ai-architect', (req, res) => {
  try {
    const { prompt, lang } = req.body;
    const result = aiEngine.analyzeClientNeed(prompt, lang || 'ar');
    res.json(result);
  } catch (err) {
    console.error('API Error in /api/ai-architect:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// API Endpoint: Live Market Analytics & Learning Base
app.get('/api/market-insights', (req, res) => {
  try {
    const insights = aiEngine.getMarketInsights();
    res.json(insights);
  } catch (err) {
    console.error('API Error in /api/market-insights:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Serve static files with proper MIME types & extensions
app.use(express.static(PUBLIC_DIR, {
  extensions: ['html', 'htm'],
  maxAge: 0,
  setHeaders: (res, filePath) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    if (filePath.endsWith('.glb')) {
      res.setHeader('Content-Type', 'model/gltf-binary');
    }
  }
}));

// Route handling for clean URLs (e.g. /services -> services.html)
app.get('*', (req, res) => {
  const cleanPath = req.path.replace(/^\//, '');
  const candidateHtml = path.join(PUBLIC_DIR, `${cleanPath}.html`);

  if (fs.existsSync(candidateHtml) && fs.statSync(candidateHtml).isFile()) {
    return res.sendFile(candidateHtml);
  }

  // Default fallback to index.html
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Fan-Barmajiah server running on http://0.0.0.0:${PORT}`);
});
