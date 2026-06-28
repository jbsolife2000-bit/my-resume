import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { GoogleGenAI } from '@google/genai';
import { resumeData } from './data/resume.js';

const app = express();
const port = process.env.PORT || 3001;
const apiKey = process.env.API_KEY;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

if (!apiKey) {
  console.error('ERROR: API_KEY environment variable is not set.');
  process.exit(1);
}

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' },
});

// Middleware
app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json({ limit: '10kb' })); // limit payload size
app.use('/api/assistant', limiter);

// Sanitize input
function sanitizeInput(text: string): string {
  return text.replace(/[<>]/g, '').trim().slice(0, 500);
}

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

app.post('/api/assistant', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Invalid input' });
    }

    const cleanMessage = sanitizeInput(message);
    if (!cleanMessage) {
      return res.status(400).json({ error: 'Message is empty after sanitization' });
    }

    // Build system instruction with resume data
    const systemPrompt = `
You are a helpful assistant that answers questions about Justin's professional experience.
Use the following resume information to answer questions accurately.
If the question is not about Justin's experience, politely say you only answer questions about his background.

Resume Data:
${JSON.stringify(resumeData, null, 2)}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [
        { role: 'user', parts: [{ text: cleanMessage }] },
      ],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    const text = response.text?.() || 'No response generated.';
    res.json({ reply: text });

  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again later.' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});