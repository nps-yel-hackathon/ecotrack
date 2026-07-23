import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));

// Shared Gemini AI instance
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Receipt Scanner API using Gemini
app.post('/api/scan-receipt', async (req, res) => {
  try {
    const { imageBase64, mimeType, rawText } = req.body;

    if (!imageBase64 && !rawText) {
      return res.status(400).json({ error: 'Please provide either a receipt image or raw text.' });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an expert Environmental Life Cycle Assessment & Sustainable Grocery AI.
Your task is to analyze a grocery receipt (either from an image or raw text text) and identify all purchased items, evaluate their packaging waste footprint, plastic content, estimated carbon impact (kg CO2e), landfill volume impact (liters), and provide practical reusable alternatives for any single-use plastic or wasteful items.

Respond strictly in JSON format with this exact structure:
{
  "storeName": "Store Name or Grocery Market",
  "date": "YYYY-MM-DD or estimated date",
  "totalItems": number,
  "sustainabilityScore": number (0 to 100, where 100 is completely zero-waste),
  "totalPlasticGrams": number,
  "totalCo2ImpactKg": number,
  "totalLandfillLiters": number,
  "items": [
    {
      "name": "Item Name",
      "category": "Produce" | "Dairy/Beverage" | "Packaged Food" | "Household" | "Personal Care",
      "wasteType": "Single-use Plastic" | "Styrofoam" | "Plastic Wrap/Film" | "Paper/Cardboard" | "Glass" | "Aluminum" | "Biodegradable",
      "estimatedPlasticGrams": number,
      "estimatedCo2Kg": number,
      "estimatedLandfillLiters": number,
      "wasteSeverity": "High" | "Medium" | "Low" | "Zero Waste",
      "reusableAlternative": {
        "name": "Reusable Alternative Name (e.g. Cotton Produce Mesh Bags, Glass Fermentation Jar)",
        "type": "Bag" | "Container" | "Bottle" | "Wrap" | "Bulk",
        "description": "Short explanation of how to swap",
        "annualSavingsUSD": number,
        "co2ReductionKg": number
      },
      "recyclabilityNote": "Local recycling advice or compost tip"
    }
  ],
  "overallEcoSummary": "A concise 2-sentence summary of the environmental impact of this purchase and top priority action."
}`;

    let contents;

    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      contents = {
        parts: [
          {
            inlineData: {
              mimeType: mimeType || 'image/jpeg',
              data: cleanBase64,
            },
          },
          {
            text: 'Analyze this receipt image for packaging waste, single-use plastic, carbon footprint, and suggest reusable alternatives.',
          },
        ],
      };
    } else {
      contents = `Analyze this grocery receipt text:\n"${rawText}"\nEvaluate plastic packaging waste, CO2 emissions, landfill impact, and recommend reusables.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '';
    const parsedData = JSON.parse(responseText);

    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error('Error scanning receipt:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to scan receipt with AI.',
    });
  }
});

// AI Custom Eco Tips API
app.post('/api/eco-tips', async (req, res) => {
  try {
    const { category, recentItems } = req.body;
    const ai = getGeminiClient();

    const prompt = `Generate 3 actionable, creative, highly practical eco-friendly sustainability hacks and zero-waste tips related to category "${category || 'General'}" and recent items: "${(recentItems || []).join(', ')}".
Return strictly JSON format array of objects:
[
  {
    "title": "Short Catchy Title",
    "category": "${category || 'Kitchen'}",
    "description": "Step-by-step practical advice (2-3 sentences)",
    "difficulty": "Easy" | "Medium" | "Advanced",
    "impactRating": "High Impact" | "Medium Impact",
    "estimatedCo2SavedKgYearly": number
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '[]';
    const tips = JSON.parse(responseText);
    return res.json({ success: true, tips });
  } catch (error: any) {
    console.error('Error generating eco tips:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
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
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
