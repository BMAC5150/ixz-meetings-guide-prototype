"""Sample venue sheet (Azul Ixtapa) and sample experience profile (Paseo Capricho del Rey), ES and EN, HTML printed to PDF."""
import asyncio, base64, html, pathlib
from playwright.async_api import async_playwright
import sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from pdf_option2 import restyle  # Option 2 look, chosen 11 Dec 2026

ROOT = pathlib.Path('/home/claude/fs')
OUT = ROOT / 'samples'
OUT.mkdir(exist_ok=True)
FONTS = ROOT / 'node_modules/@fontsource'
E = html.escape


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


def face(family, path, weight, style='normal'):
    return (f"@font-face{{font-family:'{family}';font-style:{style};font-weight:{weight};"
            f"src:url(data:font/woff2;base64,{b64(path)}) format('woff2');}}")


FONT_CSS = ''.join([
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2', 300),
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2', 600),
    face('Outfit', FONTS / 'outfit/files/outfit-latin-400-normal.woff2', 400),
    face('Outfit', FONTS / 'outfit/files/outfit-latin-600-normal.woff2', 600),
    "@font-face{font-family:'Approx';src:local('DejaVu Sans');unicode-range:U+2248,U+2192;}",
])

FRET = '''<svg class="fret" aria-hidden="true"><defs>
<pattern id="fr" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#124B6F" stroke-width="2.2"/></pattern></defs>
<rect width="100%" height="100%" fill="url(#fr)"/></svg>'''

CSS = FONT_CSS + '''
@page{size:Letter;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:'Outfit','Approx',sans-serif;color:#0D2533;font-size:9.4pt;line-height:1.36;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;background:#F6EEDF;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.draft{background:#E9DFCB;color:#0A3D5C;text-align:center;font-size:7pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:3pt 0;flex:0 0 auto}
.band{position:relative;overflow:hidden;background:#0A3D5C url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2288%22%20height%3D%2248%22%3E%3Cpath%20d%3D%22M0%2044%20H10%20V34%20H20%20V24%20H30%20V14%20H40%20V4%20H78%20V36%20H52%20V18%20H64%20V26%22%20fill%3D%22none%22%20stroke%3D%22%23124B6F%22%20stroke-width%3D%222.2%22/%3E%3C/svg%3E') repeat;color:#FFF9EE;flex:0 0 auto;padding:.26in .5in .22in}
.band .in{position:relative;display:flex;justify-content:space-between;align-items:flex-end;gap:16pt}
.band.cont{padding:.14in .5in .12in}.band.cont .title{font-size:19pt}.band.cont .sub,.band.cont .kicker{display:none}
.kicker{font-size:7.5pt;letter-spacing:.18em;text-transform:uppercase;color:#8FD8E8}
.title{font-family:'Cormorant',serif;font-weight:600;font-size:27pt;line-height:1.02;margin:3pt 0 0}
.sub{font-size:9.5pt;color:#CFE6EE;margin-top:3pt}
.brand{font-family:'Cormorant',serif;font-weight:600;font-size:11.5pt;text-align:right;line-height:1.2}
.brand small{display:block;font-family:'Outfit',sans-serif;font-weight:400;font-size:7pt;color:#8FD8E8;letter-spacing:.06em}
.body{padding:.18in .5in 0;display:flex;flex-direction:column;gap:.11in;flex:1 1 auto;min-height:0}
h2{font-family:'Cormorant',serif;font-weight:600;font-size:16pt;color:#0A3D5C;margin:0;line-height:1.1}
h3{font-size:7.6pt;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#0E7C86;margin:0 0 4pt}
p{margin:0}
.lead{font-size:9.8pt;color:#1C3747;margin-top:2pt}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:7pt}
.tile{background:#FFF9EE;border-radius:11pt;padding:5.5pt 9pt}
.tile .n{font-family:'Cormorant','Approx',serif;font-weight:600;font-size:17pt;line-height:1;color:#0A3D5C;font-variant-numeric:lining-nums}
.tile .l{font-size:8.2pt;margin-top:2pt}
.tile .s{font-size:6.6pt;color:#4A5E6A;margin-top:2pt}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:9pt}
.card{background:#FFF9EE;border-radius:11pt;padding:8pt 10pt}
.kv{display:grid;grid-template-columns:auto 1fr;gap:2.5pt 9pt;font-size:8.6pt}
.kv b{font-weight:600;color:#0A3D5C;white-space:nowrap}
table{border-collapse:collapse;width:100%}
.t th{font-size:6.8pt;letter-spacing:.06em;text-transform:uppercase;color:#FFF9EE;background:#0A3D5C;text-align:right;padding:3.5pt 5pt;font-weight:600}
.t th:first-child{text-align:left;border-top-left-radius:6pt}
.t th:last-child{border-top-right-radius:6pt}
.t td{font-size:8.2pt;padding:2.6pt 5pt;border-bottom:.6pt solid #E1D6C2;text-align:right;font-variant-numeric:lining-nums tabular-nums}
.t td:first-child{text-align:left}
.t tr.grp td{background:#E4F0F5;font-weight:600;color:#0A3D5C;font-size:7.4pt;letter-spacing:.06em;text-transform:uppercase;text-align:left;padding:3pt 5pt}
.t tr.main td{font-weight:600}
.t td small{color:#4A5E6A;font-size:7pt}
.tbl{background:#FFF9EE;border-radius:11pt;padding:0 0 4pt;overflow:hidden}
.flag{display:inline-block;background:#FCE3D8;color:#8A3416;font-weight:600;font-size:6.4pt;letter-spacing:.05em;text-transform:uppercase;padding:1pt 5pt;border-radius:99pt;vertical-align:middle;white-space:nowrap}
.ok{display:inline-block;background:#D7EEDF;color:#1E5B38;font-weight:600;font-size:6.4pt;letter-spacing:.05em;text-transform:uppercase;padding:1pt 5pt;border-radius:99pt;white-space:nowrap}
.prop{display:inline-block;background:#E4F0F5;color:#0A3D5C;font-weight:600;font-size:6.4pt;letter-spacing:.05em;text-transform:uppercase;padding:1pt 5pt;border-radius:99pt;white-space:nowrap}
.note{font-size:7.2pt;color:#4A5E6A;margin-top:4pt}
.notes{font-size:8.2pt;margin:0;padding-left:12pt}
.notes li{margin:1.5pt 0}
.planbox{background:#FFFFFF;border:1.2pt solid #0A3D5C;border-radius:11pt;padding:8pt 10pt;position:relative}
.stamp{display:inline-block;white-space:nowrap;background:#0A3D5C;color:#FFF9EE;font-weight:600;font-size:7pt;letter-spacing:.09em;text-transform:uppercase;padding:3pt 8pt;border-radius:5pt}
.sources{font-size:6.8pt;color:#4A5E6A;line-height:1.35;border-top:.6pt solid #CFC3AC;padding-top:5pt;margin-top:auto}
.sources b{color:#1C3747}
.foot{flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;padding:.1in .5in .2in;font-size:7pt;color:#4A5E6A}
.foot .wm{font-family:'Cormorant',serif;font-weight:600;font-size:9.5pt;color:#0A3D5C}
.ops td{font-size:8pt;padding:2pt 6pt;border-bottom:.6pt solid #E1D6C2;vertical-align:top;text-align:left}
.t.ops th{text-align:left}.t.ops th:last-child{text-align:right}
.ops td:first-child{font-weight:600;color:#0A3D5C;width:1.45in}
.ops td:last-child{width:1.0in;text-align:right}
.check{font-size:8.1pt;margin:0;padding:0;list-style:none}
.check li{padding-left:15pt;position:relative;margin:1.5pt 0}
.check.two{columns:2;column-gap:16pt}.check.two li{break-inside:avoid}
.check li:before{content:'';position:absolute;left:0;top:2pt;width:8pt;height:8pt;border:1.2pt solid #0E7C86;border-radius:2pt}
'''


def page(t, inner, n, total):
    return f'''<section class="page"><div class="draft">{E(t['draft'])}</div>
<header class="band{" cont" if n > 1 else ""}"><div class="in"><div><div class="kicker">{E(t['kicker'])}</div><div class="title">{E(t['title'])}</div><div class="sub">{E(t['sub'])}</div></div>
<div class="brand">Ixtapa · Zihuatanejo<small>{E(t['guide'])}</small></div></div></header>
<div class="body">{inner}</div>
<footer class="foot"><span class="wm">{E(t['title'])}</span><span>{E(t['asof'])} · {E(t['pg'])} {n} / {total}</span></footer></section>'''


def doc(t, pages):
    total = len(pages)
    body = ''.join(page(t, p, i + 1, total) for i, p in enumerate(pages))
    return (f'<!DOCTYPE html><html lang="{t["lang"]}"><head><meta charset="utf-8"><title>{E(t["doctitle"])}</title>'
            f'<meta name="author" content="OCV Ixtapa-Zihuatanejo"><style>{CSS}</style></head><body>{body}</body></html>')


# ---------------------------------------------------------------- venue sheet: Azul Ixtapa
# Published by the hotel (azulixtapa.com/en/groups-and-events, read 10-11 Dec 2026). Self-reported.
ROOMS = [  # group key, name, m2, auditorium, classroom, banquet, cocktail, imperial ('' = not published)
    ('cc', 'Centro de Convenciones · completo|Convention Center · full', '1,790.75', '2,400', '1,500', '1,300', '1,900', '', 'main'),
    ('cc', 'Zeus', '735.15', '836', '500', '600', '790', '', ''),
    ('cc', 'Tritón, Poseidón, Apolo, Ares, Neptuno, Cronos · c/u|Tritón, Poseidón, Apolo, Ares, Neptuno, Cronos · each', '177.62', '180', '120', '130', '200', '50', ''),
    ('cc', 'Foyer', '356.70', '150', '120', '200', '200', '50', ''),
    ('gs', 'Gran Salón Ixtapa · completo|Gran Salón Ixtapa · full', '500', '650', '300', '360', '700', '', 'main'),
    ('gs', 'Playa Linda, Playa La Ropa, Playa Quieta, Playa La Madera · c/u|Playa Linda, Playa La Ropa, Playa Quieta, Playa La Madera · each', '125', '150', '70', '90', '100', '50', ''),
    ('up', 'Venus, Afrodita, Diana, Artemisa · c/u|Venus, Afrodita, Diana, Artemisa · each', '84', '65', '50', '50', '80', '35', ''),
    ('up', 'Mitades A y B de cada una · c/u|A and B halves of each · each', '42', '30', '20', '20', '35', '15', ''),
    ('up', 'Gea', '63', '', '', '', '', '20', ''),
    ('up', 'Terraza de las Diosas', '297', '', '', '80', '100', '', ''),
    ('hl', 'Hall 1 y Hall 4 · c/u|Hall 1 and Hall 4 · each', '', '60', '50', '', '', '25', ''),
    ('hl', 'Hall 2 y Hall 3 · c/u|Hall 2 and Hall 3 · each', '', '30', '20', '', '', '15', ''),
]
OUTDOOR = [  # name, cocktail, banquet
    ('Campo de fútbol|Football field', '2,500', '1,800'),
    ('Forum', '800', '750'),
    ('Jardín Olimpo|Olimpo Garden', '100 / 1,000*', '800'),
    ('Terraza de la alberca|Pool Terrace', '300', '250'),
    ('Oyster Bar (restaurante sobre el mar)|Oyster Bar (restaurant above the sea)', '180', '150'),
    ('Arenero (junto a la playa)|Arenero (by the beach)', '100', '30'),
]

V = {
 'es': {
  'lang': 'es', 'file': 'Muestra-ficha-de-sede-Azul-Ixtapa-ES', 'doctitle': 'Ficha de sede (muestra) · Azul Ixtapa · Ixtapa-Zihuatanejo',
  'draft': 'Muestra para revisión de la OCV · borrador · no distribuir', 'kicker': 'Ficha de sede · Muestra',
  'title': 'Azul Ixtapa', 'sub': 'Grand Resort, Beach Resort y Centro de Convenciones · Ixtapa, Zona Hotelera II',
  'guide': 'Guía para organizadores de reuniones', 'asof': 'Datos al 11 dic 2026', 'pg': 'Página',
  'tiles': [('1,790.75 m²', 'salón más grande · 2,400 en auditorio', 'Hotel, autodeclarado'),
            ('7', 'divisiones del salón: Zeus y seis salones', 'Hotel, autodeclarado'),
            ('500 m²', 'Gran Salón Ixtapa · 650 en auditorio', 'Hotel, autodeclarado'),
            ('≈ 723', 'habitaciones en 2 hoteles', 'Listados · por confirmar')],
  'genT': 'Datos generales', 'gen': [('Zona', 'Ixtapa · Punta Ixtapa, Zona Hotelera II'),
         ('Hoteles', 'Azul Ixtapa Grand Resort y Azul Ixtapa Beach Resort'),
         ('Habitaciones', '≈ 323 + ≈ 400, según listados de distribuidores'),
         ('Plan', 'Todo incluido, según listados'),
         ('Aeropuerto', '≈ 25 min a Ixtapa, por cronometrar')],
  'svcT': 'Servicios y contacto', 'svc': [('Lobby', 'Con aire acondicionado: registro, coffee breaks, exposiciones'),
         ('Audio y video', 'Equipo propio, según el hotel; detalle por confirmar'),
         ('Alimentos', 'Banquetes del hotel; menús por confirmar'),
         ('Accesibilidad', 'Por confirmar con la sede'),
         ('Contacto de grupos', 'Por confirmar: el sitio del hotel no lo publica')],
  'roomsT': 'Salones · capacidades máximas', 'cols': ['Salón', 'm²', 'Auditorio', 'Escuela', 'Banquete', 'Coctel', 'Imperial'],
  'groups': {'cc': 'Centro de Convenciones · divisible en siete', 'gs': 'Gran Salón Ixtapa · divisible en cuatro, más lobby', 'up': 'Nivel superior · salones con vista al mar', 'hl': 'Halls · grupos pequeños'},
  'roomsNote': 'Capacidades máximas publicadas por el hotel; el montaje, el escenario y el audio y video las reducen. Las divisiones no suman inventario extra. «—» = no publicado. Los halls se describen «hasta 25 personas» pero se publican con 60 en auditorio: por confirmar. Alturas de techo, carga de piso y tomas de corriente: por confirmar.',
  'outT': 'Espacios al aire libre y restaurantes', 'outCols': ['Espacio', 'Coctel', 'Banquete'],
  'outNote': '*El hotel publica 100 en la sección de eventos y 1,000 en la de bodas: por conciliar. Junio a octubre: plan bajo techo para todo evento al aire libre. La Terraza Buganvilias aparece sin capacidad.',
  # page 2
  'planT': 'Plano del Centro de Convenciones', 'stamp': 'Esquema ilustrativo · no es el plano del hotel',
  'planLead': 'Dibujado con las superficies que publica el hotel, en proporción. La posición de los salones, las puertas y el acceso son supuestos. Lo sustituye el plano oficial de la sede, firmado y con fecha.',
  'zeus': 'Zeus', 'foyer': 'Foyer', 'entry': 'Acceso (supuesto)', 'aud': 'aud.', 'wall': 'Muro móvil (supuesto)',
  'gsT': 'Gran Salón Ixtapa', 'lobby': 'Lobby · superficie no publicada',
  'checkT': 'Lo que la sede debe confirmar para la ficha final',
  'check': ['Plano oficial a escala, con medidas, puertas, columnas y salidas de emergencia',
            'Altura de techo y carga de piso por salón; acceso para montaje y descarga',
            'Tomas de corriente, puntos de colgado e internet dedicado (Mbps)',
            'Las divisiones suman 1,800.87 m² y el total publicado es 1,790.75 m²: conciliar',
            'Una sola capacidad de auditorio para todos los materiales: hoy circulan 2,200, 2,400 y «más de 2,500»',
            'Habitaciones por hotel y por tipo, y bloque típico para grupos entre semana',
            'Nombre, WhatsApp y correo del contacto de grupos',
            'Accesibilidad: rampas, elevadores, sanitarios accesibles'],
  'srcT': 'Fuentes',
  'sources': 'Salones, capacidades y espacios al aire libre: azulixtapa.com, «Groups and events», consultado el 11 dic 2026 (autodeclarado). Habitaciones y plan: listados de distribuidores (autodeclarado; por confirmar). Aeropuerto: OCV (por cronometrar). Centro de convenciones en dos niveles: Briefing PCMA, nov 2026.',
  'owner': 'Responsable de los datos: Azul Ixtapa, con visto bueno de la OCV · Revisión: cada seis meses · Formato: ficha estándar de sede de la guía',
 },
 'en': {
  'lang': 'en', 'file': 'Sample-venue-sheet-Azul-Ixtapa-EN', 'doctitle': 'Venue sheet (sample) · Azul Ixtapa · Ixtapa-Zihuatanejo',
  'draft': 'Sample for OCV review · draft · do not distribute', 'kicker': 'Venue sheet · Sample',
  'title': 'Azul Ixtapa', 'sub': 'Grand Resort, Beach Resort and Convention Center · Ixtapa, Hotel Zone II',
  'guide': 'Meeting planners guide', 'asof': 'Figures as of 11 Dec 2026', 'pg': 'Page',
  'tiles': [('1,790.75 m²', 'largest hall · 2,400 theatre-style', 'Hotel, self-reported'),
            ('7', 'hall divisions: Zeus plus six rooms', 'Hotel, self-reported'),
            ('500 m²', 'Gran Salón Ixtapa · 650 theatre-style', 'Hotel, self-reported'),
            ('≈ 723', 'guest rooms in 2 hotels', 'Listings · to confirm')],
  'genT': 'At a glance', 'gen': [('Zone', 'Ixtapa · Punta Ixtapa, Hotel Zone II'),
         ('Hotels', 'Azul Ixtapa Grand Resort and Azul Ixtapa Beach Resort'),
         ('Rooms', '≈ 323 + ≈ 400, per distributor listings'),
         ('Plan', 'All-inclusive, per listings'),
         ('Airport', '≈ 25 min to Ixtapa, to be timed')],
  'svcT': 'Services and contact', 'svc': [('Lobby', 'Air-conditioned: registration, coffee breaks, exhibits'),
         ('AV', 'In-house equipment, per the hotel; detail to confirm'),
         ('Food and beverage', 'Hotel banquets; menus to confirm'),
         ('Accessibility', 'To confirm with the venue'),
         ('Group sales contact', 'To confirm: not published on the hotel site')],
  'roomsT': 'Meeting rooms · maximum capacities', 'cols': ['Room', 'm²', 'Theatre', 'Classroom', 'Banquet', 'Reception', 'Boardroom'],
  'groups': {'cc': 'Convention Center · divisible into seven', 'gs': 'Gran Salón Ixtapa · divisible into four, plus lobby', 'up': 'Upper level · sea-view rooms', 'hl': 'Halls · small groups'},
  'roomsNote': 'Maximum capacities as published by the hotel; set-up, staging and AV reduce them. Divisions do not add inventory. "—" = not published. The halls are described as "up to 25 people" but published at 60 theatre-style: to confirm. Ceiling heights, floor load and power points: to confirm.',
  'outT': 'Outdoor and restaurant venues', 'outCols': ['Venue', 'Reception', 'Banquet'],
  'outNote': '*The hotel publishes 100 in its events section and 1,000 in its weddings section: to reconcile. June to October: an indoor plan for every outdoor event. Buganvilias Terrace is listed without a capacity.',
  'planT': 'Convention Center floor plan', 'stamp': 'Illustrative diagram · not the hotel\'s plan',
  'planLead': 'Room areas are drawn in proportion to the hotel\'s published figures. Room positions, doors and the entrance are assumed. The venue\'s official signed and dated plan replaces it.',
  'zeus': 'Zeus', 'foyer': 'Foyer', 'entry': 'Entrance (assumed)', 'aud': 'theatre', 'wall': 'Movable wall (assumed)',
  'gsT': 'Gran Salón Ixtapa', 'lobby': 'Lobby · area not published',
  'checkT': 'What the venue must confirm for the final sheet',
  'check': ['Official scaled plan with dimensions, doors, columns and emergency exits',
            'Ceiling height and floor load per room; load-in and set-up access',
            'Power points, rigging points and dedicated internet (Mbps)',
            'The divisions add up to 1,800.87 m² against a published total of 1,790.75 m²: reconcile',
            'One theatre capacity for all materials: 2,200, 2,400 and "more than 2,500" are all in circulation',
            'Rooms by hotel and type, and a typical midweek group block',
            'Name, WhatsApp and email of the group sales contact',
            'Accessibility: ramps, lifts, accessible restrooms'],
  'srcT': 'Sources',
  'sources': 'Rooms, capacities and outdoor venues: azulixtapa.com, "Groups and events", read 11 Dec 2026 (self-reported). Guest rooms and plan: distributor listings (self-reported; to confirm). Airport: OCV (to be timed). Convention center on two levels: PCMA briefing, Nov 2026.',
  'owner': 'Data owner: Azul Ixtapa, signed off by the OCV · Reviewed every six months · Format: the guide\'s standard venue sheet',
 },
}


def pick(s, lang):
    return s.split('|')[1 if lang == 'en' else 0] if '|' in s else s


def venue_pages(t):
    tiles = ''.join(f'<div class="tile"><div class="n">{E(n)}</div><div class="l">{E(l)}</div><div class="s">{E(s)}</div></div>' for n, l, s in t['tiles'])
    kv = lambda rows: '<div class="kv">' + ''.join(f'<b>{E(k)}</b><span>{E(v)}</span>' for k, v in rows) + '</div>'
    head = ''.join(f'<th>{E(c)}</th>' for c in t['cols'])
    body, last = '', None
    for g, name, *vals, cls in ROOMS:
        if g != last:
            body += f'<tr class="grp"><td colspan="7">{E(t["groups"][g])}</td></tr>'
            last = g
        cells = ''.join(f'<td>{E(v) if v else "—"}</td>' for v in vals)
        body += f'<tr class="{cls}"><td>{E(pick(name, t["lang"]))}</td>{cells}</tr>'
    ohead = ''.join(f'<th>{E(c)}</th>' for c in t['outCols'])
    obody = ''.join(f'<tr><td>{E(pick(n, t["lang"]))}</td><td>{E(c)}</td><td>{E(b)}</td></tr>' for n, c, b in OUTDOOR)
    p1 = f'''<div class="tiles">{tiles}</div>
<div class="grid2"><div class="card"><h3>{E(t['genT'])}</h3>{kv(t['gen'])}</div><div class="card"><h3>{E(t['svcT'])}</h3>{kv(t['svc'])}</div></div>
<div><h2>{E(t['roomsT'])}</h2><div class="tbl" style="margin-top:5pt"><table class="t"><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>
<p class="note">{E(t['roomsNote'])}</p></div>
'''
    p2 = f'''<div><h2>{E(t['planT'])}</h2><p class="lead">{E(t['planLead'])}</p></div>
<div class="planbox"><span class="stamp">{E(t['stamp'])}</span>{plan_svg(t)}</div>
<div class="grid2" style="grid-template-columns:1fr 1fr;align-items:start"><div><h3>{E(t['outT'])}</h3><div class="tbl"><table class="t"><thead><tr>{ohead}</tr></thead><tbody>{obody}</tbody></table></div>
<p class="note">{E(t['outNote'])}</p></div><div class="planbox"><h3>{E(t['gsT'])}</h3>{gs_svg(t)}</div></div>
<div class="card"><h3>{E(t['checkT'])}</h3><ul class="check two">{''.join(f'<li>{E(c)}</li>' for c in t['check'])}</ul></div>
<div class="sources"><b>{E(t['srcT'])}.</b> {E(t['sources'])}<br>{E(t['owner'])}</div>'''
    return [p1, p2]


def plan_svg(t):
    # proportional areas: hall 600 x 300 units for 1,800.87 m2 of divisions; foyer strip below
    W, H = 600, 210
    zw = round(W * 735.15 / 1800.87)            # Zeus width, full height
    rw, rh = (W - zw) / 3, H / 2                 # six rooms in 3 x 2
    fh = round(356.70 / 1800.87 * W * H / W)     # foyer height across full width
    names = ['Tritón', 'Poseidón', 'Apolo', 'Ares', 'Neptuno', 'Cronos']
    ox, oy = 30, 30
    s = [f'<svg viewBox="0 0 660 {H + fh + oy + 82}" width="80%" style="display:block;margin:4pt auto 0" font-family="Outfit, sans-serif">']
    s.append(f'<rect x="{ox}" y="{oy}" width="{W}" height="{H + fh}" fill="#F3F8FA" stroke="#0A3D5C" stroke-width="2.4"/>')
    # Zeus
    s.append(f'<rect x="{ox}" y="{oy}" width="{zw}" height="{H}" fill="#DCEEF3" stroke="#0A3D5C" stroke-width="1.2"/>')
    s.append(f'<text x="{ox + zw/2}" y="{oy + H/2 - 8}" text-anchor="middle" font-size="22" font-weight="600" fill="#0A3D5C">{E(t["zeus"])}</text>')
    s.append(f'<text x="{ox + zw/2}" y="{oy + H/2 + 14}" text-anchor="middle" font-size="13" fill="#1C3747">735.15 m² · 836 {E(t["aud"])}</text>')
    for i, n in enumerate(names):
        cx, cy = ox + zw + (i % 3) * rw, oy + (i // 3) * rh
        s.append(f'<rect x="{cx:.1f}" y="{cy:.1f}" width="{rw:.1f}" height="{rh:.1f}" fill="#FFFFFF" stroke="#0A3D5C" stroke-width="1.2"/>')
        s.append(f'<text x="{cx + rw/2:.1f}" y="{cy + rh/2 - 4:.1f}" text-anchor="middle" font-size="14" font-weight="600" fill="#0A3D5C">{n}</text>')
        s.append(f'<text x="{cx + rw/2:.1f}" y="{cy + rh/2 + 13:.1f}" text-anchor="middle" font-size="10.5" fill="#1C3747">177.62 m² · 180</text>')
    # movable walls dashed (assumed): Zeus boundary and room boundaries
    s.append(f'<line x1="{ox + zw}" y1="{oy}" x2="{ox + zw}" y2="{oy + H}" stroke="#0E7C86" stroke-width="3" stroke-dasharray="7 5"/>')
    # foyer
    fy = oy + H
    s.append(f'<rect x="{ox}" y="{fy}" width="{W}" height="{fh}" fill="#F6EEDF" stroke="#0A3D5C" stroke-width="1.2"/>')
    s.append(f'<text x="{ox + W/2}" y="{fy + fh/2 + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="#0A3D5C">{E(t["foyer"])} · 356.70 m²</text>')
    # entrance arrow (assumed)
    ax = ox + W/2
    s.append(f'<path d="M{ax} {fy + fh + 38} V{fy + fh + 6}" stroke="#0A3D5C" stroke-width="2.4" marker-end="url(#ar)"/>')
    s.append('<defs><marker id="ar" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#0A3D5C"/></marker></defs>')
    s.append(f'<text x="{ax + 10}" y="{fy + fh + 32}" font-size="12" fill="#1C3747">{E(t["entry"])}</text>')
    # legend
    ly = fy + fh + 64
    s.append(f'<line x1="{ox}" y1="{ly}" x2="{ox + 34}" y2="{ly}" stroke="#0E7C86" stroke-width="3" stroke-dasharray="7 5"/>')
    s.append(f'<text x="{ox + 42}" y="{ly + 4}" font-size="11.5" fill="#1C3747">{E(t["wall"])}</text>')
    s.append(f'<text x="{ox + W}" y="{ly + 4}" text-anchor="end" font-size="11.5" fill="#1C3747">1,790.75 m² · 2,400 {E(t["aud"])}</text>')
    s.append('</svg>')
    return ''.join(s)


def gs_svg(t):
    W, H = 400, 125
    ox, oy = 10, 10
    lob = 34
    names = ['Playa Linda', 'Playa La Ropa', 'Playa Quieta', 'Playa La Madera']
    s = [f'<svg viewBox="0 0 420 {H + lob + 40}" width="100%" style="display:block" font-family="Outfit, sans-serif">']
    s.append(f'<rect x="{ox}" y="{oy}" width="{W}" height="{H}" fill="#F3F8FA" stroke="#0A3D5C" stroke-width="2.2"/>')
    for i, n in enumerate(names):
        x = ox + i * W / 4
        s.append(f'<rect x="{x}" y="{oy}" width="{W/4}" height="{H}" fill="#FFFFFF" stroke="#0A3D5C" stroke-width="1.1"/>')
        a, b = (n.split(' ', 1) + [''])[:2]
        s.append(f'<text x="{x + W/8}" y="{oy + H/2 - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#0A3D5C">{a}</text>')
        s.append(f'<text x="{x + W/8}" y="{oy + H/2 + 5}" text-anchor="middle" font-size="12" font-weight="600" fill="#0A3D5C">{b}</text>')
        s.append(f'<text x="{x + W/8}" y="{oy + H/2 + 22}" text-anchor="middle" font-size="10" fill="#1C3747">125 m² · 150</text>')
    s.append(f'<rect x="{ox}" y="{oy + H}" width="{W}" height="{lob}" fill="#F6EEDF" stroke="#0A3D5C" stroke-width="1.1" stroke-dasharray="5 4"/>')
    s.append(f'<text x="{ox + W/2}" y="{oy + H + lob/2 + 4}" text-anchor="middle" font-size="11" fill="#1C3747">{E(t["lobby"])}</text>')
    s.append(f'<text x="{ox + W}" y="{oy + H + lob + 24}" text-anchor="end" font-size="11" fill="#1C3747">500 m² · 650 {E(t["aud"])}</text>')
    s.append('</svg>')
    return ''.join(s)


# ---------------------------------------------------------------- experience profile: Paseo Capricho del Rey
X = {
 'es': {
  'lang': 'es', 'file': 'Muestra-ficha-de-experiencia-Capricho-del-Rey-ES', 'doctitle': 'Ficha de experiencia (muestra) · Recepción en el Paseo Capricho del Rey',
  'draft': 'Muestra para revisión de la OCV · borrador · no distribuir', 'kicker': 'Ficha de experiencia · Muestra · Reunión',
  'title': 'Recepción en Capricho del Rey', 'sub': 'Coctel o cena del grupo en el Paseo Capricho del Rey, frente a la bahía de Zihuatanejo',
  'guide': 'Guía para organizadores de reuniones', 'asof': 'Datos al 11 dic 2026', 'pg': 'Página',
  'whatT': 'Qué es',
  'what': 'El Paseo Capricho del Rey es un paseo frente al mar en Zihuatanejo, desde Playa La Ropa hacia Playa Las Gatas, con esculturas de bronce, un mirador sobre la bahía y la estatua del rey purépecha Caltzontzin. Lo inauguró el Gobierno de Guerrero el 6 de noviembre de 2024. Ya ha recibido dos festivales gastronómicos organizados por CANIRAC Zihuatanejo, uno de ellos con la OCV.',
  'propT': 'La experiencia que proponemos', 'propTag': 'Propuesta · por validar',
  'prop': 'Coctel de bienvenida o cena del grupo en el Paseo, con cocina de la Costa Grande (tiritas, pescado a la talla) preparada por restauranteros locales. Un cierre que solo se puede vivir aquí, a minutos del centro de Zihuatanejo.',
  'tiles': [('6 nov 2024', 'inauguración del Paseo', 'El Financiero, 6 nov 2024'),
            ('2', 'festivales gastronómicos ya realizados ahí', 'Prensa, 2024–2025'),
            ('Por confirmar', 'personas, mínimo y máximo', 'Requiere visita técnica')],
  'opsT': 'Ficha operativa', 'opsCols': ['Campo', 'Dato', 'Estado'],
  'ops': [('Lugar', 'Paseo Capricho del Rey, Playa La Ropa, Zihuatanejo', 'ok', 'Verificado'),
          ('Uso para eventos', 'Sede de Guerrero Culinario (dic 2024) y del festival Sabor a Mar (CANIRAC con la OCV y el Ayuntamiento)', 'ok', 'Reportado'),
          ('Personas', 'Mínimo y máximo para coctel y para cena', 'flag', 'Por confirmar'),
          ('Duración y horario', '2 a 3 horas al atardecer', 'prop', 'Propuesta'),
          ('Permiso', 'Uso de espacio público: quién lo otorga, plazos y costo', 'flag', 'Por confirmar'),
          ('Servicios en sitio', 'Luz, tomas de corriente, sanitarios, agua, zona de cocina', 'flag', 'Por confirmar'),
          ('Transporte', 'Autobús desde los hoteles de Ixtapa; tiempo por cronometrar; dónde se para', 'flag', 'Por confirmar'),
          ('Plan de lluvia', 'Obligatorio de junio a octubre: sede bajo techo alterna y hora límite para decidir', 'flag', 'Por confirmar'),
          ('Operador y alimentos', 'Quién opera y quién cocina (DMC, restauranteros de CANIRAC)', 'flag', 'Por confirmar'),
          ('Socio de la comunidad y pago', 'Quién recibe el beneficio y cómo se le paga', 'flag', 'Por confirmar'),
          ('Accesibilidad', 'Rampas, pendientes, distancia a pie desde el autobús', 'flag', 'Por confirmar'),
          ('Precio', 'Por persona, con qué incluye', 'flag', 'Por confirmar'),
          ('Contacto', 'Nombre, WhatsApp y correo del operador', 'flag', 'Por confirmar')],
  'mapT': 'Ubicación', 'stamp': 'Esquema ilustrativo · no a escala',
  'bay': 'Bahía de Zihuatanejo', 'town': 'Centro de Zihuatanejo', 'ropa': 'Playa La Ropa', 'gatas': 'Playa Las Gatas', 'paseo': 'Paseo Capricho del Rey', 'mirador': 'Mirador', 'statue': 'Estatua del rey Caltzontzin',
  'checkT': 'Lo que la OCV debe reunir antes de publicarla',
  'check': ['Visita técnica con medidas: capacidad para coctel y para cena', 'Permiso por escrito y autoridad responsable del Paseo', 'Plan bajo techo para junio a octubre, con sede y hora límite',
            'Operador con seguro de responsabilidad civil y cotización por persona', 'Tiempo de traslado cronometrado desde Ixtapa', 'Fotos con derechos y crédito'],
  'rule': 'Solo se publica en la guía cuando la ficha operativa esté completa.',
  'srcT': 'Fuentes',
  'sources': 'Inauguración: El Financiero, 6 nov 2024. Ubicación, esculturas, mirador y estatua: Food and Pleasure, 15 jul 2025. Guerrero Culinario, 6 a 8 dic 2024: Mexico Daily Post y Food and Pleasure. Festival Sabor a Mar, organizado por CANIRAC Zihuatanejo con la OCV y el Ayuntamiento: Mexico Daily Post, sep 2025. La experiencia propuesta es un borrador de la OCV.',
  'owner': 'Responsable: el operador de la experiencia, con visto bueno de la OCV · Revisión: cada seis meses · Formato: ficha operativa estándar de la guía',
 },
 'en': {
  'lang': 'en', 'file': 'Sample-experience-profile-Capricho-del-Rey-EN', 'doctitle': 'Experience profile (sample) · Reception at Paseo Capricho del Rey',
  'draft': 'Sample for OCV review · draft · do not distribute', 'kicker': 'Experience profile · Sample · Meeting',
  'title': 'Reception at Capricho del Rey', 'sub': 'Group cocktails or dinner on the Paseo Capricho del Rey, facing Zihuatanejo Bay',
  'guide': 'Meeting planners guide', 'asof': 'Figures as of 11 Dec 2026', 'pg': 'Page',
  'whatT': 'What it is',
  'what': 'The Paseo Capricho del Rey is a seafront promenade in Zihuatanejo, running from Playa La Ropa toward Playa Las Gatas, with bronze sculptures, a viewpoint over the bay and a statue of the Purépecha king Caltzontzin. The Guerrero state government opened it on 6 November 2024. It has already hosted two food festivals organised by CANIRAC Zihuatanejo, one of them with the OCV.',
  'propT': 'The experience we propose', 'propTag': 'Proposal · to validate',
  'prop': 'Welcome cocktails or a group dinner on the Paseo, with Costa Grande food (tiritas, pescado a la talla) cooked by local restaurateurs. A close to the day that only happens here, minutes from downtown Zihuatanejo.',
  'tiles': [('6 Nov 2024', 'Paseo opened', 'El Financiero, 6 Nov 2024'),
            ('2', 'food festivals already held there', 'Press, 2024–2025'),
            ('To confirm', 'group size, minimum and maximum', 'Needs a site inspection')],
  'opsT': 'Operating sheet', 'opsCols': ['Field', 'Detail', 'Status'],
  'ops': [('Location', 'Paseo Capricho del Rey, Playa La Ropa, Zihuatanejo', 'ok', 'Verified'),
          ('Event use', 'Host of Guerrero Culinario (Dec 2024) and the Sabor a Mar festival (CANIRAC with the OCV and the municipality)', 'ok', 'Reported'),
          ('Group size', 'Minimum and maximum for cocktails and for dinner', 'flag', 'To confirm'),
          ('Duration and timing', '2 to 3 hours at sunset', 'prop', 'Proposal'),
          ('Permit', 'Use of public space: who grants it, lead time and cost', 'flag', 'To confirm'),
          ('On-site services', 'Lighting, power, restrooms, water, kitchen area', 'flag', 'To confirm'),
          ('Transport', 'Coach from Ixtapa hotels; time to be measured; drop-off point', 'flag', 'To confirm'),
          ('Rain plan', 'Required June to October: indoor alternative and a decision deadline', 'flag', 'To confirm'),
          ('Operator and catering', 'Who runs it and who cooks (DMC, CANIRAC restaurateurs)', 'flag', 'To confirm'),
          ('Community partner and payment', 'Who benefits and how they are paid', 'flag', 'To confirm'),
          ('Accessibility', 'Ramps, slopes, walking distance from the coach', 'flag', 'To confirm'),
          ('Price', 'Per person, with what it includes', 'flag', 'To confirm'),
          ('Contact', 'Operator name, WhatsApp and email', 'flag', 'To confirm')],
  'mapT': 'Location', 'stamp': 'Illustrative diagram · not to scale',
  'bay': 'Zihuatanejo Bay', 'town': 'Downtown Zihuatanejo', 'ropa': 'Playa La Ropa', 'gatas': 'Playa Las Gatas', 'paseo': 'Paseo Capricho del Rey', 'mirador': 'Viewpoint', 'statue': 'Statue of King Caltzontzin',
  'checkT': 'What the OCV must collect before publishing',
  'check': ['Site inspection with measurements: capacity for cocktails and for dinner', 'Written permit and the authority responsible for the Paseo', 'Indoor plan for June to October, with venue and decision deadline',
            'Operator with liability insurance and a per-person quote', 'Measured transfer time from Ixtapa', 'Photos with rights and credit'],
  'rule': 'It goes into the guide only when the operating sheet is complete.',
  'srcT': 'Sources',
  'sources': 'Opening: El Financiero, 6 Nov 2024. Location, sculptures, viewpoint and statue: Food and Pleasure, 15 Jul 2025. Guerrero Culinario, 6–8 Dec 2024: Mexico Daily Post and Food and Pleasure. Sabor a Mar festival, organised by CANIRAC Zihuatanejo with the OCV and the municipality: Mexico Daily Post, Sep 2025. The proposed experience is an OCV draft.',
  'owner': 'Owner: the experience operator, signed off by the OCV · Reviewed every six months · Format: the guide\'s standard operating sheet',
 },
}

# Sample incentive operating sheet: a private group day on Isla Ixtapa (BMAC, 11 Dec 2026).
X2 = {
 'es': {
  'lang': 'es', 'file': 'Muestra-ficha-de-experiencia-Isla-Ixtapa-ES', 'doctitle': 'Ficha de experiencia (muestra) · Día privado en Isla Ixtapa', 'map': 'isla',
  'draft': 'Muestra para revisión de la OCV · borrador · no distribuir', 'kicker': 'Ficha de experiencia · Muestra · Incentivo',
  'title': 'Día privado en Isla Ixtapa', 'sub': 'Lanchas privadas desde Playa Linda, playa y enramada reservadas para el grupo, snorkel y comida de mariscos',
  'guide': 'Guía para organizadores de reuniones', 'asof': 'Datos al 11 dic 2026', 'pg': 'Página',
  'whatT': 'Qué es',
  'what': 'Isla Ixtapa está frente a Playa Linda, a 5 a 10 minutos en lancha. Tiene cuatro playas: Cuachalalate, donde llega la mayoría de las lanchas; Varadero, de agua tranquila; Coral, la mejor para snorkel, sin lanchas de motor por el arrecife; y Carey, sin restaurantes. Hay enramadas de mariscos de restauranteros locales.',
  'propT': 'La experiencia que proponemos', 'propTag': 'Propuesta · por validar',
  'prop': 'Un día solo para los ganadores: lanchas privadas, playa y enramada reservadas, snorkel guiado en Playa Coral y comida de pescado a la talla. Entre semana, sin multitudes. Es el día 2 del itinerario de muestra desde Calgary.',
  'tiles': [('5–10 min', 'en lancha desde el muelle de Playa Linda', 'Lonely Planet; Expedia'),
            ('4', 'playas: Cuachalalate, Varadero, Coral y Carey', 'Guías de viaje'),
            ('Por confirmar', 'personas, mínimo y máximo', 'Requiere visita técnica')],
  'opsT': 'Ficha operativa', 'opsCols': ['Campo', 'Dato', 'Estado'],
  'ops': [('Lugar', 'Isla Ixtapa; embarque en el muelle de Playa Linda', 'ok', 'Reportado'),
          ('Servicio de lanchas', 'Público, diario desde las 8:00; última lancha 17:00 o 18:00, según la fuente', 'ok', 'Reportado'),
          ('Lanchas privadas', 'Cooperativa de Playa Linda: capacidad, chalecos, seguro, permiso de Capitanía', 'flag', 'Por confirmar'),
          ('Personas', 'Mínimo y máximo por enramada y por playa', 'flag', 'Por confirmar'),
          ('Duración y horario', 'Salida 9:30, regreso antes de las 16:00 (unas 6 h)', 'prop', 'Propuesta'),
          ('Comida', 'Enramada reservada: pescado a la talla, tiritas; dietas especiales', 'flag', 'Por confirmar'),
          ('Actividades', 'Snorkel guiado en Playa Coral; kayak; Playa Carey', 'flag', 'Por confirmar'),
          ('Plan de lluvia y oleaje', 'Junio a octubre: fecha alterna o plan en tierra; decidir la tarde anterior', 'flag', 'Por confirmar'),
          ('Seguridad en el agua', 'Guía con primeros auxilios; chalecos para todos', 'flag', 'Por confirmar'),
          ('Socio de la comunidad y pago', 'Cooperativa y restauranteros: quién recibe y cómo', 'flag', 'Por confirmar'),
          ('Accesibilidad', 'Embarque en muelle o playa; opción para quien no aborda', 'flag', 'Por confirmar'),
          ('Precio y contacto', 'Por persona y qué incluye; operador, WhatsApp y correo', 'flag', 'Por confirmar')],
  'mapT': 'Ubicación', 'stamp': 'Esquema ilustrativo · no a escala',
  'isla': 'Isla Ixtapa', 'linda': 'Playa Linda', 'muelle': 'Muelle', 'hotels': 'Zona hotelera de Ixtapa', 'boat': '5–10 min',
  'beaches': ['Cuachalalate', 'Varadero', 'Coral', 'Carey'], 'sea': 'Océano Pacífico',
  'checkT': 'Lo que la OCV debe reunir antes de publicarla',
  'check': ['Visita técnica: playa, enramada y capacidad', 'Lancheros con permiso de Capitanía, seguro y capacidad por lancha', 'Plan de lluvia y oleaje de junio a octubre, con hora límite',
            'Guía de snorkel con primeros auxilios', 'Cotización por persona y pago a la cooperativa', 'Fotos con derechos y crédito'],
  'rule': 'Solo se publica en la guía cuando la ficha operativa esté completa.',
  'srcT': 'Fuentes',
  'sources': 'Traslado de 5 a 10 minutos y concurrencia en fines de semana y temporada alta: Lonely Planet y Expedia, consultados el 11 dic 2026. Cuatro playas, servicio desde las 8:00 y última lancha a las 18:00: Zona Turística, consultado el 11 dic 2026 (otras guías dicen 17:00). Playa Coral sin embarcaciones de motor; Carey sin restaurantes: guía local Zihua Gro. Cooperativa Isla de Ixtapa y restauranteros de la isla: La Jornada, 21 jul 2014. La experiencia propuesta es un borrador de la OCV.',
  'owner': 'Responsable: el operador de la experiencia, con visto bueno de la OCV · Revisión: cada seis meses · Formato: ficha operativa estándar de la guía',
 },
 'en': {
  'lang': 'en', 'file': 'Sample-experience-profile-Isla-Ixtapa-EN', 'doctitle': 'Experience profile (sample) · Private day on Isla Ixtapa', 'map': 'isla',
  'draft': 'Sample for OCV review · draft · do not distribute', 'kicker': 'Experience profile · Sample · Incentive',
  'title': 'Private day on Isla Ixtapa', 'sub': 'Private boats from Playa Linda, a beach and an enramada reserved for the group, snorkelling and a seafood lunch',
  'guide': 'Meeting planners guide', 'asof': 'Figures as of 11 Dec 2026', 'pg': 'Page',
  'whatT': 'What it is',
  'what': 'Isla Ixtapa lies off Playa Linda, 5 to 10 minutes by boat. It has four beaches: Cuachalalate, where most boats land; Varadero, with calm water; Coral, the best for snorkelling, with no motorboats because of the reef; and Carey, with no restaurants. Seafood enramadas run by local restaurateurs serve the island.',
  'propT': 'The experience we propose', 'propTag': 'Proposal · to validate',
  'prop': 'A day for the top performers alone: private boats, a reserved beach and enramada, guided snorkelling at Playa Coral and a pescado a la talla lunch. On a weekday, away from the crowds. It is day two of the Calgary sample itinerary.',
  'tiles': [('5–10 min', 'by boat from the Playa Linda pier', 'Lonely Planet; Expedia'),
            ('4', 'beaches: Cuachalalate, Varadero, Coral, Carey', 'Travel guides'),
            ('To confirm', 'group size, minimum and maximum', 'Needs a site inspection')],
  'opsT': 'Operating sheet', 'opsCols': ['Field', 'Detail', 'Status'],
  'ops': [('Location', 'Isla Ixtapa; boarding at the Playa Linda pier', 'ok', 'Reported'),
          ('Boat service', 'Public, daily from 8:00; last boat 17:00 or 18:00 (sources differ)', 'ok', 'Reported'),
          ('Private boats', 'Playa Linda cooperative: capacity, life jackets, insurance, harbour master permit', 'flag', 'To confirm'),
          ('Group size', 'Minimum and maximum per enramada and per beach', 'flag', 'To confirm'),
          ('Duration and timing', 'Leave 9:30, back before 16:00 (about 6 h)', 'prop', 'Proposal'),
          ('Lunch', 'Reserved enramada: pescado a la talla, tiritas; special diets', 'flag', 'To confirm'),
          ('Activities', 'Guided snorkelling at Playa Coral; kayaks; Playa Carey', 'flag', 'To confirm'),
          ('Rain and sea plan', 'June to October: back-up date or land plan; decide the afternoon before', 'flag', 'To confirm'),
          ('Water safety', 'Guide with first aid; life jackets for everyone', 'flag', 'To confirm'),
          ('Community partner and payment', 'Cooperative and restaurateurs: who is paid and how', 'flag', 'To confirm'),
          ('Accessibility', 'Boarding from pier or beach; an option for those who cannot board', 'flag', 'To confirm'),
          ('Price and contact', 'Per person and what it includes; operator, WhatsApp and email', 'flag', 'To confirm')],
  'mapT': 'Location', 'stamp': 'Illustrative diagram · not to scale',
  'isla': 'Isla Ixtapa', 'linda': 'Playa Linda', 'muelle': 'Pier', 'hotels': 'Ixtapa hotel zone', 'boat': '5–10 min',
  'beaches': ['Cuachalalate', 'Varadero', 'Coral', 'Carey'], 'sea': 'Pacific Ocean',
  'checkT': 'What the OCV must collect before publishing',
  'check': ['Site inspection: beach, enramada and capacity for the group', 'Boatmen with a harbour master permit, insurance and capacity per boat', 'Rain and sea plan for June to October, with a decision deadline',
            'Snorkel guide with first aid and safety gear', 'Per-person quote and how the cooperative is paid', 'Photos with rights and credit'],
  'rule': 'It goes into the guide only when the operating sheet is complete.',
  'srcT': 'Sources',
  'sources': 'Crossing of 5 to 10 minutes from the Playa Linda pier, and crowds at weekends and in high season: Lonely Planet and Expedia, read 11 Dec 2026. Four beaches, service from 8:00 and last boat at 18:00: Zona Turística, read 11 Dec 2026 (other guides say 17:00). Playa Coral without motorboats; Carey without restaurants: local guide Zihua Gro. Isla de Ixtapa cooperative and the island\'s restaurateurs: La Jornada, 21 Jul 2014. The proposed experience is an OCV draft.',
  'owner': 'Owner: the experience operator, signed off by the OCV · Reviewed every six months · Format: the guide\'s standard operating sheet',
 },
}


def isla_svg(t):
    # schematic only: island offshore, mainland with Playa Linda and its pier, boat route; beach positions approximate
    b = [E(x) for x in t['beaches']]
    return f'''<svg viewBox="0 0 320 250" width="100%" style="display:block;margin-top:6pt" font-family="Outfit, sans-serif">
<rect x="0" y="0" width="320" height="250" rx="10" fill="#EAF3F6"/>
<path d="M200 0 H320 V250 H120 C150 225 190 210 215 185 C238 160 244 120 236 80 C230 50 215 25 200 0 Z" fill="#E9DFCB"/>
<path d="M58 70 C78 48 118 46 140 62 C160 76 162 104 148 124 C134 142 104 150 80 142 C56 134 42 112 44 94 C45 84 50 77 58 70 Z" fill="#E9DFCB" stroke="#0A3D5C" stroke-width="1.2"/>
<text x="98" y="100" text-anchor="middle" font-size="12.5" font-style="italic" fill="#0A3D5C">{E(t['isla'])}</text>
<circle cx="150" cy="96" r="4.5" fill="#0A3D5C"/><text x="158" y="92" font-size="10" font-weight="600" fill="#0A3D5C">{b[0]}</text>
<circle cx="140" cy="122" r="4" fill="#FFF9EE" stroke="#0E7C86" stroke-width="2"/><text x="132" y="140" text-anchor="end" font-size="10" fill="#1C3747">{b[1]}</text>
<circle cx="48" cy="104" r="4" fill="#FFF9EE" stroke="#0E7C86" stroke-width="2"/><text x="40" y="94" text-anchor="end" font-size="10" fill="#1C3747">{b[2]}</text>
<circle cx="96" cy="50" r="4" fill="#FFF9EE" stroke="#0E7C86" stroke-width="2"/><text x="96" y="40" text-anchor="middle" font-size="10" fill="#1C3747">{b[3]}</text>
<path d="M156 100 C180 110 198 126 214 140" fill="none" stroke="#0E7C86" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
<text x="164" y="150" font-size="10" font-weight="600" fill="#0E7C86">{E(t['boat'])}</text>
<rect x="212" y="136" width="14" height="6" rx="1.5" fill="#0A3D5C" transform="rotate(35 219 139)"/>
<text x="228" y="132" font-size="10" fill="#1C3747">{E(t['muelle'])}</text>
<text x="232" y="172" font-size="11" font-weight="600" fill="#0A3D5C">{E(t['linda'])}</text>
<text x="290" y="232" text-anchor="end" font-size="10" fill="#1C3747">{E(t['hotels'])} ↓</text>
<text x="20" y="232" font-size="10" font-style="italic" fill="#0A3D5C">{E(t['sea'])}</text>
</svg>'''



def map_svg(t):
    # schematic only: bay as a rounded inlet, town at the head, Playa La Ropa on the east shore, path south to Las Gatas
    return f'''<svg viewBox="0 0 320 250" width="100%" style="display:block;margin-top:6pt" font-family="Outfit, sans-serif">
<rect x="0" y="0" width="320" height="250" rx="10" fill="#EAF3F6"/>
<path d="M0 0 H320 V250 H250 C245 200 235 150 220 120 C200 80 160 60 120 62 C80 64 55 95 50 140 C46 180 40 220 30 250 H0 Z" fill="#E9DFCB"/>
<text x="112" y="122" text-anchor="middle" font-size="12.5" font-style="italic" fill="#0A3D5C">{E(t['bay'])}</text>
<circle cx="118" cy="62" r="5" fill="#0A3D5C"/><text x="118" y="48" text-anchor="middle" font-size="11" fill="#1C3747">{E(t['town'])}</text>
<path d="M214 110 C226 140 236 175 244 214" fill="none" stroke="#0E7C86" stroke-width="5" stroke-linecap="round"/>
<circle cx="212" cy="104" r="5.5" fill="#0A3D5C"/><text x="200" y="98" text-anchor="end" font-size="11" font-weight="600" fill="#0A3D5C">{E(t['ropa'])}</text>
<circle cx="246" cy="222" r="5.5" fill="#0A3D5C"/><text x="236" y="240" text-anchor="end" font-size="11" font-weight="600" fill="#0A3D5C">{E(t['gatas'])}</text>
<text x="214" y="146" text-anchor="end" font-size="10.5" font-weight="600" fill="#0E7C86">{E(t['paseo'])}</text>
<circle cx="234" cy="170" r="4" fill="#FFF9EE" stroke="#0E7C86" stroke-width="2"/><text x="224" y="174" text-anchor="end" font-size="10" fill="#1C3747">{E(t['mirador'])}</text>
<circle cx="243" cy="203" r="4" fill="#FFF9EE" stroke="#0E7C86" stroke-width="2"/><text x="233" y="207" text-anchor="end" font-size="9.5" fill="#1C3747">{E(t['statue'])}</text>
</svg>'''


def exp_pages(t):
    tiles = ''.join(f'<div class="tile"><div class="n">{E(n)}</div><div class="l">{E(l)}</div><div class="s">{E(s)}</div></div>' for n, l, s in t['tiles'])
    rows = ''.join(f'<tr><td>{E(a)}</td><td>{E(b)}</td><td><span class="{c}">{E(st)}</span></td></tr>' for a, b, c, st in t['ops'])
    head = ''.join(f'<th>{E(c)}</th>' for c in t['opsCols'])
    p1 = f'''<div class="grid2" style="grid-template-columns:1.25fr 1fr;align-items:stretch">
<div class="card"><h3>{E(t['whatT'])}</h3><p>{E(t['what'])}</p></div>
<div class="card" style="background:#0A5C8A;color:#fff"><h3 style="color:#8FD8E8">{E(t['propT'])} <span class="prop" style="margin-left:4pt">{E(t['propTag'])}</span></h3><p>{E(t['prop'])}</p></div></div>
<div class="tiles" style="grid-template-columns:repeat(3,1fr)">{tiles}</div>
<div class="grid2" style="grid-template-columns:1.9fr 1fr;align-items:start;gap:10pt">
<div><h2>{E(t['opsT'])}</h2><div class="tbl" style="margin-top:5pt"><table class="t ops"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table></div></div>
<div><h2>{E(t['mapT'])}</h2><div class="planbox" style="margin-top:5pt"><span class="stamp">{E(t['stamp'])}</span>{isla_svg(t) if t.get('map') == 'isla' else map_svg(t)}</div>
<div class="card" style="margin-top:8pt"><h3>{E(t['checkT'])}</h3><ul class="check">{''.join(f'<li>{E(c)}</li>' for c in t['check'])}</ul>
<p class="note" style="font-weight:600;color:#0A3D5C">{E(t['rule'])}</p></div></div></div>
<div class="sources"><b>{E(t['srcT'])}.</b> {E(t['sources'])}<br>{E(t['owner'])}</div>'''
    return [p1]


async def main():
    jobs = [(V[k], venue_pages(V[k])) for k in V] + [(X[k], exp_pages(X[k])) for k in X] + [(X2[k], exp_pages(X2[k])) for k in X2]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 816, 'height': 1056})
        for t, pages in jobs:
            h = OUT / f"{t['file']}.html"
            h.write_text(restyle(doc(t, pages)), encoding='utf-8')
            await pg.goto(h.as_uri())
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(250)
            over = await pg.evaluate("""[...document.querySelectorAll('.page')].map(p=>{
                const b=p.querySelector('.body'); const last=b.lastElementChild.getBoundingClientRect().bottom;
                return Math.round(last - p.querySelector('.foot').getBoundingClientRect().top) })""")
            await pg.pdf(path=str(OUT / f"{t['file']}.pdf"), format='Letter', print_background=True,
                         margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
            print(t['file'], 'overflow px (positive = too long):', over)
            from pypdf import PdfReader, PdfWriter
            f = OUT / f"{t['file']}.pdf"; r = PdfReader(str(f)); w = PdfWriter(clone_from=r)
            w.add_metadata({'/Title': t['doctitle'], '/Author': 'OCV Ixtapa-Zihuatanejo', '/Subject': t['draft'], '/Lang': t['lang']})
            w._root_object.update({__import__('pypdf').generic.NameObject('/Lang'): __import__('pypdf').generic.TextStringObject(t['lang'])})
            w.write(str(f))
        await b.close()

if __name__ == "__main__":
    asyncio.run(main())
