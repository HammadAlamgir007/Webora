# Webora

> **Everything You Need on the Internet, Discoverable in One Place.**

Webora is a global, curated website discovery and online resources directory built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Project Structure

- `src/` — Next.js App Router application
- `docs/PRD.md` — Product Requirements Document & V1 scope
- `research/websites-template.csv` — Master website directory schema & starter template
- `research/MASTER_RESEARCH_PROMPT.md` — Copyable prompt for researching & verifying categories

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Research-First Workflow

1. Pick a starter category (e.g., `Documents & Files`, `Images & Photography`, `AI Tools`).
2. Run research using `research/MASTER_RESEARCH_PROMPT.md`.
3. Verify official URLs, pricing, and free-tier limits, then record them in `research/websites-template.csv` (or Google Sheets).
4. Import verified listings into the Webora app.
