# EcoWatt AI

AI-powered energy management platform for Indian households and businesses. Forecast consumption, calculate solar ROI, track carbon impact, and get smart recommendations — all in one dashboard.

## Features

- **AI Forecasting** — Prophet, ARIMA & LSTM models for energy consumption predictions
- **Solar Calculator** — Rooftop solar ROI with subsidy-aware cost modeling
- **Carbon Impact** — CO₂ footprint tracking and reduction visualization
- **Analytics Dashboard** — Appliance breakdown, seasonal trends, and financial projections
- **Smart Recommendations** — AI-curated action cards for maximum savings

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Recharts
- Lucide React icons

## Getting Started

### Prerequisites

- Node.js 20+ (22 recommended)
- npm, pnpm, or yarn

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:8443](http://localhost:8443) in your browser.

### Live URL (GitHub Pages)

Your repo includes a GitHub Actions workflow that deploys on every push to `main`.

1. Push code to GitHub
2. In the repo, go to **Settings → Pages**
3. Under **Build and deployment → Source**, select **GitHub Actions**
4. Wait 1–2 minutes for the workflow to finish

Live site:

**https://galpha223.github.io/ecowatt-ai/**

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.tsx              # Root router (page state)
├── pages/               # Landing, auth, and dashboard pages
├── components/layout/   # Sidebar, TopNav, DashboardLayout
└── index.css            # Global styles & Tailwind theme
```

## License

Private — all rights reserved.
