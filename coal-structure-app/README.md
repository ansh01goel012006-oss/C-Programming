# Coal Structure Explorer

A self-contained, interactive web app for learning how coal forms and what it's
made of — from geological coalification down to its molecular structure. No
build step, no dependencies, no network calls.

## Run it

Just open `index.html` in any modern browser, or serve the folder locally:

```bash
cd coal-structure-app
python3 -m http.server 8000
# then visit http://localhost:8000
```

## What's inside

- **Formation** — a rank slider (Peat → Lignite → Sub-bituminous → Bituminous →
  Anthracite) walking through coalification, with live proximate-analysis stats.
- **Seam Structure** — a clickable cross-section of a coal seam showing the
  banded lithotypes (vitrain, clarain, durain, fusain).
- **Macerals** — flip cards covering the three maceral groups (vitrinite,
  liptinite, inertinite), their plant origins, and relative C/H/O content.
- **Chemical Structure** — a hoverable diagram of coal's macromolecular network
  (aromatic clusters, aliphatic bridges, functional groups, micropores) that
  updates live with the rank slider to show how structure changes with maturity.
- **Rank Comparison** — a stacked bar chart and data table comparing proximate/
  ultimate analysis and calorific value across all five ranks.
- **Quiz** — a six-question self-check covering the material above.

Numeric values throughout are illustrative, rounded approximations meant for
building intuition, not laboratory-grade assay data.

Files: `index.html`, `styles.css`, `script.js` — plain HTML/CSS/vanilla JS.
