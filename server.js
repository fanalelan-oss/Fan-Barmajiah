const express = require('express');
const compression = require('compression');
const path = require('path');
const fs = require('fs');
const aiEngine = require('./lib/ai_architect_engine');

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = __dirname;

// 1. High Performance Compression (Gzip / Deflate)
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  },
  level: 6,
  threshold: 1024
}));

// 2. High Performance Security & Network Headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Middleware for parsing JSON bodies
app.use(express.json());

// API Endpoint: Specialized AI Software & Solutions Architect (Async with live web research & Gemini)
app.post('/api/ai-architect', async (req, res) => {
  try {
    const { prompt, lang } = req.body;
    const result = await aiEngine.analyzeClientNeed(prompt, lang || 'ar');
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

// API Endpoint: AI Agent Configuration Status
app.get('/api/ai-config', (req, res) => {
  try {
    const cfg = aiEngine.getAiConfig();
    const hasKey = Boolean(cfg.gemini_api_key && cfg.gemini_api_key.trim().length > 10);
    res.json({
      success: true,
      hasGeminiKey: hasKey,
      maskedKey: hasKey ? `${cfg.gemini_api_key.slice(0, 4)}...${cfg.gemini_api_key.slice(-4)}` : '',
      model: cfg.model_name || 'gemini-2.0-flash',
      liveSearchEnabled: cfg.enable_live_web_search !== false
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// API Endpoint: Save & Test Gemini API Key
app.post('/api/ai-config', async (req, res) => {
  try {
    const { gemini_api_key, model_name } = req.body;
    if (gemini_api_key !== undefined) {
      const keyToTest = (gemini_api_key || '').trim();
      let testValid = false;
      let testMsg = '';

      if (keyToTest.length > 0) {
        try {
          const testUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${keyToTest}`;
          const testRes = await fetch(testUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: 'ping' }] }] })
          });
          const testData = await testRes.json();
          if (testRes.ok && testData.candidates) {
            testValid = true;
            testMsg = 'تم التحقق من مفتاح Gemini 2.0 Flash بنجاح والاتصال نشط!';
          } else {
            testValid = false;
            testMsg = testData.error?.message || 'المفتاح غير صالح أو انتهت صلاحيته.';
          }
        } catch (e) {
          testValid = false;
          testMsg = `خطأ في الاتصال بخوادم Google: ${e.message}`;
        }
      } else {
        testValid = true;
        testMsg = 'تم تفريغ المفتاح. الوكيل سيعمل الآن بالمحرك الذاتي المربوط بالبحث الحي.';
      }

      aiEngine.saveAiConfig({ gemini_api_key: keyToTest, model_name: model_name || 'gemini-2.0-flash' });
      return res.json({
        success: true,
        keySaved: true,
        isValid: testValid,
        message: testMsg
      });
    }
    res.status(400).json({ success: false, error: 'No key provided' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// High-Speed Static File Serving with Multi-Tier Caching Strategy
app.use(express.static(PUBLIC_DIR, {
  extensions: ['html', 'htm'],
  etag: true,
  lastModified: true,
  maxAge: 0,
  setHeaders: (res, filePath) => {
    // 3D Models & Media
    if (filePath.endsWith('.glb') || filePath.endsWith('.gltf')) {
      res.setHeader('Content-Type', 'model/gltf-binary');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (filePath.match(/\.(png|jpg|jpeg|webp|svg|ico|woff2|woff|ttf)$/i)) {
      res.setHeader('Cache-Control', 'public, max-age=2592000, immutable'); // 30 days
    } else if (filePath.endsWith('.css') || filePath.endsWith('.js')) {
      res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800'); // 1 day + 7 days stale
    } else if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate'); // fresh on reload
    }
  }
}));

// Route handling for clean URLs (e.g. /services -> services.html)
app.get('*', (req, res) => {
  const cleanPath = req.path.replace(/^\//, '');
  const candidateHtml = path.join(PUBLIC_DIR, `${cleanPath}.html`);

  if (fs.existsSync(candidateHtml) && fs.statSync(candidateHtml).isFile()) {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    return res.sendFile(candidateHtml);
  }

  // Default fallback to index.html
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Fan-Barmajiah server running at turbo speed on http://0.0.0.0:${PORT}`);
});
