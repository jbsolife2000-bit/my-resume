# Security Setup Guide

This guide will help you set up the secure backend server for the AI assistant feature.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables

**Server Configuration (.env):**
```bash
cp .env.example .env
```

Edit `.env` and add your Google AI API key:
```bash
PORT=3001
API_KEY=your_actual_google_api_key_here
CLIENT_URL=http://localhost:5173
```

Get your API key from: https://makersuite.google.com/app/apikey

**Client Configuration (.env.local):**
```bash
cp .env.local.example .env.local
```

The default values should work for local development.

### 3. Run the Application

**Option A: Run both frontend and backend together (recommended)**
```bash
npm run dev:all
```

**Option B: Run separately in different terminals**
```bash
# Terminal 1 - Backend server
npm run server

# Terminal 2 - Frontend
npm run dev
```

### 4. Test the Setup

1. Open your browser to `http://localhost:5173`
2. Click the AI chat button in the bottom-right corner
3. Ask a question about Justin's experience
4. The request will go through the secure backend server

## Architecture Overview

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   Browser   │ ───► │  Backend     │ ───► │  Google AI  │
│  (Client)   │      │   Server     │      │   Gemini    │
│             │ ◄─── │  (Port 3001) │ ◄─── │   API       │
└─────────────┘      └──────────────┘      └─────────────┘
     │                      │
     │ - No API keys        │ - API Key stored
     │ - Input validation   │   securely in .env
     │ - Error handling     │ - Rate limiting
                          │ - Input sanitization
                          │ - System instructions
```

## Security Features Implemented

### 1. API Key Protection
- ✅ API key stored only on server
- ✅ Never exposed to client-side code
- ✅ Validated on server startup

### 2. Input Validation & Sanitization
- ✅ Client-side input length limits
- ✅ Server-side character sanitization
- ✅ Protection against prompt injection

### 3. Rate Limiting
- ✅ 100 requests per IP per 15 minutes
- ✅ Automatic 429 responses when exceeded

### 4. Error Handling
- ✅ Generic error messages to clients
- ✅ Detailed logging server-side only
- ✅ Proper HTTP status codes

### 5. CORS Protection
- ✅ Configured for specific origins
- ✅ Credentials support enabled

## Troubleshooting

### "API_KEY environment variable is not set"
Make sure you created the `.env` file and added your API key:
```bash
API_KEY=your_key_here
```

### "Too many requests"
You've hit the rate limit. Wait 15 minutes or adjust the limit in `server/index.ts`.

### CORS Errors
Make sure your `.env` has the correct CLIENT_URL:
```bash
CLIENT_URL=http://localhost:5173
```

### Port Already in Use
Change the PORT in `.env`:
```bash
PORT=3002
```

Then update `.env.local`:
```bash
VITE_API_URL=http://localhost:3002/api/assistant
```

## Production Deployment

### Environment Variables for Production
```bash
# .env (production)
PORT=3001
API_KEY=your_production_api_key
CLIENT_URL=https://your-domain.com
NODE_ENV=production
```

### Recommended Additional Security
1. **HTTPS**: Always use HTTPS in production
2. **Authentication**: Add user authentication if needed
3. **Monitoring**: Set up logging and monitoring
4. **Firewall**: Configure firewall rules for your server
5. **API Key Rotation**: Regularly rotate your API keys

## File Structure

```
/workspace
├── server/
│   ├── index.ts          # Main server file
│   ├── data/
│   │   └── resume.ts     # Resume data (server-side only)
│   └── tsconfig.json     # TypeScript config for server
├── src/
│   └── services/
│       └── gemini.ts     # Client-side API caller
├── .env                  # Server env vars (gitignored)
├── .env.local            # Client env vars (gitignored)
├── .env.example          # Server env template
├── .env.local.example    # Client env template
└── SECURITY_FIXES.md     # Detailed security documentation
```

## Support

For issues or questions, please refer to:
- `SECURITY_FIXES.md` - Detailed list of vulnerabilities fixed
- `README.md` - General project information
