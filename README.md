# Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · PROTOTIPO

Prototype of the Ixtapa-Zihuatanejo OCV meeting planners guide, with the downloadable business events fact sheet. Prepared for review by the OCV team. **Draft. Not the official site. Do not distribute.**

## What is here

| Path | What it is |
|---|---|
| `index.html` | The guide prototype. One page in the chosen design, Option 2 "Postal tropical", Spanish and English. |
| `images/` | Photos used on the page. Permission and credit still to confirm. |
| `fact-sheet/` | Fact sheet PDFs, Spanish and English. The "Ficha técnica / Fact sheet" buttons on the page open these. |
| `source/guide/` | Editable source. `app.source.jsx` holds the copy in both languages and the page in Option 2 (Option 1 is in the git history, before 11 Dec 2026); `build_index.py` rebuilds `index.html` from it. `copy2.js`, the two `.tpl.html` templates and `convert.py` are the 23 Nov design-canvas sources, kept for reference; they do not include the 10 Dec additions. |
| `source/fact-sheet/` | Script that builds the fact sheet PDFs. |
| `robots.txt` | Asks search engines not to index the prototype. |

## How to view

Open the GitHub Pages address for this repo on a phone or computer. To open it locally, serve the folder (for example `python3 -m http.server`) and go to `http://localhost:8000`.

## Changed 13 Dec 2026 (later): sample itineraries

- Thompson Zihuatanejo board retreat (ES/EN): card "10–60 personas · Consejos y retiros" / "10–60 people · Boards and retreats"; the airport transfer no longer states "about 15 min" (time to be measured, as on the site); dated 13 Dec 2026.
- Azul Ixtapa medical congress (ES/EN): card "300–1,000 personas · Congresos y convenciones" / "300–1,000 people · Congresses and conventions"; dated 13 Dec 2026.
- All three itineraries: lines between programme rows in mint (as on the fact sheet), not the draft-banner yellow; "Ixtapa · Zihuatanejo" stays on one line beside long titles. The Calgary itinerary's content is unchanged.

## Changed 13 Dec 2026 (later): card name and fact sheet

- Third size card: "Congresos y convenciones" / "Congresses and conventions".
- Fact sheet PDFs (ES and EN) rebuilt to match the site: new promise with no umbrella line; a "¿Por qué Ixtapa-Zihuatanejo?" block; four figures (largest hall, rooms, ≈ 77 weekly arriving flights marked Por confirmar, AFAC arrivals); sizes 10–60 / 100–300 / 300–1,000 with the new line under the heading; the 7 km panel and airport transfer times removed; "¿Cuándo hay espacio?"; venue table with the site's four figures; new experiences and support headings and lists. Dated 13 Dec 2026.

## Changed 13 Dec 2026 (BMAC copy changes)

- Third proof tile: "≈ 77 vuelos de llegada por semana en invierno · nacionales e internacionales" / "≈ 77 arriving flights a week in winter · domestic and international", source "Directorio de rutas, dic 2026", marked Por confirmar. Replaces the AFAC 349,874 air arrivals.
- Headings "Grupos recientes", "¿Cuándo hay espacio?" and "¿Vienes de Estados Unidos o Canadá?" now use the same size as "¿Por qué Ixtapa-Zihuatanejo?".
- Tu grupo: line under the heading "México auténtico para ejecutivos, incentivos y eventos corporativos, y asociaciones." / "Authentic Mexico for executives, corporate incentives and events, and associations."; third card "Encuentro institucional" / "Organizational Gathering".
- When: "¿Cuándo hay espacio?" / "When can I find space?"; line "De octubre a mayo es la mejor época por clima y espacio." / "October to May is the best time for weather and space."
- U.S. and Canada block: only the heading, the line under it and a "Leer los avisos / Read the advisories" link show on the page; the rest opens in a pop-up (native dialog; its text stays in the page HTML).
- Venues: "¿Qué opciones de sede tenemos?" / "What are our meeting venue options?"; "Sedes para todo tipo de grupos y tamaños." / "Venues for all groups, all sizes."
- Experiences: "Experiencias auténticamente mexicanas que inspiran" / "Authentic Mexican experiences that inspire"; promise line removed; "Para tus reuniones / For your meetings", "Para tus incentivos / For your incentives".
- Support: "¿A quién contactamos?" / "Who can we contact?"; testimonials "¿Quiénes ya se reunieron aquí?" / "Who has already met here?".

## Changed 12 Dec 2026 (BMAC copy changes)

- Hero: "Un viaje. Dos paraísos." removed from above the headline. Promise now "Auténticamente mexicano. Exclusividad para tus eventos." / "Authentically Mexican. Exclusivity for your events." (also the lead of "Reuniones que inspiran").
- "¿Por qué Ixtapa-Zihuatanejo?": new titles "Fácil acceso por carretera y por aire" / "Easy access by road and air", "Un viaje. Dos paraísos." / "One trip. Two paradises.", "De 10 a 1,000" / "From 10 to 1,000", with the text under each rewritten to match.
- Group sizes: lead line "De 10 a 300, perfecto. Hasta 1,000, te ayudamos." / "10 to 300, perfect. Up to 1,000, we can help."; circles 10–60, 100–300, 300–1,000; third card "Con nuestra ayuda" / "With our help". "Pedir propuesta" buttons show the new ranges; the form's size list now runs Under 10, 10–60, 61–99, 100–300, 301–1,000, Over 1,000. The "Itinerario de muestra" button now sits above "Pedir propuesta".
- The Zihuatanejo – ≈ 7 km – Ixtapa graphic is removed. How the two places differ stays in the planner questions.
- Not yet changed: the fact sheet and two sample itineraries still show the old ranges (20–60, 300–800).

## Added 11 Dec 2026 (later): sample incentive operating sheet

- "Día privado en Isla Ixtapa / Private day on Isla Ixtapa": a one-page operating sheet, ES and EN, in `sheets/`, linked from that item in the incentives column of Experiencias. Same template as the Capricho del Rey sheet; facts are reported from travel guides and press, the rest is marked to confirm.

## Changed 11 Dec 2026 (design review decisions)

- Design: Option 2 "Postal tropical" chosen. Option 1 and the option switch removed. Solid borders instead of dashed; fewer pills ("Por confirmar" is now a text marker).
- Phone header on one line (62 px): logo, ES/EN, "Cotizar", menu button.
- Inicio: a strip of recent groups; testimonials and event photos moved to Apoyo.
- Grupo y fechas: nav label renamed; "Pedir propuesta" on each size card opens the form with the group size filled in; calendar with two bands, and a month list on phones.
- Cómo llegar: travel times as proportional bars; new lead line (drive times only).
- Sedes: the same four figures for every venue, plus a room table per venue.
- Apoyo: contact card with WhatsApp, ten planner questions, testimonials, then the form.
- Form: required fields, month and year, "Otro" opens a text box, group size, spam trap, privacy notice line, confirmation of next steps.
- WhatsApp: contact card, footer, and a floating button on phones. Until the OCV number is confirmed, the link opens WhatsApp with the message ready and no number.
- PDFs: the fact sheet, the two sample sheets and the three sample itineraries rebuilt in Option 2 (Jost and Figtree, Option 2 colours, solid borders). `source/pdf_option2.py` applies the look in all three build scripts. The fact sheet's road line now matches the page (drive times only), and "≈ 7 km" is marked to confirm.
- Figures: "10 vuelos nacionales diarios" replaced with AFAC air arrivals (349,874 in 2025); "4 de cada 5" line removed; "≈ 7 km" marked Por confirmar.

## Added 10 Dec 2026 (draft copy, for review)

- "¿Por qué Ixtapa-Zihuatanejo? / Why Ixtapa-Zihuatanejo?": three reasons, right after the landing photo and above the three figures.
- "¿Vienes de Estados Unidos o Canadá? / Planning from the U.S. or Canada?": the official Canadian and U.S. advisories, checked 10 Dec 2026, inside Cómo llegar. Re-check monthly.

## Status of the content (23 Nov 2026)

- Figures show their source and date. Anything marked **Por confirmar / To confirm** is not verified yet:
  - air gateways, flight times and frequencies (confirm with OMA and airlines);
  - airport transfer times (to be timed);
  - the distance and transfer time between Ixtapa and Zihuatanejo;
  - guest-room counts for Azul Ixtapa and Thompson Zihuatanejo (from listings).
- Placeholders still to fill: the named contact and WhatsApp number, the official URL, the fact-sheet QR code, testimonials and recent-group sizes, the privacy notice.
- Photos: written permission from people shown, and photographer and hotel credit, are needed before any public use.
- Venue capacities are self-reported by each venue, not inspected.

## For the live site

The brief calls for plain static HTML on, or linked from, ixtapazihuatanejo.travel, with the enquiry form writing to a shared spreadsheet (the enquiry log). This React prototype is for review only. The copy, layout and fact sheet carry over to the live build.
