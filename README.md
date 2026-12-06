# DF_Endsem — Digital Finance Visual Study Hub

[![Deploy to GitHub Pages](https://github.com/itsthemaverick/DF_Endsem/actions/workflows/pages.yml/badge.svg)](https://github.com/itsthemaverick/DF_Endsem/actions/workflows/pages.yml)
![SPPU 2024 Pattern](https://img.shields.io/badge/SPPU%202024%20Pattern-OEL--220B--AID%20%2F%20OE--202--DF-2563eb)
![Credits](https://img.shields.io/badge/Credits-2%20(30%20Hours)-10b981)
![Exam](https://img.shields.io/badge/End--Sem-35%20Marks%20%2F%202%20Hrs-7c3aed)

A mobile-first, diagram-driven interactive study hub for **Digital Finance (`OEL-220B-AID` / `OE-202-DF`)** under the **SPPU Second Year (2024 Pattern, NEP)** syllabus — built with zero external dependencies using pure HTML, CSS, SVG motion graphics, and vanilla JavaScript.

> **Live Site (GitHub Pages):** [https://itsthemaverick.github.io/DF_Endsem/](https://itsthemaverick.github.io/DF_Endsem/)

---

## Syllabus Coverage

| Page | Unit / Focus | Hours | Highlights & Visuals |
| :--- | :--- | :---: | :--- |
| [`index.html`](index.html) | **Home & Exam Hub** | — | Animated 4-unit SVG hub, SPPU 35-mark paper blueprint, 8-topic readiness checklist |
| [`unit1.html`](unit1.html) | **Unit I: Fundamentals & Big Data** | 07 | Banking → FinTech → Open Banking evolution timeline, RegTech & Sandbox, Big Data 5Vs pipeline, **DBS Bank** case study |
| [`unit2.html`](unit2.html) | **Unit II: Digital Payments & Banking** | 07 | Interactive payment rail explorer (`RTGS`, `NEFT`, `IMPS`, `UPI`), sticky comparison table, NBFCs & Neo-Banks, **UPI in India** case study |
| [`unit3.html`](unit3.html) | **Unit III: Blockchain & DeFi** | 08 | Live blockchain tamper simulator, Smart Contracts & DeFi flow, Crypto / Stablecoins / NFTs / CBDCs, **The Sand Dollar** case study |
| [`unit4.html`](unit4.html) | **Unit IV: AI, ML & Analytics** | 08 | Algo & HFT pipeline, NLP sentiment & AI credit underwriting, 3 switchable ML blueprints (Stock, Fraud, Credit Scoring) |
| [`pyq.html`](pyq.html) | **PYQ & Quiz Arena** | — | 10-question interactive MCQ test with instant explanations + expandable solved SPPU PYQ (`[6582]-328`) blueprints |

---

## Interactive Features

- **Mobile-First Navigation**: Sticky bottom navigation bar (`Home`, `Unit 1`–`Unit 4`, `PYQ`) with safe-area padding for notched devices, transitioning cleanly to a top navbar on desktop (`>= 960px`).
- **Dark / Light Theme Sync**: Persisted via `localStorage` (`df_theme`) with automatic mobile browser `<meta name="theme-color">` synchronization.
- **Swipeable Animated Diagrams**: Wide SVG architecture pipelines scroll horizontally on smaller screens with smooth swipe cues instead of shrinking labels.
- **Live Blockchain Tamper Simulator** (`unit3.html`): Edit Block #2 transaction data in real time to see hash propagation break the chain links to Block #3.
- **Interactive Payment Rail & ML Architecture Tabs** (`unit2.html`, `unit4.html`): Switch between `RTGS / NEFT / IMPS / UPI` and ML project architectures with smooth tab centering.
- **Exam Readiness Tracker & MCQ Engine** (`index.html`, `pyq.html`): Persistent 8-topic study progress bar (`df_progress`) and instant-feedback quiz scoring.

---

## Project Structure

```text
DF_Endsem/
├── .github/
│   └── workflows/
│       └── pages.yml       # GitHub Actions workflow for GitHub Pages
├── assets/
│   ├── app.js              # Theme toggle, tabs, checklist, quiz engine, blockchain simulator
│   └── styles.css          # Design tokens, light/dark themes, responsive grid & SVG styles
├── .gitignore
├── .nojekyll               # Bypass Jekyll processing on GitHub Pages
├── index.html              # Home hub, exam blueprint & readiness tracker
├── unit1.html              # Unit I: Digital Finance Fundamentals & Big Data
├── unit2.html              # Unit II: Digital Payment Systems & Digital Banking
├── unit3.html              # Unit III: Blockchain, Cryptocurrencies & DeFi
├── unit4.html              # Unit IV: AI, Machine Learning & Financial Analytics
├── pyq.html                # SPPU PYQ blueprints & 10-MCQ interactive arena
└── README.md
```

---

## Run Locally

Since the project is 100% static HTML/CSS/JS, you can open `index.html` directly in a browser or serve it locally:

```bash
# Using Python 3
python -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## Deploy on GitHub Pages

This repository includes both `.nojekyll` and a GitHub Actions workflow at [`.github/workflows/pages.yml`](.github/workflows/pages.yml) that automatically deploys the site on every push to `main`.

To enable it on GitHub:
1. Open your repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
3. Your site will be live at `https://itsthemaverick.github.io/DF_Endsem/`.
