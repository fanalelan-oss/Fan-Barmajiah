const express = require('express');
const path = require('path');
const fs = require('fs');
const aiEngine = require('./lib/ai_architect_engine');

const app = express();
const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = __dirname;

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
