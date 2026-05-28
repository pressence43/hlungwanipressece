# AWS Infrastructure Monitoring Dashboard

A responsive, dark-themed AWS infrastructure monitoring dashboard built with TanStack Start, React, Tailwind CSS v4, and Chart.js. Designed to look and feel like a real enterprise cloud operations tool.

## Features

- **EC2 Instance Cards** — CPU/memory progress bars, uptime, availability zone, instance type, and live status indicators (running/stopped/pending)
- **S3 Storage** — Per-bucket usage progress bars with colour-coded thresholds, object counts, and aggregate stats
- **AWS Cost Tracker** — Bar chart (Chart.js) plus ranked service rows with month-over-month change indicators
- **CloudWatch Alerts Feed** — Severity-coded alert cards (critical/warning/info) with metric names and resource links
- **Incident Response Log** — P1/P2/P3 incident cards with state tracking, assignee, and timeline
- **Backup Status** — Grid of backup jobs with success/failed/in-progress/scheduled indicators

All data is mock/dummy data defined in `src/data/mockData.ts`.

## Tech Stack

| Tool | Purpose |
|---|---|
| TanStack Start | SSR-capable React meta-framework |
| TanStack Router | File-based type-safe routing |
| Tailwind CSS v4 | Utility styling |
| Chart.js + react-chartjs-2 | Bar chart for cost tracker |
| Lucide React | Icon set |
| Netlify | Hosting & deployment |

## Local Development

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.
