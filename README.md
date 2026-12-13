# CampusCart — Campus Essentials E-Commerce Demo

> *Campus essentials, one cart away.*

CampusCart is a presentation-ready, responsive campus e-commerce MVP built with **React + TypeScript + Vite + Tailwind CSS + React Router + Lucide React**. All data persists locally in browser `localStorage` with zero backend required.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy to Vercel or Netlify

This repository is pre-configured for both **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml` + `public/_redirects`) with SPA client-side routing fallbacks so refreshing any route (`/shop`, `/cart`, `/orders`, `/admin`) works seamlessly.

- **Vercel:** Push to GitHub and import the repository in Vercel (Framework Preset: Vite, Build Command: `npm run build`, Output Directory: `dist`), or run `npx vercel`.
- **Netlify:** Push to GitHub and connect to Netlify (auto-detects `netlify.toml`), or run `npm run build` and drag-and-drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop).

## Demo Credentials

Displayed directly on the `/login` screen (with one-click **Use** buttons):

| Role | Email | Password |
|---|---|---|
| Student | `student@campuscart.demo` | `campus123` |
| Admin | `admin@campuscart.demo` | `admin123` |

> **Demo notice:** Authentication and payments are simulated in this browser only. No passwords are stored and no real payments are collected.
