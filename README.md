# HauntPlan — Halloween Party Planner

Kiroween 2026 entry, Costume Contest track. Built with Kiro (free tier) on 2026-11-29.
New project, started after 2026-10-30. No PAYATHON code reused.

## What it does
Input party size, budget, venue, theme preference → output:
- 3 costume outfits (each exactly 4 items: top / bottom / shoes / accessory)
- Party timeline
- Decor / music / food checklist
- Budget allocation (percentages of the budget you enter)

Pure frontend + local template fallback. No brands, prices, or shops are
invented; no API key is needed. If a model is unavailable, the local
templates generate the plan.

## Run locally
```bash
python3 server.py
# open http://localhost:8769/
```

## Deploy
Static files only (`index.html`, `app.js`, `styles.css`); `server.py` is a
thin static file server for local use. Deploy the three static files to
Layero (or any static host) — no environment variables, no keys, no backend.
