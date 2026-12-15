import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

import {
  isGeminiConfigured,
  getConfiguredModel,
  generateWithGemini,
  generateUserStoryWithGemini,
} from './geminiClient.js';
import { generateDemoMicrocopy, generateDemoUserStory } from './demoData.js';
import { analyzeQuality } from './qualityAnalyzer.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health and AI configuration check (never exposes secret keys)
app.get('/api/health', (_req, res) => {
  const aiConfigured = isGeminiConfigured();
  res.json({
    status: 'ok',
    aiConfigured,
    mode: aiConfigured ? 'gemini' : 'demo',
    model: aiConfigured ? getConfiguredModel() : 'Demo Mode (Built-in Sample Engine)',
  });
});

// Generate 3-level banking microcopy comparison
app.post('/api/generate', async (req, res) => {
  const {
    messageType = 'Error Message',
    situation = 'Payment Failed',
    emotion = 'Worried',
    tone = 'Reassuring',
    characterLimit = 140,
    additionalInstructions = '',
    forceDemo = false,
  } = req.body || {};

  if (!String(situation).trim()) {
    return res.status(400).json({
      error: 'Please select or enter a banking situation before generating.',
    });
  }

  const parsedLimit = Math.max(20, Math.min(500, Number(characterLimit) || 140));
  const payload = {
    messageType,
    situation: String(situation).trim(),
    emotion,
    tone,
    characterLimit: parsedLimit,
    additionalInstructions: String(additionalInstructions || '').trim(),
  };

  if (forceDemo || !isGeminiConfigured()) {
    const demoResult = generateDemoMicrocopy(payload);
    return res.json(demoResult);
  }

  try {
    const aiResult = await generateWithGemini(payload);
    return res.json(aiResult);
  } catch (error) {
    console.error('[Gemini Error /api/generate]:', error.message);
    return res.status(error.status && error.status >= 400 ? error.status : 502).json({
      error: `Gemini API request failed: ${error.message}`,
      code: error.code || 'GEMINI_ERROR',
      canFallbackToDemo: true,
    });
  }
});

// Generate banking UX user story
app.post('/api/user-story', async (req, res) => {
  const {
    scenario = 'Payment Failed',
    userPersona = 'Everyday mobile banking customer',
    emotion = 'Worried',
    goal = 'Understand what happened and know what safe action to take',
    additionalContext = '',
    forceDemo = false,
  } = req.body || {};

  if (!String(scenario).trim()) {
    return res.status(400).json({ error: 'Please select or enter a banking scenario.' });
  }

  const payload = {
    scenario: String(scenario).trim(),
    userPersona: String(userPersona).trim(),
    emotion,
    goal: String(goal).trim(),
    additionalContext: String(additionalContext || '').trim(),
  };

  if (forceDemo || !isGeminiConfigured()) {
    return res.json(generateDemoUserStory(payload));
  }

  try {
    const result = await generateUserStoryWithGemini(payload);
    return res.json(result);
  } catch (error) {
    console.error('[Gemini Error /api/user-story]:', error.message);
    return res.status(error.status && error.status >= 400 ? error.status : 502).json({
      error: `Gemini API request failed: ${error.message}`,
      code: error.code || 'GEMINI_ERROR',
      canFallbackToDemo: true,
    });
  }
});

// Standalone quality & accessibility evaluator
app.post('/api/analyze', (req, res) => {
  const { message = '', characterLimit = 140, messageType = 'Error Message', tone = 'Reassuring' } =
    req.body || {};

  const analysis = analyzeQuality(message, { characterLimit, messageType, tone });
  res.json(analysis);
});

// Serve production Vite build when available
const distDir = path.resolve(__dirname, '../dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  const mode = isGeminiConfigured() ? `Gemini Live (${getConfiguredModel()})` : 'Demo Mode (no GEMINI_API_KEY set)';
  console.log(`ClearCopy AI backend running on http://localhost:${PORT} [${mode}]`);
});
