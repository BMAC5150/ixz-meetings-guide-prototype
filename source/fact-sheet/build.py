"""Build the Ixtapa-Zihuatanejo business events fact sheet (ES and EN) as HTML, then print to PDF."""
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
  'brand': 'Ixtapa · Zihuatanejo', 'umbrella': 'Un viaje. Dos paraísos.',
  'pA': 'Auténticamente mexicano.', 'pB': 'Exclusividad para inspirar.',
  'asof': 'Datos al 23 nov 2026', 'flag': 'Por confirmar',
  'stats': [
   ('1,790.75 m²', 'salón más grande · 2,400 en auditorio', 'Recinto, 2026 · autodeclarado'),
   ('936 m²', 'segundo salón · 1,100 en auditorio', 'Recinto, 2026 · autodeclarado'),
   ('≈ 6,800', 'habitaciones en hoteles que reportan', 'Datatur'),
   ('1,535,545', 'huéspedes de hotel en 2025', 'Datatur, 2025'),
   ('349,874', 'llegadas aéreas en 2025 · nacionales +19.1 %', 'AFAC, 2025'),
   ('259,627', 'asientos programados, nov 2026–abr 2027', 'OAG, 1 nov 2026'),
  ],
  'fitQ': '¿Funciona para mi grupo?', 'fitLead': 'De 20 a 300, perfecto. Hasta 800, con nuestro apoyo.',
  'sizes': [('20–60', 'Consejos y retiros', 'Hoteles boutique o sala privada.', ''),
            ('100–300', 'Lo que mejor hacemos', 'Convenciones, incentivos y reuniones de empresa.', 'best'),
            ('300–800', 'Con nuestro apoyo', 'Varios hoteles y el salón más grande.', '')],
  'ixtapa': ('Ixtapa', 'Hoteles frente al mar, salones, golf y marina.'),
  'zihua': ('Zihuatanejo', 'Pueblo Mágico desde el 26 de junio de 2023: el Paseo del Pescador, el mercado y la bahía.'),
  'km': '≈ 7 km entre ambos · por confirmar',
  'getQ': '¿Cómo llega mi gente?', 'getLead': 'De 3.5 a 8 horas por carretera desde Michoacán, el Bajío, Guadalajara y la CDMX.', 'getSrc': 'Tiempos de manejo, no de autobús',
  'roadT': 'Por carretera', 'airT': 'Por avión, sin escalas', 'xferT': 'Del aeropuerto',
  'roads': [('Morelia', '3.5–4 h'), ('León', '5–5.5 h'), ('Querétaro', '6 h'), ('Guadalajara', '≈ 6 h'), ('Ciudad de México', '7–8 h')],
  'roadNote': 'Operadores de autobús para grupos y contactos 24 h: en preparación.',
  'airs': [('Ciudad de México', '50–60 min', 'Varias aerolíneas · todo el año'),
           ('Guadalajara', '≈ 1 h', 'Volaris · 4 por semana'),
           ('Los Ángeles', '≈ 3 h 45 min', 'Alaska · 6 por semana'),
           ('Dallas', '≈ 3 h', 'American · 6 por semana'),
           ('Houston', '≈ 2 h 45 min', 'United · 4 por semana'),
           ('Calgary', '≈ 5 h 25 min', 'WestJet · 4 por semana')],
  'airNote': 'Frecuencias de invierno 2026–27; las rutas internacionales son de temporada. Confirmar con OMA y aerolíneas.',
  'xfers': [('a Zihuatanejo', '≈ 15 min'), ('a Ixtapa', '≈ 25 min')], 'timed': 'Por cronometrar',
  # page 2
  'whenQ': '¿Cuándo venir?', 'whenLead': 'Seco de noviembre a mayo. Lluvias por la tarde de junio a octubre.',
  'months': ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  'rowRain': 'Días con lluvia', 'rowTemp': 'Máxima °C', 'rowAvail': 'Grupos',
  'book': 'Reserva ya', 'space': 'Espacio',
  'whenNotes': ['<b>Más espacio para grupos: de junio a noviembre.</b>',
                'Junio a octubre: plan bajo techo para todo evento al aire libre.',
                'Huracanes: temporada del 15 may al 30 nov; mayor riesgo de mediados de agosto a mediados de octubre.',
                'Ocupación hotelera 2025: 61.7 % (Datatur).'],
  'whenSrc': 'Lluvia y temperatura: perfil climático del destino · Disponibilidad: guía de la OCV',
  'venQ': '¿Dónde sesionamos?',
  'venH': ['Sede', 'Zona', 'Salón principal', 'Capacidad máxima', 'Habitaciones'],
  'venues': [('Azul Ixtapa', 'Ixtapa', '1,790.75 m²', '2,400 en auditorio', '≈ 723 en 2 hoteles'),
             ('El Partenón', 'Zihuatanejo', 'Foro al aire libre', '500 personas', 'Recinto municipal, sin hospedaje'),
             ('Las Brisas Ixtapa', 'Ixtapa', '936 m²', '1,100 en auditorio', '416'),
             ('Thompson Zihuatanejo', 'Zihuatanejo', 'Sala de consejo', '12 · 300 en la playa', '56')],
  'venNote': 'En orden alfabético. Datos publicados por cada recinto, sin inspección. Más sedes conforme cada hotel entregue su ficha estándar; planos en PDF próximamente.',
  'expQ': 'Reuniones que inspiran', 'meetT': 'Para la reunión', 'incT': 'Para incentivos',
  'meeting': [('Plenaria en El Partenón', 'Foro al aire libre, hasta 500.'),
              ('Recepción en Capricho del Rey', 'Cena o coctel del grupo.'),
              ('Consejo en Zihuatanejo', 'Hotel boutique, sala privada.'),
              ('Comidas de trabajo', 'Tiritas, pescado a la talla, pozole.'),
              ('Integración con propósito', 'Reforestación de manglar.')],
  'incentive': [('Gala frente al mar', 'Premiación con la bahía de fondo.'),
                ('Isla o catamarán privado', 'Un día solo para el grupo.'),
                ('Mezcal Cupreata', 'Cata del mezcal de Guerrero.'),
                ('Golf para ganadores', 'Palma Real o Marina Ixtapa.')],
  'expNote': 'Fichas operativas (capacidad, operador, plan B) en preparación.',
  'supQ': '¿Quién nos ayuda?', 'supLead': 'Una sola persona, de la primera llamada a la propuesta.',
  'does': ['Tu solicitud llega a todos los hoteles que cumplen con tu tamaño y fechas.',
           'Coordinamos tu visita de inspección.',
           'Te conectamos con DMC y organizadores locales.'],
  'promise': 'Acuse en 1 día hábil · propuesta en 3',
  'contactT': 'Tu contacto', 'contact': ['[Nombre del responsable]', 'OCV Ixtapa-Zihuatanejo',
                                         'WhatsApp [número] · [correo]', '[URL oficial por confirmar]'],
  'qr': 'QR a la guía en línea, cuando se confirme la URL oficial',
  'srcT': 'Fuentes',
  'sources': 'Datatur: huéspedes, ocupación y habitaciones, 2025. AFAC: llegadas aéreas, 2025. OAG: asientos programados al 1 nov 2026. '
             'Recintos: capacidades autodeclaradas, 2026. Horarios publicados por las aerolíneas: tiempos de vuelo, por confirmar. Perfil climático del destino.',
  'owner': 'Responsable: [nombre] · Revisión trimestral; vuelos cada temporada · Foto: costa de Ixtapa, crédito por confirmar',
  'page': 'Página',
 },
 'en': {
  'lang': 'en', 'file': 'Meetings-fact-sheet-Ixtapa-Zihuatanejo-EN',
  'title': 'Meetings and incentives fact sheet · Ixtapa-Zihuatanejo',
  'draft': 'Draft · prototype for OCV review · do not distribute',
  'kicker': 'Fact sheet · Meetings and incentives',
  'brand': 'Ixtapa · Zihuatanejo', 'umbrella': 'One trip. Two paradises.',
  'pA': 'Authentically Mexican.', 'pB': 'Exclusivity for inspiration.',
  'asof': 'Figures as of 23 Nov 2026', 'flag': 'To confirm',
  'stats': [
   ('1,790.75 m²', 'largest hall · 2,400 theatre-style', 'Venue, 2026 · self-reported'),
   ('936 m²', 'second hall · 1,100 theatre-style', 'Venue, 2026 · self-reported'),
   ('≈ 6,800', 'rooms in reporting hotels', 'Datatur'),
   ('1,535,545', 'hotel guests in 2025', 'Datatur, 2025'),
   ('349,874', 'air arrivals in 2025 · domestic +19.1%', 'AFAC, 2025'),
   ('259,627', 'scheduled seats, Nov 2026–Apr 2027', 'OAG, 1 Nov 2026'),
  ],
  'fitQ': 'Is it right for my group?', 'fitLead': '20 to 300, perfect. Up to 800, with our support.',
  'sizes': [('20–60', 'Boards and retreats', 'Boutique hotels or a private room.', ''),
            ('100–300', 'What we do best', 'Conferences, incentives and company meetings.', 'best'),
            ('300–800', 'With our support', 'Several hotels and the largest hall.', '')],
  'ixtapa': ('Ixtapa', 'Beachfront hotels, meeting rooms, golf and a marina.'),
  'zihua': ('Zihuatanejo', 'Pueblo Mágico since 26 June 2023: the Paseo del Pescador, the market and the bay.'),
  'km': '≈ 7 km apart · to confirm',
  'getQ': 'How do my people get here?', 'getLead': '3.5 to 8 hours by road from Michoacán, the Bajío, Guadalajara and Mexico City.', 'getSrc': 'Drive times, not coach times',
  'roadT': 'By road', 'airT': 'By air, nonstop', 'xferT': 'From the airport',
  'roads': [('Morelia', '3.5–4 h'), ('León', '5–5.5 h'), ('Querétaro', '6 h'), ('Guadalajara', '≈ 6 h'), ('Mexico City', '7–8 h')],
  'roadNote': 'Group coach operators and 24-hour contacts: in preparation.',
  'airs': [('Mexico City', '50–60 min', 'Several airlines · year-round'),
           ('Guadalajara', '≈ 1 h', 'Volaris · 4 a week'),
           ('Los Angeles', '≈ 3 h 45 min', 'Alaska · 6 a week'),
           ('Dallas', '≈ 3 h', 'American · 6 a week'),
           ('Houston', '≈ 2 h 45 min', 'United · 4 a week'),
           ('Calgary', '≈ 5 h 25 min', 'WestJet · 4 a week')],
  'airNote': 'Winter 2026–27 frequencies; international routes are seasonal. To confirm with OMA and airlines.',
  'xfers': [('to Zihuatanejo', '≈ 15 min'), ('to Ixtapa', '≈ 25 min')], 'timed': 'To be timed',
  'whenQ': 'When to come?', 'whenLead': 'Dry November to May. Afternoon rain June to October.',
  'months': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  'rowRain': 'Days of rain', 'rowTemp': 'High °C', 'rowAvail': 'Groups',
  'book': 'Book Now', 'space': 'Space',
  'whenNotes': ['<b>Most space for groups: June through November.</b>',
                'June to October: an indoor plan for every outdoor event.',
                'Hurricane season runs 15 May–30 Nov; highest risk mid-August to mid-October.',
                'Hotel occupancy 2025: 61.7% (Datatur).'],
  'whenSrc': 'Rain and temperature: destination weather profile · Availability: OCV guidance',
  'venQ': 'Where do we meet?',
  'venH': ['Venue', 'Zone', 'Main room', 'Maximum capacity', 'Rooms'],
  'venues': [('Azul Ixtapa', 'Ixtapa', '1,790.75 m²', '2,400 theatre-style', '≈ 723 in 2 hotels'),
             ('El Partenón', 'Zihuatanejo', 'Open-air forum', '500 people', 'Municipal venue, no rooms'),
             ('Las Brisas Ixtapa', 'Ixtapa', '936 m²', '1,100 theatre-style', '416'),
             ('Thompson Zihuatanejo', 'Zihuatanejo', 'Boardroom', '12 · 300 on the beach', '56')],
  'venNote': 'In alphabetical order. Figures published by each venue, not inspected. More venues as each hotel returns the standard sheet; floor plans as PDFs soon.',
  'expQ': 'Meetings that inspire', 'meetT': 'For the meeting', 'incT': 'For incentives',
  'meeting': [('Plenary at El Partenón', 'Open-air forum, up to 500.'),
              ('Reception at Capricho del Rey', 'Group dinner or cocktails.'),
              ('Board meeting in Zihuatanejo', 'Boutique hotel, private room.'),
              ('Working meals', 'Tiritas, pescado a la talla, pozole.'),
              ('Team-building with purpose', 'Mangrove reforestation.')],
  'incentive': [('Gala by the sea', 'Awards with the bay behind you.'),
                ('Private island or catamaran', 'A day just for the group.'),
                ('Cupreata mezcal', "A tasting of Guerrero's mezcal."),
                ('Golf for winners', 'Palma Real or Marina Ixtapa.')],
  'expNote': 'Operating sheets (capacity, operator, plan B) in preparation.',
  'supQ': 'Who helps us?', 'supLead': 'One person, from the first call to the proposal.',
  'does': ['Your request goes to every hotel that fits your size and dates.',
           'We coordinate your site inspection.',
           'We connect you with local DMCs and organisers.'],
  'promise': 'Acknowledgement in 1 working day · proposal in 3',
  'contactT': 'Your contact', 'contact': ['[Name of the lead]', 'Ixtapa-Zihuatanejo OCV',
                                          'WhatsApp [number] · [email]', '[Official URL to confirm]'],
  'qr': 'QR to the online guide, once the official URL is confirmed',
  'srcT': 'Sources',
  'sources': 'Datatur: hotel guests, occupancy and rooms, 2025. AFAC: air arrivals, 2025. OAG: seats scheduled as of 1 Nov 2026. '
             'Venues: self-reported capacities, 2026. Airline published schedules: flight times, to confirm. Destination weather profile.',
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
.hero{position:relative;height:2.55in;background:#0A3D5C;color:#FFF9EE;flex:0 0 auto}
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
/* stats */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7pt}
.stat{background:#FFF9EE;border-radius:12pt;padding:6pt 10pt 6pt}
.stat .n{font-family:'Cormorant','Approx',serif;font-weight:600;font-size:17pt;line-height:1;color:#0A3D5C}
.stat .l{font-size:8.6pt;margin-top:2pt}
.stat .s{font-size:6.8pt;color:#4A5E6A;margin-top:2pt}
/* fit */
.fit{display:grid;grid-template-columns:1.25fr 1fr;gap:12pt;align-items:stretch}
.sizes{display:grid;grid-template-columns:repeat(3,1fr);gap:6pt;margin-top:7pt}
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
.band2{position:relative;height:.72in;background:#0A3D5C;color:#FFF9EE;flex:0 0 auto}
.band2 .in{position:absolute;left:.5in;right:.5in;top:.27in;display:flex;justify-content:space-between;align-items:center}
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
.wn{display:grid;grid-template-columns:1fr 1fr;gap:2pt 14pt;margin-top:6pt;font-size:8pt}
.wn div{padding-left:9pt;position:relative}.wn div:before{content:'';position:absolute;left:0;top:5pt;width:4pt;height:4pt;border-radius:50%;background:#0E7C86}
.ven{margin-top:6pt;background:#FFF9EE;border-radius:12pt;padding:4pt 10pt}
.ven th{font-size:7pt;letter-spacing:.08em;text-transform:uppercase;color:#0E7C86;text-align:left;padding:5pt 6pt 4pt;border-bottom:.8pt solid #CFC3AC}
.ven td{font-size:8.6pt;padding:3.2pt 6pt;border-bottom:.6pt solid #E1D6C2;vertical-align:top}
.ven tr:last-child td{border-bottom:0}
.ven td.nm{font-family:'Cormorant',serif;font-weight:600;font-size:11.5pt;color:#0A3D5C;white-space:nowrap}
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
.sup{background:#2F7D4F;color:#fff;border-radius:12pt;padding:8pt 12pt;display:grid;grid-template-columns:1.25fr 1fr;gap:12pt;margin-top:7pt}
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
    stats = ''.join(f'<div class="stat"><div class="n">{E(n)}</div><div class="l">{E(l)}</div><div class="s">{E(s)}</div></div>' for n, l, s in t['stats'])
    sizes = ''.join(f'<div class="size {c}"><div class="r">{E(r)}</div><b>{E(h)}</b><span>{E(x)}</span></div>' for r, h, x, c in t['sizes'])
    roads = ''.join(f'<div class="row"><span>{E(c)}</span><span class="t">{E(h)}</span></div>' for c, h in t['roads'])
    airs = ''.join(f'<div class="row"><span>{E(c)} <small>· {E(n)}</small></span><span class="t">{E(h)}</span></div>' for c, h, n in t['airs'])
    xf = ''.join(f'<span>{E(a)} <b>{E(b)}</b></span>' for a, b in t['xfers'])
    return f'''<section class="page">
<div class="draft">{E(t['draft'])}</div>
<header class="hero"><img src="data:image/jpeg;base64,{PHOTO}" alt=""><div class="shade"></div>{FRET}
<div class="in"><div class="brand">{LEAF}<b>{E(t['brand'])}</b></div><div class="kicker">{E(t['kicker'])}</div>
<div class="umb">{E(t['umbrella'])}</div><p class="promise">{E(t['pA'])}<i>{E(t['pB'])}</i></p></div>
<div class="asof">{E(t['asof'])}</div></header>
<div class="body">
<div class="stats">{stats}</div>
<div><div class="fit"><div><h2>{E(t['fitQ'])}</h2><p class="lead">{E(t['fitLead'])}</p><div class="sizes">{sizes}</div></div>
<div class="places"><div class="place z"><b>{E(t['zihua'][0])}</b><span>{E(t['zihua'][1])}</span></div><div class="km">{E(t['km'])}</div>
<div class="place i"><b>{E(t['ixtapa'][0])}</b><span>{E(t['ixtapa'][1])}</span></div></div></div></div>
<div><h2>{E(t['getQ'])}</h2><p class="lead">{E(t['getLead'])} <span class="src">{E(t['getSrc'])}</span></p>
<div class="get"><div class="card"><div class="hd"><h3>{E(t['roadT'])}</h3><span class="flag">{E(t['flag'])}</span></div>{roads}<p class="note">{E(t['roadNote'])}</p></div>
<div class="card"><div class="hd"><h3>{E(t['airT'])}</h3><span class="flag">{E(t['flag'])}</span></div>{airs}<p class="note">{E(t['airNote'])}</p>
<div class="xfer"><h3>{E(t['xferT'])}</h3>{xf}<span class="flag">{E(t['timed'])}</span></div></div></div></div>
</div>
<footer class="foot"><span class="wm">{E(t['brand'])}</span><span>{E(t['asof'])} · {E(t['page'])} 1 / 2</span></footer>
</section>'''


def page2(t):
    head = ''.join(f'<th>{E(m)}</th>' for m in t['months'])
    rain = ''.join(f'<td class="{"wet" if 5 <= i <= 9 else ""}">{E(r)}</td>' for i, r in enumerate(RAIN))
    temp = ''.join(f'<td>{E(x)}</td>' for x in TEMP)
    av = ''.join(f'<td><span class="chip {b}">{E(t[b])}</span></td>' for b in BAND)
    notes = ''.join(f'<div>{n}</div>' for n in t['whenNotes'])
    vh = ''.join(f'<th>{E(h)}</th>' for h in t['venH'])
    vr = ''.join('<tr>' + f'<td class="nm">{E(v[0])}</td>' + ''.join(f'<td>{E(x)}</td>' for x in v[1:]) + '</tr>' for v in t['venues'])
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
<div><div style="display:flex;justify-content:space-between;align-items:flex-end"><h2>{E(t['venQ'])}</h2></div>
<div class="ven"><table><thead><tr>{vh}</tr></thead><tbody>{vr}</tbody></table></div><p class="note">{E(t['venNote'])}</p></div>
<div><h2>{E(t['expQ'])}</h2>
<div class="exp"><div class="card"><h3>{E(t['meetT'])}</h3>{meet}</div><div class="card inc"><h3>{E(t['incT'])}</h3>{inc}</div></div>
<p class="note">{E(t['expNote'])}</p></div>
<div><h2>{E(t['supQ'])}</h2>
<div class="sup"><div><h3>{E(t['supLead'])}</h3><ul>{does}</ul><span class="pr">{E(t['promise'])}</span></div>
<div class="ct"><div class="qr">{E(t['qr'])}</div><div><h3 style="color:#0E7C86">{E(t['contactT'])}</h3><b>{E(c[0])}</b><span>{E(c[1])}</span><span>{E(c[2])}</span><span>{E(c[3])}</span></div></div></div></div>
<div class="sources"><b>{E(t['srcT'])}.</b> {E(t['sources'])}<br>{E(t['owner'])}</div>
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
