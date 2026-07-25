import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API ROUTES FIRST
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Protein Cuts iGO Ecosystem Server', time: new Date().toISOString() });
  });

  // AI Smart Recipe & Meat Finder Assistant endpoint
  app.post('/api/ai-search', async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string') {
        res.status(400).json({ error: 'Query string required' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are Protein Cuts iGO AI Sommelier & Meat Chef. The user asks: "${query}".
Suggest the top 2 recommended fresh meat or seafood cuts, estimated prep time, health benefits, protein density, and a quick 2-sentence recipe recommendation.
Format response as crisp structured JSON with keys:
"recommendations": [{"name": string, "category": string, "reason": string, "protein": string, "quickRecipe": string}]`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt
        });

        const text = response.text || '';
        res.json({ resultText: text, source: 'gemini' });
        return;
      }

      // Intelligent Fallback response if GEMINI_API_KEY is placeholder
      const queryLower = query.toLowerCase();
      let suggestions = [];
      if (queryLower.includes('chicken') || queryLower.includes('gym') || queryLower.includes('protein')) {
        suggestions.push({
          name: 'Tender Chicken Breast - Boneless',
          category: 'chicken',
          reason: 'Highest protein density (31g per 100g serving) with zero fat.',
          protein: '31g per 100g',
          quickRecipe: 'Pan sear in 1 tsp olive oil with crushed garlic, black pepper, and sea salt for 8 minutes.'
        });
      }
      if (queryLower.includes('fish') || queryLower.includes('omega') || queryLower.includes('keto')) {
        suggestions.push({
          name: 'Fresh Seer Fish / Vanjaram Steak',
          category: 'fish',
          reason: 'Loaded with Omega-3 fatty acids and lean muscle-building protein.',
          protein: '26g per 100g',
          quickRecipe: 'Shallow tawa fry with lemon juice, turmeric, and Kashmiri red chilli for crisp exterior.'
        });
      }
      if (suggestions.length === 0) {
        suggestions.push({
          name: 'Fresh Farm Chicken Curry Cut',
          category: 'chicken',
          reason: '100% Antibiotic-free, freshly dressed tender cut perfect for all healthy curries.',
          protein: '24.5g per 100g',
          quickRecipe: 'Simmer with shallots, cumin, black pepper, and curry leaves for 20 minutes.'
        });
      }

      res.json({
        resultText: JSON.stringify({ recommendations: suggestions }),
        source: 'smart-fallback'
      });
    } catch (err: any) {
      console.error('AI search error:', err);
      res.status(500).json({ error: 'Failed to process AI recommendation' });
    }
  });

  // Orders API
  app.post('/api/orders', (req, res) => {
    const orderData = req.body;
    console.log('Received order placement:', orderData?.id || orderData?.orderNumber);
    res.json({ success: true, message: 'Order processed successfully', orderId: orderData?.id });
  });

  // VITE OR STATIC SERVING
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Protein Cuts Server running at http://localhost:${PORT}`);
  });
}

startServer();
