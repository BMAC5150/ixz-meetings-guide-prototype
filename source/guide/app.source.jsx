// Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · MVP prototype (React)
// DRAFT for OCV review. Two design options, Spanish and English.
// Built from the design canvas; every figure marked "Por confirmar" / "To confirm" is not yet verified.
import React from 'react';
import { createRoot } from 'react-dom/client';

// Turns a CSS declaration string into a React style object.
const __cssCache = {};
function css(str) {
  if (!str) return undefined;
  if (__cssCache[str]) return __cssCache[str];
  const out = {};
  let depth = 0;
  let cur = '';
  const add = (decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!k) return;
    const key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
    out[key] = val;
  };
  for (const ch of str) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { add(cur); cur = ''; } else cur += ch;
  }
  add(cur);
  __cssCache[str] = out;
  return out;
}

const IMG = {
  "79f8e710af44852ff2c3a202ec021a6c": "images/aerial-hero.jpg",
  "c98e18b2162e37e5ef51c729307743e0": "images/ballet.jpg",
  "d98dd333cf9051f18eeae15aa1df4be0": "images/partenon.jpg",
  "fa15092c826dffcb0c1508d0e20e9397": "images/cas-dia1.jpg",
  "701199071f4321312fad82e63328430d": "images/cena.jpg",
  "a29b8c097b354e6e15cc981ea49c7f79": "images/brisas-sesion.jpg",
  "00a286f471567cf571a880b432eec7e9": "images/cas-dia2.jpg",
  "692c6d40c4b0ff3cc0638b876cdbe4c8": "images/thompson.jpg",
  "a48dc6b6068ccfc1e64071d3a443aaae": "images/azul-ixtapa.jpg"
};

var COPY = {
  es: {
    draft: 'PROTOTIPO DE MUESTRA para revisión de la OCV · No publicar · «Por confirmar» = dato aún sin verificar',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Guía oficial para reuniones',
    nav: [
      { id: 'inicio', label: 'Inicio' }, { id: 'grupo', label: 'Tu grupo' }, { id: 'llegar', label: 'Cómo llegar' },
      { id: 'sedes', label: 'Sedes' }, { id: 'experiencias', label: 'Experiencias' }, { id: 'apoyo', label: 'Apoyo' }
    ],
    cta: 'Cuéntanos de tu evento',
    factsheet: 'Ficha técnica',
    factsheetUrl: 'fact-sheet/Ficha-tecnica-reuniones-Ixtapa-Zihuatanejo-ES.pdf',
    flag: 'Por confirmar',
    hero: {
      umbrella: 'Un viaje. Dos paraísos.',
      promiseA: 'Auténticamente mexicano.',
      promiseB: 'Exclusividad para inspirar.',
      photo: 'Foto por comisionar: la bahía de Zihuatanejo al amanecer'
    },
    why: {
      title: '¿Por qué Ixtapa-Zihuatanejo?',
      items: [
        { title: 'Cerca de tu gente', text: 'A 3.5–6 horas por carretera desde Michoacán y el Bajío, y con vuelos directos desde la Ciudad de México y Guadalajara.', src: 'Tiempos de manejo y horarios publicados, invierno 2026–27', flagged: true },
        { title: 'Dos lugares, un viaje', text: 'Ixtapa pone los hoteles y los salones; Zihuatanejo, Pueblo Mágico desde 2023, pone el pueblo de pescadores para la recompensa.', src: 'Pueblo Mágico: Sectur, 26 jun 2023', flagged: false },
        { title: 'Un tamaño que hacemos bien', text: 'De 100 a 300 personas es lo que mejor hacemos, y de junio a noviembre hay más espacio para grupos.', src: 'Guía de la OCV', flagged: false }
      ]
    },
    proofs: [
      { num: '1,790.75 m²', label: 'salón más grande · 2,400 en auditorio', src: 'Dato del recinto, 2026', flagged: false, icon: 'hall' },
      { num: '≈ 6,800', label: 'habitaciones de hotel', src: 'Datatur, 2024', flagged: false, icon: 'bed' },
      { num: '10', label: 'vuelos nacionales diarios', src: 'Por confirmar con OMA y aerolíneas', flagged: true, icon: 'plane' }
    ],
    contact: { title: 'Tu contacto', name: '[Nombre del responsable]', line: 'WhatsApp [número] · [correo]', promise: 'Respuesta en un día hábil' },
    testi: {
      title: 'Quién ya vino',
      items: [
        { quote: '[Cita del organizador, con su permiso]', who: '[Nombre · organización]', event: 'AFEET · sept 2026' },
        { quote: '[Cita del organizador, con su permiso]', who: '[Nombre · organización]', event: 'Congreso de Guías · 2026' }
      ],
      status: 'Pendiente de autorización'
    },
    grupo: {
      q: '¿Funciona para mi grupo?',
      lead: 'De 20 a 300, perfecto. Hasta 800, con nuestro apoyo.',
      sizes: [
        { range: '20–60', title: 'Consejos y retiros', text: 'Hoteles boutique o sala privada.', tone: 'ok', itin: 'itineraries/Itinerario-muestra-consejo-Thompson-Zihuatanejo-ES.pdf', itinLabel: 'Itinerario de muestra: consejo de la CDMX en Thompson Zihuatanejo · PDF' },
        { range: '100–300', title: 'Lo que mejor hacemos', text: 'Convenciones, incentivos y reuniones de empresa.', tone: 'best', itin: 'itineraries/Itinerario-muestra-incentivo-Calgary-Las-Brisas-Ixtapa-ES.pdf', itinLabel: 'Itinerario de muestra: incentivo desde Calgary en Las Brisas Ixtapa · PDF' },
        { range: '300–800', title: 'Con nuestro apoyo', text: 'Varios hoteles y el salón más grande.', tone: 'ok', itin: 'itineraries/Itinerario-muestra-congreso-medico-Azul-Ixtapa-ES.pdf', itinLabel: 'Itinerario de muestra: congreso médico en Azul Ixtapa · PDF' }
      ],
      zihua: { name: 'Zihuatanejo', text: 'Pueblo Mágico: el Paseo del Pescador, el mercado y la bahía.' },
      ixtapa: { name: 'Ixtapa', text: 'Hoteles frente al mar, salones, golf y marina.' },
      distance: '≈ 7 km'
    },
    cuando: {
      q: '¿Cuándo venir?',
      lead: 'Seco de noviembre a mayo. Lluvias por la tarde de junio a octubre.',
      rain: 'Días con lluvia al mes',
      hotels: 'Hoteles',
      bands: { book: 'Reserva ya', space: 'Espacio' },
      months: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      groups: 'Más espacio para grupos: de junio a noviembre.',
      storm: 'Junio a octubre: plan bajo techo para todo evento al aire libre. Huracanes: 15 may–30 nov.',
      src: 'Promedio; de junio a octubre, punto medio del rango · Perfil climático · Disponibilidad: guía de la OCV'
    },
    llegar: {
      q: '¿Cómo llega mi gente?',
      lead: '4 de cada 5 huéspedes mexicanos llegan por carretera.',
      leadSrc: 'AFAC y Datatur, 2025',
      roadTitle: 'Por carretera',
      roads: [
        { city: 'Morelia', time: '3.5–4 h', hours: 3.75 }, { city: 'León', time: '5–5.5 h', hours: 5.25 },
        { city: 'Querétaro', time: '6 h', hours: 6 }, { city: 'Guadalajara', time: '≈ 6 h', hours: 6 },
        { city: 'CDMX', time: '7–8 h', hours: 7.5 }
      ],
      coach: 'Rutas y operadores de autobús para grupos · contactos 24 h',
      airTitle: 'Por avión',
      airs: [
        { city: 'CDMX', time: '50–60 min', note: 'Varias aerolíneas · todo el año' },
        { city: 'Guadalajara', time: '≈ 1 h', note: 'Volaris · 4 por semana' },
        { city: 'Los Ángeles', time: '≈ 3 h 45 min', note: 'Alaska · 6 por semana' },
        { city: 'Dallas', time: '≈ 3 h', note: 'American · 6 por semana' },
        { city: 'Houston', time: '≈ 2 h 45 min', note: 'United · 4 por semana' },
        { city: 'Calgary', time: '≈ 5 h 25 min', note: 'WestJet · 4 por semana' }
      ],
      airNote: 'Vuelos sin escalas. Frecuencias de invierno 2026–27; las rutas internacionales son de temporada. Por confirmar con OMA y aerolíneas.',
      modeLabel: 'Ver tiempos de viaje'
    },
    aviso: {
      title: '¿Vienes de Estados Unidos o Canadá?',
      lead: 'Lo que dicen los avisos de viaje oficiales, revisados el 10 de diciembre de 2026.',
      govs: [
        { name: 'Canadá', text: 'Recomienda evitar los viajes no esenciales al estado de Guerrero, excepto a Ixtapa y Zihuatanejo cuando se llega por avión.', link: 'travel.gc.ca', url: 'https://travel.gc.ca/destinations/mexico/advisories', date: 'Página actualizada el 3 dic 2026' },
        { name: 'Estados Unidos', text: 'El estado de Guerrero tiene nivel 4, «No viajar». Los empleados del gobierno estadounidense no pueden viajar a ninguna zona de Guerrero, incluidos Ixtapa y Zihuatanejo.', link: 'travel.state.gov', url: 'https://travel.state.gov/en/international-travel/travel-advisories/mexico.html', date: 'Aviso del 29 may 2026' }
      ],
      groupsTitle: 'Para grupos',
      groups: 'Llegada por avión al aeropuerto de Ixtapa-Zihuatanejo (ZIH) y traslados dentro de la zona turística. Revisa la política de viajes y el seguro de tu empresa antes de pedir una propuesta.',
      flightsTitle: 'Vuelos',
      flights: 'Directos de temporada desde Los Ángeles, Dallas, Houston y Calgary, sobre todo de noviembre a abril.',
      review: 'Revisamos los avisos cada mes.'
    },
    sedes: {
      q: '¿Dónde sesionamos?',
      lead: 'Cada sede en la misma ficha, en orden alfabético.',
      note: 'Datos publicados por cada recinto, sin inspección. Capacidades máximas.',
      venues: [
        { img: IMG["a48dc6b6068ccfc1e64071d3a443aaae"], imgAlt: 'Azul Ixtapa', name: 'Azul Ixtapa', zone: 'Ixtapa', n1: '1,790.75 m²', l1: 'salón principal', n2: '2,400', l2: 'en auditorio', rooms: '≈ 723 habitaciones, 2 hoteles', sheet: 'sheets/Muestra-ficha-de-sede-Azul-Ixtapa-ES.pdf' },
        { img: IMG["d98dd333cf9051f18eeae15aa1df4be0"], imgAlt: 'El Partenón', name: 'El Partenón', zone: 'Zihuatanejo', n1: '500', l1: 'personas', n2: 'Foro', l2: 'al aire libre', rooms: 'Recinto municipal, sin hospedaje' },
        { img: IMG["a29b8c097b354e6e15cc981ea49c7f79"], imgAlt: 'Las Brisas Ixtapa', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', n1: '936 m²', l1: 'salón principal', n2: '1,100', l2: 'en auditorio', rooms: '416 habitaciones' },
        { img: IMG["692c6d40c4b0ff3cc0638b876cdbe4c8"], imgAlt: 'Thompson Zihuatanejo', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', n1: '12', l1: 'sala de consejo', n2: '300', l2: 'en la playa', rooms: '56 habitaciones' }
      ],
      plan: 'Plano PDF · próximamente',
      sheetLabel: 'Ficha de sede y plano · PDF (muestra)',
      more: 'Más sedes conforme cada hotel entregue su ficha.'
    },
    exp: {
      q: 'Reuniones que inspiran',
      meetTitle: 'Para la reunión',
      incTitle: 'Para incentivos',
      meeting: [
        { title: 'Plenaria en El Partenón', text: 'Foro al aire libre, hasta 500.' },
        { title: 'Recepción en Capricho del Rey', text: 'Cena o coctel del grupo.', sheet: 'sheets/Muestra-ficha-de-experiencia-Capricho-del-Rey-ES.pdf', sheetLabel: 'Ficha operativa · PDF (muestra)' },
        { title: 'Consejo en Zihuatanejo', text: 'Hotel boutique, sala privada.' },
        { title: 'Comidas de trabajo', text: 'Tiritas, pescado a la talla, pozole.' },
        { title: 'Integración con propósito', text: 'Reforestación de manglar.' }
      ],
      incentive: [
        { title: 'Gala frente al mar', text: 'Premiación con la bahía de fondo.' },
        { title: 'Isla o catamarán privado', text: 'Un día solo para el grupo.' },
        { title: 'Mezcal Cupreata', text: 'Cata del mezcal de Guerrero.' },
        { title: 'Golf para ganadores', text: 'Palma Real o Marina Ixtapa.' }
      ],
      photo: 'Foto por comisionar: cena del grupo en la playa',
      status: 'Fichas operativas en preparación'
    },
    apoyo: {
      q: '¿Quién nos ayuda?',
      lead: 'Una sola persona, de la primera llamada a la propuesta.',
      does: ['Tu solicitud llega a todos los hoteles que cumplen con tu tamaño y fechas.', 'Coordinamos tu visita de inspección.', 'Te conectamos con DMC y organizadores locales.'],
      promise: 'Acuse en 1 día hábil · propuesta en 3',
      form: {
        title: 'Cuéntanos de tu evento',
        org: 'Organización', name: 'Nombre y cargo', email: 'Correo', phone: 'WhatsApp',
        type: 'Tipo de evento', types: ['Corporativo', 'Incentivo', 'Asociación o congreso', 'Gobierno', 'Otro'],
        origin: 'Ciudad y estado de origen', dates: 'Fechas tentativas', attendees: 'Asistentes',
        rooms: 'Habitaciones (noche pico)', nights: 'Noches', space: 'Salones que necesitas', source: '¿Cómo supiste de nosotros?',
        consent: 'Acepto que la OCV comparta mi solicitud con hoteles y DMC participantes.',
        submit: 'Enviar', sent: 'Prototipo: en el sitio real, tu solicitud entra al registro de la OCV y recibes acuse en un día hábil.'
      }
    },
    photos: {
      hero: 'La costa de Ixtapa: mar, selva y sierra',
      cas1: 'PCMA Customer Advisory Summit · Las Brisas Ixtapa · 18 nov 2026',
      cas2: 'PCMA Customer Advisory Summit · Auditorio de Zihuatanejo · 19 nov 2026',
      partenon: 'El Partenón al atardecer',
      cena: 'Cena del grupo',
      ballet: 'Ballet folclórico durante la cena',
      credit: 'Fotos: PCMA CAS, nov 2026, y hoteles · permiso de uso y crédito por confirmar',
      noPhoto: 'Foto por recibir del hotel'
    },
    footer: { official: 'Sitio oficial de la OCV Ixtapa-Zihuatanejo · [URL oficial por confirmar]', data: 'Datos verificados al 19 nov 2026 · Fuentes', photos: 'Fotos y arte: creadores locales, con crédito y pago' },
    mapAlt: 'Esquema: Ixtapa y Zihuatanejo a unos 7 km, entre la selva y el mar'
  },
  en: {
    draft: 'SAMPLE PROTOTYPE for OCV review · Do not publish · "To confirm" = not yet verified',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Official meetings guide',
    nav: [
      { id: 'inicio', label: 'Home' }, { id: 'grupo', label: 'Your group' }, { id: 'llegar', label: 'Getting here' },
      { id: 'sedes', label: 'Venues' }, { id: 'experiencias', label: 'Experiences' }, { id: 'apoyo', label: 'Support' }
    ],
    cta: 'Tell us about your event',
    factsheet: 'Fact sheet',
    factsheetUrl: 'fact-sheet/Meetings-fact-sheet-Ixtapa-Zihuatanejo-EN.pdf',
    flag: 'To confirm',
    hero: {
      umbrella: 'One trip. Two paradises.',
      promiseA: 'Authentically Mexican.',
      promiseB: 'Exclusivity for inspiration.',
      photo: 'Photo to commission: Zihuatanejo bay at dawn'
    },
    why: {
      title: 'Why Ixtapa-Zihuatanejo?',
      items: [
        { title: 'Close to your people', text: '3.5–6 hours by road from Michoacán and the Bajío, with nonstop flights from Mexico City and Guadalajara.', src: 'Drive times and published schedules, winter 2026–27', flagged: true },
        { title: 'Two places, one trip', text: 'Ixtapa brings the hotels and meeting rooms; Zihuatanejo, a Pueblo Mágico since 2023, brings the fishing town for the reward.', src: 'Pueblo Mágico: Sectur, 26 Jun 2023', flagged: false },
        { title: 'A size we do well', text: '100 to 300 people is what we do best, and June to November has the most space for groups.', src: 'OCV guidance', flagged: false }
      ]
    },
    proofs: [
      { num: '1,790.75 m²', label: 'largest hall · 2,400 theatre-style', src: 'Venue-reported, 2026', flagged: false, icon: 'hall' },
      { num: '≈ 6,800', label: 'hotel rooms', src: 'Datatur, 2024', flagged: false, icon: 'bed' },
      { num: '10', label: 'daily Mexico flights', src: 'To confirm with OMA and airlines', flagged: true, icon: 'plane' }
    ],
    contact: { title: 'Your contact', name: '[Name of the lead]', line: 'WhatsApp [number] · [email]', promise: 'Reply within one working day' },
    testi: {
      title: 'Who has already come',
      items: [
        { quote: '[Organiser’s quote, with permission]', who: '[Name · organisation]', event: 'AFEET · Sept 2026' },
        { quote: '[Organiser’s quote, with permission]', who: '[Name · organisation]', event: 'Tour Guides Congress · 2026' }
      ],
      status: 'Awaiting approval'
    },
    grupo: {
      q: 'Is it right for my group?',
      lead: '20 to 300, perfect. Up to 800, with our support.',
      sizes: [
        { range: '20–60', title: 'Boards and retreats', text: 'Boutique hotels or a private room.', tone: 'ok', itin: 'itineraries/Sample-itinerary-board-retreat-Thompson-Zihuatanejo-EN.pdf', itinLabel: 'Sample itinerary: Mexico City board at Thompson Zihuatanejo · PDF' },
        { range: '100–300', title: 'What we do best', text: 'Conferences, incentives and company meetings.', tone: 'best', itin: 'itineraries/Sample-itinerary-incentive-Calgary-Las-Brisas-Ixtapa-EN.pdf', itinLabel: 'Sample itinerary: Calgary incentive at Las Brisas Ixtapa · PDF' },
        { range: '300–800', title: 'With our support', text: 'Several hotels and the largest hall.', tone: 'ok', itin: 'itineraries/Sample-itinerary-medical-congress-Azul-Ixtapa-EN.pdf', itinLabel: 'Sample itinerary: medical congress at Azul Ixtapa · PDF' }
      ],
      zihua: { name: 'Zihuatanejo', text: 'Pueblo Mágico: the Paseo del Pescador, the market and the bay.' },
      ixtapa: { name: 'Ixtapa', text: 'Beachfront hotels, meeting rooms, golf and a marina.' },
      distance: '≈ 7 km'
    },
    cuando: {
      q: 'When to come?',
      lead: 'Dry November to May. Afternoon rain June to October.',
      rain: 'Days of rain per month',
      hotels: 'Hotels',
      bands: { book: 'Book Now', space: 'Space' },
      months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      groups: 'Most space for groups: June through November.',
      storm: 'June to October: an indoor plan for every outdoor event. Hurricanes: 15 May–30 Nov.',
      src: 'Average; June to October, midpoint of the range · Weather profile · Availability: OCV guidance'
    },
    llegar: {
      q: 'How do my people get here?',
      lead: '4 in 5 Mexican hotel guests arrive by road.',
      leadSrc: 'AFAC and Datatur, 2025',
      roadTitle: 'By road',
      roads: [
        { city: 'Morelia', time: '3.5–4 h', hours: 3.75 }, { city: 'León', time: '5–5.5 h', hours: 5.25 },
        { city: 'Querétaro', time: '6 h', hours: 6 }, { city: 'Guadalajara', time: '≈ 6 h', hours: 6 },
        { city: 'Mexico City', time: '7–8 h', hours: 7.5 }
      ],
      coach: 'Coach routes and group operators · 24-hour contacts',
      airTitle: 'By air',
      airs: [
        { city: 'Mexico City', time: '50–60 min', note: 'Several airlines · year-round' },
        { city: 'Guadalajara', time: '≈ 1 h', note: 'Volaris · 4 a week' },
        { city: 'Los Angeles', time: '≈ 3 h 45 min', note: 'Alaska · 6 a week' },
        { city: 'Dallas', time: '≈ 3 h', note: 'American · 6 a week' },
        { city: 'Houston', time: '≈ 2 h 45 min', note: 'United · 4 a week' },
        { city: 'Calgary', time: '≈ 5 h 25 min', note: 'WestJet · 4 a week' }
      ],
      airNote: 'Nonstop flights. Winter 2026–27 frequencies; international routes are seasonal. To confirm with OMA and airlines.',
      modeLabel: 'Show travel times'
    },
    aviso: {
      title: 'Planning from the U.S. or Canada?',
      lead: 'What the official travel advisories say, checked 10 December 2026.',
      govs: [
        { name: 'Canada', text: 'Advises against non-essential travel to Guerrero state, except Ixtapa and Zihuatanejo when reached by air.', link: 'travel.gc.ca', url: 'https://travel.gc.ca/destinations/mexico/advisories', date: 'Page updated 3 Dec 2026' },
        { name: 'United States', text: 'Guerrero state is Level 4, “Do not travel”. U.S. government employees may not travel to any part of Guerrero, including Ixtapa and Zihuatanejo.', link: 'travel.state.gov', url: 'https://travel.state.gov/en/international-travel/travel-advisories/mexico.html', date: 'Advisory of 29 May 2026' }
      ],
      groupsTitle: 'For groups',
      groups: 'Arrive by air at Ixtapa-Zihuatanejo airport (ZIH), with transfers within the tourist zone. Check your company’s travel policy and insurance before you request a proposal.',
      flightsTitle: 'Flights',
      flights: 'Seasonal nonstops from Los Angeles, Dallas, Houston and Calgary, mainly November to April.',
      review: 'We review the advisories monthly.'
    },
    sedes: {
      q: 'Where do we meet?',
      lead: 'Every venue on the same sheet, in alphabetical order.',
      note: 'Figures published by each venue, not inspected. Maximum capacities.',
      venues: [
        { img: IMG["a48dc6b6068ccfc1e64071d3a443aaae"], imgAlt: 'Azul Ixtapa', name: 'Azul Ixtapa', zone: 'Ixtapa', n1: '1,790.75 m²', l1: 'main hall', n2: '2,400', l2: 'theatre-style', rooms: '≈ 723 rooms, 2 hotels', sheet: 'sheets/Sample-venue-sheet-Azul-Ixtapa-EN.pdf' },
        { img: IMG["d98dd333cf9051f18eeae15aa1df4be0"], imgAlt: 'El Partenón', name: 'El Partenón', zone: 'Zihuatanejo', n1: '500', l1: 'people', n2: 'Forum', l2: 'open-air', rooms: 'Municipal venue, no rooms' },
        { img: IMG["a29b8c097b354e6e15cc981ea49c7f79"], imgAlt: 'Las Brisas Ixtapa', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', n1: '936 m²', l1: 'main hall', n2: '1,100', l2: 'theatre-style', rooms: '416 rooms' },
        { img: IMG["692c6d40c4b0ff3cc0638b876cdbe4c8"], imgAlt: 'Thompson Zihuatanejo', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', n1: '12', l1: 'boardroom', n2: '300', l2: 'on the beach', rooms: '56 rooms' }
      ],
      plan: 'Floor plan PDF · soon',
      sheetLabel: 'Venue sheet and floor plan · PDF (sample)',
      more: 'More venues as each hotel returns its sheet.'
    },
    exp: {
      q: 'Meetings that inspire',
      meetTitle: 'For the meeting',
      incTitle: 'For incentives',
      meeting: [
        { title: 'Plenary at El Partenón', text: 'Open-air forum, up to 500.' },
        { title: 'Reception at Capricho del Rey', text: 'Group dinner or cocktail.', sheet: 'sheets/Sample-experience-profile-Capricho-del-Rey-EN.pdf', sheetLabel: 'Operating sheet · PDF (sample)' },
        { title: 'Board in Zihuatanejo', text: 'Boutique hotel, private room.' },
        { title: 'Working meals', text: 'Tiritas, pescado a la talla, pozole.' },
        { title: 'Team building with purpose', text: 'Mangrove reforestation.' }
      ],
      incentive: [
        { title: 'Gala by the sea', text: 'Awards night with the bay behind.' },
        { title: 'Private island or catamaran', text: 'A day for the group alone.' },
        { title: 'Cupreata mezcal', text: 'A tasting of Guerrero’s mezcal.' },
        { title: 'Golf for top performers', text: 'Palma Real or Marina Ixtapa.' }
      ],
      photo: 'Photo to commission: group dinner on the beach',
      status: 'Operating sheets in progress'
    },
    apoyo: {
      q: 'Who helps us?',
      lead: 'One person, from first call to proposal.',
      does: ['Your request reaches every hotel that fits your size and dates.', 'We arrange your site inspection.', 'We connect you with local DMCs and organisers.'],
      promise: 'Acknowledged in 1 working day · proposal in 3',
      form: {
        title: 'Tell us about your event',
        org: 'Organisation', name: 'Name and title', email: 'Email', phone: 'WhatsApp',
        type: 'Type of event', types: ['Corporate', 'Incentive', 'Association or congress', 'Government', 'Other'],
        origin: 'City and state of origin', dates: 'Tentative dates', attendees: 'Attendees',
        rooms: 'Rooms (peak night)', nights: 'Nights', space: 'Meeting space needed', source: 'How did you hear about us?',
        consent: 'I agree that the OCV may share my request with participating hotels and DMCs.',
        submit: 'Send', sent: 'Prototype: on the live site, your request goes into the OCV’s log and you are acknowledged within one working day.'
      }
    },
    photos: {
      hero: 'The Ixtapa coast: sea, jungle and sierra',
      cas1: 'PCMA Customer Advisory Summit · Las Brisas Ixtapa · 18 Nov 2026',
      cas2: 'PCMA Customer Advisory Summit · Zihuatanejo Auditorium · 19 Nov 2026',
      partenon: 'El Partenón at sunset',
      cena: 'Group dinner',
      ballet: 'Folk ballet during dinner',
      credit: 'Photos: PCMA CAS, Nov 2026, and hotels · usage permission and credit to confirm',
      noPhoto: 'Photo to come from the hotel'
    },
    footer: { official: 'Official site of the Ixtapa-Zihuatanejo OCV · [official URL to confirm]', data: 'Figures verified as of 19 Nov 2026 · Sources', photos: 'Photos and art: local creators, credited and paid' },
    mapAlt: 'Sketch: Ixtapa and Zihuatanejo about 7 km apart, between jungle and sea'
  }
};
var RAIN = [1, 0, 0, 0, 2, 13, 12, 14, 17, 8, 2, 1];
var BAND = ['book', 'book', 'book', 'book', 'book', 'space', 'space', 'space', 'space', 'space', 'space', 'book'];
var OCC = [68.9, 65.1, 61.0, 66.2, 65.3, 55.5, 64.6, 63.1, 44.2, 51.9, 64.1, 69.1];


class OptionSelvaYMar extends React.Component {
  constructor(props) {
    super(props);
    this.state = { lang: window.__ixzLang || 'es', sent: false, mode: 'road' };
  }
  renderVals() {
    var self = this;
    var lang = this.state.lang;
    var t = COPY[lang];
    var on = 'background: #0A3D5C; color: #FFF9EE; border: 0; border-radius: 999px; font-weight: 600; padding: 9px 13px; min-width: 44px; cursor: pointer; font-family: inherit';
    var off = 'background: transparent; color: #0A3D5C; border: 0; border-radius: 999px; font-weight: 600; padding: 9px 13px; min-width: 44px; cursor: pointer; font-family: inherit';
    var air = this.state.mode === 'air';
    var trips = air ? t.llegar.airs : t.llegar.roads;
    var modeOn = 'background: #0A3D5C; color: #FFF9EE; border: 0; border-radius: 999px; font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; padding: 11px 20px; min-height: 44px; cursor: pointer; font-family: inherit';
    var modeOff = 'background: transparent; color: #0A3D5C; border: 0; border-radius: 999px; font-weight: 600; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; padding: 11px 20px; min-height: 44px; cursor: pointer; font-family: inherit';
    var venues = t.sedes.venues.map(function (v) { return Object.assign({}, v, { noImg: !v.img }); });
    var proofs = t.proofs.map(function (p) { return Object.assign({}, p, { isHall: p.icon === 'hall', isBed: p.icon === 'bed', isPlane: p.icon === 'plane' }); });
    var sizes = t.grupo.sizes.map(function (s) {
      var card = 'border-radius: 24px; padding: 22px; display: flex; flex-direction: column; gap: 6px; ';
      var range = "font-family: 'Cormorant Garamond', serif; font-size: 40px; line-height: 1; ";
      if (s.tone === 'best') { card += 'background: #0E7C86; color: #FFFFFF'; range += 'color: #FFFFFF'; }
      else if (s.tone === 'no') { card += 'background: transparent; border: 1.5px dashed #6E8A7E; color: #1C3747'; range += 'color: #6E8A7E; text-decoration: line-through'; }
      else { card += 'background: #FFF9EE; color: #0D2533'; range += 'color: #2F7D4F'; }
      var itin = 'margin-top: auto; padding-top: 10px; font-size: 14.5px; font-weight: 600; line-height: 1.35; text-decoration: underline; text-underline-offset: 3px; color: ' + (s.tone === 'best' ? '#FFFFFF' : '#0E7C86');
      return Object.assign({}, s, { cardStyle: card, rangeStyle: range, itinStyle: itin });
    });
    var roads = t.llegar.roads.map(function (r) {
      return Object.assign({}, r, { barStyle: 'height: 10px; border-radius: 999px; background: #2F7D4F; width: ' + Math.round(r.hours / 8 * 100) + '%' });
    });
    var months = t.cuando.months.map(function (m, i) {
      var tone = BAND[i];
      var chip = 'display: block; text-align: center; font-size: 11px; font-weight: 600; padding: 5px 0; border-radius: 999px; ';
      if (tone === 'book') chip += 'background: #0A3D5C; color: #FFF9EE';
      else chip += 'background: #9FE0C9; color: #062A40';
      var wet = i >= 5 && i <= 9;
      var h = Math.max(4, Math.round(RAIN[i] / 18 * 104));
      return { m: m, rain: RAIN[i], band: t.cuando.bands[tone], chipStyle: chip,
        barStyle: 'width: 62%; height: ' + h + 'px; border-radius: 999px 999px 4px 4px; background: ' + (wet ? '#0E7C86' : '#F2B95C') };
    });
    return {
      t: t, venues: venues, proofs: proofs, sizes: sizes, roads: roads, months: months, sent: this.state.sent,
      trips: trips, isAir: air, isRoad: !air, tripNote: air ? t.llegar.airNote : t.llegar.coach,
      roadPressed: air ? 'false' : 'true', airPressed: air ? 'true' : 'false',
      roadBtn: air ? modeOff : modeOn, airBtn: air ? modeOn : modeOff,
      setRoad: function () { self.setState({ mode: 'road' }); },
      setAir: function () { self.setState({ mode: 'air' }); },
      esPressed: lang === 'es' ? 'true' : 'false', enPressed: lang === 'en' ? 'true' : 'false',
      esStyle: lang === 'es' ? on : off, enStyle: lang === 'en' ? on : off,
      setEs: function () { window.__ixzLang = 'es'; self.setState({ lang: 'es', sent: false }); },
      setEn: function () { window.__ixzLang = 'en'; self.setState({ lang: 'en', sent: false }); },
      submit: function (e) { if (e && e.preventDefault) e.preventDefault(); self.setState({ sent: true }); }
    };
  }
  render() {
    const V = this.renderVals();
    return (<React.Fragment><style>{"\n\na{color:#0E7C86}a:hover{color:#0A3D5C}\nhtml{scroll-behavior:smooth}\ninput,select,textarea{font:inherit}\ninput:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible,button:focus-visible{outline:3px solid #F07A54;outline-offset:2px}\n"}</style><div style={css("background: #F6EEDF; color: #0D2533; font-family: 'Outfit', system-ui, sans-serif; font-size: 18px; line-height: 1.55")}>

<div style={css("background: #062A40; color: #F6D9B8; font-size: 13px; text-align: center; padding: 7px 16px; letter-spacing: 0.02em")}>{V.t.draft}</div>

<header style={css("position: sticky; top: 0; z-index: 5; background: rgba(246, 238, 223, 0.96); border-bottom: 1px solid #DCCFB6")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 12px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px")}>
<a href="#inicio" style={css("text-decoration: none; color: #0A3D5C; display: flex; align-items: center; gap: 10px")}>
<svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30"><path d="M15 28 C15 18, 13 10, 6 3" fill="none" stroke="#2F7D4F" strokeWidth="2.2" strokeLinecap="round"></path><path d="M14 18 C9 17, 5 14, 3 10 C8 11, 11 13, 14 16 Z M14 12 C11 10, 9 7, 9 3 C12 6, 13 8, 14 11 Z M15 20 C20 18, 24 14, 26 9 C21 11, 18 14, 15 18 Z" fill="#2F7D4F"></path><path d="M2 26 C8 23, 12 29, 18 26 C22 24, 25 27, 28 25" fill="none" stroke="#0E7C86" strokeWidth="2.2" strokeLinecap="round"></path></svg>
<span style={css("display: flex; flex-direction: column; line-height: 1.1")}><span style={css("font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 21px")}>{V.t.brandTop}</span><span style={css("font-size: 12px; color: #4A5E6A; letter-spacing: 0.04em")}>{V.t.brandSub}</span></span>
</a>
<nav aria-label="Secciones" style={css("display: flex; flex-wrap: wrap; gap: 0 18px; flex: 1 1 380px")}>
{(V.t.nav || []).map((n, __i) => (<React.Fragment key={__i}><a href={`#${n.id}`} style={css("color: #0D2533; text-decoration: none; font-weight: 500; font-size: 16px; padding: 10px 0")}>{n.label}</a></React.Fragment>))}
</nav>
<div style={css("display: flex; align-items: center; gap: 10px")}>
<div role="group" aria-label="Idioma / Language" style={css("display: flex; background: #E7DCC6; border-radius: 999px; padding: 3px")}>
<button type="button" onClick={V.setEs} aria-pressed={V.esPressed} style={css(V.esStyle)}>ES</button>
<button type="button" onClick={V.setEn} aria-pressed={V.enPressed} style={css(V.enStyle)}>EN</button>
</div>
<a href="#apoyo" style={css("background: #F07A54; color: #062A40; text-decoration: none; font-weight: 600; padding: 12px 20px; border-radius: 999px")}>{V.t.cta}</a>
</div>
</div>
</header>

<section id="inicio" style={css("position: relative; background: #0A3D5C; color: #FFF9EE; overflow: hidden")}>
<img src={IMG["79f8e710af44852ff2c3a202ec021a6c"]} alt={V.t.photos.hero} style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%")} />
<div aria-hidden="true" style={css("position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8, 46, 70, 0.94) 0%, rgba(8, 46, 70, 0.84) 36%, rgba(8, 46, 70, 0.35) 66%, rgba(8, 46, 70, 0.08) 100%)")}></div>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; pointer-events: none")}>
<defs>
<pattern id="fretC" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#3A93BE" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeC" x1="0" y1="0.5" x2="0.62" y2="0.35"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6"></stop><stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.18"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskC"><rect width="100%" height="100%" fill="url(#fadeC)"></rect></mask>
</defs>
<rect width="100%" height="100%" fill="url(#fretC)" mask="url(#maskC)"></rect>
</svg>
<div style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; min-height: 640px; padding: 110px 24px 150px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-end; justify-content: space-between")}>
<div style={css("flex: 0 1 640px; min-width: 0; display: flex; flex-direction: column; gap: 28px")}>
<p style={css("margin: 0; font-size: 15px; letter-spacing: 0.2em; text-transform: uppercase; color: #F6C7A8")}>{V.t.hero.umbrella}</p>
<h1 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(50px, 6.8vw, 100px); line-height: 1.02; letter-spacing: 0")}>{V.t.hero.promiseA}<span style={css("display: block; font-style: italic; color: #8FD8E8")}>{V.t.hero.promiseB}</span></h1>
<div style={css("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px")}>
<a href={V.t.factsheetUrl} style={css("color: #FFF9EE; text-decoration: none; font-weight: 500; font-size: 18px; padding: 14px 26px; border-radius: 999px; border: 1.5px solid #8FD8E8; background: rgba(8, 46, 70, 0.35)")}>{V.t.factsheet} ↓</a>
</div>
</div>
</div>
<svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" style={css("position: absolute; z-index: 1; left: 0; bottom: -1px; display: block; width: 100%; height: 70px")}><path d="M0 46 C 240 86, 480 6, 720 42 C 960 78, 1200 10, 1440 44 L1440 80 L0 80 Z" fill="#F6EEDF"></path></svg>
</section>

<div style={css("max-width: 1240px; margin: 0 auto; padding: 24px 24px 64px")}>
<div id="por-que" style={css("padding: 32px 0 44px")}>
<h2 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(34px, 4vw, 48px); line-height: 1.1; color: #0A3D5C")}>{V.t.why.title}</h2>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px 32px; margin-top: 24px")}>
{(V.t.why.items || []).map((w, __i) => (<React.Fragment key={__i}>
<div style={css("border-top: 3px solid #2F7D4F; padding-top: 16px; display: flex; flex-direction: column; gap: 8px")}>
<h3 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 26px; line-height: 1.15; color: #0A3D5C")}>{w.title}</h3>
<p style={css("margin: 0; font-size: 17px; color: #1C3747")}>{w.text}</p>
<span style={css("font-size: 13px; color: #4A5E6A; display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>{w.src}{w.flagged ? (<React.Fragment><span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span></React.Fragment>) : null}</span>
</div>
</React.Fragment>))}
</div>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px")}>
{(V.proofs || []).map((p, __i) => (<React.Fragment key={__i}>
<div style={css("background: #FFF9EE; border-radius: 24px; padding: 24px; display: flex; gap: 16px; align-items: flex-start")}>
<div aria-hidden="true" style={css("width: 52px; height: 52px; border-radius: 16px; background: #E4F0F5; display: flex; align-items: center; justify-content: center; flex: 0 0 auto")}>
{p.isHall ? (<React.Fragment><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0A3D5C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10 L12 4 L21 10"></path><path d="M5 10 V19 M9.5 10 V19 M14.5 10 V19 M19 10 V19 M3 19 H21"></path></svg></React.Fragment>) : null}
{p.isBed ? (<React.Fragment><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0A3D5C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18 V7 M3 14 H21 V18 M21 14 V11 C21 9.5 20 9 18.5 9 H11 V14"></path><circle cx="7" cy="11" r="2"></circle></svg></React.Fragment>) : null}
{p.isPlane ? (<React.Fragment><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0A3D5C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 13.5 L3 11 L4 9 L12 10 L17 5 C18 4 20 4 20 4 C20 4 20 6 19 7 L14 12 L15 20 L13 21 Z"></path></svg></React.Fragment>) : null}
</div>
<div style={css("display: flex; flex-direction: column; gap: 2px")}>
<span style={css("font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 36px; line-height: 1.05; color: #0A3D5C")}>{p.num}</span>
<span style={css("font-size: 16px")}>{p.label}</span>
<span style={css("font-size: 13px; color: #4A5E6A; display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>{p.src}{p.flagged ? (<React.Fragment><span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span></React.Fragment>) : null}</span>
</div>
</div>
</React.Fragment>))}
</div>
<div style={css("display: flex; align-items: baseline; gap: 14px; margin-top: 48px; flex-wrap: wrap")}>
<h2 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 400; font-size: 28px; color: #0A3D5C")}>{V.t.testi.title}</h2>
<span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.testi.status}</span>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 18px")}>
<figure style={css("margin: 0")}><img src={IMG["fa15092c826dffcb0c1508d0e20e9397"]} alt={V.t.photos.cas1} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 22px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; color: #4A5E6A")}>{V.t.photos.cas1}</figcaption></figure>
<figure style={css("margin: 0")}><img src={IMG["00a286f471567cf571a880b432eec7e9"]} alt={V.t.photos.cas2} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 22px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; color: #4A5E6A")}>{V.t.photos.cas2}</figcaption></figure>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 24px")}>
{(V.t.testi.items || []).map((q, __i) => (<React.Fragment key={__i}>
<figure style={css("margin: 0; display: flex; gap: 16px; align-items: flex-start")}>
<span aria-hidden="true" style={css("font-family: 'Cormorant Garamond', serif; font-size: 72px; line-height: 0.8; color: #2F7D4F")}>“</span>
<div><blockquote style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 22px; line-height: 1.35")}>{q.quote}</blockquote><figcaption style={css("margin-top: 8px; font-size: 14px; color: #4A5E6A")}>{q.who} · {q.event}</figcaption></div>
</figure>
</React.Fragment>))}
</div>
</div>

<section id="grupo" style={css("background: #E4F0F5")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: 64px; line-height: 0.9; color: #0E7C86")}>01</p>
<h2 style={css("margin: 6px 0 8px; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(40px, 4.6vw, 58px); line-height: 1.05; color: #0A3D5C")}>{V.t.grupo.q}</h2>
<p style={css("margin: 0; font-size: 22px; color: #1C3747")}>{V.t.grupo.lead}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; margin-top: 32px")}>
{(V.sizes || []).map((s, __i) => (<React.Fragment key={__i}>
<div style={css(s.cardStyle)}>
<span style={css(s.rangeStyle)}>{s.range}</span>
<span style={css("font-weight: 600; font-size: 18px")}>{s.title}</span>
<span style={css("font-size: 15.5px; opacity: 0.9")}>{s.text}</span>
{s.itin ? (<a href={s.itin} style={css(s.itinStyle)}>{s.itinLabel} ↓</a>) : null}
</div>
</React.Fragment>))}
</div>
<div style={css("display: flex; flex-wrap: wrap; align-items: stretch; margin-top: 28px; border-radius: 28px; overflow: hidden")}>
<div style={css("flex: 1 1 280px; background: #F6EEDF; padding: 28px")}>
<h3 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 30px; color: #0A3D5C")}>{V.t.grupo.zihua.name}</h3>
<p style={css("margin: 6px 0 0; font-size: 16.5px")}>{V.t.grupo.zihua.text}</p>
</div>
<div style={css("flex: 0 0 auto; display: flex; align-items: center; justify-content: center; padding: 14px 22px; background: #2F7D4F; color: #FFFFFF; font-weight: 600; font-size: 16px")}>{V.t.grupo.distance}</div>
<div style={css("flex: 1 1 280px; background: #0A5C8A; color: #FFFFFF; padding: 28px")}>
<h3 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 30px")}>{V.t.grupo.ixtapa.name}</h3>
<p style={css("margin: 6px 0 0; font-size: 16.5px; color: #E3F1F8")}>{V.t.grupo.ixtapa.text}</p>
</div>
</div>

<div id="cuando" style={css("margin-top: 56px")}>
<h3 style={css("margin: 0 0 4px; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 38px; color: #0A3D5C")}>{V.t.cuando.q}</h3>
<p style={css("margin: 0; font-size: 19px")}>{V.t.cuando.lead}</p>
<div style={css("overflow-x: auto; margin-top: 20px; background: #FFF9EE; border-radius: 24px; padding: 20px 20px 16px")}>
<div style={css("min-width: 640px")}>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; align-items: end; height: 140px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><div style={css("display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; height: 100%")}><span style={css("font-size: 12px; color: #4A5E6A")}>{mo.rain}</span><div style={css(mo.barStyle)}></div></div></React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; margin-top: 8px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><span style={css("text-align: center; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 17px; color: #0A3D5C")}>{mo.m}</span></React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; margin-top: 8px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><span style={css(mo.chipStyle)}>{mo.band}</span></React.Fragment>))}
</div>
</div>
<p style={css("margin: 12px 0 0; font-size: 13px; color: #4A5E6A")}>{V.t.cuando.rain} · {V.t.cuando.hotels} · {V.t.cuando.src}</p>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 16px")}>
<p style={css("margin: 0; background: #0E7C86; color: #FFFFFF; border-radius: 20px; padding: 18px 22px; font-size: 17px; font-weight: 500")}>{V.t.cuando.groups}</p>
<p style={css("margin: 0; background: #FFF9EE; border-radius: 20px; padding: 18px 22px; font-size: 16px")}>{V.t.cuando.storm}</p>
</div>
</div>
</div>
</section>

<section id="llegar" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: 64px; line-height: 0.9; color: #0E7C86")}>02</p>
<h2 style={css("margin: 6px 0 8px; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(40px, 4.6vw, 58px); line-height: 1.05; color: #0A3D5C")}>{V.t.llegar.q}</h2>
<p style={css("margin: 0; font-size: 22px; color: #1C3747")}>{V.t.llegar.lead} <span style={css("font-size: 13px; color: #4A5E6A")}>{V.t.llegar.leadSrc}</span></p>
<div style={css("background: #FFF9EE; border-radius: 24px; padding: 26px; margin-top: 32px")}>
<div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px")}>
<div role="group" aria-label={V.t.llegar.modeLabel} style={css("display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: #E4F0F5")}>
<button type="button" aria-pressed={V.roadPressed} onClick={V.setRoad} style={css(V.roadBtn)}>{V.t.llegar.roadTitle}</button>
<button type="button" aria-pressed={V.airPressed} onClick={V.setAir} style={css(V.airBtn)}>{V.t.llegar.airTitle}</button>
</div>
<span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; margin-top: 20px")}>
{(V.trips || []).map((r, __i) => (<React.Fragment key={__i}>
<div style={css("background: #FFFFFF; border: 1px solid #DCE8EC; border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 4px")}>
{V.isAir ? (<React.Fragment><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 3.5 C11.3 2.7 12.7 2.7 13.5 3.5 C14 4 14 5 14 5.6 V9.5 L21 13.5 V15.5 L14 13.5 V18 L16.5 19.8 V21.3 L12 20 L7.5 21.3 V19.8 L10 18 V13.5 L3 15.5 V13.5 L10 9.5 V5.6 C10 5 10 4 10.5 3.5 Z"></path></svg></React.Fragment>) : null}{V.isRoad ? (<React.Fragment><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0E7C86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 16 V12 L7 7 H17 L19 12 V16 Z M5 16 V18 M19 16 V18 M5 12 H19"></path><circle cx="8" cy="14" r="0.6"></circle><circle cx="16" cy="14" r="0.6"></circle></svg></React.Fragment>) : null}
<span style={css("font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 30px; line-height: 1.1; color: #0A3D5C")}>{r.time}</span>
<span style={css("font-size: 16px; font-weight: 600; color: #0D2533")}>{r.city}</span>
{r.note ? (<React.Fragment><span style={css("font-size: 13px; color: #4A5E6A")}>{r.note}</span></React.Fragment>) : null}
</div>
</React.Fragment>))}
</div>
<p style={css("margin: 18px 0 0; font-size: 14.5px; color: #4A5E6A")}>{V.tripNote}</p>
</div>
<div id="eeuu-canada" style={css("background: #E4F0F5; border-radius: 24px; padding: 28px 26px; margin-top: 24px")}>
<h3 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 32px; line-height: 1.15; color: #0A3D5C")}>{V.t.aviso.title}</h3>
<p style={css("margin: 6px 0 0; font-size: 17px; color: #1C3747")}>{V.t.aviso.lead}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 20px")}>
{(V.t.aviso.govs || []).map((g, __i) => (<React.Fragment key={__i}>
<div style={css("background: #FFFFFF; border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 8px")}>
<h4 style={css("margin: 0; font-size: 17px; font-weight: 600; color: #0A3D5C")}>{g.name}</h4>
<p style={css("margin: 0; font-size: 16px; color: #0D2533")}>{g.text}</p>
<span style={css("font-size: 13px; color: #4A5E6A")}><a href={g.url} target="_blank" rel="noopener noreferrer" style={css("color: #0A3D5C; font-weight: 600")}>{g.link}</a> · {g.date}</span>
</div>
</React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 18px")}>
<p style={css("margin: 0; font-size: 16px; color: #0D2533")}><strong style={css("font-weight: 600; color: #0A3D5C")}>{V.t.aviso.groupsTitle}.</strong> {V.t.aviso.groups}</p>
<p style={css("margin: 0; font-size: 16px; color: #0D2533")}><strong style={css("font-weight: 600; color: #0A3D5C")}>{V.t.aviso.flightsTitle}.</strong> {V.t.aviso.flights} <span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px; white-space: nowrap")}>{V.t.flag}</span></p>
</div>
<p style={css("margin: 16px 0 0; font-size: 13px; color: #4A5E6A")}>{V.t.aviso.review}</p>
</div>
</section>

<section id="sedes" style={css("background: #FFF9EE")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: 64px; line-height: 0.9; color: #0E7C86")}>03</p>
<h2 style={css("margin: 6px 0 8px; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(40px, 4.6vw, 58px); line-height: 1.05; color: #0A3D5C")}>{V.t.sedes.q}</h2>
<p style={css("margin: 0; font-size: 22px; color: #1C3747")}>{V.t.sedes.lead}</p>
<p style={css("margin: 6px 0 0; font-size: 14px; color: #4A5E6A")}>{V.t.sedes.note}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 20px; margin-top: 30px")}>
{(V.venues || []).map((v, __i) => (<React.Fragment key={__i}>
<div style={css("background: #F6EEDF; border-radius: 26px; overflow: hidden; display: flex; flex-direction: column")}>
{v.img ? (<React.Fragment><img src={v.img} alt={v.imgAlt} loading="lazy" style={css("display: block; width: 100%; height: 170px; object-fit: cover")} /></React.Fragment>) : null}{v.noImg ? (<React.Fragment><div style={css("height: 170px; background: repeating-linear-gradient(160deg, #DCE9E1 0 12px, #E4EFE8 12px 24px); display: flex; align-items: flex-end; padding: 12px; box-sizing: border-box")}><span style={css("background: #FFF9EE; font-size: 12px; padding: 4px 10px; border-radius: 10px; color: #4A5E6A")}>{V.t.photos.noPhoto}</span></div></React.Fragment>) : null}
<div style={css("padding: 20px 22px 22px; display: flex; flex-direction: column; gap: 12px; flex: 1 1 auto")}>
<div style={css("display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap")}><h3 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 22px; color: #0A3D5C")}>{v.name}</h3><span style={css("font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #0E7C86")}>{v.zone}</span></div>
<div style={css("display: flex; gap: 20px")}>
<div style={css("display: flex; flex-direction: column")}><span style={css("font-family: 'Cormorant Garamond', serif; font-size: 28px; line-height: 1; color: #0A3D5C")}>{v.n1}</span><span style={css("font-size: 13px; color: #4A5E6A")}>{v.l1}</span></div>
<div style={css("display: flex; flex-direction: column")}><span style={css("font-family: 'Cormorant Garamond', serif; font-size: 28px; line-height: 1; color: #0A3D5C")}>{v.n2}</span><span style={css("font-size: 13px; color: #4A5E6A")}>{v.l2}</span></div>
</div>
<span style={css("font-size: 15px")}>{v.rooms}</span>
{v.sheet ? (<a href={v.sheet} style={css("margin-top: auto; font-size: 14px; font-weight: 600; color: #0E7C86")}>{V.t.sedes.sheetLabel} ↓</a>) : (<span style={css("margin-top: auto; font-size: 13.5px; font-weight: 500; color: #0E7C86")}>{V.t.sedes.plan}</span>)}
</div>
</div>
</React.Fragment>))}
</div>
<p style={css("margin: 16px 0 0; font-size: 14px; color: #4A5E6A")}>{V.t.sedes.more}</p>
</div>
</section>

<section id="experiencias" style={css("position: relative; background: #0A3D5C; color: #FFF9EE; overflow: hidden")}>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; pointer-events: none; z-index: 0")}>
<defs>
<pattern id="fretCe" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#2A82AD" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeCe" x1="1" y1="1" x2="0.1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75"></stop><stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.22"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskCe"><rect width="100%" height="100%" fill="url(#fadeCe)"></rect></mask>
<radialGradient id="glowCe" cx="0.78" cy="0.3" r="0.65"><stop offset="0" stopColor="#1C7FAE" stopOpacity="0.6"></stop><stop offset="1" stopColor="#0A3D5C" stopOpacity="0"></stop></radialGradient>
</defs>
<rect width="100%" height="100%" fill="url(#glowCe)"></rect>
<rect width="100%" height="100%" fill="url(#fretCe)" mask="url(#maskCe)"></rect>
</svg>
<div style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; padding: 80px 24px")}>
<p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: 64px; line-height: 0.9; color: #8FD8E8")}>04</p>
<h2 style={css("margin: 6px 0 8px; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(40px, 4.6vw, 58px); line-height: 1.05")}>{V.t.exp.q}</h2>
<p style={css("margin: 6px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: 30px; line-height: 1.2")}>{V.t.hero.promiseA} <span style={css("font-style: italic; color: #8FD8E8")}>{V.t.hero.promiseB}</span></p>
<div style={css("display: flex; flex-wrap: wrap; gap: 32px; margin-top: 36px; align-items: stretch")}>
<div style={css("flex: 1 1 300px; min-width: 0")}>
<h3 style={css("margin: 0 0 6px; font-size: 14px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #F6B49A")}>{V.t.exp.meetTitle}</h3>
{(V.t.exp.meeting || []).map((e, __i) => (<React.Fragment key={__i}><div style={css("padding: 14px 0; border-bottom: 1px solid #2A6E93")}><span style={css("display: block; font-family: 'Cormorant Garamond', serif; font-size: 21px")}>{e.title}</span><span style={css("font-size: 15.5px; color: #D3E6F0")}>{e.text}</span>{e.sheet ? (<a href={e.sheet} style={css("display: block; margin-top: 4px; font-size: 14.5px; font-weight: 600; color: #FFFFFF")}>{e.sheetLabel} ↓</a>) : null}</div></React.Fragment>))}
</div>
<div style={css("flex: 1 1 300px; min-width: 0")}>
<h3 style={css("margin: 0 0 6px; font-size: 14px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #F6B49A")}>{V.t.exp.incTitle}</h3>
{(V.t.exp.incentive || []).map((e, __i) => (<React.Fragment key={__i}><div style={css("padding: 14px 0; border-bottom: 1px solid #2A6E93")}><span style={css("display: block; font-family: 'Cormorant Garamond', serif; font-size: 21px")}>{e.title}</span><span style={css("font-size: 15.5px; color: #D3E6F0")}>{e.text}</span>{e.sheet ? (<a href={e.sheet} style={css("display: block; margin-top: 4px; font-size: 14.5px; font-weight: 600; color: #FFFFFF")}>{e.sheetLabel} ↓</a>) : null}</div></React.Fragment>))}
</div>
<img src={IMG["c98e18b2162e37e5ef51c729307743e0"]} alt={V.t.photos.ballet} loading="lazy" style={css("flex: 1 1 300px; min-width: 0; width: 100%; min-height: 380px; max-height: 520px; object-fit: cover; border-radius: 200px 200px 26px 26px; border: 2px solid #2A82AD")} />
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 32px")}>
<figure style={css("margin: 0")}><img src={IMG["d98dd333cf9051f18eeae15aa1df4be0"]} alt={V.t.photos.partenon} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 22px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; color: #D3E6F0")}>{V.t.photos.partenon}</figcaption></figure>
<figure style={css("margin: 0")}><img src={IMG["701199071f4321312fad82e63328430d"]} alt={V.t.photos.cena} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 22px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; color: #D3E6F0")}>{V.t.photos.cena}</figcaption></figure>
</div>
<p style={css("margin: 20px 0 0")}><span style={css("background: #FCE3D8; color: #8A3416; font-weight: 600; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 3px 10px; border-radius: 999px")}>{V.t.exp.status}</span></p>
</div>
</section>

<section id="apoyo" style={css("background: #1E5E3F; color: #FFFFFF")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 80px 24px; display: flex; flex-wrap: wrap; gap: 44px")}>
<div style={css("flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 18px")}>
<p style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: 64px; line-height: 0.9; color: #BFE5CC")}>05</p>
<h2 style={css("margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(40px, 4.6vw, 58px); line-height: 1.05")}>{V.t.apoyo.q}</h2>
<p style={css("margin: 0; font-size: 22px; color: #E1F0E6")}>{V.t.apoyo.lead}</p>
<div style={css("display: flex; flex-direction: column; gap: 12px; margin-top: 4px")}>
{(V.t.apoyo.does || []).map((d, __i) => (<React.Fragment key={__i}><div style={css("display: flex; gap: 12px; align-items: flex-start; font-size: 17px")}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9FE0C9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={css("flex: 0 0 auto; margin-top: 3px")}><path d="M4 12 L10 18 L20 6"></path></svg><span>{d}</span></div></React.Fragment>))}
</div>
<p style={css("margin: 6px 0 0; align-self: flex-start; background: #9FE0C9; color: #062A40; font-weight: 600; font-size: 17px; padding: 10px 18px; border-radius: 999px")}>{V.t.apoyo.promise}</p>
<a href={V.t.factsheetUrl} style={css("align-self: flex-start; color: #FFFFFF; font-weight: 500")}>{V.t.factsheet} (PDF) ↓</a>
</div>
<form onSubmit={V.submit} style={css("flex: 1 1 480px; min-width: 0; background: #FFF9EE; color: #0D2533; border-radius: 28px; padding: 30px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px 16px; align-content: start")}>
<h3 style={css("grid-column: 1 / -1; margin: 0 0 4px; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 28px; color: #0A3D5C")}>{V.t.apoyo.form.title}</h3>
<label htmlFor="c-org" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.org}<input id="c-org" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-name" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.name}<input id="c-name" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-email" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.email}<input id="c-email" type="email" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-phone" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.phone}<input id="c-phone" type="tel" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-type" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.type}<select id="c-type" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")}>{(V.t.apoyo.form.types || []).map((o, __i) => (<React.Fragment key={__i}><option>{o}</option></React.Fragment>))}</select></label>
<label htmlFor="c-origin" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.origin}<input id="c-origin" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-dates" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.dates}<input id="c-dates" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-att" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.attendees}<input id="c-att" type="number" min="1" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-rooms" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.rooms}<input id="c-rooms" type="number" min="0" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-nights" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.nights}<input id="c-nights" type="number" min="0" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-space" style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.space}<input id="c-space" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-source" style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 500")}>{V.t.apoyo.form.source}<input id="c-source" type="text" style={css("padding: 12px 14px; border: 1.5px solid #B9C9C0; border-radius: 14px; background: #FFFFFF")} /></label>
<label htmlFor="c-consent" style={css("grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px")}><input id="c-consent" type="checkbox" style={css("width: 22px; height: 22px; margin: 0; flex: 0 0 auto")} />{V.t.apoyo.form.consent}</label>
<button type="submit" style={css("grid-column: 1 / -1; justify-self: start; background: #F07A54; color: #062A40; font-weight: 600; font-size: 18px; padding: 14px 34px; border: 0; border-radius: 999px; cursor: pointer")}>{V.t.apoyo.form.submit}</button>
{V.sent ? (<React.Fragment><p role="status" style={css("grid-column: 1 / -1; margin: 0; background: #E4F0F5; color: #0A3D5C; border-radius: 14px; padding: 12px 16px; font-weight: 500")}>{V.t.apoyo.form.sent}</p></React.Fragment>) : null}
</form>
</div>
</section>

<footer style={css("position: relative; background: #062A40; color: #CFE3D8; overflow: hidden")}>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; opacity: 0.8; pointer-events: none; z-index: 0")}>
<defs>
<pattern id="fretCf" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#1D5E80" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeCf" x1="1" y1="1" x2="0.1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75"></stop><stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.22"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskCf"><rect width="100%" height="100%" fill="url(#fadeCf)"></rect></mask>
<radialGradient id="glowCf" cx="0.78" cy="0.3" r="0.65"><stop offset="0" stopColor="#0A3D5C" stopOpacity="0.6"></stop><stop offset="1" stopColor="#062A40" stopOpacity="0"></stop></radialGradient>
</defs>
<rect width="100%" height="100%" fill="url(#glowCf)"></rect>
<rect width="100%" height="100%" fill="url(#fretCf)" mask="url(#maskCf)"></rect>
</svg>
<div style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; gap: 10px 32px; font-size: 14px")}>
<span style={css("font-weight: 600; color: #FFF9EE; flex: 1 1 100%")}>{V.t.footer.official}</span>
<span>{V.t.footer.data}</span>
<span>{V.t.photos.credit}</span>
</div>
</footer>

</div></React.Fragment>);
  }
}


class OptionPostalTropical extends React.Component {
  constructor(props) {
    super(props);
    this.state = { lang: window.__ixzLang || 'es', sent: false, mode: 'road' };
  }
  renderVals() {
    var self = this;
    var lang = this.state.lang;
    var t = COPY[lang];
    var on = 'background: #0B6E99; color: #FFFFFF; border: 0; border-radius: 999px; font-weight: 700; padding: 9px 13px; min-width: 44px; cursor: pointer; font-family: inherit';
    var off = 'background: transparent; color: #0B6E99; border: 0; border-radius: 999px; font-weight: 700; padding: 9px 13px; min-width: 44px; cursor: pointer; font-family: inherit';
    var air = this.state.mode === 'air';
    var trips = air ? t.llegar.airs : t.llegar.roads;
    var modeOn = 'background: #0B6E99; color: #FFFFFF; border: 0; border-radius: 999px; font-weight: 700; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; padding: 11px 20px; min-height: 44px; cursor: pointer; font-family: inherit';
    var modeOff = 'background: transparent; color: #0A5277; border: 0; border-radius: 999px; font-weight: 700; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; padding: 11px 20px; min-height: 44px; cursor: pointer; font-family: inherit';
    var venues = t.sedes.venues.map(function (v) { return Object.assign({}, v, { noImg: !v.img }); });
    var sizes = t.grupo.sizes.map(function (s) {
      var b = 'width: 150px; height: 150px; border-radius: 50%; display: flex; align-items: center; justify-content: center; ';
      if (s.tone === 'best') b += 'background: #0B6E99; color: #FFFFFF; box-shadow: 0 0 0 8px #CFEFEA';
      else if (s.tone === 'no') b += 'background: #FFFFFF; color: #5E7C76; border: 3px dashed #9DB8B2; text-decoration: line-through';
      else b += 'background: #FFFFFF; color: #1E7A46; border: 3px solid #1E7A46';
      return Object.assign({}, s, { badgeStyle: b });
    });
    var months = t.cuando.months.map(function (m, i) {
      var tone = BAND[i];
      var chip = 'display: block; text-align: center; font-size: 11px; font-weight: 700; padding: 5px 0; border-radius: 999px; ';
      if (tone === 'book') chip += 'background: #0A5277; color: #FFFFFF';
      else chip += 'background: #1E7A46; color: #FFFFFF';
      var wet = i >= 5 && i <= 9;
      var h = Math.max(4, Math.round(RAIN[i] / 18 * 112));
      return { m: m, rain: RAIN[i], band: t.cuando.bands[tone], chipStyle: chip,
        barStyle: 'width: 64%; height: ' + h + 'px; border-radius: 999px 999px 6px 6px; background: ' + (wet ? '#0B6E99' : '#F8C24B') };
    });
    return {
      t: t, venues: venues, sizes: sizes, months: months, sent: this.state.sent,
      trips: trips, isAir: air, isRoad: !air, tripNote: air ? t.llegar.airNote : t.llegar.coach,
      roadPressed: air ? 'false' : 'true', airPressed: air ? 'true' : 'false',
      roadBtn: air ? modeOff : modeOn, airBtn: air ? modeOn : modeOff,
      setRoad: function () { self.setState({ mode: 'road' }); },
      setAir: function () { self.setState({ mode: 'air' }); },
      esPressed: lang === 'es' ? 'true' : 'false', enPressed: lang === 'en' ? 'true' : 'false',
      esStyle: lang === 'es' ? on : off, enStyle: lang === 'en' ? on : off,
      setEs: function () { window.__ixzLang = 'es'; self.setState({ lang: 'es', sent: false }); },
      setEn: function () { window.__ixzLang = 'en'; self.setState({ lang: 'en', sent: false }); },
      submit: function (e) { if (e && e.preventDefault) e.preventDefault(); self.setState({ sent: true }); }
    };
  }
  render() {
    const V = this.renderVals();
    return (<React.Fragment><style>{"\n\na{color:#0B6E99}a:hover{color:#0F4D2C}\nhtml{scroll-behavior:smooth}\ninput,select,textarea{font:inherit}\ninput:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible,button:focus-visible{outline:3px solid #F8C24B;outline-offset:2px}\n"}</style><div style={css("background: #E8F7F3; color: #062420; font-family: 'Figtree', system-ui, sans-serif; font-size: 18px; line-height: 1.55")}>

<div style={css("background: #F8C24B; color: #062420; font-size: 13px; font-weight: 600; text-align: center; padding: 7px 16px")}>{V.t.draft}</div>

<header style={css("position: sticky; top: 0; z-index: 5; background: #E8F7F3; border-bottom: 2px solid #BFE6DE")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 12px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px")}>
<a href="#inicio" style={css("text-decoration: none; color: #0F4D2C; display: flex; align-items: center; gap: 10px")}>
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#19A7A1"></circle><circle cx="22" cy="12" r="5" fill="#F8C24B"></circle><path d="M1 21 C7 17, 11 23, 17 20 C23 17, 27 23, 33 20 L33 24 C30 30, 24 33, 17 33 C10 33, 4 30, 1 24 Z" fill="#0B6E99"></path></svg>
<span style={css("display: flex; flex-direction: column; line-height: 1.1")}><span style={css("font-family: 'Jost', sans-serif; font-weight: 500; font-size: 20px")}>{V.t.brandTop}</span><span style={css("font-size: 12px; font-weight: 600; color: #2D5A52")}>{V.t.brandSub}</span></span>
</a>
<nav aria-label="Secciones" style={css("display: flex; flex-wrap: wrap; gap: 0 18px; flex: 1 1 380px")}>
{(V.t.nav || []).map((n, __i) => (<React.Fragment key={__i}><a href={`#${n.id}`} style={css("color: #062420; text-decoration: none; font-weight: 600; font-size: 16px; padding: 10px 0")}>{n.label}</a></React.Fragment>))}
</nav>
<div style={css("display: flex; align-items: center; gap: 10px")}>
<div role="group" aria-label="Idioma / Language" style={css("display: flex; background: #FFFFFF; border: 2px solid #0B6E99; border-radius: 999px; padding: 2px")}>
<button type="button" onClick={V.setEs} aria-pressed={V.esPressed} style={css(V.esStyle)}>ES</button>
<button type="button" onClick={V.setEn} aria-pressed={V.enPressed} style={css(V.enStyle)}>EN</button>
</div>
<a href="#apoyo" style={css("background: #0B6E99; color: #FFFFFF; text-decoration: none; font-weight: 700; padding: 12px 20px; border-radius: 999px")}>{V.t.cta}</a>
</div>
</div>
</header>

<section id="inicio" style={css("position: relative; background: #0A4F73; color: #FFFFFF; overflow: hidden")}>
<img src={IMG["79f8e710af44852ff2c3a202ec021a6c"]} alt={V.t.photos.hero} style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%")} />
<div aria-hidden="true" style={css("position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8, 64, 94, 0.94) 0%, rgba(8, 64, 94, 0.82) 36%, rgba(8, 64, 94, 0.3) 66%, rgba(8, 64, 94, 0.05) 100%)")}></div>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; pointer-events: none")}>
<defs>
<pattern id="fretD" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#3B98C4" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeD" x1="0" y1="0.5" x2="0.62" y2="0.35"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6"></stop><stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.18"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskD"><rect width="100%" height="100%" fill="url(#fadeD)"></rect></mask>
</defs>
<rect width="100%" height="100%" fill="url(#fretD)" mask="url(#maskD)"></rect>
</svg>
<div style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; min-height: 640px; padding: 110px 24px 130px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-end; justify-content: space-between")}>
<div style={css("flex: 0 1 660px; min-width: 0; display: flex; flex-direction: column; gap: 24px")}>
<p style={css("margin: 0; font-weight: 700; font-size: 15px; letter-spacing: 0.18em; text-transform: uppercase; color: #BFE6F2")}>{V.t.hero.umbrella}</p>
<h1 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(48px, 6.4vw, 92px); line-height: 1.04; letter-spacing: -0.015em; color: #FFFFFF")}>{V.t.hero.promiseA}<span style={css("display: block; font-style: italic; color: #F8C24B")}>{V.t.hero.promiseB}</span></h1>
<div style={css("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px")}>
<a href={V.t.factsheetUrl} style={css("color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 18px; padding: 13px 26px; border-radius: 999px; border: 2px solid #BFE6F2; background: rgba(8, 64, 94, 0.35)")}>{V.t.factsheet} ↓</a>
</div>
</div>
</div>
<svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" style={css("position: absolute; z-index: 1; left: 0; bottom: -1px; display: block; width: 100%; height: 56px")}><path d="M0 34 C 180 4, 360 4, 540 30 C 720 56, 900 56, 1080 30 C 1260 4, 1350 10, 1440 22 L1440 60 L0 60 Z" fill="#FFFFFF"></path></svg>
</section>

<div style={css("background: #FFFFFF")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 48px 24px 64px")}>
<div id="por-que" style={css("padding: 0 0 44px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(32px, 3.8vw, 46px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{V.t.why.title}</h2>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px 32px; margin-top: 24px")}>
{(V.t.why.items || []).map((w, __i) => (<React.Fragment key={__i}>
<div style={css("border-top: 4px solid #19A7A1; padding-top: 16px; display: flex; flex-direction: column; gap: 8px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 400; font-size: 25px; line-height: 1.2; color: #0A5277")}>{w.title}</h3>
<p style={css("margin: 0; font-size: 17px")}>{w.text}</p>
<span style={css("font-size: 13px; color: #2D5A52; display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>{w.src}{w.flagged ? (<React.Fragment><span style={css("background: #F8C24B; color: #062420; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span></React.Fragment>) : null}</span>
</div>
</React.Fragment>))}
</div>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px")}>
{(V.t.proofs || []).map((p, __i) => (<React.Fragment key={__i}>
<div style={css("border: 3px dashed #19A7A1; border-radius: 10px; padding: 22px; display: flex; flex-direction: column; gap: 4px; background: #F5FCFA")}>
<span style={css("font-weight: 800; font-size: 40px; line-height: 1.1; color: #0A5277")}>{p.num}</span>
<span style={css("font-size: 17px; font-weight: 600")}>{p.label}</span>
<span style={css("font-size: 13px; color: #2D5A52; display: flex; gap: 8px; flex-wrap: wrap; align-items: center")}>{p.src}{p.flagged ? (<React.Fragment><span style={css("background: #F8C24B; color: #062420; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span></React.Fragment>) : null}</span>
</div>
</React.Fragment>))}
</div>
<div style={css("display: flex; align-items: baseline; gap: 14px; margin-top: 48px; flex-wrap: wrap")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px; color: #0A5277")}>{V.t.testi.title}</h2>
<span style={css("background: #F8C24B; color: #062420; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.testi.status}</span>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 18px")}>
<figure style={css("margin: 0")}><img src={IMG["fa15092c826dffcb0c1508d0e20e9397"]} alt={V.t.photos.cas1} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #2D5A52")}>{V.t.photos.cas1}</figcaption></figure>
<figure style={css("margin: 0")}><img src={IMG["00a286f471567cf571a880b432eec7e9"]} alt={V.t.photos.cas2} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #2D5A52")}>{V.t.photos.cas2}</figcaption></figure>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-top: 24px")}>
{(V.t.testi.items || []).map((q, __i) => (<React.Fragment key={__i}>
<figure style={css("margin: 0; background: #CFEFEA; border-radius: 28px 28px 28px 6px; padding: 24px 26px")}>
<blockquote style={css("margin: 0; font-size: 21px; font-weight: 500; line-height: 1.4")}>{q.quote}</blockquote>
<figcaption style={css("margin-top: 10px; font-size: 14px; font-weight: 600; color: #0F4D2C")}>{q.who} · {q.event}</figcaption>
</figure>
</React.Fragment>))}
</div>
</div>
</div>

<section id="grupo" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(38px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{V.t.grupo.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{V.t.grupo.lead}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; margin-top: 36px")}>
{(V.sizes || []).map((s, __i) => (<React.Fragment key={__i}>
<div style={css("display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px")}>
<div style={css(s.badgeStyle)}><span style={css("font-weight: 800; font-size: 32px; line-height: 1")}>{s.range}</span></div>
<span style={css("font-weight: 700; font-size: 18px; margin-top: 6px")}>{s.title}</span>
<span style={css("font-size: 15.5px; color: #2D5A52; max-width: 240px")}>{s.text}</span>
{s.itin ? (<a href={s.itin} style={css("margin-top: 4px; font-size: 14.5px; font-weight: 700; line-height: 1.35; color: #0B6E99; max-width: 260px; text-underline-offset: 3px")}>{s.itinLabel} ↓</a>) : null}
</div>
</React.Fragment>))}
</div>
<div style={css("display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: center; margin-top: 48px")}>
<div style={css("flex: 1 1 320px; max-width: 480px; background: #FFF1CF; border-radius: 18px; padding: 26px; box-shadow: 0 10px 24px rgba(6, 36, 32, 0.1)")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px; color: #0F4D2C")}>{V.t.grupo.zihua.name}</h3>
<p style={css("margin: 6px 0 0; font-size: 17px")}>{V.t.grupo.zihua.text}</p>
</div>
<div style={css("flex: 0 0 auto; width: 96px; height: 96px; border-radius: 50%; background: #F8C24B; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 18px; color: #062420; border: 3px dashed #062420")}>{V.t.grupo.distance}</div>
<div style={css("flex: 1 1 320px; max-width: 480px; background: #0B6E99; color: #FFFFFF; border-radius: 18px; padding: 26px; box-shadow: 0 10px 24px rgba(6, 36, 32, 0.1)")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px")}>{V.t.grupo.ixtapa.name}</h3>
<p style={css("margin: 6px 0 0; font-size: 17px; color: #E5F4FA")}>{V.t.grupo.ixtapa.text}</p>
</div>
</div>

<div id="cuando" style={css("margin-top: 64px; background: #FFFFFF; border-radius: 32px; padding: 32px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px; color: #0B6E99")}>{V.t.cuando.q}</h3>
<p style={css("margin: 6px 0 0; font-size: 19px; font-weight: 500")}>{V.t.cuando.lead}</p>
<div style={css("overflow-x: auto; margin-top: 20px")}>
<div style={css("min-width: 640px")}>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px; align-items: end; height: 150px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><div style={css("display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; height: 100%")}><span style={css("font-size: 12px; font-weight: 600; color: #2D5A52")}>{mo.rain}</span><div style={css(mo.barStyle)}></div></div></React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px; margin-top: 8px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><span style={css("text-align: center; font-weight: 800; font-size: 17px; color: #0A5277")}>{mo.m}</span></React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px; margin-top: 8px")}>
{(V.months || []).map((mo, __i) => (<React.Fragment key={__i}><span style={css(mo.chipStyle)}>{mo.band}</span></React.Fragment>))}
</div>
</div>
</div>
<p style={css("margin: 12px 0 0; font-size: 13px; color: #2D5A52")}>{V.t.cuando.rain} · {V.t.cuando.hotels} · {V.t.cuando.src}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; margin-top: 18px")}>
<p style={css("margin: 0; background: #1E7A46; color: #FFFFFF; border-radius: 18px; padding: 16px 20px; font-size: 17px; font-weight: 600")}>{V.t.cuando.groups}</p>
<p style={css("margin: 0; background: #E8F7F3; border-radius: 18px; padding: 16px 20px; font-size: 16px")}>{V.t.cuando.storm}</p>
</div>
</div>
</section>

<section id="llegar" style={css("background: #FFFFFF")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(38px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{V.t.llegar.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{V.t.llegar.lead} <span style={css("font-size: 13px; color: #2D5A52")}>{V.t.llegar.leadSrc}</span></p>
<div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; margin-top: 30px")}>
<div role="group" aria-label={V.t.llegar.modeLabel} style={css("display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: #E8F7F3")}>
<button type="button" aria-pressed={V.roadPressed} onClick={V.setRoad} style={css(V.roadBtn)}>{V.t.llegar.roadTitle}</button>
<button type="button" aria-pressed={V.airPressed} onClick={V.setAir} style={css(V.airBtn)}>{V.t.llegar.airTitle}</button>
</div>
<span style={css("background: #F8C24B; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px")}>{V.t.flag}</span>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; margin-top: 14px")}>
{(V.trips || []).map((r, __i) => (<React.Fragment key={__i}>
<div style={css("background: #E8F7F3; border-radius: 22px; padding: 18px; display: flex; flex-direction: column; gap: 2px")}>
{V.isAir ? (<React.Fragment><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0B6E99" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 3.5 C11.3 2.7 12.7 2.7 13.5 3.5 C14 4 14 5 14 5.6 V9.5 L21 13.5 V15.5 L14 13.5 V18 L16.5 19.8 V21.3 L12 20 L7.5 21.3 V19.8 L10 18 V13.5 L3 15.5 V13.5 L10 9.5 V5.6 C10 5 10 4 10.5 3.5 Z"></path></svg></React.Fragment>) : null}{V.isRoad ? (<React.Fragment><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0B6E99" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 16 V12 L7 7 H17 L19 12 V16 Z M5 16 V18 M19 16 V18 M5 12 H19"></path><circle cx="8" cy="14" r="0.6"></circle><circle cx="16" cy="14" r="0.6"></circle></svg></React.Fragment>) : null}
<span style={css("font-weight: 800; font-size: 28px; color: #0A5277; line-height: 1.2")}>{r.time}</span>
<span style={css("font-weight: 600")}>{r.city}</span>
{r.note ? (<React.Fragment><span style={css("font-size: 13px; color: #2D5A52")}>{r.note}</span></React.Fragment>) : null}
</div>
</React.Fragment>))}
</div>
<p style={css("margin: 12px 0 0; font-size: 15px; color: #2D5A52")}>{V.tripNote}</p>
<div id="eeuu-canada" style={css("background: #F5FCFA; border: 2px solid #BFE6DE; border-radius: 24px; padding: 28px 26px; margin-top: 32px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px; line-height: 1.15; color: #0A5277")}>{V.t.aviso.title}</h3>
<p style={css("margin: 6px 0 0; font-size: 17px; font-weight: 500")}>{V.t.aviso.lead}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 20px")}>
{(V.t.aviso.govs || []).map((g, __i) => (<React.Fragment key={__i}>
<div style={css("background: #FFFFFF; border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 8px")}>
<h4 style={css("margin: 0; font-size: 17px; font-weight: 700; color: #0A5277")}>{g.name}</h4>
<p style={css("margin: 0; font-size: 16px")}>{g.text}</p>
<span style={css("font-size: 13px; color: #2D5A52")}><a href={g.url} target="_blank" rel="noopener noreferrer" style={css("color: #0A5277; font-weight: 700")}>{g.link}</a> · {g.date}</span>
</div>
</React.Fragment>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-top: 18px")}>
<p style={css("margin: 0; font-size: 16px")}><strong style={css("font-weight: 700; color: #0A5277")}>{V.t.aviso.groupsTitle}.</strong> {V.t.aviso.groups}</p>
<p style={css("margin: 0; font-size: 16px")}><strong style={css("font-weight: 700; color: #0A5277")}>{V.t.aviso.flightsTitle}.</strong> {V.t.aviso.flights} <span style={css("background: #F8C24B; color: #062420; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 8px; border-radius: 999px; white-space: nowrap")}>{V.t.flag}</span></p>
</div>
<p style={css("margin: 16px 0 0; font-size: 13px; color: #2D5A52")}>{V.t.aviso.review}</p>
</div>
</div>
</section>

<section id="sedes" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(38px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{V.t.sedes.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{V.t.sedes.lead}</p>
<p style={css("margin: 6px 0 0; font-size: 14px; color: #2D5A52")}>{V.t.sedes.note}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 22px; margin-top: 30px")}>
{(V.venues || []).map((v, __i) => (<React.Fragment key={__i}>
<div style={css("position: relative; background: #FFFFFF; border: 3px dashed #BFE6DE; border-radius: 14px; padding: 24px; display: flex; flex-direction: column; gap: 12px")}>
<span style={css("position: absolute; z-index: 1; top: -14px; right: 16px; background: #19A7A1; color: #062420; font-weight: 700; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; padding: 5px 10px; border-radius: 8px")}>{v.zone}</span>
{v.img ? (<React.Fragment><img src={v.img} alt={v.imgAlt} loading="lazy" style={css("display: block; width: calc(100% + 48px); height: 170px; object-fit: cover; margin: -24px -24px 4px; border-radius: 10px 10px 0 0")} /></React.Fragment>) : null}{v.noImg ? (<React.Fragment><div style={css("width: calc(100% + 48px); height: 170px; margin: -24px -24px 4px; border-radius: 10px 10px 0 0; background: repeating-linear-gradient(135deg, #E3F3EF 0 12px, #EDF8F5 12px 24px); display: flex; align-items: flex-end; padding: 12px; box-sizing: border-box")}><span style={css("background: #FFFFFF; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 10px; color: #2D5A52")}>{V.t.photos.noPhoto}</span></div></React.Fragment>) : null}
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 24px; color: #0B6E99")}>{v.name}</h3>
<div style={css("display: flex; gap: 22px")}>
<div style={css("display: flex; flex-direction: column")}><span style={css("font-size: 30px; font-weight: 700; line-height: 1; color: #0F4D2C")}>{v.n1}</span><span style={css("font-size: 13px; color: #2D5A52")}>{v.l1}</span></div>
<div style={css("display: flex; flex-direction: column")}><span style={css("font-size: 30px; font-weight: 700; line-height: 1; color: #0F4D2C")}>{v.n2}</span><span style={css("font-size: 13px; color: #2D5A52")}>{v.l2}</span></div>
</div>
<span style={css("font-size: 15px")}>{v.rooms}</span>
{v.sheet ? (<a href={v.sheet} style={css("margin-top: auto; font-size: 14px; font-weight: 700; color: #0B6E99")}>{V.t.sedes.sheetLabel} ↓</a>) : (<span style={css("margin-top: auto; font-size: 13.5px; font-weight: 600; color: #0B6E99")}>{V.t.sedes.plan}</span>)}
</div>
</React.Fragment>))}
</div>
<p style={css("margin: 16px 0 0; font-size: 14px; color: #2D5A52")}>{V.t.sedes.more}</p>
</section>

<section id="experiencias" style={css("position: relative; background: #0A4F73; color: #FFFFFF; overflow: hidden")}>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; pointer-events: none; z-index: 0")}>
<defs>
<pattern id="fretDe" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#2B83AC" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeDe" x1="1" y1="1" x2="0.1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75"></stop><stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.22"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskDe"><rect width="100%" height="100%" fill="url(#fadeDe)"></rect></mask>
<radialGradient id="glowDe" cx="0.78" cy="0.3" r="0.65"><stop offset="0" stopColor="#2A93C0" stopOpacity="0.6"></stop><stop offset="1" stopColor="#0A4F73" stopOpacity="0"></stop></radialGradient>
</defs>
<rect width="100%" height="100%" fill="url(#glowDe)"></rect>
<rect width="100%" height="100%" fill="url(#fretDe)" mask="url(#maskDe)"></rect>
</svg>
<svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" style={css("position: relative; z-index: 1; display: block; width: 100%; height: 50px; background: #E8F7F3")}><path d="M0 60 L0 30 C 120 0, 240 0, 360 30 C 480 60, 600 60, 720 30 C 840 0, 960 0, 1080 30 C 1200 60, 1320 60, 1440 30 L1440 60 Z" fill="#0A4F73"></path></svg>
<div style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; padding: 48px 24px 80px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(34px, 4vw, 50px); line-height: 1.1")}>{V.t.exp.q}</h2>
<p style={css("margin: 10px 0 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 30px; line-height: 1.2")}>{V.t.hero.promiseA} <span style={css("font-style: italic; color: #F8C24B")}>{V.t.hero.promiseB}</span></p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 28px; margin-top: 36px")}>
<div>
<h3 style={css("margin: 0 0 14px; font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8CCB7E")}>{V.t.exp.meetTitle}</h3>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px")}>
{(V.t.exp.meeting || []).map((e, __i) => (<React.Fragment key={__i}><div style={css("background: #1E7A46; border-radius: 20px; padding: 16px 18px")}><span style={css("display: block; font-weight: 700; font-size: 17px; line-height: 1.25")}>{e.title}</span><span style={css("display: block; margin-top: 4px; font-size: 14.5px; color: #E8F5EC")}>{e.text}</span>{e.sheet ? (<a href={e.sheet} style={css("display: block; margin-top: 8px; font-size: 14.5px; font-weight: 700; color: #FFFFFF")}>{e.sheetLabel} ↓</a>) : null}</div></React.Fragment>))}
</div>
</div>
<div>
<h3 style={css("margin: 0 0 14px; font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8CCB7E")}>{V.t.exp.incTitle}</h3>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px")}>
{(V.t.exp.incentive || []).map((e, __i) => (<React.Fragment key={__i}><div style={css("background: #CFEFEA; color: #062420; border-radius: 20px; padding: 16px 18px")}><span style={css("display: block; font-weight: 700; font-size: 17px; line-height: 1.25")}>{e.title}</span><span style={css("display: block; margin-top: 4px; font-size: 14.5px; color: #2D5A52")}>{e.text}</span></div></React.Fragment>))}
</div>
</div>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 32px")}>
<figure style={css("margin: 0")}><img src={IMG["d98dd333cf9051f18eeae15aa1df4be0"]} alt={V.t.photos.partenon} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #D6E9F2")}>{V.t.photos.partenon}</figcaption></figure>
<figure style={css("margin: 0")}><img src={IMG["701199071f4321312fad82e63328430d"]} alt={V.t.photos.cena} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #D6E9F2")}>{V.t.photos.cena}</figcaption></figure>
<figure style={css("margin: 0")}><img src={IMG["c98e18b2162e37e5ef51c729307743e0"]} alt={V.t.photos.ballet} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #D6E9F2")}>{V.t.photos.ballet}</figcaption></figure>
</div>
<p style={css("margin: 18px 0 0")}><span style={css("background: #F8C24B; color: #062420; font-weight: 700; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; padding: 3px 10px; border-radius: 999px")}>{V.t.exp.status}</span></p>
</div>
</section>

<section id="apoyo" style={css("background: #0F4D2C; color: #FFFFFF")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 80px 24px; display: flex; flex-wrap: wrap; gap: 44px")}>
<div style={css("flex: 1 1 360px; min-width: 0; display: flex; flex-direction: column; gap: 18px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(34px, 4vw, 50px); line-height: 1.1")}>{V.t.apoyo.q}</h2>
<p style={css("margin: 0; font-size: 22px; font-weight: 500; color: #E8F5EC")}>{V.t.apoyo.lead}</p>
<div style={css("display: flex; flex-direction: column; gap: 12px")}>
{(V.t.apoyo.does || []).map((d, __i) => (<React.Fragment key={__i}><div style={css("display: flex; gap: 12px; align-items: flex-start; font-size: 17px")}><span aria-hidden="true" style={css("width: 26px; height: 26px; border-radius: 50%; background: #F8C24B; color: #062420; display: flex; align-items: center; justify-content: center; font-weight: 700; flex: 0 0 auto; font-size: 15px")}>✓</span><span>{d}</span></div></React.Fragment>))}
</div>
<p style={css("margin: 6px 0 0; align-self: flex-start; background: #19A7A1; color: #062420; font-weight: 700; font-size: 17px; padding: 10px 18px; border-radius: 999px")}>{V.t.apoyo.promise}</p>
<a href={V.t.factsheetUrl} style={css("align-self: flex-start; color: #FFFFFF; font-weight: 600")}>{V.t.factsheet} (PDF) ↓</a>
</div>
<form onSubmit={V.submit} style={css("flex: 1 1 480px; min-width: 0; background: #FFFFFF; color: #062420; border-radius: 30px; padding: 30px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px 16px; align-content: start")}>
<h3 style={css("grid-column: 1 / -1; margin: 0 0 4px; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 28px; color: #0B6E99")}>{V.t.apoyo.form.title}</h3>
<label htmlFor="d-org" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.org}<input id="d-org" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-name" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.name}<input id="d-name" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-email" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.email}<input id="d-email" type="email" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-phone" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.phone}<input id="d-phone" type="tel" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-type" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.type}<select id="d-type" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px; background: #FFFFFF")}>{(V.t.apoyo.form.types || []).map((o, __i) => (<React.Fragment key={__i}><option>{o}</option></React.Fragment>))}</select></label>
<label htmlFor="d-origin" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.origin}<input id="d-origin" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-dates" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.dates}<input id="d-dates" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-att" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.attendees}<input id="d-att" type="number" min="1" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-rooms" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.rooms}<input id="d-rooms" type="number" min="0" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-nights" style={css("display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.nights}<input id="d-nights" type="number" min="0" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-space" style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.space}<input id="d-space" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-source" style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600")}>{V.t.apoyo.form.source}<input id="d-source" type="text" style={css("padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px")} /></label>
<label htmlFor="d-consent" style={css("grid-column: 1 / -1; display: flex; gap: 10px; align-items: flex-start; font-size: 14px")}><input id="d-consent" type="checkbox" style={css("width: 22px; height: 22px; margin: 0; flex: 0 0 auto")} />{V.t.apoyo.form.consent}</label>
<button type="submit" style={css("grid-column: 1 / -1; justify-self: start; background: #F8C24B; color: #062420; font-weight: 700; font-size: 18px; padding: 14px 34px; border: 0; border-radius: 999px; cursor: pointer")}>{V.t.apoyo.form.submit}</button>
{V.sent ? (<React.Fragment><p role="status" style={css("grid-column: 1 / -1; margin: 0; background: #E8F7F3; color: #0F4D2C; border-radius: 14px; padding: 12px 16px; font-weight: 600")}>{V.t.apoyo.form.sent}</p></React.Fragment>) : null}
</form>
</div>
</section>

<footer style={css("background: #062F45; color: #D6E9F2")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; gap: 10px 32px; font-size: 14px")}>
<span style={css("font-weight: 700; color: #FFFFFF; flex: 1 1 100%")}>{V.t.footer.official}</span>
<span>{V.t.footer.data}</span>
<span>{V.t.photos.credit}</span>
</div>
</footer>

</div></React.Fragment>);
  }
}


const SWITCH = [
  { id: 1, short: 'Opción 1', long: ' · Selva y mar' },
  { id: 2, short: 'Opción 2', long: ' · Postal tropical' }
];
const SWITCH_CSS = '.ixz-switch{position:fixed;left:12px;bottom:12px;z-index:50;display:flex;gap:4px;background:#fff;border-radius:999px;padding:4px;box-shadow:0 6px 20px rgba(0,0,0,.25);font-family:system-ui,sans-serif}' +
  '.ixz-switch button{border:0;border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer;font-weight:600;font-family:inherit;font-size:14px;background:transparent;color:#0A3D5C}' +
  '.ixz-switch button[aria-pressed="true"]{background:#0A3D5C;color:#fff}' +
  '@media (max-width:600px){.ixz-switch .long{display:none}.ixz-switch button{padding:8px 12px;font-size:13px}}';

function App() {
  const [opt, setOpt] = React.useState(() => (window.location.hash === '#opcion2' ? 2 : 1));
  const pick = (id) => {
    setOpt(id);
    try { history.replaceState(null, '', id === 2 ? '#opcion2' : '#opcion1'); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
  };
  return (
    <React.Fragment>
      {opt === 1 ? <OptionSelvaYMar /> : <OptionPostalTropical />}
      <style>{SWITCH_CSS}</style>
      <div className="ixz-switch" role="group" aria-label="Opción de diseño / Design option">
        {SWITCH.map((s) => (
          <button key={s.id} type="button" aria-pressed={opt === s.id ? 'true' : 'false'} onClick={() => pick(s.id)}>
            {s.short}<span className="long">{s.long}</span>
          </button>
        ))}
      </div>
    </React.Fragment>
  );
}

createRoot(document.getElementById('root')).render(<App />);
