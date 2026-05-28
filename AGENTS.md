# AGENTS.md — AWS Infrastructure Monitor

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A responsive, dark-themed AWS Infrastructure Monitoring Dashboard. Built with TanStack Start and deployed on Netlify. All data is mock/static — there is no real AWS integration.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Charts | Chart.js + react-chartjs-2 |
| Icons | Lucide React |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Directory Structure

```
src/
  data/
    mockData.ts         # All mock data types and array constants
  components/
    Sidebar.tsx         # Left nav, region pill, alert/incident badges
    EC2Section.tsx      # Instance cards with CPU/memory bars
    S3Section.tsx       # Bucket usage bars + aggregate summary
    CostSection.tsx     # Chart.js bar chart + ranked service rows
    AlertsSection.tsx   # CloudWatch alert feed
    IncidentSection.tsx # Incident log with P1/P2/P3 severity
    BackupSection.tsx   # Backup job status grid
  routes/
    __root.tsx          # HTML shell, page title
    index.tsx           # Dashboard layout + section switcher
  styles.css            # CSS tokens (dark theme), scrollbar, animations
```

## Key Concepts

### Section Navigation

Navigation between the six dashboard sections is pure client-side `useState` in `index.tsx`. There are no sub-routes or URL params — the active section is local state. The sidebar calls `onSectionChange(id)` to update it.

### Theme System

All colours are CSS custom properties in `styles.css` (`--bg-primary`, `--accent`, `--green`, etc.). Components reference these via inline `style={{ color: 'var(--accent)' }}` rather than Tailwind colour utilities, so the palette can be changed in one place.

### Mock Data

`src/data/mockData.ts` exports TypeScript interfaces and const arrays for all six dashboard sections. To extend the dashboard, add new types and data here, then create a new section component.

### Chart SSR Guard

`CostSection` receives a `mounted: boolean` prop from `index.tsx`. The Chart.js canvas is only rendered after the component mounts client-side to avoid SSR/hydration issues.

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind |
| `tsconfig.json` | TypeScript config |
| `netlify.toml` | Build command, publish directory |
| `styles.css` | CSS custom properties + Tailwind import |

## Non-obvious Decisions

- `card` and `sidebar-item` are plain CSS classes (not Tailwind utilities) because they need CSS variable hover states.
- The sidebar uses `position: fixed` on mobile with a `translate-x` toggle — no portal or overlay library needed.
- Chart.js tooltip theme is configured inline in `CostSection` options to keep it self-contained.
- Tailwind v4 uses `@import "tailwindcss"` syntax — there is no `tailwind.config.js`.

## Development Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
```
