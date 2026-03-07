<div align="center">

# SchemeSathi

**AI-Powered Government Scheme Discovery Platform for Indian Citizens**

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://scheme-finder-ai.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

</div>

---

## Problem Statement

India offers **4,000+ government welfare schemes** across central and state levels. Yet, a large portion of eligible citizens remain unaware of the schemes they qualify for — due to fragmented information, complex eligibility criteria, language barriers, and lack of digital literacy.

## Solution

**SchemeSathi** is an intelligent web platform that matches citizens with eligible government schemes based on their profile. Using an AI-powered matching engine and a conversational chatbot, it simplifies the discovery process into a 30-second interaction — available in both English and Hindi.

---

## Key Features

| Feature | Description |
|---------|-------------|
| **3-Step Eligibility Wizard** | Simple form: age, gender, occupation, income, state, category |
| **AI Matching Engine** | Scores and ranks 30+ real government schemes by eligibility |
| **Conversational AI Chatbot** | Ask questions in English or Hindi — powered by LLaMA 3.3 70B via Groq |
| **Voice Input** | Speak your questions using Web Speech API |
| **Text-to-Speech** | Bot reads responses aloud for accessibility |
| **PDF Export** | Download matched schemes for offline use at CSC centers |
| **Scheme Comparison** | Compare up to 3 schemes side-by-side |
| **Bookmark & Save** | Save favorite schemes locally for quick reference |
| **Bilingual Support** | Scheme names, descriptions, and benefits in Hindi and English |
| **Mobile Responsive** | Fully responsive with hamburger navigation on small screens |
| **PWA Ready** | Installable on mobile devices — no app store required |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | JavaScript (React) |
| **AI / LLM** | Groq API — LLaMA 3.3 70B |
| **Voice** | Web Speech API (STT + TTS) |
| **Styling** | Vanilla CSS with CSS Custom Properties |
| **Data** | 30+ schemes sourced from official government portals |
| **Deployment** | Vercel |

---

## Architecture

```
scheme-finder-ai/
├── app/
│   ├── page.js              # Landing page
│   ├── find/page.js          # 3-step eligibility form
│   ├── results/page.js       # Matched schemes with scores
│   ├── chat/page.js          # AI chatbot assistant
│   ├── about/page.js         # About page
│   ├── api/
│   │   ├── match/route.js    # Matching engine API
│   │   └── chat/route.js     # Groq LLM API
│   ├── layout.js             # Root layout with SEO
│   └── globals.css           # Design system
├── components/
│   └── Navbar.js             # Reusable navigation with mobile menu
├── lib/
│   ├── matchEngine.js        # Eligibility scoring algorithm
│   └── gemini.js             # Groq API client
├── data/
│   ├── schemes.json          # Scheme database (30+ entries)
│   └── states.json           # Indian states and UTs
└── public/
    ├── manifest.json          # PWA manifest
    └── favicon.svg            # App icon
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A Groq API key ([get one free](https://console.groq.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/saisanthosh-tech/scheme-finder-ai.git
cd scheme-finder-ai

# Install dependencies
npm install

# Create environment file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment

```bash
# Deploy to Vercel
npx vercel --prod
```

> **Note:** Set `GROQ_API_KEY` as an environment variable in your Vercel project settings.

---

## Schemes Covered

The database includes 30+ real government schemes across categories:

- **Agriculture** — PM-KISAN, PM Fasal Bima Yojana, KCC
- **Healthcare** — Ayushman Bharat (PMJAY), PM Matru Vandana
- **Housing** — PM Awas Yojana
- **Education** — Post-Matric Scholarship, Pre-Matric Scholarship
- **Financial Inclusion** — PM Jan Dhan, MUDRA, Stand-Up India
- **Employment** — MGNREGA, PM SVANidhi, Skill India
- **Insurance & Pension** — PMSBY, PMJJBY, Atal Pension Yojana
- **Women & Child** — Sukanya Samriddhi, Ujjwala Yojana
- **Startups** — Startup India, PM Vishwakarma, PMEGP

All data is sourced from official government portals including [myscheme.gov.in](https://myscheme.gov.in).

---

## Live Demo

**[https://scheme-finder-ai.vercel.app](https://scheme-finder-ai.vercel.app)**

---

## License

This project was built for a national-level hackathon. Data is sourced from publicly available government portals for educational purposes.

---

<div align="center">
  <strong>SchemeSathi — Bridging the gap between citizens and the government benefits they deserve.</strong>
</div>
