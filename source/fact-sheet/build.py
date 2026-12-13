"""Build the Ixtapa-Zihuatanejo business events fact sheet (ES and EN) as HTML, then print to PDF.

13 Dec 2026: brought in line with the site after PRs #8 and #9 (promise, Why block, sizes 10 to 1,000,
section headings, venue figures, weekly flights; umbrella line, 7 km panel and airport transfer times removed).
"""
import asyncio, base64, html, pathlib
from playwright.async_api import async_playwright
import sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from pdf_option2 import restyle  # Option 2 look, chosen 11 Dec 2026

ROOT = pathlib.Path('/home/claude/fs')
FONTS = ROOT / 'node_modules/@fontsource'

def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()

def face(family, path, weight, style='normal'):
    return (f"@font-face{{font-family:'{family}';font-style:{style};font-weight:{weight};"
            f"src:url(data:font/woff2;base64,{b64(path)}) format('woff2');}}")

FONT_CSS = ''.join([
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2', 300),
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-300-italic.woff2', 300, 'italic'),
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2', 500),
    face('Cormorant', FONTS / 'cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2', 600),
    face('Outfit', FONTS / 'outfit/files/outfit-latin-400-normal.woff2', 400),
    face('Outfit', FONTS / 'outfit/files/outfit-latin-500-normal.woff2', 500),
    face('Outfit', FONTS / 'outfit/files/outfit-latin-600-normal.woff2', 600),
    # the approx sign only, from DejaVu, so it never falls back to a random font
    "@font-face{font-family:'Approx';src:local('DejaVu Sans');unicode-range:U+2248;}",
])

PHOTO = b64(ROOT / 'aerial.jpg')

FRET = '''<svg class="fret" aria-hidden="true"><defs>
<pattern id="fr" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#14537A" stroke-width="2.2"/></pattern></defs>
<rect width="100%" height="100%" fill="url(#fr)"/></svg>'''

E = html.escape

C = {
 'es': {
  'lang': 'es', 'file': 'Ficha-tecnica-reuniones-Ixtapa-Zihuatanejo-ES',
  'title': 'Ficha técnica para reuniones e incentivos · Ixtapa-Zihuatanejo',
  'draft': 'Borrador · prototipo para revisión de la OCV · no distribuir',
  'kicker': 'Ficha técnica · Reuniones e incentivos',
  'brand': 'Ixtapa · Zihuatanejo',
  'pA': 'Auténticamente mexicano.', 'pB': 'Exclusividad para tus eventos.',
  'asof': 'Datos al 13 dic 2026', 'flag': 'Por confirmar',
  'whyQ': '¿Por qué Ixtapa-Zihuatanejo?',
  'why': [
   ('Fácil acceso por carretera y por aire', 'Por carretera, de 3.5 a 6 horas desde Michoacán y el Bajío. Por avión, vuelos directos desde la Ciudad de México y Guadalajara.', 'Tiempos de manejo y horarios publicados, invierno 2026–27', True),
   ('Un viaje. Dos paraísos.', 'Ixtapa para la reunión: hoteles frente al mar y salones. Zihuatanejo para la recompensa: pueblo de pescadores y Pueblo Mágico desde 2023.', 'Pueblo Mágico: Sectur, 26 jun 2023', False),
   ('De 10 a 1,000', 'Consejos desde 10 personas; de 100 a 300 es lo que mejor hacemos, y hasta 1,000 con nuestra ayuda. De junio a noviembre hay más espacio para grupos.', 'Guía de la OCV', False),
  ],
  'stats': [
   ('1,790.75 m²', 'salón más grande · 2,400 en auditorio', 'Recinto, 2026 · autodeclarado', False),
   ('≈ 6,800', 'habitaciones en hoteles que reportan', 'Datatur, 2024', False),
   ('≈ 77', 'vuelos de llegada por semana en invierno · nacionales e internacionales', 'Directorio de rutas, dic 2026', True),
   ('349,874', 'llegadas aéreas en 2025 · nacionales +19.1 %', 'AFAC, 2025', False),
  ],
  'fitQ': '¿Funciona para mi grupo?', 'fitLead': 'México auténtico para ejecutivos, incentivos y eventos corporativos, y asociaciones.',
  'sizes': [('10–60', 'Consejos y retiros', 'Hoteles boutique o sala privada.', ''),
            ('100–300', 'Lo que mejor hacemos', 'Convenciones, incentivos y reuniones de empresa.', 'best'),
            ('300–1,000', 'Congresos y convenciones', 'Varios hoteles y el salón más grande.', '')],
  'getQ': '¿Cómo llega mi gente?', 'getLead': 'De 3.5 a 8 horas por carretera desde Michoacán, el Bajío, Guadalajara y la Ciudad de México.', 'getSrc': 'Tiempos de manejo, no de autobús',
  'roadT': 'Por carretera', 'airT': 'Por avión, sin escalas',
  'roads': [('Morelia', '3.5–4 h'), ('León', '5–5.5 h'), ('Querétaro', '6 h'), ('Guadalajara', '≈ 6 h'), ('Ciudad de México', '7–8 h')],
  'roadNote': 'Tiempos de manejo, no de autobús. Operadores de autobús para grupos y contactos 24 h: en preparación.',
  'airs': [('Ciudad de México', '50–60 min', 'Varias aerolíneas · todo el año'),
           ('Guadalajara', '≈ 1 h', 'Volaris · 4 por semana'),
           ('Los Ángeles', '≈ 3 h 45 min', 'Alaska · 6 por semana'),
           ('Dallas', '≈ 3 h', 'American · 6 por semana'),
           ('Houston', '≈ 2 h 45 min', 'United · 4 por semana'),
           ('Calgary', '≈ 5 h 25 min', 'WestJet · 4 por semana')],
  'airNote': 'Vuelos sin escalas. Frecuencias de invierno 2026–27; las rutas internacionales son de temporada. Por confirmar con OMA y aerolíneas.',
  # page 2
  'whenQ': '¿Cuándo hay espacio?', 'whenLead': 'De octubre a mayo es la mejor época por clima y espacio.',
  'months': ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  'rowRain': 'Días con lluvia', 'rowTemp': 'Máxima °C', 'rowAvail': 'Grupos',
  'book': 'Reserva ya', 'space': 'Espacio',
  'whenNotes': ['<b>Más espacio para grupos: de junio a noviembre.</b>',
                'Junio a octubre: plan bajo techo para todo evento al aire libre. Huracanes: 15 may–30 nov.',
                ],
  'whenSrc': 'Lluvia y temperatura: perfil climático del destino · Disponibilidad: guía de la OCV',
  'venQ': '¿Qué opciones de sede tenemos?', 'venLead': 'Sedes para todo tipo de grupos y tamaños.',
  'venH': ['Sede', 'Habitaciones', 'm², salón cerrado más grande', 'Máx. en auditorio', 'Máx. en banquete'],
  'venues': [('Azul Ixtapa', 'Dos hoteles y su centro de convenciones.', 'Ixtapa', '≈ 723', '1,790.75', '2,400', '1,300'),
             ('El Partenón', 'Foro municipal al aire libre, sin hospedaje.', 'Zihuatanejo', '—', '—', '500', '—'),
             ('Las Brisas Ixtapa', 'Patio Los Espejos al aire libre: hasta 750.', 'Ixtapa', '416', '936', '1,100', '800'),
             ('Thompson Zihuatanejo', 'Sala de consejo para 12 y hasta 300 en la playa.', 'Zihuatanejo', '≈ 56', '—', '—', '—')],
  'venNote': 'Datos publicados por cada recinto, sin inspección. Capacidades máximas. «—» = el recinto no lo publica. Habitaciones de Azul Ixtapa y Thompson: por confirmar.',
  'expQ': 'Experiencias auténticamente mexicanas que inspiran', 'meetT': 'Para tus reuniones', 'incT': 'Para tus incentivos',
  'meeting': [('Plenaria en El Partenón', 'Foro al aire libre, hasta 500.'),
              ('Recepción en Capricho del Rey', 'Cena o coctel del grupo.'),
              ('Consejo en Zihuatanejo', 'Hotel boutique, sala privada.'),
              ('Comidas de trabajo', 'Tiritas, pescado a la talla, pozole.'),
              ('Integración con propósito', 'Reforestación de manglar.')],
  'incentive': [('Gala frente al mar', 'Premiación con la bahía de fondo.'),
                ('Día privado en Isla Ixtapa', 'Lanchas, playa y enramada solo para el grupo.'),
                ('Mezcal Cupreata', 'Cata del mezcal de Guerrero.'),
                ('Golf para ganadores', 'Palma Real o Marina Ixtapa.')],
  'expNote': 'Fichas operativas (capacidad, operador, plan B) en preparación.',
  'supQ': '¿A quién contactamos?', 'supLead': 'Una sola persona, de la primera llamada a la propuesta.',
  'does': ['Tu solicitud llega a todos los hoteles que cumplen con tu tamaño y fechas.',
           'Coordinamos tu visita de inspección.',
           'Te conectamos con DMC y organizadores locales.'],
  'promise': 'Acuse en 1 día hábil · propuesta en 3',
  'contactT': 'Tu contacto', 'contact': ['[Nombre del responsable]', '[Cargo] · OCV Ixtapa-Zihuatanejo',
                                         'WhatsApp [número por confirmar] · [correo]', '[URL oficial por confirmar]'],
  'qr': 'QR a la guía en línea, cuando se confirme la URL oficial',
  'srcT': 'Fuentes',
  'sources': 'Datatur: habitaciones, 2024. AFAC: llegadas aéreas, 2025. '
             'FlightConnections, dic 2026: vuelos por semana, por confirmar con OMA. '
             'Recintos: capacidades autodeclaradas, 2026. Aerolíneas: tiempos de vuelo, por confirmar. '
             'Sectur: Pueblo Mágico, 26 jun 2023. Perfil climático del destino.',
  'owner': 'Responsable: [nombre] · Revisión trimestral; vuelos cada temporada · Foto: costa de Ixtapa, crédito por confirmar',
  'page': 'Página',
 },
 'en': {
  'lang': 'en', 'file': 'Meetings-fact-sheet-Ixtapa-Zihuatanejo-EN',
  'title': 'Meetings and incentives fact sheet · Ixtapa-Zihuatanejo',
  'draft': 'Draft · prototype for OCV review · do not distribute',
  'kicker': 'Fact sheet · Meetings and incentives',
  'brand': 'Ixtapa · Zihuatanejo',
  'pA': 'Authentically Mexican.', 'pB': 'Exclusivity for your events.',
  'asof': 'Figures as of 13 Dec 2026', 'flag': 'To confirm',
  'whyQ': 'Why Ixtapa-Zihuatanejo?',
  'why': [
   ('Easy access by road and air', 'By road, 3.5 to 6 hours from Michoacán and the Bajío. By air, nonstop flights from Mexico City and Guadalajara.', 'Drive times and published schedules, winter 2026–27', True),
   ('One trip. Two paradises.', 'Ixtapa for the meeting: beachfront hotels and meeting rooms. Zihuatanejo for the reward: a fishing town and a Pueblo Mágico since 2023.', 'Pueblo Mágico: Sectur, 26 Jun 2023', False),
   ('From 10 to 1,000', 'Boards from 10 people; 100 to 300 is what we do best, and up to 1,000 with our help. June to November has the most space for groups.', 'OCV guidance', False),
  ],
  'stats': [
   ('1,790.75 m²', 'largest hall · 2,400 theatre-style', 'Venue, 2026 · self-reported', False),
   ('≈ 6,800', 'rooms in reporting hotels', 'Datatur, 2024', False),
   ('≈ 77', 'arriving flights a week in winter · domestic and international', 'Route directory, Dec 2026', True),
   ('349,874', 'air arrivals in 2025 · domestic +19.1%', 'AFAC, 2025', False),
  ],
  'fitQ': 'Is it right for my group?', 'fitLead': 'Authentic Mexico for executives, corporate incentives and events, and associations.',
  'sizes': [('10–60', 'Boards and retreats', 'Boutique hotels or a private room.', ''),
            ('100–300', 'What we do best', 'Conferences, incentives and company meetings.', 'best'),
            ('300–1,000', 'Congresses and conventions', 'Several hotels and the largest hall.', '')],
  'getQ': 'How do my people get here?', 'getLead': '3.5 to 8 hours by road from Michoacán, the Bajío, Guadalajara and Mexico City.', 'getSrc': 'Drive times, not coach times',
  'roadT': 'By road', 'airT': 'By air, nonstop',
  'roads': [('Morelia', '3.5–4 h'), ('León', '5–5.5 h'), ('Querétaro', '6 h'), ('Guadalajara', '≈ 6 h'), ('Mexico City', '7–8 h')],
  'roadNote': 'Drive times, not coach times. Group coach operators and 24-hour contacts: in preparation.',
  'airs': [('Mexico City', '50–60 min', 'Several airlines · year-round'),
           ('Guadalajara', '≈ 1 h', 'Volaris · 4 a week'),
           ('Los Angeles', '≈ 3 h 45 min', 'Alaska · 6 a week'),
           ('Dallas', '≈ 3 h', 'American · 6 a week'),
           ('Houston', '≈ 2 h 45 min', 'United · 4 a week'),
           ('Calgary', '≈ 5 h 25 min', 'WestJet · 4 a week')],
  'airNote': 'Nonstop flights. Winter 2026–27 frequencies; international routes are seasonal. To confirm with OMA and airlines.',
  'whenQ': 'When can I find space?', 'whenLead': 'October to May is the best time for weather and space.',
  'months': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  'rowRain': 'Days of rain', 'rowTemp': 'High °C', 'rowAvail': 'Groups',
  'book': 'Book Now', 'space': 'Space',
  'whenNotes': ['<b>Most space for groups: June through November.</b>',
                'June to October: an indoor plan for every outdoor event. Hurricanes: 15 May–30 Nov.',
                ],
  'whenSrc': 'Rain and temperature: destination weather profile · Availability: OCV guidance',
  'venQ': 'What are our meeting venue options?', 'venLead': 'Venues for all groups, all sizes.',
  'venH': ['Venue', 'Guest rooms', 'm², largest indoor room', 'Max theatre-style', 'Max banquet'],
  'venues': [('Azul Ixtapa', 'Two hotels and their convention center.', 'Ixtapa', '≈ 723', '1,790.75', '2,400', '1,300'),
             ('El Partenón', 'Open-air municipal forum, no guest rooms.', 'Zihuatanejo', '—', '—', '500', '—'),
             ('Las Brisas Ixtapa', 'Patio Los Espejos, open-air: up to 750.', 'Ixtapa', '416', '936', '1,100', '800'),
             ('Thompson Zihuatanejo', 'A boardroom for 12 and up to 300 on the beach.', 'Zihuatanejo', '≈ 56', '—', '—', '—')],
  'venNote': 'Figures published by each venue, not inspected. Maximum capacities. "—" = not published by the venue. Guest rooms at Azul Ixtapa and Thompson: to confirm.',
  'expQ': 'Authentic Mexican experiences that inspire', 'meetT': 'For your meetings', 'incT': 'For your incentives',
  'meeting': [('Plenary at El Partenón', 'Open-air forum, up to 500.'),
              ('Reception at Capricho del Rey', 'Group dinner or cocktail.'),
              ('Board in Zihuatanejo', 'Boutique hotel, private room.'),
              ('Working meals', 'Tiritas, pescado a la talla, pozole.'),
              ('Team building with purpose', 'Mangrove reforestation.')],
  'incentive': [('Gala by the sea', 'Awards night with the bay behind.'),
                ('Private day on Isla Ixtapa', 'Boats, beach and enramada for the group alone.'),
                ('Cupreata mezcal', "A tasting of Guerrero's mezcal."),
                ('Golf for top performers', 'Palma Real or Marina Ixtapa.')],
  'expNote': 'Operating sheets (capacity, operator, plan B) in preparation.',
  'supQ': 'Who can we contact?', 'supLead': 'One person, from first call to proposal.',
  'does': ['Your request reaches every hotel that fits your size and dates.',
           'We arrange your site inspection.',
           'We connect you with local DMCs and organisers.'],
  'promise': 'Acknowledged in 1 working day · proposal in 3',
  'contactT': 'Your contact', 'contact': ['[Name of the lead]', '[Title] · Ixtapa-Zihuatanejo OCV',
                                          'WhatsApp [number to confirm] · [email]', '[Official URL to confirm]'],
  'qr': 'QR to the online guide, once the official URL is confirmed',
  'srcT': 'Sources',
  'sources': 'Datatur: rooms, 2024. AFAC: air arrivals, 2025. '
             'FlightConnections, Dec 2026: flights a week, to confirm with OMA. '
             'Venues: self-reported capacities, 2026. Airlines: flight times, to confirm. '
             'Sectur: Pueblo Mágico, 26 Jun 2023. Destination weather profile.',
  'owner': 'Owner: [name] · Reviewed quarterly; flights each season · Photo: Ixtapa coast, credit to confirm',
  'page': 'Page',
 },
}

RAIN = ['1', '0', '0', '0', '2', '12–14', '11–13', '13–15', '15–18', '7–9', '1–2', '1']
TEMP = ['31', '31', '31', '32', '33', '32', '32', '32', '31', '31', '32', '31']
BAND = ['book'] * 5 + ['space'] * 6 + ['book']

CSS = FONT_CSS + '''
@page{size:Letter;margin:0}
.stat .n,.row .t,.xfer b,.size .r,.ven td.nm{font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:'Outfit','Approx',sans-serif;color:#0D2533;font-size:9.6pt;line-height:1.38;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:8.5in;height:11in;position:relative;overflow:hidden;background:#F6EEDF;page-break-after:always;display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.serif{font-family:'Cormorant','Approx',serif}
h2{font-family:'Cormorant','Approx',serif;font-weight:500;font-size:19pt;line-height:1.05;color:#0A3D5C;margin:0}
h3{font-size:8pt;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#0E7C86;margin:0}
.lead{font-size:10.5pt;margin:3pt 0 0;color:#1C3747}
.src{font-size:7pt;color:#4A5E6A}
.flag{display:inline-block;background:#FCE3D8;color:#8A3416;font-weight:600;font-size:6.5pt;letter-spacing:.06em;text-transform:uppercase;padding:1.5pt 5pt;border-radius:99pt;vertical-align:middle}
.draft{position:absolute;top:0;left:0;right:0;z-index:5;background:#E9DFCB;color:#0A3D5C;text-align:center;font-size:7pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:3pt 0}
/* header */
.hero{position:relative;height:2.25in;background:#0A3D5C;color:#FFF9EE;flex:0 0 auto}
.hero img{position:absolute;right:0;top:0;width:47%;height:100%;object-fit:cover}
.hero .shade{display:none}
.fret{position:absolute;left:0;top:0;width:53%;height:100%}
.band2 .fret{width:100%}
.hero .in{position:absolute;left:.5in;top:.36in;bottom:.26in;width:3.85in;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:7pt}
.brand b{font-family:'Cormorant',serif;font-weight:600;font-size:15pt;letter-spacing:.02em}
.kicker{font-size:7.5pt;letter-spacing:.18em;text-transform:uppercase;color:#CFE6EE;margin-top:3pt}
.umb{margin-top:auto;font-size:7.5pt;letter-spacing:.2em;text-transform:uppercase;color:#8FD8E8}
.promise{font-family:'Cormorant',serif;font-weight:300;font-size:22pt;line-height:1.04;margin:4pt 0 0}
.promise i{display:block;color:#8FD8E8}
.asof{position:absolute;right:.5in;bottom:.18in;font-size:7pt;color:#FFF9EE;background:#0A3D5C;padding:2pt 7pt;border-radius:99pt}
.body{padding:.16in .5in 0;display:flex;flex-direction:column;gap:.11in;flex:1 1 auto;min-height:0}
/* why */
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:12pt;margin-top:6pt}
.why div{border-top:2pt solid #2AA39A;padding-top:5pt}
.why b{display:block;font-family:'Cormorant',serif;font-weight:500;font-size:12.5pt;line-height:1.15;color:#0A3D5C}
.why p{margin:3pt 0 0;font-size:8.4pt;line-height:1.35}
.why small{display:block;margin-top:3pt;font-size:6.6pt;color:#4A5E6A}
/* stats */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:7pt}
.stat{background:#FFF9EE;border-radius:12pt;padding:6pt 10pt 6pt}
.stat .n{font-family:'Cormorant','Approx',serif;font-weight:600;font-size:17pt;line-height:1;color:#0A3D5C}
.stat .l{font-size:8.6pt;margin-top:2pt}
.stat .s{font-size:6.8pt;color:#4A5E6A;margin-top:2pt}
/* fit */
.fit{display:block}
.sizes{display:grid;grid-template-columns:repeat(3,1fr);gap:7pt;margin-top:6pt}
.size{background:#FFF9EE;border-radius:12pt;padding:6pt 8pt}
.size .r{font-family:'Cormorant',serif;font-weight:600;font-size:13.5pt;line-height:1;color:#2F7D4F}
.size b{display:block;font-size:8.6pt;margin-top:3pt}
.size span{font-size:7.8pt;color:#4A5E6A}
.size.best{background:#0E7C86;color:#fff}.size.best .r{color:#fff}.size.best span{color:#E3F4F5}
.places{display:flex;flex-direction:column;gap:5pt;justify-content:center}
.place{border-radius:12pt;padding:8pt 11pt}
.place b{font-family:'Cormorant',serif;font-weight:600;font-size:13pt;display:block;line-height:1.1}
.place span{font-size:8pt}
.place.z{background:#FCEFD8}.place.i{background:#0A5C8A;color:#fff}
.km{align-self:center;font-size:7.5pt;font-weight:600;color:#0A3D5C;border:1.2pt dashed #0A3D5C;border-radius:99pt;padding:1.5pt 8pt;background:#F6EEDF}
/* get here */
.get{display:grid;grid-template-columns:1fr 1.35fr;gap:9pt;margin-top:7pt}
.card{background:#FFF9EE;border-radius:12pt;padding:7pt 10pt}
.card .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:4pt}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:6pt;padding:1.6pt 0;border-bottom:.6pt solid #E1D6C2;font-size:8.8pt}
.row:last-child{border-bottom:0}
.row .t{font-family:'Cormorant','Approx',serif;font-weight:600;font-size:11.5pt;color:#0A3D5C;white-space:nowrap}
.row small{font-size:7pt;color:#4A5E6A}
.note{font-size:7.2pt;color:#4A5E6A;margin:4pt 0 0}
.xfer{display:flex;gap:14pt;align-items:center;margin-top:6pt;padding-top:5pt;border-top:.6pt solid #E1D6C2;font-size:8.6pt}
.xfer b{font-family:'Cormorant','Approx',serif;font-size:11.5pt;color:#0A3D5C}
.xfer span{white-space:nowrap}.xfer h3{white-space:nowrap}.xfer{flex-wrap:wrap;gap:4pt 12pt}
.foot{flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;padding:.12in .5in .22in;font-size:7pt;color:#4A5E6A}
.foot .wm{font-family:'Cormorant',serif;font-weight:600;font-size:9.5pt;color:#0A3D5C}
/* page 2 */
.band2{position:relative;height:.6in;background:#0A3D5C;color:#FFF9EE;flex:0 0 auto}
.band2 .in{position:absolute;left:.5in;right:.5in;top:.21in;display:flex;justify-content:space-between;align-items:center}
.band2 .promise2{font-family:'Cormorant',serif;font-weight:300;font-size:16pt}
.band2 .promise2 i{color:#8FD8E8}
table{border-collapse:separate;border-spacing:0;width:100%}
.cal{background:#FFF9EE;border-radius:12pt;padding:6pt 10pt;margin-top:6pt}
.cal th,.cal td{text-align:center;font-size:8pt;padding:2.2pt 1pt}
.cal th{font-weight:600;color:#0A3D5C;font-size:8pt}
.cal td.lab,.cal th.lab{text-align:left;font-weight:600;color:#1C3747;width:.95in;font-size:7.6pt}
.cal td.wet{background:#DDEFF2;color:#0A3D5C;font-weight:600}
.chip{display:block;border-radius:99pt;font-size:6.6pt;font-weight:600;padding:2pt 0;white-space:nowrap}
.chip.book{background:#0A3D5C;color:#FFF9EE}.chip.space{background:#9FE0C9;color:#062A40}
.wn{display:grid;grid-template-columns:1fr 1.35fr;gap:2pt 14pt;margin-top:6pt;font-size:8pt}
.wn div{padding-left:9pt;position:relative}.wn div:before{content:'';position:absolute;left:0;top:5pt;width:4pt;height:4pt;border-radius:50%;background:#0E7C86}
.ven{margin-top:6pt;background:#FFF9EE;border-radius:12pt;padding:4pt 10pt}
.ven th{font-size:7pt;letter-spacing:.08em;text-transform:uppercase;color:#0E7C86;text-align:left;padding:5pt 6pt 4pt;border-bottom:.8pt solid #CFC3AC}
.ven td{font-size:8.6pt;padding:3.2pt 6pt;border-bottom:.6pt solid #E1D6C2;vertical-align:top}
.ven tr:last-child td{border-bottom:0}
.ven td.nm{font-family:'Cormorant',serif;font-weight:600;font-size:11.5pt;color:#0A3D5C;white-space:nowrap}
.ven td.nm .zn{font-family:'Outfit',sans-serif;font-weight:400;font-size:7.4pt;color:#4A5E6A;margin-left:3pt}
.ven td.nm small{display:block;font-family:'Outfit',sans-serif;font-weight:400;font-size:7pt;color:#4A5E6A;white-space:normal;margin-top:1pt}
.ven table{table-layout:fixed}
.ven td.num,.ven th.num{text-align:right}
.ven td.num{white-space:nowrap}
.ven th{vertical-align:bottom}
.ven td.num{font-variant-numeric:lining-nums tabular-nums;font-weight:600}
.ven td.dash{color:#8AA9A2}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10pt}
.exp{margin-top:6pt;display:grid;grid-template-columns:1fr 1fr;gap:8pt}
.exp .card{padding:8pt 10pt}
.exp .card.inc{background:#0A5C8A;color:#fff}
.exp .card.inc h3{color:#8FD8E8}
.li{padding:2pt 0;border-bottom:.6pt solid #E1D6C2;font-size:8.2pt}
.inc .li{border-color:rgba(255,255,255,.22)}
.li:last-child{border-bottom:0}
.li b{font-weight:600;font-size:8.4pt}
.li span{color:#4A5E6A;font-size:7.6pt}.inc .li span{color:#DCEFF7}
.sup{background:#2F7D4F;color:#fff;border-radius:12pt;padding:8pt 12pt;display:grid;grid-template-columns:1fr 1.15fr;gap:12pt;margin-top:7pt}
.sup h3{color:#CDEBD6}
.sup ul{margin:4pt 0 0;padding-left:12pt;font-size:8.4pt}.sup li{margin:1.5pt 0}
.sup .pr{margin-top:6pt;display:inline-block;background:#FFF9EE;color:#1E5B38;font-weight:600;font-size:8pt;border-radius:99pt;padding:2.5pt 9pt}
.ct{background:#FFF9EE;color:#0D2533;border-radius:10pt;padding:8pt 10pt;display:flex;gap:9pt;align-items:center}
.ct .qr{flex:0 0 .72in;height:.72in;border:1.2pt dashed #0E7C86;border-radius:6pt;display:flex;align-items:center;justify-content:center;text-align:center;font-size:5.6pt;color:#0E7C86;padding:4pt;line-height:1.2}
.ct b{display:block;font-family:'Cormorant',serif;font-weight:600;font-size:12pt;line-height:1.1}
.ct span{display:block;font-size:7.8pt;color:#1C3747}
.sources{font-size:6.8pt;color:#4A5E6A;line-height:1.35;border-top:.6pt solid #CFC3AC;padding-top:5pt;margin-top:auto}
.sources b{color:#1C3747}
'''

LEAF = ('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8FD8E8" stroke-width="1.6" stroke-linecap="round">'
        '<path d="M12 21 V9"/><path d="M12 10 C9 6 5 6 3 8 C6 8 9 9 12 12"/><path d="M12 10 C15 6 19 6 21 8 C18 8 15 9 12 12"/>'
        '<path d="M12 6 C11 4 9 3 7 3.5 C9 4.5 10.5 6 12 8"/><path d="M12 6 C13 4 15 3 17 3.5 C15 4.5 13.5 6 12 8"/><path d="M4 21 H20"/></svg>')


def page1(t):
    F = t['flag']
    fl_html = f'<span class="flag">{E(F)}</span>'
    why = ''.join(f'<div><b>{E(a)}</b><p>{E(b)}</p><small>{E(c)}{" · " + fl_html if fl else ""}</small></div>' for a, b, c, fl in t['why'])
    stats = ''.join(f'<div class="stat"><div class="n">{E(n)}</div><div class="l">{E(l)}</div><div class="s">{E(sr)}{" " + fl_html if fl else ""}</div></div>' for n, l, sr, fl in t['stats'])
    sizes = ''.join(f'<div class="size {c}"><div class="r">{E(r)}</div><b>{E(h)}</b><span>{E(x)}</span></div>' for r, h, x, c in t['sizes'])
    roads = ''.join(f'<div class="row"><span>{E(c)}</span><span class="t">{E(h)}</span></div>' for c, h in t['roads'])
    airs = ''.join(f'<div class="row"><span>{E(c)} <small>· {E(n)}</small></span><span class="t">{E(h)}</span></div>' for c, h, n in t['airs'])
    return f'''<section class="page">
<div class="draft">{E(t['draft'])}</div>
<header class="hero"><img src="data:image/jpeg;base64,{PHOTO}" alt=""><div class="shade"></div>{FRET}
<div class="in"><div class="brand">{LEAF}<b>{E(t['brand'])}</b></div><div class="kicker">{E(t['kicker'])}</div>
<p class="promise" style="margin-top:auto">{E(t['pA'])}<i>{E(t['pB'])}</i></p></div>
<div class="asof">{E(t['asof'])}</div></header>
<div class="body">
<div><h2>{E(t['whyQ'])}</h2><div class="why">{why}</div></div>
<div class="stats">{stats}</div>
<div class="fit"><h2>{E(t['fitQ'])}</h2><p class="lead">{E(t['fitLead'])}</p><div class="sizes">{sizes}</div></div>
<div><h2>{E(t['getQ'])}</h2><p class="lead">{E(t['getLead'])}</p>
<div class="get"><div class="card"><div class="hd"><h3>{E(t['roadT'])}</h3><span class="flag">{E(F)}</span></div>{roads}<p class="note">{E(t['roadNote'])}</p></div>
<div class="card"><div class="hd"><h3>{E(t['airT'])}</h3><span class="flag">{E(F)}</span></div>{airs}<p class="note">{E(t['airNote'])}</p></div></div></div>
</div>
<footer class="foot"><span class="wm">{E(t['brand'])}</span><span>{E(t['asof'])} · {E(t['page'])} 1 / 2</span></footer>
</section>'''


def page2(t):
    head = ''.join(f'<th>{E(m)}</th>' for m in t['months'])
    rain = ''.join(f'<td class="{"wet" if 5 <= i <= 9 else ""}">{E(r)}</td>' for i, r in enumerate(RAIN))
    temp = ''.join(f'<td>{E(x)}</td>' for x in TEMP)
    av = ''.join(f'<td><span class="chip {b}">{E(t[b])}</span></td>' for b in BAND)
    notes = ''.join(f'<div>{n}</div>' for n in t['whenNotes'])
    vh = ''.join(f'<th class="{"num" if i >= 1 else ""}">{E(h)}</th>' for i, h in enumerate(t['venH']))
    vr = ''.join('<tr>' + f'<td class="nm">{E(v[0])} <span class="zn">{E(v[2])}</span></td>'
                 + ''.join(f'<td class="num{" dash" if x == "—" else ""}">{E(x)}</td>' for x in v[3:]) + '</tr>' for v in t['venues'])
    meet = ''.join(f'<div class="li"><b>{E(a)}</b> <span>· {E(b)}</span></div>' for a, b in t['meeting'])
    inc = ''.join(f'<div class="li"><b>{E(a)}</b> <span>· {E(b)}</span></div>' for a, b in t['incentive'])
    does = ''.join(f'<li>{E(d)}</li>' for d in t['does'])
    c = t['contact']
    return f'''<section class="page">
<div class="draft">{E(t['draft'])}</div>
<header class="band2">{FRET}<div class="in"><div class="brand">{LEAF}<b>{E(t['brand'])}</b></div>
<div class="promise2">{E(t['pA'])} <i>{E(t['pB'])}</i></div></div></header>
<div class="body" style="gap:.1in">
<div><h2>{E(t['whenQ'])}</h2><p class="lead">{E(t['whenLead'])}</p>
<div class="cal"><table><thead><tr><th class="lab"></th>{head}</tr></thead><tbody>
<tr><td class="lab">{E(t['rowRain'])}</td>{rain}</tr><tr><td class="lab">{E(t['rowTemp'])}</td>{temp}</tr><tr><td class="lab">{E(t['rowAvail'])}</td>{av}</tr>
</tbody></table><div class="wn">{notes}</div><p class="note">{E(t['whenSrc'])}</p></div></div>
<div><h2>{E(t['venQ'])}</h2><p class="lead">{E(t['venLead'])}</p>
<div class="ven"><table><colgroup><col style="width:40%"><col style="width:14%"><col style="width:18%"><col style="width:14%"><col style="width:14%"></colgroup><thead><tr>{vh}</tr></thead><tbody>{vr}</tbody></table></div><p class="note">{E(t['venNote'])}</p></div>
<div><h2>{E(t['expQ'])}</h2>
<div class="exp"><div class="card"><h3>{E(t['meetT'])}</h3>{meet}</div><div class="card inc"><h3>{E(t['incT'])}</h3>{inc}</div></div>
<p class="note">{E(t['expNote'])}</p></div>
<div><h2>{E(t['supQ'])}</h2><p class="lead">{E(t['supLead'])}</p>
<div class="sup"><div><ul style="margin-top:0">{does}</ul><span class="pr">{E(t['promise'])}</span></div>
<div class="ct"><div class="qr">{E(t['qr'])}</div><div><h3 style="color:#0E7C86">{E(t['contactT'])}</h3><b>{E(c[0])}</b><span>{E(c[1])}</span><span>{E(c[2])}</span><span>{E(c[3])}</span></div></div></div></div>
<div class="sources"><b>{E(t['srcT'])}.</b> {E(t['sources'])} {E(t['owner'])}</div>
</div>
<footer class="foot"><span class="wm">{E(t['brand'])}</span><span>{E(t['asof'])} · {E(t['page'])} 2 / 2</span></footer>
</section>'''


def build_html(t):
    return (f'<!DOCTYPE html><html lang="{t["lang"]}"><head><meta charset="utf-8"><title>{E(t["title"])}</title>'
            f'<style>{CSS}</style></head><body>{page1(t)}{page2(t)}</body></html>')


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 816, 'height': 1056})
        for k, t in C.items():
            h = ROOT / f"{t['file']}.html"
            h.write_text(restyle(build_html(t)), encoding='utf-8')
            await pg.goto(h.as_uri())
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            # report any section that overflows its page
            over = await pg.evaluate("""[...document.querySelectorAll('.page')].map(p=>{
                const b=p.querySelector('.body'); const last=b.lastElementChild.getBoundingClientRect().bottom;
                const room=p.querySelector('.foot').getBoundingClientRect().top;
                return Math.round(last - room) })""")
            await pg.pdf(path=str(ROOT / f"{t['file']}.pdf"), format='Letter', print_background=True,
                         margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
            print(k, 'overflow px per page:', over)
            from pypdf import PdfReader, PdfWriter
            from pypdf.generic import NameObject, TextStringObject
            f = ROOT / f"{t['file']}.pdf"; r = PdfReader(str(f)); w = PdfWriter(clone_from=r)
            w.add_metadata({'/Title': r.metadata.get('/Title', t['file']), '/Author': 'OCV Ixtapa-Zihuatanejo', '/Subject': 'Borrador · no distribuir / Draft · do not distribute'})
            w._root_object.update({NameObject('/Lang'): TextStringObject(k)})
            w.write(str(f))
        await b.close()

asyncio.run(main())
