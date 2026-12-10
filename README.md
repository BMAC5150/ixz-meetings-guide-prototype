# Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · PROTOTIPO

Prototype of the Ixtapa-Zihuatanejo OCV meeting planners guide, with the downloadable business events fact sheet. Prepared for review by the OCV team. **Draft. Not the official site. Do not distribute.**

## What is here

| Path | What it is |
|---|---|
| `index.html` | The guide prototype. One page, two design options (switch at the bottom), Spanish and English. |
| `images/` | Photos used on the page. Permission and credit still to confirm. |
| `fact-sheet/` | Fact sheet PDFs, Spanish and English. The "Ficha técnica / Fact sheet" buttons on the page open these. |
| `source/guide/` | Editable source. `app.source.jsx` holds the copy in both languages and both design options; `build_index.py` rebuilds `index.html` from it. `copy2.js`, the two `.tpl.html` templates and `convert.py` are the 23 Nov design-canvas sources, kept for reference; they do not include the 10 Dec additions. |
| `source/fact-sheet/` | Script that builds the fact sheet PDFs. |
| `robots.txt` | Asks search engines not to index the prototype. |

## How to view

Open the GitHub Pages address for this repo on a phone or computer. To open it locally, serve the folder (for example `python3 -m http.server`) and go to `http://localhost:8000`.

## Added 10 Dec 2026 (draft copy, for review)

- "¿Por qué Ixtapa-Zihuatanejo? / Why Ixtapa-Zihuatanejo?": three reasons, right after the landing photo and above the three figures.
- "¿Vienes de Estados Unidos o Canadá? / Planning from the U.S. or Canada?": the official Canadian and U.S. advisories, checked 10 Dec 2026, inside Cómo llegar. Re-check monthly.

## Status of the content (23 Nov 2026)

- Figures show their source and date. Anything marked **Por confirmar / To confirm** is not verified yet:
  - air gateways, flight times and frequencies (confirm with OMA and airlines);
  - airport transfer times (to be timed);
  - "10 vuelos nacionales diarios" on the landing page.
- Placeholders still to fill: the named contact, the official URL, the fact-sheet QR code, testimonials.
- Photos: written permission from people shown, and photographer and hotel credit, are needed before any public use.
- Venue capacities are self-reported by each venue, not inspected.

## For the live site

The brief calls for plain static HTML on, or linked from, ixtapazihuatanejo.travel, with the enquiry form writing to a shared spreadsheet (the enquiry log). This React prototype is for review only. The copy, layout and fact sheet carry over to the live build.
