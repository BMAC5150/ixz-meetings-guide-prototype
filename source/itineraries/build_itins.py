"""Sample three-day itineraries for the three group-size cards in "Tu grupo", ES and EN. Same look as the sample sheets.

13 Dec 2026: Thompson and Azul Ixtapa itineraries brought in line with the site: card sizes 10–60 and
300–1,000 "Congresos y convenciones"; no airport transfer time until it is measured.
"""
import asyncio, pathlib
from playwright.async_api import async_playwright
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
import build_samples as B
from pdf_option2 import restyle  # Option 2 look, chosen 11 Dec 2026

E = B.E
OUT = B.ROOT / 'itineraries'
OUT.mkdir(exist_ok=True)

CSS_X = '''
.day{background:#FFF9EE;border-radius:11pt;overflow:hidden}
.day .dh{background:#E4F0F5;padding:5pt 10pt;display:flex;justify-content:space-between;align-items:baseline;gap:8pt}
.day .dh b{font-family:'Cormorant',serif;font-weight:600;font-size:13.5pt;color:#0A3D5C}
.day .dh span{font-size:7.6pt;color:#1C3747;font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.it{table-layout:fixed;width:100%;border-collapse:collapse}
.it td{font-size:8.3pt;padding:2.6pt 10pt;border-bottom:.6pt solid #E1D6C2;vertical-align:top}  /* mint rule, as on the fact sheet */
.it tr:last-child td{border-bottom:0}
.it td.tm{width:.86in;font-weight:600;color:#0E7C86;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.it td.pl{width:2.05in;color:#4A5E6A;font-size:7.8pt}
.it td small{display:block;color:#4A5E6A;font-size:7.3pt}
.fit td{font-size:8pt;padding:2.6pt 6pt;border-bottom:.6pt solid #E1D6C2;text-align:left;vertical-align:top}
.fit th{text-align:left}
.fit td.n{text-align:right;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.bul{margin:0;padding-left:11pt;font-size:8.2pt}
.bul li{margin:1.6pt 0}
.adv{background:#0A3D5C;color:#FFF9EE;border-radius:11pt;padding:8pt 10pt}
.adv h3{color:#8FD8E8}
.adv a{color:#FFF9EE}
.band .brand{white-space:nowrap;flex:0 0 auto}
'''


def day(d):
    title, tag, rows = d
    trs = ''.join(f'<tr><td class="tm">{E(t)}</td><td>{a}</td><td class="pl">{E(p)}</td></tr>' for t, a, p in rows)
    return f'<div class="day"><div class="dh"><b>{E(title)}</b><span>{E(tag)}</span></div><table class="it">{trs}</table></div>'


def fit_table(t):
    head = ''.join(f'<th>{E(c)}</th>' for c in t['fitCols'])
    rows = ''
    for fn, sp, cap, grp, ch, lab in t['fit']:
        rows += f'<tr><td>{E(fn)}</td><td>{E(sp)}</td><td class="n">{E(cap)}</td><td class="n">{E(grp)}</td><td><span class="{ {'fl':'flag'}.get(ch, ch) }">{E(lab)}</span></td></tr>'
    return f'<div class="tbl"><table class="t fit"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table></div>'


def pages(t):
    kv = lambda rows: '<div class="kv">' + ''.join(f'<b>{E(k)}</b><span>{E(v)}</span>' for k, v in rows) + '</div>'
    tiles = ''.join(f'<div class="tile"><div class="n">{E(n)}</div><div class="l">{E(l)}</div><div class="s">{E(s)}</div></div>' for n, l, s in t['tiles'])
    why = '<ul class="bul">' + ''.join(f'<li>{E(x)}</li>' for x in t['why']) + '</ul>'
    p1 = f'''<div class="tiles">{tiles}</div>
<div class="grid2" style="grid-template-columns:1.15fr 1fr"><div class="card"><h3>{E(t['profT'])}</h3>{kv(t['prof'])}</div><div class="card"><h3>{E(t['whyT'])}</h3>{why}</div></div>
<div><h2>{E(t['progT'])}</h2></div>
{day(t['days'][0])}
{day(t['days'][1])}'''
    log = '<ul class="bul">' + ''.join(f'<li>{x}</li>' for x in t['log']) + '</ul>'
    chk = '<ul class="check">' + ''.join(f'<li>{E(x)}</li>' for x in t['check']) + '</ul>'
    adv = f'<div class="adv"><h3>{E(t["advT"])}</h3><ul class="bul">' + ''.join(f'<li>{x}</li>' for x in t['adv']) + '</ul></div>' if t.get('adv') else ''
    p2 = f'''{day(t['days'][2])}
<div><h2>{E(t['fitT'])}</h2><div style="margin-top:5pt">{fit_table(t)}</div><p class="note">{E(t['fitNote'])}</p></div>
{adv}
<div class="grid2" style="align-items:start"><div class="card"><h3>{E(t['logT'])}</h3>{log}</div><div class="card"><h3>{E(t['checkT'])}</h3>{chk}</div></div>
<div class="sources"><b>{E(t['srcT'])}.</b> {E(t['sources'])}<br>{E(t['owner'])}</div>'''
    return [p1, p2]


COMMON = {
    'es': {'lang': 'es', 'draft': 'Muestra para revisión de la OCV · borrador · no distribuir', 'guide': 'Guía para organizadores de reuniones',
           'asof': 'Datos al 11 dic 2026', 'pg': 'Página', 'profT': 'El grupo', 'whyT': 'Por qué funciona aquí', 'progT': 'Programa de tres días',
           'fitT': 'Espacios y capacidades', 'fitCols': ['Momento', 'Espacio', 'Capacidad publicada', 'Grupo', 'Encaje'],
           'logT': 'Logística', 'checkT': 'Por confirmar antes de cotizar', 'srcT': 'Fuentes',
           'owner': 'Itinerario de muestra preparado para la OCV. No es una cotización ni una reserva: horarios, servicios y precios se confirman con el hotel y los proveedores.'},
    'en': {'lang': 'en', 'draft': 'Sample for OCV review · draft · do not distribute', 'guide': 'Meeting planners guide',
           'asof': 'Figures as of 11 Dec 2026', 'pg': 'Page', 'profT': 'The group', 'whyT': 'Why it works here', 'progT': 'Three-day programme',
           'fitT': 'Spaces and capacities', 'fitCols': ['Moment', 'Space', 'Published capacity', 'Group', 'Fit'],
           'logT': 'Logistics', 'checkT': 'To confirm before quoting', 'srcT': 'Sources',
           'owner': 'Sample itinerary prepared for the OCV. Not a quote or a booking: times, services and prices are confirmed with the hotel and suppliers.'},
}

# ------------------------------------------------------------------ 1 board retreat · Thompson Zihuatanejo
BOARD = {
 'es': {**COMMON['es'], 'asof': 'Datos al 13 dic 2026', 'file': 'Itinerario-muestra-consejo-Thompson-Zihuatanejo-ES', 'doctitle': 'Itinerario de muestra · Retiro de consejo · Thompson Zihuatanejo',
  'kicker': 'Itinerario de muestra · 10–60 personas · Consejos y retiros', 'title': 'Retiro de consejo en Zihuatanejo',
  'sub': 'Consejo y equipo directivo de una empresa de la Ciudad de México · Thompson Zihuatanejo, Playa La Ropa',
  'tiles': [('28', 'personas: 12 consejeros y 16 directivos', 'Grupo de muestra'), ('50–60 min', 'vuelo directo desde la CDMX', 'Guía de la OCV · por confirmar'),
            ('12 · 50', 'sala de consejo · sala principal al aire libre', 'Hotel, autodeclarado'), ('≈ 56', 'habitaciones: el grupo ocupa la mitad', 'Listados · por confirmar')],
  'prof': [('Quiénes', 'Consejo de administración (12) y equipo directivo (16) de una empresa con sede en la Ciudad de México'),
           ('Fechas de muestra', 'Jueves a sábado, marzo de 2027: temporada seca'), ('Sede', 'Thompson Zihuatanejo, en Playa La Ropa'),
           ('Llegada', 'Vuelo directo CDMX–ZIH y traslado privado al hotel (tiempo por cronometrar)'), ('Hospedaje', '28 habitaciones; valorar la renta exclusiva del hotel')],
  'why': ['Un hotel pequeño frente al mar: el grupo no se cruza con convenciones ni con grandes grupos.', 'Sala de consejo cerrada para 12 y sala abierta para 50 en el mismo hotel.',
          'Zihuatanejo, Pueblo Mágico, a pocos minutos para la cena fuera del hotel.', 'Una hora de vuelo: se sale el jueves temprano y se regresa el sábado por la tarde.'],
  'days': [
   ('Jueves · Llegada y primera sesión', 'Día 1', [('08:00', 'Vuelo directo Ciudad de México → Ixtapa-Zihuatanejo <small>Horario por confirmar</small>', 'AICM → ZIH'),
     ('09:15', 'Traslado privado al hotel', 'Aeropuerto → Playa La Ropa'), ('10:00', 'Registro y café de bienvenida', 'Thompson Zihuatanejo'),
     ('11:00–14:00', 'Sesión de consejo (12) <small>En paralelo: taller del equipo directivo (16) en la sala principal</small>', 'The Boardroom · 23 m²'),
     ('14:30', 'Comida', 'Restaurante Ceniza'), ('16:00', 'Tarde libre: playa o descanso', 'Playa La Ropa'),
     ('19:30', 'Cena de bienvenida frente al mar', 'Restaurante HAO')]),
   ('Viernes · Estrategia y Zihuatanejo', 'Día 2', [('07:00', 'Caminata opcional por la playa', 'Playa La Ropa'),
     ('08:30–13:00', 'Sesión conjunta de estrategia (28)', 'Main Meeting Room · 68 m², palapa'), ('13:30', 'Comida de trabajo', 'Restaurante Ceniza'),
     ('15:30', 'Recorrido por el centro con guía local: Paseo del Pescador y mercado municipal', 'Centro de Zihuatanejo'),
     ('18:30', 'Coctel al atardecer frente a la bahía <small>Propuesta: ficha operativa por completar</small>', 'Paseo Capricho del Rey'),
     ('20:00', 'Cena en un restaurante del centro', 'Por elegir')]),
   ('Sábado · Acuerdos y regreso', 'Día 3', [('08:00', 'Desayuno', 'Restaurante Ceniza'),
     ('09:00–12:00', 'Sesión de consejo: acuerdos y cierre (12) <small>En paralelo: plan de implementación del equipo directivo (16)</small>', 'The Boardroom · Main Meeting Room'),
     ('12:30', 'Comida de cierre en la playa', 'Ceniza Beach'), ('15:00', 'Traslado al aeropuerto', 'Hotel → ZIH'),
     ('16:30', 'Vuelo directo Ixtapa-Zihuatanejo → Ciudad de México <small>Horario por confirmar</small>', 'ZIH → AICM')])],
  'fit': [('Sesión de consejo', 'The Boardroom · 23 m²', '12', '12', 'fl', 'Sin margen'), ('Sesiones conjuntas y taller', 'Main Meeting Room · 68 m², al aire libre', '50', '28 · 16', 'ok', 'Holgado'),
          ('Comidas y desayunos', 'Restaurante Ceniza · 148 m²', '54–70', '28', 'ok', 'Holgado'), ('Cena de bienvenida', 'Restaurante HAO · 520 m²', '200', '28', 'ok', 'Holgado'),
          ('Comida de cierre', 'Ceniza Beach · 650 m²', '300', '28', 'ok', 'Holgado')],
  'fitNote': 'Capacidades máximas publicadas por el hotel. La sala de consejo queda justa para 12: un consejero más o un secretario de actas obliga a usar la sala principal.',
  'log': ['La sala principal es abierta, con techo de palapa: para temas confidenciales, solo la sala de consejo.', 'En marzo no llueve (0 días de media); de junio a octubre haría falta un plan bajo techo.',
          'Internet dedicado y videollamada para consejeros que participen a distancia.', 'Camionetas privadas para el traslado del aeropuerto y la salida al centro.'],
  'check': ['Habitaciones disponibles, tarifa de grupo y renta exclusiva', 'Horarios de vuelo CDMX–ZIH para las fechas', 'Audio, video e internet en ambas salas',
            'Guía local para el recorrido del centro', 'Permiso y operador para el coctel en el Paseo Capricho del Rey', 'Restaurante para la cena del viernes', 'Tiempo de traslado cronometrado'],
  'sources': 'Espacios, capacidades y restaurantes: hyatt.com, Thompson Zihuatanejo, «Meetings», consultado el 11 dic 2026 (autodeclarado). Habitaciones: listados de distribuidores (por confirmar). Vuelo desde la CDMX: guía de viaje de la OCV. Días con lluvia: perfil climático. Paseo Capricho del Rey: ficha de experiencia de muestra, 11 dic 2026.'},
 'en': {**COMMON['en'], 'asof': 'Figures as of 13 Dec 2026', 'file': 'Sample-itinerary-board-retreat-Thompson-Zihuatanejo-EN', 'doctitle': 'Sample itinerary · Board retreat · Thompson Zihuatanejo',
  'kicker': 'Sample itinerary · 10–60 people · Boards and retreats', 'title': 'Board retreat in Zihuatanejo',
  'sub': 'Board and management team of a Mexico City company · Thompson Zihuatanejo, Playa La Ropa',
  'tiles': [('28', 'people: 12 directors and 16 executives', 'Sample group'), ('50–60 min', 'nonstop flight from Mexico City', 'OCV guide · to confirm'),
            ('12 · 50', 'boardroom · open-air main room', 'Hotel, self-reported'), ('≈ 56', 'guest rooms: the group fills half', 'Listings · to confirm')],
  'prof': [('Who', 'Board of directors (12) and management team (16) of a company based in Mexico City'), ('Sample dates', 'Thursday to Saturday, March 2027: dry season'),
           ('Venue', 'Thompson Zihuatanejo, on Playa La Ropa'), ('Arrival', 'Nonstop flight Mexico City–ZIH, then a private transfer to the hotel (time to be measured)'),
           ('Rooms', '28 rooms; consider an exclusive buyout')],
  'why': ['A small beachfront hotel: the group never shares space with a convention or a large group.', 'A closed boardroom for 12 and an open-air room for 50 in the same hotel.',
          'Zihuatanejo, a Pueblo Mágico, a few minutes away for dinner out.', 'One hour by air: leave early Thursday, back Saturday afternoon.'],
  'days': [
   ('Thursday · Arrival and first session', 'Day 1', [('08:00', 'Nonstop flight Mexico City → Ixtapa-Zihuatanejo <small>Time to confirm</small>', 'MEX → ZIH'),
     ('09:15', 'Private transfer to the hotel', 'Airport → Playa La Ropa'), ('10:00', 'Check-in and welcome coffee', 'Thompson Zihuatanejo'),
     ('11:00–14:00', 'Board session (12) <small>In parallel: management workshop (16) in the main room</small>', 'The Boardroom · 23 m²'),
     ('14:30', 'Lunch', 'Ceniza Restaurant'), ('16:00', 'Free afternoon: beach or rest', 'Playa La Ropa'), ('19:30', 'Welcome dinner by the sea', 'HAO Restaurant')]),
   ('Friday · Strategy and Zihuatanejo', 'Day 2', [('07:00', 'Optional beach walk', 'Playa La Ropa'), ('08:30–13:00', 'Joint strategy session (28)', 'Main Meeting Room · 68 m², palapa'),
     ('13:30', 'Working lunch', 'Ceniza Restaurant'), ('15:30', 'Walk through town with a local guide: Paseo del Pescador and the market', 'Downtown Zihuatanejo'),
     ('18:30', 'Sunset cocktails facing the bay <small>Proposal: operating sheet to complete</small>', 'Paseo Capricho del Rey'), ('20:00', 'Dinner at a restaurant in town', 'To select')]),
   ('Saturday · Decisions and return', 'Day 3', [('08:00', 'Breakfast', 'Ceniza Restaurant'),
     ('09:00–12:00', 'Board session: decisions and close (12) <small>In parallel: management implementation plan (16)</small>', 'The Boardroom · Main Meeting Room'),
     ('12:30', 'Closing lunch on the beach', 'Ceniza Beach'), ('15:00', 'Transfer to the airport', 'Hotel → ZIH'),
     ('16:30', 'Nonstop flight Ixtapa-Zihuatanejo → Mexico City <small>Time to confirm</small>', 'ZIH → MEX')])],
  'fit': [('Board session', 'The Boardroom · 23 m²', '12', '12', 'fl', 'No margin'), ('Joint sessions and workshop', 'Main Meeting Room · 68 m², open-air', '50', '28 · 16', 'ok', 'Comfortable'),
          ('Meals', 'Ceniza Restaurant · 148 m²', '54–70', '28', 'ok', 'Comfortable'), ('Welcome dinner', 'HAO Restaurant · 520 m²', '200', '28', 'ok', 'Comfortable'),
          ('Closing lunch', 'Ceniza Beach · 650 m²', '300', '28', 'ok', 'Comfortable')],
  'fitNote': 'Maximum capacities as published by the hotel. The boardroom is exactly 12: one more director or a minute-taker moves the board to the main room.',
  'log': ['The main room is open-air under a palapa roof: confidential items belong in the boardroom only.', 'March is dry (0 days of rain on average); June to October would need an indoor plan.',
          'Dedicated internet and video link for directors joining remotely.', 'Private vans for the airport transfer and the evening in town.'],
  'check': ['Room availability, group rate and exclusive buyout', 'Mexico City–ZIH flight times for the dates', 'AV and internet in both rooms', 'Local guide for the town walk',
            'Permit and operator for cocktails at Paseo Capricho del Rey', 'Restaurant for Friday dinner', 'Timed transfer'],
  'sources': 'Spaces, capacities and restaurants: hyatt.com, Thompson Zihuatanejo, "Meetings", read 11 Dec 2026 (self-reported). Guest rooms: distributor listings (to confirm). Flight from Mexico City: OCV travel guide. Days of rain: weather profile. Paseo Capricho del Rey: sample experience profile, 11 Dec 2026.'},
}

# ------------------------------------------------------------------ 2 incentive · Las Brisas Ixtapa · Calgary
ADV_ES = ['<b>Canadá:</b> recomienda evitar los viajes no esenciales a Guerrero, excepto a Ixtapa y Zihuatanejo cuando se llega por avión. <a href="https://travel.gc.ca/destinations/mexico/advisories">travel.gc.ca</a>, página actualizada el 3 dic 2026, revisada el 10 dic 2026.',
          'Este programa llega por avión y mantiene todos los traslados y actividades dentro de la zona turística de Ixtapa-Zihuatanejo. La excepción cubre solo la llegada por avión: no incluye viajes por carretera ni excursiones fuera de la zona.',
          '<b>Estados Unidos:</b> Guerrero tiene nivel 4, «No viajar», sin excepción por avión. Aplica a participantes que viajen bajo políticas de empresas o gobierno de EE. UU.',
          'Antes de contratar: revisar la política de viajes y el seguro de la empresa.']
ADV_EN = ['<b>Canada:</b> avoid non-essential travel to Guerrero, except Ixtapa and Zihuatanejo when accessed by air. <a href="https://travel.gc.ca/destinations/mexico/advisories">travel.gc.ca</a>, page updated 3 Dec 2026, checked 10 Dec 2026.',
          'This programme arrives by air and keeps every transfer and activity inside the Ixtapa-Zihuatanejo tourist zone. The exception covers arrival by air only: no road travel and no excursions outside the zone.',
          '<b>United States:</b> Guerrero is Level 4, "Do not travel", with no by-air exception. It applies to any participant travelling under a U.S. company or government policy.',
          'Before contracting: check the company\'s travel policy and insurance.']
INCENT = {
 'es': {**COMMON['es'], 'file': 'Itinerario-muestra-incentivo-Calgary-Las-Brisas-Ixtapa-ES', 'doctitle': 'Itinerario de muestra · Viaje de incentivo desde Calgary · Las Brisas Ixtapa',
  'kicker': 'Itinerario de muestra · 100–300 personas · Lo que mejor hacemos', 'title': 'Viaje de incentivo desde Calgary',
  'sub': 'Empresa de petróleo y gas de Calgary · 60 ganadores y sus acompañantes · Las Brisas Ixtapa',
  'tiles': [('120', 'invitados: 60 ganadores y sus acompañantes', 'Grupo de muestra'), ('≈ 5 h 25 min', 'vuelo directo Calgary–ZIH, de temporada', 'Horarios publicados · por confirmar'),
            ('324 m²', 'Mirador I · 360 en auditorio', 'Hotel, autodeclarado'), ('416', 'habitaciones en el hotel', 'Hotel, autodeclarado')],
  'prof': [('Quiénes', '60 colaboradores con mejores resultados y sus acompañantes, de una empresa de petróleo y gas con sede en Calgary'),
           ('Fechas de muestra', 'Domingo a martes, febrero de 2027, con salida el miércoles: temporada seca y de ballenas'),
           ('Sede', 'Las Brisas Ixtapa, en Playa Vista Hermosa'), ('Llegada', 'Vuelo directo de WestJet desde Calgary, de temporada; frecuencia por confirmar'),
           ('Hospedaje', '60 habitaciones dobles; valorar el piso ejecutivo para los ganadores')],
  'why': ['Febrero en Ixtapa es seco y cálido, cuando Calgary está bajo cero.', 'Vuelo directo desde Calgary en temporada de invierno.',
          'Un solo hotel con salón, terrazas, playa y cuatro restaurantes: el grupo no necesita salir para lo esencial.', 'Zihuatanejo y la Isla Ixtapa dan la experiencia local dentro de la zona turística.'],
  'days': [
   ('Domingo · Llegada', 'Día 1', [('10:00', 'Salida de Calgary en vuelo directo <small>Horario y frecuencia por confirmar</small>', 'YYC → ZIH'),
     ('16:30', 'Llegada y traslado en autobús privado a Ixtapa <small>Hora local; tiempo de traslado por cronometrar</small>', 'Aeropuerto → Las Brisas Ixtapa'),
     ('17:15', 'Registro con bebida de bienvenida y habitaciones preasignadas', 'Lobby'), ('19:30', 'Coctel de bienvenida al atardecer', 'Patio Solarium · 305 m²'),
     ('20:30', 'Cena de bienvenida', 'Patio Solarium')]),
   ('Lunes · Reconocimiento e Isla Ixtapa', 'Día 2', [('08:30–10:00', 'Desayuno de reconocimiento y mensaje del director general', 'Mirador I · 324 m²'),
     ('10:30', 'Autobús a Playa Linda y lancha a la Isla Ixtapa <small>Operador por confirmar</small>', 'Playa Linda · Isla Ixtapa'),
     ('13:00', 'Comida en la isla', 'Isla Ixtapa'), ('15:30', 'Regreso al hotel; tarde libre', 'Las Brisas Ixtapa'),
     ('19:30', 'Cena a elegir en los restaurantes del hotel', 'Portofino · El Mexicano · Bellavista')]),
   ('Martes · Dos lugares, un viaje', 'Día 3', [('07:30', 'Opción A: golf <small>Horarios de salida por confirmar</small>', 'Palma Real o Marina Ixtapa'),
     ('09:00', 'Opción B: mañana en Zihuatanejo con guía: Paseo del Pescador, mercado y cata de mezcal Cupreata', 'Centro de Zihuatanejo'),
     ('13:00', 'Comida en la playa', 'La Brisa I'), ('15:00', 'Tarde libre: alberca, spa o avistamiento de ballenas (opcional)', 'Hotel · bahía'),
     ('19:30', 'Cena de gala y premiación, con ballet folclórico de Guerrero <small>Plan bajo techo: Salón Vistahermosa</small>', 'Patio Los Espejos · 1,327 m²'),
     ('Miércoles', 'Desayuno y traslado al aeropuerto para el vuelo de regreso', 'Hotel → ZIH')])],
  'fit': [('Coctel y cena de bienvenida', 'Patio Solarium · 305 m²', '400', '120', 'ok', 'Holgado'), ('Desayuno de reconocimiento', 'Mirador I · 324 m²', '270 banquete', '120', 'ok', 'Holgado'),
          ('Cena a elegir', 'Portofino, El Mexicano, Bellavista', 'No publicada', '≈ 40 c/u', 'fl', 'Por confirmar'), ('Comida en la playa', 'La Brisa I', 'No publicada', '120', 'fl', 'Por confirmar'),
          ('Cena de gala', 'Patio Los Espejos · 1,327 m²', '750', '120', 'ok', 'Holgado'), ('Gala, plan bajo techo', 'Salón Vistahermosa · 936 m²', '800 banquete', '120', 'ok', 'Holgado')],
  'fitNote': 'Capacidades de la ficha de grupos del hotel (sin fecha); la lectura de algunas columnas es nuestra. Confirmar con el hotel antes de cotizar.',
  'advT': 'Avisos de viaje · lo que el organizador debe saber',
  'adv': ADV_ES,
  'log': ['120 asientos en una ruta de temporada: bloquear plazas con tiempo o cotizar un vuelo fletado.', 'Varias lanchas para la Isla Ixtapa, con seguro y chalecos para 120 personas.',
          'Febrero: 0 días con lluvia de media; temporada de ballenas del 15 de diciembre al 20 de marzo.', 'Autobuses privados para todos los traslados, siempre dentro de la zona turística.'],
  'check': ['Días, horario y frecuencia de WestJet; bloque de asientos o vuelo fletado', 'Tiempo de traslado cronometrado', 'Operador de lanchas para 120, con seguro',
            'Horarios de golf para el grupo', 'Capacidades actuales de los patios y restaurantes', 'Tarifa de grupo y piso ejecutivo'],
  'sources': 'Salones, capacidades, habitaciones y restaurantes: ficha de grupos y convenciones de Las Brisas Ixtapa (publicada por el hotel; autodeclarado). Vuelo: horarios publicados de WestJet Calgary–ZIH, ≈ 5 h 25 min (por confirmar). Aviso de Canadá: travel.gc.ca; aviso de EE. UU.: travel.state.gov, 29 may 2026. Lluvia: perfil climático. Ballenas: guía de viaje de la OCV.'},
 'en': {**COMMON['en'], 'file': 'Sample-itinerary-incentive-Calgary-Las-Brisas-Ixtapa-EN', 'doctitle': 'Sample itinerary · Incentive trip from Calgary · Las Brisas Ixtapa',
  'kicker': 'Sample itinerary · 100–300 people · What we do best', 'title': 'Incentive trip from Calgary',
  'sub': 'Calgary oil and gas company · 60 top performers and their partners · Las Brisas Ixtapa',
  'tiles': [('120', 'guests: 60 qualifiers and their partners', 'Sample group'), ('≈ 5 h 25 min', 'nonstop Calgary–ZIH, seasonal', 'Published schedules · to confirm'),
            ('324 m²', 'Mirador I · 360 theatre-style', 'Hotel, self-reported'), ('416', 'guest rooms in the hotel', 'Hotel, self-reported')],
  'prof': [('Who', '60 top performers and their partners, from an oil and gas company based in Calgary'),
           ('Sample dates', 'Sunday to Tuesday, February 2027, departing Wednesday: dry season and whale season'),
           ('Venue', 'Las Brisas Ixtapa, on Playa Vista Hermosa'), ('Arrival', 'WestJet seasonal nonstop from Calgary; frequency to confirm'),
           ('Rooms', '60 double rooms; consider the executive floor for qualifiers')],
  'why': ['February in Ixtapa is dry and warm while Calgary is below freezing.', 'A nonstop flight from Calgary in the winter season.',
          'One resort with meeting space, terraces, beach and four restaurants: the essentials never need a coach.', 'Zihuatanejo and Isla Ixtapa add the local experience inside the tourist zone.'],
  'days': [
   ('Sunday · Arrival', 'Day 1', [('10:00', 'Depart Calgary on the nonstop flight <small>Time and frequency to confirm</small>', 'YYC → ZIH'),
     ('16:30', 'Arrive and private coach to Ixtapa <small>Local time; transfer to be timed</small>', 'Airport → Las Brisas Ixtapa'),
     ('17:15', 'Welcome drink and pre-assigned rooms', 'Lobby'), ('19:30', 'Sunset welcome reception', 'Patio Solarium · 305 m²'), ('20:30', 'Welcome dinner', 'Patio Solarium')]),
   ('Monday · Recognition and Isla Ixtapa', 'Day 2', [('08:30–10:00', 'Recognition breakfast and CEO address', 'Mirador I · 324 m²'),
     ('10:30', 'Coach to Playa Linda and boat to Isla Ixtapa <small>Operator to confirm</small>', 'Playa Linda · Isla Ixtapa'), ('13:00', 'Lunch on the island', 'Isla Ixtapa'),
     ('15:30', 'Back to the hotel; free afternoon', 'Las Brisas Ixtapa'), ('19:30', 'Dine-around at the hotel\'s restaurants', 'Portofino · El Mexicano · Bellavista')]),
   ('Tuesday · Two places, one trip', 'Day 3', [('07:30', 'Option A: golf <small>Tee times to confirm</small>', 'Palma Real or Marina Ixtapa'),
     ('09:00', 'Option B: guided morning in Zihuatanejo: Paseo del Pescador, the market and a Cupreata mezcal tasting', 'Downtown Zihuatanejo'),
     ('13:00', 'Lunch on the beach', 'La Brisa I'), ('15:00', 'Free afternoon: pool, spa or optional whale watching', 'Hotel · bay'),
     ('19:30', 'Awards gala with Guerrero folk ballet <small>Indoor plan: Salón Vistahermosa</small>', 'Patio Los Espejos · 1,327 m²'),
     ('Wednesday', 'Breakfast and transfer to the airport for the flight home', 'Hotel → ZIH')])],
  'fit': [('Welcome reception and dinner', 'Patio Solarium · 305 m²', '400', '120', 'ok', 'Comfortable'), ('Recognition breakfast', 'Mirador I · 324 m²', '270 banquet', '120', 'ok', 'Comfortable'),
          ('Dine-around', 'Portofino, El Mexicano, Bellavista', 'Not published', '≈ 40 each', 'fl', 'To confirm'), ('Beach lunch', 'La Brisa I', 'Not published', '120', 'fl', 'To confirm'),
          ('Awards gala', 'Patio Los Espejos · 1,327 m²', '750', '120', 'ok', 'Comfortable'), ('Gala, indoor plan', 'Salón Vistahermosa · 936 m²', '800 banquet', '120', 'ok', 'Comfortable')],
  'fitNote': 'Capacities from the hotel\'s group fact sheet (undated); the reading of some columns is ours. Confirm with the hotel before quoting.',
  'advT': 'Travel advisories · what the planner needs to know',
  'adv': ADV_EN,
  'log': ['120 seats on a seasonal route: block seats early or quote a charter.', 'Several boats for Isla Ixtapa, insured, with life jackets for 120.',
          'February: 0 days of rain on average; whale season 15 December to 20 March.', 'Private coaches for every transfer, always inside the tourist zone.'],
  'check': ['WestJet days, times and frequency; seat block or charter', 'Timed transfer', 'Boat operator for 120, insured', 'Golf tee times for the group',
            'Current capacities of the patios and restaurants', 'Group rate and executive floor'],
  'sources': 'Rooms, capacities, guest rooms and restaurants: Las Brisas Ixtapa groups and conventions fact sheet (published by the hotel; self-reported). Flight: WestJet published schedules Calgary–ZIH, ≈ 5 h 25 min (to confirm). Canada advisory: travel.gc.ca; U.S. advisory: travel.state.gov, 29 May 2026. Rain: weather profile. Whales: OCV travel guide.'},
}

# ------------------------------------------------------------------ 3 medical association · Azul Ixtapa
CONGRESS = {
 'es': {**COMMON['es'], 'asof': 'Datos al 13 dic 2026', 'file': 'Itinerario-muestra-congreso-medico-Azul-Ixtapa-ES', 'doctitle': 'Itinerario de muestra · Congreso médico nacional · Azul Ixtapa',
  'kicker': 'Itinerario de muestra · 300–1,000 personas · Congresos y convenciones', 'title': 'Congreso nacional de una asociación médica',
  'sub': 'Asociación médica mexicana de especialidad · Azul Ixtapa Grand, Azul Ixtapa Beach Resort y Centro de Convenciones',
  'tiles': [('≈ 680', 'personas: 600 congresistas, expositores y ponentes', 'Grupo de muestra'), ('1,790.75 m²', 'Centro de Convenciones, divisible en siete', 'Hotel, autodeclarado'),
            ('836', 'Zeus en auditorio: la plenaria', 'Hotel, autodeclarado'), ('≈ 723', 'habitaciones en los dos hoteles', 'Listados · por confirmar')],
  'prof': [('Quiénes', 'Congreso nacional anual de una asociación médica mexicana de especialidad: 600 congresistas, 40 expositores y 40 ponentes'),
           ('Fechas de muestra', 'Jueves a sábado, junio de 2027: la temporada con más espacio para grupos'),
           ('Sede', 'Azul Ixtapa Grand y Azul Ixtapa Beach Resort, con el Centro de Convenciones'),
           ('Llegada', 'Vuelos directos desde la CDMX y Guadalajara; por carretera desde Michoacán y el Bajío'),
           ('Hospedaje', '≈ 430 habitaciones en noche pico (hipótesis: 1.6 personas por habitación), más de la mitad del inventario')],
  'why': ['Un centro de convenciones con plenaria y cuatro salas simultáneas bajo el mismo techo que los hoteles.', 'Plan todo incluido: comidas resueltas sin traslados.',
          'De junio a noviembre hay más espacio para grupos.', 'A 3.5–6 horas por carretera de Michoacán y el Bajío, donde vive buena parte de los congresistas.'],
  'days': [
   ('Jueves · Registro, cursos e inauguración', 'Día 1', [('08:00', 'Registro y entrega de gafetes <small>Registro previo en línea para evitar filas</small>', 'Foyer · 356.70 m²'),
     ('09:00–13:30', 'Cursos precongreso, cuatro en paralelo', 'Tritón, Poseidón, Apolo, Ares'), ('10:00', 'Apertura de la exposición comercial', 'Gran Salón Ixtapa · 500 m²'),
     ('14:00', 'Comida en los hoteles', 'Plan todo incluido'), ('17:00–19:00', 'Inauguración y conferencia magistral', 'Zeus · 735.15 m²'),
     ('20:00', 'Coctel de bienvenida <small>Plan bajo techo: Zeus en coctel</small>', 'Forum')]),
   ('Viernes · Programa científico', 'Día 2', [('07:30', 'Simposios con desayuno, patrocinados por la industria', 'Neptuno · Cronos'),
     ('08:30–10:30', 'Plenaria', 'Zeus'), ('10:30', 'Receso y visita a la exposición', 'Gran Salón Ixtapa'),
     ('11:00–14:00', 'Sesiones simultáneas en cuatro salas', 'Tritón, Poseidón, Apolo, Ares'), ('14:00', 'Comida', 'Plan todo incluido'),
     ('16:00–19:00', 'Sesiones simultáneas y trabajos libres en carteles electrónicos', 'Salas · foyer'), ('19:30', 'Asamblea de socios', 'Zeus')]),
   ('Sábado · Talleres y clausura', 'Día 3', [('08:30–12:30', 'Sesiones simultáneas y talleres prácticos', 'Salas del centro'),
     ('13:00–14:00', 'Plenaria de clausura y premios', 'Zeus'), ('14:30', 'Desmontaje de la exposición', 'Gran Salón Ixtapa'),
     ('16:00', 'Tarde libre; salida opcional al centro de Zihuatanejo <small>Traslados por cronometrar</small>', 'Zihuatanejo'),
     ('20:30', 'Cena de clausura', 'Centro de Convenciones completo'), ('Domingo', 'Salidas por avión y por carretera', 'Hotel → ZIH o autopista')])],
  'fit': [('Plenaria e inauguración', 'Zeus · 735.15 m²', '836', '680', 'ok', 'Holgado'), ('Sesiones simultáneas', 'Tritón, Poseidón, Apolo, Ares · 177.62 m² c/u', '180 c/u', '≈ 150 c/u', 'ok', 'Holgado'),
          ('Simposios con desayuno', 'Neptuno, Cronos · 177.62 m² c/u', '130 banquete c/u', '≈ 120 c/u', 'prop', 'Justo'), ('Registro', 'Foyer · 356.70 m²', '200 coctel', 'flujo de 680', 'fl', 'Escalonar'),
          ('Exposición comercial', 'Gran Salón Ixtapa · 500 m²', 'Stands por confirmar', '40 expositores', 'fl', 'Por confirmar'),
          ('Coctel de bienvenida', 'Forum', '800', '680', 'ok', 'Holgado'), ('Plan bajo techo del coctel', 'Zeus', '790 coctel', '680', 'ok', 'Holgado'),
          ('Cena de clausura', 'Centro de Convenciones completo', '1,300 banquete', '680', 'ok', 'Holgado')],
  'fitNote': 'Capacidades máximas publicadas por el hotel. Zeus en banquete (600) no alcanza para 680: la cena de clausura usa el centro completo. Las divisiones suman 1,800.87 m² frente a 1,790.75 m² publicados: por conciliar.',
  'log': ['Junio: tardes con lluvia (12–14 días en el mes) y temporada de huracanes desde el 15 de mayo: todo bajo techo salvo el coctel, y cláusula de fuerza mayor en el contrato.',
          'Por carretera: viajar de día y por autopista de cuota; autobuses desde Morelia y León con contacto 24 h (operadores por confirmar).',
          'Si el bloque supera lo disponible, hoteles cercanos en Ixtapa con transporte al centro de convenciones.',
          'Puntos de recertificación y patrocinio de la industria: la asociación los gestiona con su consejo de especialidad y el código de ética aplicable.'],
  'check': ['Una sola capacidad acordada para Zeus y el centro', 'Bloque de habitaciones y tarifa de grupo en los dos hoteles', 'Número de stands, electricidad y montaje en el Gran Salón',
            'Flujo de registro en el foyer', 'Audio, video y transmisión en cinco salas', 'Superficie y capacidad actual del Forum', 'Operadores de autobús y tiempos de recorrido'],
  'sources': 'Salones y capacidades: azulixtapa.com, «Groups and events», consultado el 11 dic 2026 (autodeclarado); ficha de sede de muestra de Azul Ixtapa. Habitaciones: listados de distribuidores (por confirmar). Vuelos y tiempos de manejo: guía de viaje de la OCV y horarios publicados. Lluvia: perfil climático. Huracanes: Centro Nacional de Huracanes de EE. UU. (NOAA).'},
 'en': {**COMMON['en'], 'asof': 'Figures as of 13 Dec 2026', 'file': 'Sample-itinerary-medical-congress-Azul-Ixtapa-EN', 'doctitle': 'Sample itinerary · National medical congress · Azul Ixtapa',
  'kicker': 'Sample itinerary · 300–1,000 people · Congresses and conventions', 'title': 'National congress of a medical association',
  'sub': 'Mexican medical specialty association · Azul Ixtapa Grand, Azul Ixtapa Beach Resort and Convention Center',
  'tiles': [('≈ 680', 'people: 600 delegates, exhibitors and speakers', 'Sample group'), ('1,790.75 m²', 'Convention Center, divisible into seven', 'Hotel, self-reported'),
            ('836', 'Zeus theatre-style: the plenary', 'Hotel, self-reported'), ('≈ 723', 'guest rooms in the two hotels', 'Listings · to confirm')],
  'prof': [('Who', 'Annual national congress of a Mexican medical specialty association: 600 delegates, 40 exhibitors and 40 speakers'),
           ('Sample dates', 'Thursday to Saturday, June 2027: the season with the most space for groups'),
           ('Venue', 'Azul Ixtapa Grand and Azul Ixtapa Beach Resort, with the Convention Center'),
           ('Arrival', 'Nonstop flights from Mexico City and Guadalajara; by road from Michoacán and the Bajío'),
           ('Rooms', '≈ 430 rooms on the peak night (hypothesis: 1.6 people per room), more than half the inventory')],
  'why': ['A convention center with a plenary hall and four breakout rooms under the same roof as the hotels.', 'All-inclusive: meals handled without transfers.',
          'June to November has the most space for groups.', '3.5–6 hours by road from Michoacán and the Bajío, home to many delegates.'],
  'days': [
   ('Thursday · Registration, courses and opening', 'Day 1', [('08:00', 'Registration and badges <small>Online pre-registration to avoid queues</small>', 'Foyer · 356.70 m²'),
     ('09:00–13:30', 'Pre-congress courses, four in parallel', 'Tritón, Poseidón, Apolo, Ares'), ('10:00', 'Exhibition opens', 'Gran Salón Ixtapa · 500 m²'),
     ('14:00', 'Lunch in the hotels', 'All-inclusive'), ('17:00–19:00', 'Opening ceremony and keynote', 'Zeus · 735.15 m²'),
     ('20:00', 'Welcome reception <small>Indoor plan: Zeus, reception set-up</small>', 'Forum')]),
   ('Friday · Scientific programme', 'Day 2', [('07:30', 'Industry-sponsored breakfast symposia', 'Neptuno · Cronos'), ('08:30–10:30', 'Plenary', 'Zeus'),
     ('10:30', 'Break and exhibition visit', 'Gran Salón Ixtapa'), ('11:00–14:00', 'Concurrent sessions in four rooms', 'Tritón, Poseidón, Apolo, Ares'),
     ('14:00', 'Lunch', 'All-inclusive'), ('16:00–19:00', 'Concurrent sessions and e-poster presentations', 'Rooms · foyer'), ('19:30', 'Members\' assembly', 'Zeus')]),
   ('Saturday · Workshops and closing', 'Day 3', [('08:30–12:30', 'Concurrent sessions and hands-on workshops', 'Convention Center rooms'),
     ('13:00–14:00', 'Closing plenary and awards', 'Zeus'), ('14:30', 'Exhibition breakdown', 'Gran Salón Ixtapa'),
     ('16:00', 'Free afternoon; optional visit to downtown Zihuatanejo <small>Transfers to be timed</small>', 'Zihuatanejo'),
     ('20:30', 'Closing dinner', 'Full Convention Center'), ('Sunday', 'Departures by air and by road', 'Hotel → ZIH or highway')])],
  'fit': [('Plenary and opening', 'Zeus · 735.15 m²', '836', '680', 'ok', 'Comfortable'), ('Concurrent sessions', 'Tritón, Poseidón, Apolo, Ares · 177.62 m² each', '180 each', '≈ 150 each', 'ok', 'Comfortable'),
          ('Breakfast symposia', 'Neptuno, Cronos · 177.62 m² each', '130 banquet each', '≈ 120 each', 'prop', 'Tight'), ('Registration', 'Foyer · 356.70 m²', '200 reception', 'flow of 680', 'fl', 'Stagger'),
          ('Exhibition', 'Gran Salón Ixtapa · 500 m²', 'Booths to confirm', '40 exhibitors', 'fl', 'To confirm'),
          ('Welcome reception', 'Forum', '800', '680', 'ok', 'Comfortable'), ('Reception, indoor plan', 'Zeus', '790 reception', '680', 'ok', 'Comfortable'),
          ('Closing dinner', 'Full Convention Center', '1,300 banquet', '680', 'ok', 'Comfortable')],
  'fitNote': 'Maximum capacities as published by the hotel. Zeus at banquet (600) is too small for 680, so the closing dinner uses the full center. The divisions add up to 1,800.87 m² against a published 1,790.75 m²: to reconcile.',
  'log': ['June: afternoon rain (12–14 days in the month) and hurricane season from 15 May: everything indoors except the reception, and a force majeure clause in the contract.',
          'By road: travel by day on toll highways; coaches from Morelia and León with a 24-hour contact (operators to confirm).',
          'If the block exceeds availability, nearby Ixtapa hotels with shuttles to the convention center.',
          'Recertification points and industry sponsorship: the association handles them with its specialty board and the applicable code of ethics.'],
  'check': ['One agreed capacity for Zeus and the center', 'Room block and group rate in both hotels', 'Booth count, power and set-up in the Gran Salón',
            'Registration flow in the foyer', 'AV and streaming in five rooms', 'Current size and capacity of the Forum', 'Coach operators and journey times'],
  'sources': 'Rooms and capacities: azulixtapa.com, "Groups and events", read 11 Dec 2026 (self-reported); Azul Ixtapa sample venue sheet. Guest rooms: distributor listings (to confirm). Flights and drive times: OCV travel guide and published schedules. Rain: weather profile. Hurricanes: U.S. National Hurricane Center (NOAA).'},
}

JOBS = [BOARD, INCENT, CONGRESS]


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 816, 'height': 1056})
        for J in JOBS:
            for k in ('es', 'en'):
                t = J[k]
                html = B.doc(t, pages(t)).replace('</style>', CSS_X + '</style>', 1)
                h = OUT / f"{t['file']}.html"
                h.write_text(restyle(html), encoding='utf-8')
                await pg.goto(h.as_uri())
                await pg.evaluate('document.fonts.ready')
                await pg.wait_for_timeout(250)
                over = await pg.evaluate("""[...document.querySelectorAll('.page')].map(p=>{
                    const b=p.querySelector('.body'); const last=b.lastElementChild.getBoundingClientRect().bottom;
                    return Math.round(last - p.querySelector('.foot').getBoundingClientRect().top) })""")
                f = OUT / f"{t['file']}.pdf"
                await pg.pdf(path=str(f), format='Letter', print_background=True, margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
                r = PdfReader(str(f)); w = PdfWriter(clone_from=r)
                w.add_metadata({'/Title': t['doctitle'], '/Author': 'OCV Ixtapa-Zihuatanejo', '/Subject': t['draft']})
                w._root_object.update({NameObject('/Lang'): TextStringObject(t['lang'])})
                w.write(str(f))
                print(t['file'], len(r.pages), 'pages, overflow px:', over)
        await b.close()

if __name__ == '__main__':
    asyncio.run(main())
