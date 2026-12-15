# ClearCopy AI — Banking UX Microcopy & User Stories Assistant

**College Case Study No. 121:** *App Microcopy and User Stories (AI for a UX Writing Team)*

ClearCopy AI is a full-stack AI-powered UX writing SaaS dashboard built for banking applications. It demonstrates the complete workflow from user context to final recommended microcopy:

**User Input → Prompt Engineering → AI Generation → Three-Level Comparison → Quality Evaluation → Final Recommended Microcopy**

---

## Key Features

1. **Dashboard Overview**: Shows total messages generated, average Best Version quality score, prompt quality lift (Poor vs. Best), recent generations, and quick-start banking scenarios.
2. **AI Microcopy Generator**:
   - Message Types: Error Message, Button Label, Success Message, Notification, User Story
   - Banking Situations: 8 built-in realistic scenarios + custom situation input
   - User Emotions: Worried, Frustrated, Confused, Neutral, Happy
   - Tones: Reassuring, Professional, Friendly, Simple, Formal
   - Character Limit selector + Additional Instructions
3. **Three-Level Output Comparison**:
   - **Version 1 – Poor**: Casual, jargon-heavy, or blaming baseline output
   - **Version 2 – Acceptable**: Standard corporate message with basic info
   - **Version 3 – Best** (visually highlighted): Empathetic, reassuring, accessible copy obeying all 9 Brand Style Guide rules
   - Displays generated text, quality explanation, tone used, character count, improvements over previous version, and the exact prompt used for each tier.
4. **Prompt Engineering Studio**: Live breakdown of the 8-part engineered prompt (AI role, banking situation, user emotion, tone, character limit, accessibility, restrictions, JSON output format) with interactive tier comparison and one-click copy.
5. **AI User Stories Generator**: Generates banking Agile User Stories (`As a..., I want..., so that...`), acceptance criteria, sample microcopy, and UX rationale.
6. **Brand Style Guide**: 9 banking UX writing rules with *Avoid* vs. *Recommended* examples, embedded directly into AI prompts.
7. **Quality & Accessibility Checker**: Evaluates copy out of 100 across Clarity, Tone Consistency, Grammar, Character Limit, Accessibility, User Reassurance, and Actionability (with an explicit disclaimer that automated scores are heuristic guidance only and do not guarantee banking compliance).
8. **History & Side-by-Side Compare**: Saves generations in `localStorage` with search, copy, delete, and side-by-side comparison of any two saved entries.
9. **Secure Backend + Transparent Demo Mode**: Uses a Node.js/Express backend so the Gemini API key is never exposed to the browser. When no key is configured, ClearCopy AI runs in a clearly labeled **Demo Mode** with realistic sample banking outputs.

---

## Project Structure

```text
clearcopy-ai/
├── .env.example              # Environment variable template (GEMINI_API_KEY)
├── package.json              # Scripts & dependencies
├── vite.config.js            # Vite config with /api proxy to Express
├── tailwind.config.js        # Navy & blue SaaS theme config
├── server/
│   ├── index.js              # Express API server (/api/health, /api/generate, /api/user-story, /api/analyze)
│   ├── geminiClient.js       # Secure server-side Gemini REST API client
│   ├── promptBuilder.js      # 3-tier prompt engineering & user story prompt templates
│   ├── qualityAnalyzer.js    # 7-metric UX & accessibility heuristic evaluator
│   └── demoData.js           # Clearly labeled Demo Mode sample generators
└── src/
    ├── App.jsx               # Main SaaS dashboard shell & navigation
    ├── data/                 # Banking options & 9 Brand Style Guide rules
    ├── utils/                # localStorage history & live prompt preview helpers
    └── components/           # Dashboard, Generator, 3-Level Comparison, Quality Checker, Prompts, User Stories, Style Guide, History, About
```

---

## How to Run Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Configure the Gemini API Key (Optional)
By default, ClearCopy AI runs in **Demo Mode** with realistic banking sample outputs so you can test and present every feature even without an API key.

To enable live Gemini AI responses:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/).
3. Open `.env` and paste your key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   PORT=3001
   ```
> **Security Note:** `.env` is listed in `.gitignore` and is only read by the Node.js/Express backend (`server/geminiClient.js`). Your API key is never bundled into React frontend code.

### 3. Start the Development Server
Runs both the Express backend (`http://localhost:3001`) and the Vite React frontend (`http://localhost:5173`):
```bash
npm run dev
```
Open **http://localhost:5173** in your browser.

### 4. Production Build (Optional)
To bundle the React frontend into `dist/` and serve everything from Express on port `3001`:
```bash
npm run build
npm start
```
