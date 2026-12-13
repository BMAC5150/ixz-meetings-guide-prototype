// Guía para organizadores de reuniones · Ixtapa-Zihuatanejo · MVP prototype (React)
// DRAFT for OCV review. Design: Option 2 "Postal tropical", chosen 11 Dec 2026. Spanish and English.
// Every figure marked "Por confirmar" / "To confirm" is not yet verified.
// 11 Dec 2026: review changes A1, A6, B1–B5, B7–B9, C1–C3 and D1 (see the design review doc).
// 13 Dec 2026: BMAC copy changes: weekly-flights tile, new section headings, heading sizes, advisories in a pop-up.
// 12 Dec 2026: BMAC copy changes: new promise line, umbrella line removed from the hero, new "Why" titles,
// group sizes 10–60 / 100–300 / 300–1,000, itinerary button above "Pedir propuesta", Ixtapa–Zihuatanejo 7 km graphic removed.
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
  hero: 'images/aerial-hero.jpg',
  ballet: 'images/ballet.jpg',
  partenon: 'images/partenon.jpg',
  cas1: 'images/cas-dia1.jpg',
  cena: 'images/cena.jpg',
  brisas: 'images/brisas-sesion.jpg',
  cas2: 'images/cas-dia2.jpg',
  thompson: 'images/thompson.jpg',
  azul: 'images/azul-ixtapa.jpg'
};

const SIZE_OPTIONS = {
  es: ['Menos de 10', '10–60', '61–99', '100–300', '301–1,000', 'Más de 1,000'],
  en: ['Under 10', '10–60', '61–99', '100–300', '301–1,000', 'Over 1,000']
};
const MONTH_NAMES = {
  es: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
const YEARS = ['2027', '2028', '2029'];

var COPY = {
  es: {
    draft: 'PROTOTIPO DE MUESTRA para revisión de la OCV · No publicar · «Por confirmar» = dato aún sin verificar',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Guía oficial para reuniones',
    nav: [
      { id: 'inicio', label: 'Inicio' }, { id: 'grupo', label: 'Grupo y fechas' }, { id: 'llegar', label: 'Cómo llegar' },
      { id: 'sedes', label: 'Sedes' }, { id: 'experiencias', label: 'Experiencias' }, { id: 'apoyo', label: 'Apoyo' }
    ],
    navLabel: 'Secciones',
    menu: 'Menú',
    menuClose: 'Cerrar menú',
    cta: 'Cuéntanos de tu evento',
    ctaShort: 'Cotizar',
    langOther: 'EN',
    langOtherName: 'English',
    factsheet: 'Ficha técnica',
    factsheetUrl: 'fact-sheet/Ficha-tecnica-reuniones-Ixtapa-Zihuatanejo-ES.pdf',
    flag: 'Por confirmar',
    hero: {
      promiseA: 'Auténticamente mexicano.',
      promiseB: 'Exclusividad para tus eventos.'
    },
    why: {
      title: '¿Por qué Ixtapa-Zihuatanejo?',
      items: [
        { title: 'Fácil acceso por carretera y por aire', text: 'Por carretera, de 3.5 a 6 horas desde Michoacán y el Bajío. Por avión, vuelos directos desde la Ciudad de México y Guadalajara.', src: 'Tiempos de manejo y horarios publicados, invierno 2026–27', flagged: true },
        { title: 'Un viaje. Dos paraísos.', text: 'Ixtapa para la reunión: hoteles frente al mar y salones. Zihuatanejo para la recompensa: pueblo de pescadores y Pueblo Mágico desde 2023.', src: 'Pueblo Mágico: Sectur, 26 jun 2023', flagged: false },
        { title: 'De 10 a 1,000', text: 'Consejos desde 10 personas; de 100 a 300 es lo que mejor hacemos, y hasta 1,000 con nuestra ayuda. De junio a noviembre hay más espacio para grupos.', src: 'Guía de la OCV', flagged: false }
      ]
    },
    proofs: [
      { num: '1,790.75 m²', label: 'salón más grande · 2,400 en auditorio', src: 'Dato del recinto, 2026', flagged: false },
      { num: '≈ 6,800', label: 'habitaciones de hotel', src: 'Datatur, 2024', flagged: false },
      { num: '≈ 77', label: 'vuelos de llegada por semana en invierno · nacionales e internacionales', src: 'Directorio de rutas, dic 2026', flagged: true }
    ],
    recent: {
      title: 'Grupos recientes',
      items: [
        { name: 'PCMA Customer Advisory Summit', date: 'nov 2026', size: '[asistentes]' },
        { name: 'AFEET', date: 'sept 2026', size: '[asistentes]' },
        { name: 'Congreso de Guías de Turistas', date: '2026', size: '[asistentes]' }
      ],
      more: 'Lo que dicen los organizadores',
      status: 'Cifras y testimonios pendientes de autorización'
    },
    testi: {
      title: '¿Quiénes ya se reunieron aquí?',
      items: [
        { quote: '[Cita del organizador, con su permiso]', who: '[Nombre · organización]', event: 'AFEET · sept 2026' },
        { quote: '[Cita del organizador, con su permiso]', who: '[Nombre · organización]', event: 'Congreso de Guías · 2026' }
      ],
      status: 'Pendiente de autorización'
    },
    grupo: {
      q: '¿Funciona para mi grupo?',
      lead: 'México auténtico para ejecutivos, incentivos y eventos corporativos, y asociaciones.',
      ask: 'Pedir propuesta',
      itinBtn: 'Itinerario de muestra',
      sizes: [
        { range: '10–60', form: '10–60', title: 'Consejos y retiros', text: 'Hoteles boutique o sala privada.', tone: 'ok', itin: 'itineraries/Itinerario-muestra-consejo-Thompson-Zihuatanejo-ES.pdf', itinLabel: 'Itinerario de muestra: consejo de la CDMX en Thompson Zihuatanejo · PDF' },
        { range: '100–300', form: '100–300', title: 'Lo que mejor hacemos', text: 'Convenciones, incentivos y reuniones de empresa.', tone: 'best', itin: 'itineraries/Itinerario-muestra-incentivo-Calgary-Las-Brisas-Ixtapa-ES.pdf', itinLabel: 'Itinerario de muestra: incentivo desde Calgary en Las Brisas Ixtapa · PDF' },
        { range: '300–1,000', form: '301–1,000', title: 'Congresos y convenciones', text: 'Varios hoteles y el salón más grande.', tone: 'ok', itin: 'itineraries/Itinerario-muestra-congreso-medico-Azul-Ixtapa-ES.pdf', itinLabel: 'Itinerario de muestra: congreso médico en Azul Ixtapa · PDF' }
      ]
    },
    cuando: {
      q: '¿Cuándo hay espacio?',
      lead: 'De octubre a mayo es la mejor época por clima y espacio.',
      rain: 'Días con lluvia al mes',
      rainShort: 'días',
      months: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      bands: { book: 'Reserva ya', space: 'Espacio' },
      bandLegend: 'Reserva ya: diciembre a mayo · Espacio para grupos: junio a noviembre',
      groups: 'Más espacio para grupos: de junio a noviembre.',
      storm: 'Junio a octubre: plan bajo techo para todo evento al aire libre. Huracanes: 15 may–30 nov.',
      src: 'Promedio; de junio a octubre, punto medio del rango · Perfil climático · Disponibilidad: guía de la OCV'
    },
    llegar: {
      q: '¿Cómo llega mi gente?',
      lead: 'De 3.5 a 8 horas por carretera desde Michoacán, el Bajío, Guadalajara y la Ciudad de México.',
      leadSrc: 'Tiempos de manejo, no de autobús',
      roadTitle: 'Por carretera',
      roads: [
        { city: 'Morelia', time: '3.5–4 h', hours: 3.75 }, { city: 'León', time: '5–5.5 h', hours: 5.25 },
        { city: 'Querétaro', time: '6 h', hours: 6 }, { city: 'Guadalajara', time: '≈ 6 h', hours: 6 },
        { city: 'CDMX', time: '7–8 h', hours: 7.5 }
      ],
      coach: 'Tiempos de manejo. Los de autobús se confirman con cada operador · rutas, operadores para grupos y contactos 24 h',
      airTitle: 'Por avión',
      airs: [
        { city: 'CDMX', time: '50–60 min', hours: 0.92, note: 'Varias aerolíneas · todo el año' },
        { city: 'Guadalajara', time: '≈ 1 h', hours: 1, note: 'Volaris · 4 por semana' },
        { city: 'Los Ángeles', time: '≈ 3 h 45 min', hours: 3.75, note: 'Alaska · 6 por semana' },
        { city: 'Dallas', time: '≈ 3 h', hours: 3, note: 'American · 6 por semana' },
        { city: 'Houston', time: '≈ 2 h 45 min', hours: 2.75, note: 'United · 4 por semana' },
        { city: 'Calgary', time: '≈ 5 h 25 min', hours: 5.42, note: 'WestJet · 4 por semana' }
      ],
      airNote: 'Vuelos sin escalas. Frecuencias de invierno 2026–27; las rutas internacionales son de temporada. Por confirmar con OMA y aerolíneas.',
      modeLabel: 'Ver tiempos de viaje'
    },
    aviso: {
      title: '¿Vienes de Estados Unidos o Canadá?',
      lead: 'Lo que dicen los avisos de viaje oficiales, revisados el 10 de diciembre de 2026.',
      open: 'Leer los avisos',
      close: 'Cerrar',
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
      q: '¿Qué opciones de sede tenemos?',
      lead: 'Sedes para todo tipo de grupos y tamaños.',
      note: 'Datos publicados por cada recinto, sin inspección. Capacidades máximas. «—» = el recinto no lo publica.',
      figs: ['habitaciones', 'm², salón cerrado más grande', 'máx. en auditorio', 'máx. en banquete'],
      tableBtn: 'Ver salones',
      tableCols: ['Espacio', 'm²', 'Capacidad máxima'],
      venues: [
        { img: IMG.azul, imgAlt: 'Azul Ixtapa: torre del hotel frente a la alberca', name: 'Azul Ixtapa', zone: 'Ixtapa', f: ['≈ 723', '1,790.75', '2,400', '1,300'], roomsFlag: true, line: 'Dos hoteles y su centro de convenciones.',
          rooms: [['Centro de Convenciones, completo', '1,790.75', '2,400 auditorio · 1,300 banquete · 1,900 coctel'], ['Salón Zeus', '735.15', '836 auditorio · 600 banquete'], ['Seis salones (Tritón a Cronos), cada uno', '177.62', '180 auditorio · 130 banquete'], ['Gran Salón Ixtapa, completo', '500', '650 auditorio · 360 banquete'], ['Forum (al aire libre)', '—', '750 banquete · 800 coctel'], ['Campo de fútbol (al aire libre)', '—', '1,800 banquete · 2,500 coctel']],
          sheet: 'sheets/Muestra-ficha-de-sede-Azul-Ixtapa-ES.pdf' },
        { img: IMG.partenon, imgAlt: 'El Partenón de Zihuatanejo: foro con gradas', name: 'El Partenón', zone: 'Zihuatanejo', f: ['—', '—', '500', '—'], line: 'Foro municipal al aire libre, sin hospedaje.',
          rooms: [['Foro con gradas (al aire libre)', '—', '500 personas (aforo publicado)']] },
        { img: IMG.brisas, imgAlt: 'Las Brisas Ixtapa: sesión en un salón del hotel', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', f: ['416', '936', '1,100', '800'], line: 'Patio Los Espejos al aire libre: hasta 750.',
          rooms: [['Salón Vistahermosa', '936', '1,100 auditorio · 800 banquete'], ['Salón Mirador I', '324', '360 auditorio · 270 banquete'], ['Patio Solarium (al aire libre)', '305', '400'], ['Patio Los Espejos (al aire libre)', '1,327', '750']] },
        { img: IMG.thompson, imgAlt: 'Thompson Zihuatanejo: alberca y edificio frente a Playa La Ropa', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', f: ['≈ 56', '—', '—', '—'], roomsFlag: true, line: 'Sala de consejo para 12 y hasta 300 en la playa.',
          rooms: [['The Boardroom', '23', '12 (sala de consejo)'], ['Main Meeting Room (palapa, al aire libre)', '68', '50'], ['Restaurante Ceniza', '148', '54–70'], ['Restaurante HAO', '520', '200'], ['Ceniza Beach (playa)', '650', '300']] }
      ],
      plan: 'Ficha de sede y plano · próximamente',
      sheetLabel: 'Ficha de sede y plano · PDF (muestra)',
      more: 'Más sedes conforme cada hotel entregue su ficha.'
    },
    exp: {
      q: 'Experiencias auténticamente mexicanas que inspiran',
      meetTitle: 'Para tus reuniones',
      incTitle: 'Para tus incentivos',
      meeting: [
        { title: 'Plenaria en El Partenón', text: 'Foro al aire libre, hasta 500.' },
        { title: 'Recepción en Capricho del Rey', text: 'Cena o coctel del grupo.', sheet: 'sheets/Muestra-ficha-de-experiencia-Capricho-del-Rey-ES.pdf', sheetLabel: 'Ficha operativa · PDF (muestra)' },
        { title: 'Consejo en Zihuatanejo', text: 'Hotel boutique, sala privada.' },
        { title: 'Comidas de trabajo', text: 'Tiritas, pescado a la talla, pozole.' },
        { title: 'Integración con propósito', text: 'Reforestación de manglar.' }
      ],
      incentive: [
        { title: 'Gala frente al mar', text: 'Premiación con la bahía de fondo.' },
        { title: 'Día privado en Isla Ixtapa', text: 'Lanchas, playa y enramada solo para el grupo.', sheet: 'sheets/Muestra-ficha-de-experiencia-Isla-Ixtapa-ES.pdf', sheetLabel: 'Ficha operativa · PDF (muestra)' },
        { title: 'Mezcal Cupreata', text: 'Cata del mezcal de Guerrero.' },
        { title: 'Golf para ganadores', text: 'Palma Real o Marina Ixtapa.' }
      ],
      status: 'Fichas operativas en preparación'
    },
    apoyo: {
      q: '¿A quién contactamos?',
      lead: 'Una sola persona, de la primera llamada a la propuesta.',
      does: ['Tu solicitud llega a todos los hoteles que cumplen con tu tamaño y fechas.', 'Coordinamos tu visita de inspección.', 'Te conectamos con DMC y organizadores locales.'],
      promise: 'Acuse en 1 día hábil · propuesta en 3',
      contact: {
        title: 'Tu contacto', name: '[Nombre del responsable]', role: '[Cargo] · OCV Ixtapa-Zihuatanejo',
        wa: 'Escribir por WhatsApp', email: '[correo]', phone: 'WhatsApp [número por confirmar]',
        promise: 'Respuesta en un día hábil'
      },
      waText: 'Hola, quiero cotizar un evento en Ixtapa-Zihuatanejo para ___ personas en ___ (mes).',
      waFab: 'WhatsApp',
      faq: {
        title: 'Preguntas de organizadores',
        items: [
          { q: '¿Cuál es el salón más grande del destino?', a: 'El Centro de Convenciones de Azul Ixtapa: 1,790.75 m², hasta 2,400 personas en auditorio y 1,300 en banquete.', src: 'Dato del recinto, 2026' },
          { q: '¿Cuántas habitaciones de hotel hay?', a: 'Cerca de 6,800 en los hoteles que reportan a Datatur.', src: 'Datatur, 2024' },
          { q: '¿Cuánto se tarda en llegar por carretera?', a: 'Desde Morelia, de 3.5 a 4 horas; desde León, de 5 a 5.5; desde Querétaro y Guadalajara, unas 6; desde la Ciudad de México, de 7 a 8. Son tiempos de manejo: los de autobús se confirman con cada operador.', src: 'Tiempos de manejo' },
          { q: '¿Hay vuelos directos?', a: 'Sí, desde la Ciudad de México y Guadalajara, y de temporada desde Los Ángeles, Dallas, Houston y Calgary, sobre todo de noviembre a abril.', src: 'Horarios publicados, invierno 2026–27', flagged: true },
          { q: '¿Qué diferencia hay entre Ixtapa y Zihuatanejo?', a: 'Ixtapa es la zona hotelera planeada: hoteles frente al mar, salones, golf y marina. Zihuatanejo es el pueblo de pescadores, Pueblo Mágico desde 2023: el Paseo del Pescador, el mercado y la bahía.', src: 'Pueblo Mágico: Sectur, 26 jun 2023' },
          { q: '¿Cuándo llueve?', a: 'Casi nada de noviembre a mayo. De junio a octubre llueve de 7 a 18 días al mes, sobre todo por la tarde; septiembre es el mes más lluvioso. La temporada de huracanes va del 15 de mayo al 30 de noviembre.', src: 'Perfil climático' },
          { q: '¿Cuándo hay más espacio para grupos?', a: 'De junio a noviembre. De diciembre a mayo conviene reservar con anticipación.', src: 'Guía de la OCV' },
          { q: '¿Necesito un plan bajo techo?', a: 'Sí: de junio a octubre, para todo evento al aire libre.', src: 'Perfil climático' },
          { q: '¿Qué dicen los avisos de viaje de Estados Unidos y Canadá?', a: 'Canadá exceptúa Ixtapa y Zihuatanejo cuando se llega por avión; Estados Unidos mantiene todo Guerrero en nivel 4. Enlaces y fechas en', linkText: '«¿Vienes de Estados Unidos o Canadá?»', src: 'Revisados el 10 dic 2026', link: '#eeuu-canada' },
          { q: '¿A quién le llega mi solicitud y cuándo me responden?', a: 'A todos los hoteles que cumplen con tu tamaño y fechas, sin preferencias. Acuse en un día hábil y propuesta en tres.', src: 'Regla de la OCV' }
        ]
      },
      form: {
        title: 'Cuéntanos de tu evento',
        required: '* Obligatorio',
        org: 'Organización', name: 'Nombre y cargo', email: 'Correo', phone: 'WhatsApp',
        type: 'Tipo de evento', typePick: 'Elige una opción', types: ['Corporativo', 'Incentivo', 'Asociación o congreso', 'Gobierno', 'Otro'],
        other: '¿Qué tipo de evento?',
        origin: 'Ciudad y estado de origen',
        size: 'Tamaño del grupo', sizePick: 'Elige un rango',
        attendees: 'Asistentes (número aproximado)',
        month: 'Mes', monthPick: 'Mes', year: 'Año', yearPick: 'Año', flexible: 'Mis fechas son flexibles',
        rooms: 'Habitaciones (noche pico)', nights: 'Noches', space: 'Salones que necesitas', source: '¿Cómo supiste de nosotros?',
        honeypot: 'No llenes este campo',
        consent: 'Acepto que la OCV comparta mi solicitud con hoteles y DMC participantes.',
        privacy: 'Aviso de privacidad: por publicar',
        submit: 'Enviar',
        sentTitle: 'Gracias, recibimos tu solicitud.',
        sent: 'Prototipo: en el sitio real, tu solicitud entra al registro de la OCV y te llega una copia por correo. Tu contacto te escribe en un día hábil y la propuesta llega en tres.'
      }
    },
    photos: {
      hero: 'La costa de Ixtapa: mar, selva y sierra',
      cas1: 'PCMA Customer Advisory Summit · Las Brisas Ixtapa · 18 nov 2026',
      cas2: 'PCMA Customer Advisory Summit · Auditorio de Zihuatanejo · 19 nov 2026',
      partenon: 'El Partenón al atardecer',
      cena: 'Cena del grupo',
      ballet: 'Ballet folclórico durante la cena',
      credit: 'Fotos: PCMA CAS, nov 2026, y hoteles · permiso de uso y crédito por confirmar'
    },
    footer: { official: 'Sitio oficial de la OCV Ixtapa-Zihuatanejo · [URL oficial por confirmar]', contact: 'Tu contacto: [Nombre del responsable] · WhatsApp [número] · [correo]', data: 'Datos verificados al 19 nov 2026 · Fuentes' }
  },
  en: {
    draft: 'SAMPLE PROTOTYPE for OCV review · Do not publish · "To confirm" = not yet verified',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Official meetings guide',
    nav: [
      { id: 'inicio', label: 'Home' }, { id: 'grupo', label: 'Group and dates' }, { id: 'llegar', label: 'Getting here' },
      { id: 'sedes', label: 'Venues' }, { id: 'experiencias', label: 'Experiences' }, { id: 'apoyo', label: 'Support' }
    ],
    navLabel: 'Sections',
    menu: 'Menu',
    menuClose: 'Close menu',
    cta: 'Tell us about your event',
    ctaShort: 'Enquire',
    langOther: 'ES',
    langOtherName: 'Español',
    factsheet: 'Fact sheet',
    factsheetUrl: 'fact-sheet/Meetings-fact-sheet-Ixtapa-Zihuatanejo-EN.pdf',
    flag: 'To confirm',
    hero: {
      promiseA: 'Authentically Mexican.',
      promiseB: 'Exclusivity for your events.'
    },
    why: {
      title: 'Why Ixtapa-Zihuatanejo?',
      items: [
        { title: 'Easy access by road and air', text: 'By road, 3.5 to 6 hours from Michoacán and the Bajío. By air, nonstop flights from Mexico City and Guadalajara.', src: 'Drive times and published schedules, winter 2026–27', flagged: true },
        { title: 'One trip. Two paradises.', text: 'Ixtapa for the meeting: beachfront hotels and meeting rooms. Zihuatanejo for the reward: a fishing town and a Pueblo Mágico since 2023.', src: 'Pueblo Mágico: Sectur, 26 Jun 2023', flagged: false },
        { title: 'From 10 to 1,000', text: 'Boards from 10 people; 100 to 300 is what we do best, and up to 1,000 with our help. June to November has the most space for groups.', src: 'OCV guidance', flagged: false }
      ]
    },
    proofs: [
      { num: '1,790.75 m²', label: 'largest hall · 2,400 theatre-style', src: 'Venue-reported, 2026', flagged: false },
      { num: '≈ 6,800', label: 'hotel rooms', src: 'Datatur, 2024', flagged: false },
      { num: '≈ 77', label: 'arriving flights a week in winter · domestic and international', src: 'Route directory, Dec 2026', flagged: true }
    ],
    recent: {
      title: 'Recent groups',
      items: [
        { name: 'PCMA Customer Advisory Summit', date: 'Nov 2026', size: '[attendees]' },
        { name: 'AFEET', date: 'Sept 2026', size: '[attendees]' },
        { name: 'Tour Guides Congress', date: '2026', size: '[attendees]' }
      ],
      more: 'What organisers say',
      status: 'Numbers and testimonials awaiting approval'
    },
    testi: {
      title: 'Who has already met here?',
      items: [
        { quote: '[Organiser’s quote, with permission]', who: '[Name · organisation]', event: 'AFEET · Sept 2026' },
        { quote: '[Organiser’s quote, with permission]', who: '[Name · organisation]', event: 'Tour Guides Congress · 2026' }
      ],
      status: 'Awaiting approval'
    },
    grupo: {
      q: 'Is it right for my group?',
      lead: 'Authentic Mexico for executives, corporate incentives and events, and associations.',
      ask: 'Request a proposal',
      itinBtn: 'Sample itinerary',
      sizes: [
        { range: '10–60', form: '10–60', title: 'Boards and retreats', text: 'Boutique hotels or a private room.', tone: 'ok', itin: 'itineraries/Sample-itinerary-board-retreat-Thompson-Zihuatanejo-EN.pdf', itinLabel: 'Sample itinerary: Mexico City board at Thompson Zihuatanejo · PDF' },
        { range: '100–300', form: '100–300', title: 'What we do best', text: 'Conferences, incentives and company meetings.', tone: 'best', itin: 'itineraries/Sample-itinerary-incentive-Calgary-Las-Brisas-Ixtapa-EN.pdf', itinLabel: 'Sample itinerary: Calgary incentive at Las Brisas Ixtapa · PDF' },
        { range: '300–1,000', form: '301–1,000', title: 'Congresses and conventions', text: 'Several hotels and the largest hall.', tone: 'ok', itin: 'itineraries/Sample-itinerary-medical-congress-Azul-Ixtapa-EN.pdf', itinLabel: 'Sample itinerary: medical congress at Azul Ixtapa · PDF' }
      ]
    },
    cuando: {
      q: 'When can I find space?',
      lead: 'October to May is the best time for weather and space.',
      rain: 'Days of rain per month',
      rainShort: 'days',
      months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
      bands: { book: 'Book Now', space: 'Space' },
      bandLegend: 'Book Now: December to May · Space for groups: June to November',
      groups: 'Most space for groups: June through November.',
      storm: 'June to October: an indoor plan for every outdoor event. Hurricanes: 15 May–30 Nov.',
      src: 'Average; June to October, midpoint of the range · Weather profile · Availability: OCV guidance'
    },
    llegar: {
      q: 'How do my people get here?',
      lead: '3.5 to 8 hours by road from Michoacán, the Bajío, Guadalajara and Mexico City.',
      leadSrc: 'Drive times, not coach times',
      roadTitle: 'By road',
      roads: [
        { city: 'Morelia', time: '3.5–4 h', hours: 3.75 }, { city: 'León', time: '5–5.5 h', hours: 5.25 },
        { city: 'Querétaro', time: '6 h', hours: 6 }, { city: 'Guadalajara', time: '≈ 6 h', hours: 6 },
        { city: 'Mexico City', time: '7–8 h', hours: 7.5 }
      ],
      coach: 'Drive times. Coach times are confirmed with each operator · group routes, operators and 24-hour contacts',
      airTitle: 'By air',
      airs: [
        { city: 'Mexico City', time: '50–60 min', hours: 0.92, note: 'Several airlines · year-round' },
        { city: 'Guadalajara', time: '≈ 1 h', hours: 1, note: 'Volaris · 4 a week' },
        { city: 'Los Angeles', time: '≈ 3 h 45 min', hours: 3.75, note: 'Alaska · 6 a week' },
        { city: 'Dallas', time: '≈ 3 h', hours: 3, note: 'American · 6 a week' },
        { city: 'Houston', time: '≈ 2 h 45 min', hours: 2.75, note: 'United · 4 a week' },
        { city: 'Calgary', time: '≈ 5 h 25 min', hours: 5.42, note: 'WestJet · 4 a week' }
      ],
      airNote: 'Nonstop flights. Winter 2026–27 frequencies; international routes are seasonal. To confirm with OMA and airlines.',
      modeLabel: 'Show travel times'
    },
    aviso: {
      title: 'Planning from the U.S. or Canada?',
      lead: 'What the official travel advisories say, checked 10 December 2026.',
      open: 'Read the advisories',
      close: 'Close',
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
      q: 'What are our meeting venue options?',
      lead: 'Venues for all groups, all sizes.',
      note: 'Figures published by each venue, not inspected. Maximum capacities. "—" = not published by the venue.',
      figs: ['guest rooms', 'm², largest indoor room', 'max theatre-style', 'max banquet'],
      tableBtn: 'See the rooms',
      tableCols: ['Space', 'm²', 'Maximum capacity'],
      venues: [
        { img: IMG.azul, imgAlt: 'Azul Ixtapa: hotel tower above the pool', name: 'Azul Ixtapa', zone: 'Ixtapa', f: ['≈ 723', '1,790.75', '2,400', '1,300'], roomsFlag: true, line: 'Two hotels and their convention center.',
          rooms: [['Convention Center, full', '1,790.75', '2,400 theatre · 1,300 banquet · 1,900 reception'], ['Zeus room', '735.15', '836 theatre · 600 banquet'], ['Six rooms (Tritón to Cronos), each', '177.62', '180 theatre · 130 banquet'], ['Gran Salón Ixtapa, full', '500', '650 theatre · 360 banquet'], ['Forum (open-air)', '—', '750 banquet · 800 reception'], ['Football field (open-air)', '—', '1,800 banquet · 2,500 reception']],
          sheet: 'sheets/Sample-venue-sheet-Azul-Ixtapa-EN.pdf' },
        { img: IMG.partenon, imgAlt: 'El Partenón in Zihuatanejo: forum with tiered seating', name: 'El Partenón', zone: 'Zihuatanejo', f: ['—', '—', '500', '—'], line: 'Open-air municipal forum, no guest rooms.',
          rooms: [['Forum with tiered seating (open-air)', '—', '500 people (published capacity)']] },
        { img: IMG.brisas, imgAlt: 'Las Brisas Ixtapa: a session in a hotel meeting room', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', f: ['416', '936', '1,100', '800'], line: 'Patio Los Espejos, open-air: up to 750.',
          rooms: [['Vistahermosa room', '936', '1,100 theatre · 800 banquet'], ['Mirador I room', '324', '360 theatre · 270 banquet'], ['Patio Solarium (open-air)', '305', '400'], ['Patio Los Espejos (open-air)', '1,327', '750']] },
        { img: IMG.thompson, imgAlt: 'Thompson Zihuatanejo: pool and building above Playa La Ropa', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', f: ['≈ 56', '—', '—', '—'], roomsFlag: true, line: 'A boardroom for 12 and up to 300 on the beach.',
          rooms: [['The Boardroom', '23', '12 (boardroom)'], ['Main Meeting Room (palapa, open-air)', '68', '50'], ['Ceniza Restaurant', '148', '54–70'], ['HAO Restaurant', '520', '200'], ['Ceniza Beach', '650', '300']] }
      ],
      plan: 'Venue sheet and floor plan · coming',
      sheetLabel: 'Venue sheet and floor plan · PDF (sample)',
      more: 'More venues as each hotel returns its sheet.'
    },
    exp: {
      q: 'Authentic Mexican experiences that inspire',
      meetTitle: 'For your meetings',
      incTitle: 'For your incentives',
      meeting: [
        { title: 'Plenary at El Partenón', text: 'Open-air forum, up to 500.' },
        { title: 'Reception at Capricho del Rey', text: 'Group dinner or cocktail.', sheet: 'sheets/Sample-experience-profile-Capricho-del-Rey-EN.pdf', sheetLabel: 'Operating sheet · PDF (sample)' },
        { title: 'Board in Zihuatanejo', text: 'Boutique hotel, private room.' },
        { title: 'Working meals', text: 'Tiritas, pescado a la talla, pozole.' },
        { title: 'Team building with purpose', text: 'Mangrove reforestation.' }
      ],
      incentive: [
        { title: 'Gala by the sea', text: 'Awards night with the bay behind.' },
        { title: 'Private day on Isla Ixtapa', text: 'Boats, beach and enramada for the group alone.', sheet: 'sheets/Sample-experience-profile-Isla-Ixtapa-EN.pdf', sheetLabel: 'Operating sheet · PDF (sample)' },
        { title: 'Cupreata mezcal', text: 'A tasting of Guerrero’s mezcal.' },
        { title: 'Golf for top performers', text: 'Palma Real or Marina Ixtapa.' }
      ],
      status: 'Operating sheets in progress'
    },
    apoyo: {
      q: 'Who can we contact?',
      lead: 'One person, from first call to proposal.',
      does: ['Your request reaches every hotel that fits your size and dates.', 'We arrange your site inspection.', 'We connect you with local DMCs and organisers.'],
      promise: 'Acknowledged in 1 working day · proposal in 3',
      contact: {
        title: 'Your contact', name: '[Name of the lead]', role: '[Title] · Ixtapa-Zihuatanejo OCV',
        wa: 'Message on WhatsApp', email: '[email]', phone: 'WhatsApp [number to confirm]',
        promise: 'Reply within one working day'
      },
      waText: 'Hi, I would like a proposal for an event in Ixtapa-Zihuatanejo for ___ people in ___ (month).',
      waFab: 'WhatsApp',
      faq: {
        title: 'Planner questions',
        items: [
          { q: 'What is the largest meeting room?', a: 'The Azul Ixtapa Convention Center: 1,790.75 m², up to 2,400 theatre-style and 1,300 banquet.', src: 'Venue-reported, 2026' },
          { q: 'How many hotel rooms are there?', a: 'About 6,800 in the hotels that report to Datatur.', src: 'Datatur, 2024' },
          { q: 'How long is the drive?', a: 'From Morelia, 3.5 to 4 hours; from León, 5 to 5.5; from Querétaro and Guadalajara, about 6; from Mexico City, 7 to 8. These are drive times: coach times are confirmed with each operator.', src: 'Drive times' },
          { q: 'Are there nonstop flights?', a: 'Yes, from Mexico City and Guadalajara, and seasonally from Los Angeles, Dallas, Houston and Calgary, mainly November to April.', src: 'Published schedules, winter 2026–27', flagged: true },
          { q: 'How do Ixtapa and Zihuatanejo differ?', a: 'Ixtapa is the planned resort zone: beachfront hotels, meeting rooms, golf and a marina. Zihuatanejo is the fishing town, a Pueblo Mágico since 2023: the Paseo del Pescador, the market and the bay.', src: 'Pueblo Mágico: Sectur, 26 Jun 2023' },
          { q: 'When does it rain?', a: 'Hardly at all from November to May. From June to October there are 7 to 18 days of rain a month, mostly in the afternoon; September is the wettest. Hurricane season runs from 15 May to 30 November.', src: 'Weather profile' },
          { q: 'When is there most space for groups?', a: 'June to November. From December to May, book early.', src: 'OCV guidance' },
          { q: 'Do I need an indoor backup?', a: 'Yes: from June to October, for every outdoor event.', src: 'Weather profile' },
          { q: 'What do the U.S. and Canadian advisories say?', a: 'Canada excepts Ixtapa and Zihuatanejo when reached by air; the United States keeps all of Guerrero at Level 4. Links and dates under', linkText: '"Planning from the U.S. or Canada?"', src: 'Checked 10 Dec 2026', link: '#eeuu-canada' },
          { q: 'Who receives my request, and when will I hear back?', a: 'Every hotel that fits your size and dates, with no favourites. Acknowledgement within one working day, proposal within three.', src: 'OCV rule' }
        ]
      },
      form: {
        title: 'Tell us about your event',
        required: '* Required',
        org: 'Organisation', name: 'Name and title', email: 'Email', phone: 'WhatsApp',
        type: 'Type of event', typePick: 'Choose one', types: ['Corporate', 'Incentive', 'Association or congress', 'Government', 'Other'],
        other: 'What type of event?',
        origin: 'City and state of origin',
        size: 'Group size', sizePick: 'Choose a range',
        attendees: 'Attendees (approximate number)',
        month: 'Month', monthPick: 'Month', year: 'Year', yearPick: 'Year', flexible: 'My dates are flexible',
        rooms: 'Rooms (peak night)', nights: 'Nights', space: 'Meeting space needed', source: 'How did you hear about us?',
        honeypot: 'Leave this field empty',
        consent: 'I agree that the OCV may share my request with participating hotels and DMCs.',
        privacy: 'Privacy notice: to be published',
        submit: 'Send',
        sentTitle: 'Thank you, we have your request.',
        sent: 'Prototype: on the live site, your request goes into the OCV’s log and you receive a copy by email. Your contact writes within one working day and the proposal follows within three.'
      }
    },
    photos: {
      hero: 'The Ixtapa coast: sea, jungle and sierra',
      cas1: 'PCMA Customer Advisory Summit · Las Brisas Ixtapa · 18 Nov 2026',
      cas2: 'PCMA Customer Advisory Summit · Zihuatanejo Auditorium · 19 Nov 2026',
      partenon: 'El Partenón at sunset',
      cena: 'Group dinner',
      ballet: 'Folk ballet during dinner',
      credit: 'Photos: PCMA CAS, Nov 2026, and hotels · usage permission and credit to confirm'
    },
    footer: { official: 'Official site of the Ixtapa-Zihuatanejo OCV · [official URL to confirm]', contact: 'Your contact: [Name of the lead] · WhatsApp [number] · [email]', data: 'Figures verified as of 19 Nov 2026 · Sources' }
  }
};
var RAIN = [1, 0, 0, 0, 2, 13, 12, 14, 17, 8, 2, 1];
var BAND = ['book', 'book', 'book', 'book', 'book', 'space', 'space', 'space', 'space', 'space', 'space', 'book'];

// Responsive rules. Inline styles cannot hold media queries, so the parts that change on phones use classes.
const SHEET = `
a{color:#0B6E99}a:hover{color:#0F4D2C}
html{scroll-behavior:smooth;scroll-padding-top:84px}
input,select,textarea,button{font:inherit}
input:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #F8C24B;outline-offset:2px}
.flag{display:inline-block;color:#8A4B00;font-weight:700;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.flag::before{content:"\\25B2\\00A0";font-size:9px}
.on-dark .flag{color:#F8C24B}
.on-dark .form .flag{color:#8A4B00}
.hdr{position:sticky;top:0;z-index:20;background:#E8F7F3;border-bottom:2px solid #BFE6DE}
.hdr-in{max-width:1240px;margin:0 auto;padding:12px 24px;display:flex;align-items:center;gap:10px 26px;line-height:1.2}
.brand{text-decoration:none;color:#0F4D2C;display:flex;align-items:center;gap:10px;flex:0 0 auto;line-height:1.1}
.brand-top{font-family:'Jost',sans-serif;font-weight:500;font-size:20px;line-height:1.1}
.brand-sub{display:block;font-size:12px;font-weight:600;color:#2D5A52}
.nav-d{display:flex;flex-wrap:wrap;gap:0 18px;flex:1 1 auto}
.nav-d a{color:#062420;text-decoration:none;font-weight:600;font-size:16px;padding:10px 0}
.tools{display:flex;align-items:center;gap:10px;margin-left:auto}
.lang-pair{display:flex;background:#fff;border:2px solid #0B6E99;border-radius:999px;padding:2px}
.lang-pair button{border:0;border-radius:999px;font-weight:700;padding:9px 13px;min-width:44px;cursor:pointer;background:transparent;color:#0B6E99}
.lang-pair button[aria-pressed="true"]{background:#0B6E99;color:#fff}
.lang-one,.menu-btn{display:none}
.cta{background:#0B6E99;color:#fff !important;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px;white-space:nowrap}
.cta-short{display:none}
.nav-m{display:none}
@media (max-width:1100px){
 .nav-d{display:none}
 .lang-pair{display:none}
 .hdr-in{padding:8px 12px;gap:8px}
 .brand{gap:8px}
 .brand svg{width:30px;height:30px}
 .brand-top{font-size:15px}
 .brand-top .br{display:block}
 .brand-sub{display:none}
 .tools{gap:6px}
 .lang-one{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;border:2px solid #0B6E99;border-radius:12px;background:#fff;color:#0B6E99;font-weight:700;cursor:pointer;padding:0 8px}
 .menu-btn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:12px;background:#0F4D2C;color:#fff;cursor:pointer}
 .cta{padding:10px 14px;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}
 .cta-long{display:none}
 .cta-short{display:inline}
 .nav-m.open{display:block;position:absolute;left:0;right:0;top:100%;background:#E8F7F3;border-bottom:2px solid #BFE6DE;box-shadow:0 12px 24px rgba(6,36,32,.12)}
 .nav-m a{display:block;padding:14px 20px;color:#062420;text-decoration:none;font-weight:600;border-top:1px solid #CFEFEA}
}
@media (min-width:1101px) and (max-width:1240px){.nav-d{gap:0 14px}.nav-d a{font-size:15px}.cta{padding:12px 16px}}
.aviso-open{margin-top:14px;background:none;border:0;padding:0;font:inherit;font-size:17px;font-weight:700;color:#0A5277;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.aviso-open:hover{color:#0B6E99}
.aviso-dialog{width:min(760px,calc(100vw - 32px));max-height:calc(100vh - 48px);padding:0;border:2px solid #BFE6DE;border-radius:24px;background:#F5FCFA;color:#062420}
.aviso-dialog::backdrop{background:rgba(6,36,32,0.55)}
.aviso-body{padding:26px 24px}
.aviso-x{flex:0 0 auto;width:40px;height:40px;border:2px solid #0A5277;border-radius:12px;background:#FFFFFF;color:#0A5277;font-size:24px;line-height:1;cursor:pointer}
.aviso-close{margin-top:20px;background:#0B6E99;color:#FFFFFF;border:0;border-radius:12px;padding:10px 22px;font:inherit;font-size:15.5px;font-weight:700;cursor:pointer}
body:has(.aviso-dialog[open]){overflow:hidden}
.recent{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0;border-top:2px solid #BFE6DE;border-bottom:2px solid #BFE6DE}
.recent li{list-style:none;padding:16px 18px 16px 0}
.cal-list{display:none}
.cal-band{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0;margin-top:10px}
.cal-band span{display:flex;align-items:center;justify-content:center;height:30px;font-size:12.5px;font-weight:700;color:#fff;white-space:nowrap;overflow:visible}
@media (max-width:640px){.cal-chart{display:none}.cal-list{display:block}}
.cal-list li{list-style:none;display:grid;grid-template-columns:92px 1fr auto;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #E1F1EE;font-size:15.5px}
.trip{display:grid;grid-template-columns:minmax(120px,190px) 1fr minmax(110px,auto);align-items:center;gap:6px 18px;padding:12px 0;border-bottom:1px solid #D6EEE9}
.trip-bar{height:12px;border-radius:999px;background:#E1F1EE;overflow:hidden}
.trip-bar i{display:block;height:100%;border-radius:999px;background:#0B6E99}
.trip-time{font-weight:800;font-size:22px;color:#0A5277;text-align:right;white-space:nowrap}
@media (max-width:640px){.trip{grid-template-columns:1fr auto}.trip-bar{grid-column:1 / -1;grid-row:2}.trip-time{font-size:19px}}
.venue-fig{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px}
.venue details summary{cursor:pointer;font-weight:700;color:#0B6E99;font-size:14.5px;padding:6px 0;min-height:32px}
.venue table{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:6px}
.venue th{text-align:left;font-weight:700;color:#2D5A52;border-bottom:2px solid #BFE6DE;padding:6px 6px 6px 0}
.venue td{border-bottom:1px solid #E1F1EE;padding:6px 6px 6px 0;vertical-align:top}
.venue td.n{text-align:right;white-space:nowrap}
.faq{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:0 36px}
.faq div{padding:16px 0;border-top:1px solid #2F6E4C}
.faq h4{margin:0;font-size:17.5px;font-weight:700;color:#FFFFFF}
.faq p{margin:6px 0 0;font-size:16px;color:#E8F5EC}
.faq small{display:block;margin-top:6px;font-size:12.5px;color:#BFE6CF}
.req{color:#B3261E;font-weight:700}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.wa-fab{display:none}
@media (max-width:1100px){.wa-fab{display:inline-flex;position:fixed;right:14px;bottom:14px;z-index:30;align-items:center;gap:8px;background:#1E7A46;color:#fff !important;text-decoration:none;font-weight:700;padding:12px 16px;border-radius:999px;box-shadow:0 8px 22px rgba(0,0,0,.28)}}
summary{list-style:none}summary::-webkit-details-marker{display:none}
.faq summary{cursor:default}
.strip figure{margin:0}
@media (max-width:640px){
 .sec{padding-top:48px !important;padding-bottom:48px !important}
 .hero-in{min-height:500px !important;padding-top:64px !important;padding-bottom:90px !important}
 .proof{display:grid !important;grid-template-columns:auto 1fr;gap:0 14px !important;padding:14px 16px !important;align-items:center}
 .proof .pn{grid-row:1 / span 2;font-size:28px !important}
 .proof .pl{font-size:15.5px !important;line-height:1.3}
 .size-card{display:grid !important;grid-template-columns:88px 1fr;text-align:left !important;align-items:start !important;gap:4px 16px !important}
 .size-card > *{grid-column:2;justify-self:start}
 .size-card .size-badge{grid-column:1;grid-row:1 / span 4;width:88px !important;height:88px !important;box-shadow:none !important}
 .size-card .size-badge span{font-size:20px !important}
 .size-card .size-badge span.long{font-size:15px !important}
 .size-card span{max-width:none !important;margin-top:0 !important}
 .venue-img{height:120px !important}
 .strip{display:flex !important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px !important;padding-bottom:6px}
 .strip figure{flex:0 0 78%;scroll-snap-align:start}
 .strip img{aspect-ratio:16 / 10 !important}
 .faq summary{cursor:pointer;display:flex;justify-content:space-between;gap:12px}
 .faq summary::after{content:"+";font-size:24px;line-height:1;color:#F8C24B;font-weight:700}
 .faq details[open] summary::after{content:"\\2212"}
 .faq div{padding:12px 0}
 .form{grid-template-columns:minmax(0,1fr) minmax(0,1fr) !important;padding:22px 16px !important;gap:12px !important}
 .form input:not([type=checkbox]),.form select{min-width:0;width:100%;box-sizing:border-box}
 .trip{padding:9px 0}
 #eeuu-canada{padding:20px 16px !important}
 .form > *{grid-column:1 / -1}
 .form > .f-half{grid-column:auto}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

// Planner questions show their answers on wider screens; on phones they open on tap (the text stays in the page).
const WIDE = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(min-width: 641px)').matches : true;

function Flag({ t }) { return <span className="flag">{t.flag}</span>; }

function waLink(text) { return 'https://wa.me/?text=' + encodeURIComponent(text); }

function ChatIcon({ size }) {
  return (<svg aria-hidden="true" width={size || 20} height={size || 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20 L5.3 16.2 A8 8 0 1 1 8.2 19 Z"></path><path d="M9 10.5 H15 M9 13.5 H13"></path></svg>);
}

function Guide() {
  const [lang, setLang] = React.useState(window.__ixzLang || 'es');
  const [sent, setSent] = React.useState(false);
  const [mode, setMode] = React.useState('road');
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [size, setSize] = React.useState('');
  const [card, setCard] = React.useState('');
  const [type, setType] = React.useState('');
  const statusRef = React.useRef(null);
  const avisoRef = React.useRef(null);
  const openAviso = () => { const d = avisoRef.current; if (!d) return; if (typeof d.showModal === 'function') { d.showModal(); } else { d.setAttribute('open', ''); } };
  const closeAviso = () => { const d = avisoRef.current; if (!d) return; if (typeof d.close === 'function') { d.close(); } else { d.removeAttribute('open'); } };
  const t = COPY[lang];
  const F = t.apoyo.form;

  const switchLang = (l) => { window.__ixzLang = l; setLang(l); setSent(false); setType(''); setMenuOpen(false); };
  const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(() => { if (statusRef.current) statusRef.current.focus(); }, 30); };
  const air = mode === 'air';
  const trips = air ? t.llegar.airs : t.llegar.roads;
  const tripMax = air ? 6 : 8;
  const otherIndex = F.types.length - 1;
  const isOther = type === String(otherIndex);

  const label = 'display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 600';
  const field = 'padding: 12px 14px; border: 2px solid #BFE6DE; border-radius: 14px; background: #FFFFFF; color: #062420';
  const Req = () => (<span className="req" aria-hidden="true"> *</span>);

  return (<React.Fragment><style>{SHEET}</style><div style={css("background: #E8F7F3; color: #062420; font-family: 'Figtree', system-ui, sans-serif; font-size: 18px; line-height: 1.55")}>

<div style={css("background: #F8C24B; color: #062420; font-size: 13px; font-weight: 600; text-align: center; padding: 7px 16px")}>{t.draft}</div>

<header className="hdr">
<div className="hdr-in">
<a href="#inicio" className="brand">
<svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#19A7A1"></circle><circle cx="22" cy="12" r="5" fill="#F8C24B"></circle><path d="M1 21 C7 17, 11 23, 17 20 C23 17, 27 23, 33 20 L33 24 C30 30, 24 33, 17 33 C10 33, 4 30, 1 24 Z" fill="#0B6E99"></path></svg>
<span><span className="brand-top">Ixtapa ·<span className="br"> </span>Zihuatanejo</span><span className="brand-sub">{t.brandSub}</span></span>
</a>
<nav aria-label={t.navLabel} className="nav-d">
{t.nav.map((n) => (<a key={n.id} href={`#${n.id}`}>{n.label}</a>))}
</nav>
<div className="tools">
<div role="group" aria-label="Idioma / Language" className="lang-pair">
<button type="button" onClick={() => switchLang('es')} aria-pressed={lang === 'es' ? 'true' : 'false'}>ES</button>
<button type="button" onClick={() => switchLang('en')} aria-pressed={lang === 'en' ? 'true' : 'false'}>EN</button>
</div>
<button type="button" className="lang-one" onClick={() => switchLang(lang === 'es' ? 'en' : 'es')} aria-label={t.langOtherName} lang={lang === 'es' ? 'en' : 'es'}>{t.langOther}</button>
<a href="#formulario" className="cta"><span className="cta-long">{t.cta}</span><span className="cta-short">{t.ctaShort}</span></a>
<button type="button" className="menu-btn" aria-expanded={menuOpen ? 'true' : 'false'} aria-controls="nav-movil" aria-label={menuOpen ? t.menuClose : t.menu} onClick={() => setMenuOpen(!menuOpen)}>
{menuOpen ? (<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6 L18 18 M18 6 L6 18"></path></svg>) : (<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7 H20 M4 12 H20 M4 17 H20"></path></svg>)}
</button>
</div>
</div>
<nav id="nav-movil" aria-label={t.navLabel} className={menuOpen ? 'nav-m open' : 'nav-m'}>
{t.nav.map((n) => (<a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)}>{n.label}</a>))}
</nav>
</header>

<section id="inicio" style={css("position: relative; background: #0A4F73; color: #FFFFFF; overflow: hidden")}>
<img src={IMG.hero} alt={t.photos.hero} style={css("position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%")} />
<div aria-hidden="true" style={css("position: absolute; inset: 0; background: linear-gradient(90deg, rgba(8, 64, 94, 0.94) 0%, rgba(8, 64, 94, 0.82) 36%, rgba(8, 64, 94, 0.3) 66%, rgba(8, 64, 94, 0.05) 100%)")}></div>
<svg aria-hidden="true" width="100%" height="100%" style={css("position: absolute; inset: 0; pointer-events: none")}>
<defs>
<pattern id="fretD" width="88" height="48" patternUnits="userSpaceOnUse"><path d="M0 44 H10 V34 H20 V24 H30 V14 H40 V4 H78 V36 H52 V18 H64 V26" fill="none" stroke="#3B98C4" strokeWidth="5" strokeLinecap="square"></path></pattern>
<linearGradient id="fadeD" x1="0" y1="0.5" x2="0.62" y2="0.35"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6"></stop><stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.18"></stop><stop offset="1" stopColor="#FFFFFF" stopOpacity="0"></stop></linearGradient>
<mask id="maskD"><rect width="100%" height="100%" fill="url(#fadeD)"></rect></mask>
</defs>
<rect width="100%" height="100%" fill="url(#fretD)" mask="url(#maskD)"></rect>
</svg>
<div className="hero-in" style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; min-height: 640px; padding: 110px 24px 130px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px; align-items: flex-end; justify-content: space-between")}>
<div style={css("flex: 0 1 660px; min-width: 0; display: flex; flex-direction: column; gap: 24px")}>
<h1 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(44px, 6.4vw, 92px); line-height: 1.04; letter-spacing: -0.015em; color: #FFFFFF")}>{t.hero.promiseA}<span style={css("display: block; font-style: italic; color: #F8C24B")}>{t.hero.promiseB}</span></h1>
<div style={css("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px")}>
<a href={t.factsheetUrl} style={css("color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 18px; padding: 13px 26px; border-radius: 999px; border: 2px solid #BFE6F2; background: rgba(8, 64, 94, 0.35)")}>{t.factsheet} ↓</a>
</div>
</div>
</div>
<svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" style={css("position: absolute; z-index: 1; left: 0; bottom: -1px; display: block; width: 100%; height: 56px")}><path d="M0 34 C 180 4, 360 4, 540 30 C 720 56, 900 56, 1080 30 C 1260 4, 1350 10, 1440 22 L1440 60 L0 60 Z" fill="#FFFFFF"></path></svg>
</section>

<div style={css("background: #FFFFFF")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 48px 24px 56px")}>
<div id="por-que" style={css("padding: 0 0 40px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(32px, 3.8vw, 46px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.why.title}</h2>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px 32px; margin-top: 24px")}>
{t.why.items.map((w, i) => (
<div key={i} style={css("border-top: 4px solid #19A7A1; padding-top: 16px; display: flex; flex-direction: column; gap: 8px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 400; font-size: 25px; line-height: 1.2; color: #0A5277")}>{w.title}</h3>
<p style={css("margin: 0; font-size: 17px")}>{w.text}</p>
<span style={css("font-size: 13px; color: #2D5A52; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>{w.src}{w.flagged ? <Flag t={t} /> : null}</span>
</div>))}
</div>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px")}>
{t.proofs.map((p, i) => (
<div key={i} className="proof" style={css("border: 2px solid #BFE6DE; border-radius: 12px; padding: 22px; display: flex; flex-direction: column; gap: 4px; background: #F5FCFA")}>
<span className="pn" style={css("font-weight: 800; font-size: 40px; line-height: 1.1; color: #0A5277")}>{p.num}</span>
<span className="pl" style={css("font-size: 17px; font-weight: 600")}>{p.label}</span>
<span className="ps" style={css("font-size: 13px; color: #2D5A52; display: flex; gap: 10px; flex-wrap: wrap; align-items: center")}>{p.src}{p.flagged ? <Flag t={t} /> : null}</span>
</div>))}
</div>
<div style={css("margin-top: 40px")}>
<div style={css("display: flex; align-items: baseline; justify-content: space-between; gap: 8px 18px; flex-wrap: wrap")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(32px, 3.8vw, 46px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.recent.title}</h2>
<a href="#testimonios" style={css("font-size: 15px; font-weight: 700")}>{t.recent.more} ↓</a>
</div>
<ul className="recent" style={css("margin: 12px 0 0; padding: 0")}>
{t.recent.items.map((r, i) => (<li key={i}><span style={css("display: block; font-weight: 700; font-size: 17px; color: #0A5277")}>{r.name}</span><span style={css("font-size: 15px; color: #2D5A52")}>{r.date} · {r.size}</span></li>))}
</ul>
<p style={css("margin: 8px 0 0; font-size: 13px; color: #2D5A52")}>{t.recent.status}</p>
</div>
</div>
</div>

<section id="grupo" className="sec" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(36px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.grupo.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{t.grupo.lead}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px 24px; margin-top: 36px")}>
{t.grupo.sizes.map((s, i) => {
  let b = 'width: 150px; height: 150px; border-radius: 50%; display: flex; align-items: center; justify-content: center; ';
  if (s.tone === 'best') b += 'background: #0B6E99; color: #FFFFFF; box-shadow: 0 0 0 8px #CFEFEA';
  else b += 'background: #FFFFFF; color: #1E7A46; border: 3px solid #1E7A46';
  return (
<div key={i} className="size-card" style={css("display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px")}>
<div className="size-badge" style={css(b)}><span className={s.range.length > 7 ? 'long' : undefined} style={css("font-weight: 800; font-size: " + (s.range.length > 7 ? '25px' : '32px') + "; line-height: 1; white-space: nowrap")}>{s.range}</span></div>
<span style={css("font-weight: 700; font-size: 18px; margin-top: 6px")}>{s.title}</span>
<span style={css("font-size: 15.5px; color: #2D5A52; max-width: 240px")}>{s.text}</span>
{s.itin ? (<a href={s.itin} aria-label={s.itinLabel} title={s.itinLabel} style={css("margin-top: 4px; display: inline-block; background: #1E7A46; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 15px; line-height: 1.2; padding: 10px 20px; border-radius: 999px; white-space: nowrap")}>{t.grupo.itinBtn}</a>) : null}
<a href="#formulario" onClick={() => { setSize(s.form); setCard(s.range); }} style={css((s.itin ? '' : 'margin-top: 4px; ') + "background: #0B6E99; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 15.5px; padding: 10px 18px; border-radius: 12px")}>{t.grupo.ask} · <span style={css("white-space: nowrap")}>{s.range}</span></a>
</div>);
})}
</div>
<div id="cuando" style={css("margin-top: 56px; background: #FFFFFF; border-radius: 28px; padding: 28px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(32px, 3.8vw, 46px); line-height: 1.1; letter-spacing: -0.01em; color: #0B6E99")}>{t.cuando.q}</h3>
<p style={css("margin: 6px 0 0; font-size: 19px; font-weight: 500")}>{t.cuando.lead}</p>
<div className="cal-chart" style={css("margin-top: 20px")}>
<div aria-hidden="true" style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px; align-items: end; height: 150px")}>
{RAIN.map((r, i) => {
  const h = Math.max(4, Math.round(r / 18 * 112));
  const wet = i >= 5 && i <= 9;
  return (<div key={i} style={css("display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; height: 100%")}><span style={css("font-size: 12px; font-weight: 600; color: #2D5A52")}>{r}</span><div style={css('width: 64%; height: ' + h + 'px; border-radius: 999px 999px 6px 6px; background: ' + (wet ? '#0B6E99' : '#F8C24B'))}></div></div>);
})}
</div>
<div aria-hidden="true" style={css("display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 10px; margin-top: 8px")}>
{t.cuando.months.map((m, i) => (<span key={i} style={css("text-align: center; font-weight: 800; font-size: 17px; color: #0A5277")}>{m}</span>))}
</div>
<div className="cal-band" aria-hidden="true">
<span style={css("grid-column: 1 / 6; background: #0A5277; border-radius: 999px 0 0 999px")}>{t.cuando.bands.book}</span>
<span style={css("grid-column: 6 / 12; background: #1E7A46")}>{t.cuando.bands.space}</span>
<span style={css("grid-column: 12 / 13; background: #0A5277; border-radius: 0 999px 999px 0")}></span>
</div>
<table style={css("position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)")}>
<caption>{t.cuando.rain}</caption>
<tbody>{MONTH_NAMES[lang].map((m, i) => (<tr key={i}><th scope="row">{m}</th><td>{RAIN[i]}</td><td>{t.cuando.bands[BAND[i]]}</td></tr>))}</tbody>
</table>
</div>
<ul className="cal-list" style={css("margin: 16px 0 0; padding: 0")}>
{MONTH_NAMES[lang].map((m, i) => (<li key={i}><span style={css("font-weight: 700; color: #0A5277")}>{m}</span><span style={css("display: flex; align-items: center; gap: 8px")}><i aria-hidden="true" style={css('display: inline-block; height: 10px; border-radius: 999px; width: ' + Math.max(4, Math.round(RAIN[i] / 18 * 100)) + '%; background: ' + (i >= 5 && i <= 9 ? '#0B6E99' : '#F8C24B'))}></i><span style={css("font-size: 14px; color: #2D5A52; white-space: nowrap")}>{RAIN[i]} {t.cuando.rainShort}</span></span><span style={css('font-size: 13px; font-weight: 700; text-align: right; color: ' + (BAND[i] === 'book' ? '#0A5277' : '#1E7A46'))}>{t.cuando.bands[BAND[i]]}</span></li>))}
</ul>
<p style={css("margin: 12px 0 0; font-size: 14px; font-weight: 600; color: #0F4D2C")}>{t.cuando.bandLegend}</p>
<p style={css("margin: 4px 0 0; font-size: 13px; color: #2D5A52")}>{t.cuando.rain} · {t.cuando.src}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 18px")}>
<p style={css("margin: 0; background: #1E7A46; color: #FFFFFF; border-radius: 18px; padding: 16px 20px; font-size: 17px; font-weight: 600")}>{t.cuando.groups}</p>
<p style={css("margin: 0; background: #E8F7F3; border-radius: 18px; padding: 16px 20px; font-size: 16px")}>{t.cuando.storm}</p>
</div>
</div>
</section>

<section id="llegar" style={css("background: #FFFFFF")}>
<div className="sec" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(36px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.llegar.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{t.llegar.lead} <span style={css("font-size: 13px; font-weight: 400; color: #2D5A52")}>{t.llegar.leadSrc}</span></p>
<div style={css("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; margin-top: 28px")}>
<div role="group" aria-label={t.llegar.modeLabel} style={css("display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: #E8F7F3")}>
{[['road', t.llegar.roadTitle], ['air', t.llegar.airTitle]].map(([m, l]) => (
<button key={m} type="button" aria-pressed={mode === m ? 'true' : 'false'} onClick={() => setMode(m)} style={css('border: 0; border-radius: 999px; font-weight: 700; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; padding: 11px 20px; min-height: 44px; cursor: pointer; ' + (mode === m ? 'background: #0B6E99; color: #FFFFFF' : 'background: transparent; color: #0A5277'))}>{l}</button>))}
</div>
{air ? <Flag t={t} /> : null}
</div>
<div style={css("margin-top: 10px")}>
{trips.map((r, i) => (
<div key={i} className="trip">
<span><span style={css("display: block; font-weight: 700; font-size: 17px")}>{r.city}</span>{r.note ? (<span style={css("display: block; font-size: 13px; color: #2D5A52")}>{r.note}</span>) : null}</span>
<span className="trip-bar" aria-hidden="true"><i style={css('width: ' + Math.round(r.hours / tripMax * 100) + '%')}></i></span>
<span className="trip-time">{r.time}</span>
</div>))}
</div>
<p style={css("margin: 12px 0 0; font-size: 15px; color: #2D5A52")}>{air ? t.llegar.airNote : t.llegar.coach}</p>
<div id="eeuu-canada" style={css("background: #F5FCFA; border: 2px solid #BFE6DE; border-radius: 24px; padding: 26px 24px; margin-top: 32px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(32px, 3.8vw, 46px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.aviso.title}</h3>
<p style={css("margin: 6px 0 0; font-size: 17px; font-weight: 500")}>{t.aviso.lead}</p>
<button type="button" className="aviso-open" aria-haspopup="dialog" aria-controls="aviso-dialog" onClick={openAviso}>{t.aviso.open} →</button>
<dialog id="aviso-dialog" ref={avisoRef} className="aviso-dialog" aria-labelledby="aviso-dialog-title" onClick={(e) => { if (e.target === avisoRef.current) closeAviso(); }}>
<div className="aviso-body">
<div style={css("display: flex; align-items: flex-start; justify-content: space-between; gap: 16px")}>
<div>
<h3 id="aviso-dialog-title" style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(26px, 3vw, 34px); line-height: 1.15; color: #0A5277")}>{t.aviso.title}</h3>
<p style={css("margin: 6px 0 0; font-size: 16px; font-weight: 500")}>{t.aviso.lead}</p>
</div>
<button type="button" className="aviso-x" aria-label={t.aviso.close} onClick={closeAviso}>×</button>
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-top: 20px")}>
{t.aviso.govs.map((g, i) => (
<div key={i} style={css("background: #FFFFFF; border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 8px")}>
<h4 style={css("margin: 0; font-size: 17px; font-weight: 700; color: #0A5277")}>{g.name}</h4>
<p style={css("margin: 0; font-size: 16px")}>{g.text}</p>
<span style={css("font-size: 13px; color: #2D5A52")}><a href={g.url} target="_blank" rel="noopener noreferrer" style={css("color: #0A5277; font-weight: 700")}>{g.link}</a> · {g.date}</span>
</div>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-top: 18px")}>
<p style={css("margin: 0; font-size: 16px")}><strong style={css("font-weight: 700; color: #0A5277")}>{t.aviso.groupsTitle}.</strong> {t.aviso.groups}</p>
<p style={css("margin: 0; font-size: 16px")}><strong style={css("font-weight: 700; color: #0A5277")}>{t.aviso.flightsTitle}.</strong> {t.aviso.flights} <Flag t={t} /></p>
</div>
<p style={css("margin: 16px 0 0; font-size: 13px; color: #2D5A52")}>{t.aviso.review}</p>
<button type="button" className="aviso-close" onClick={closeAviso}>{t.aviso.close}</button>
</div>
</dialog>
</div>
</div>
</section>

<section id="sedes" className="sec" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(36px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -0.01em; color: #0A5277")}>{t.sedes.q}</h2>
<svg aria-hidden="true" width="120" height="14" viewBox="0 0 120 14" style={css("display: block; margin: 8px 0 12px")}><path d="M2 7 C 17 1, 27 13, 42 7 C 57 1, 67 13, 82 7 C 97 1, 107 13, 118 7" fill="none" stroke="#F8C24B" strokeWidth="4" strokeLinecap="round"></path></svg>
<p style={css("margin: 0; font-size: 22px; font-weight: 500")}>{t.sedes.lead}</p>
<p style={css("margin: 6px 0 0; font-size: 14px; color: #2D5A52")}>{t.sedes.note}</p>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 22px; margin-top: 28px; align-items: start")}>
{t.sedes.venues.map((v, i) => (
<article key={i} className="venue" style={css("background: #FFFFFF; border: 2px solid #BFE6DE; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column")}>
<img className="venue-img" src={v.img} alt={v.imgAlt} loading="lazy" style={css("display: block; width: 100%; height: 160px; object-fit: cover")} />
<div style={css("padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 12px")}>
<div style={css("display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 400; font-size: 24px; line-height: 1.15; color: #0B6E99")}>{v.name}</h3>
<span style={css("font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1E7A46")}>{v.zone}</span>
</div>
<div className="venue-fig">
{v.f.map((n, k) => (<div key={k} style={css("display: flex; flex-direction: column")}><span style={css('font-size: 25px; font-weight: 700; line-height: 1.1; color: ' + (n === '—' ? '#8AA9A2' : '#0F4D2C'))}>{n}</span><span style={css("font-size: 12.5px; line-height: 1.3; color: #2D5A52")}>{t.sedes.figs[k]}{k === 0 && v.roomsFlag ? (<React.Fragment> <Flag t={t} /></React.Fragment>) : null}</span></div>))}
</div>
<span style={css("font-size: 15px")}>{v.line}</span>
<details>
<summary>{t.sedes.tableBtn} ({v.rooms.length})</summary>
<table>
<thead><tr><th scope="col">{t.sedes.tableCols[0]}</th><th scope="col" style={css("text-align: right")}>{t.sedes.tableCols[1]}</th><th scope="col">{t.sedes.tableCols[2]}</th></tr></thead>
<tbody>{v.rooms.map((r, k) => (<tr key={k}><td>{r[0]}</td><td className="n">{r[1]}</td><td>{r[2]}</td></tr>))}</tbody>
</table>
</details>
{v.sheet ? (<a href={v.sheet} style={css("font-size: 14px; font-weight: 700; color: #0B6E99")}>{t.sedes.sheetLabel} ↓</a>) : (<span style={css("font-size: 13.5px; font-weight: 600; color: #2D5A52")}>{t.sedes.plan}</span>)}
</div>
</article>))}
</div>
<p style={css("margin: 16px 0 0; font-size: 14px; color: #2D5A52")}>{t.sedes.more}</p>
</section>

<section id="experiencias" className="on-dark" style={css("position: relative; background: #0A4F73; color: #FFFFFF; overflow: hidden")}>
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
<div className="sec" style={css("position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; padding: 48px 24px 72px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(34px, 4vw, 50px); line-height: 1.1")}>{t.exp.q}</h2>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 28px; margin-top: 32px")}>
{[[t.exp.meetTitle, t.exp.meeting, 'background: #1E7A46; color: #FFFFFF', '#E8F5EC', '#FFFFFF'], [t.exp.incTitle, t.exp.incentive, 'background: #CFEFEA; color: #062420', '#2D5A52', '#0A5277']].map(([title, list, box, sub, linkCol], j) => (
<div key={j}>
<h3 style={css("margin: 0 0 14px; font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #8CCB7E")}>{title}</h3>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px")}>
{list.map((e, i) => (<div key={i} style={css('border-radius: 16px; padding: 16px 18px; ' + box)}><span style={css("display: block; font-weight: 700; font-size: 17px; line-height: 1.25")}>{e.title}</span><span style={css('display: block; margin-top: 4px; font-size: 14.5px; color: ' + sub)}>{e.text}</span>{e.sheet ? (<a href={e.sheet} style={css('display: block; margin-top: 8px; font-size: 14.5px; font-weight: 700; color: ' + linkCol)}>{e.sheetLabel} ↓</a>) : null}</div>))}
</div>
</div>))}
</div>
<div className="strip" style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 32px")}>
{[['partenon', IMG.partenon], ['cena', IMG.cena], ['ballet', IMG.ballet]].map(([k, src]) => (
<figure key={k} style={css("margin: 0")}><img src={src} alt={t.photos[k]} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 18px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #D6E9F2")}>{t.photos[k]}</figcaption></figure>))}
</div>
<p style={css("margin: 18px 0 0; font-size: 14px; font-weight: 600; color: #F8C24B")}>{t.exp.status}</p>
</div>
</section>

<section id="apoyo" className="on-dark" style={css("background: #0F4D2C; color: #FFFFFF")}>
<div className="sec" style={css("max-width: 1240px; margin: 0 auto; padding: 72px 24px")}>
<h2 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: clamp(34px, 4vw, 50px); line-height: 1.1")}>{t.apoyo.q}</h2>
<p style={css("margin: 8px 0 0; font-size: 22px; font-weight: 500; color: #E8F5EC")}>{t.apoyo.lead}</p>

<div style={css("display: flex; flex-wrap: wrap; gap: 28px 44px; margin-top: 28px; align-items: flex-start")}>
<div style={css("flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 12px")}>
{t.apoyo.does.map((d, i) => (<div key={i} style={css("display: flex; gap: 12px; align-items: flex-start; font-size: 17px")}><span aria-hidden="true" style={css("width: 26px; height: 26px; border-radius: 50%; background: #F8C24B; color: #062420; display: flex; align-items: center; justify-content: center; font-weight: 700; flex: 0 0 auto; font-size: 15px")}>✓</span><span>{d}</span></div>))}
<p style={css("margin: 8px 0 0; font-weight: 700; font-size: 17px; color: #9FE0C9")}>{t.apoyo.promise}</p>
<a href={t.factsheetUrl} style={css("align-self: flex-start; color: #FFFFFF; font-weight: 600")}>{t.factsheet} (PDF) ↓</a>
</div>
<div id="contacto" style={css("flex: 1 1 340px; min-width: 0; background: #FFFFFF; color: #062420; border-radius: 22px; padding: 24px 26px; display: flex; flex-direction: column; gap: 6px")}>
<span style={css("font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #1E7A46")}>{t.apoyo.contact.title}</span>
<span style={css("font-family: 'Jost', sans-serif; font-weight: 400; font-size: 26px; line-height: 1.2; color: #0A5277")}>{t.apoyo.contact.name}</span>
<span style={css("font-size: 15px; color: #2D5A52")}>{t.apoyo.contact.role}</span>
<div style={css("display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px")}>
<a href={waLink(t.apoyo.waText)} target="_blank" rel="noopener noreferrer" style={css("display: inline-flex; align-items: center; gap: 8px; background: #1E7A46; color: #FFFFFF; text-decoration: none; font-weight: 700; padding: 12px 18px; border-radius: 12px")}><ChatIcon />{t.apoyo.contact.wa}</a>
<span style={css("display: inline-flex; align-items: center; padding: 12px 4px; font-weight: 600; color: #0B6E99")}>{t.apoyo.contact.email}</span>
</div>
<span style={css("font-size: 14px; color: #2D5A52; margin-top: 4px")}>{t.apoyo.contact.phone} · {t.apoyo.contact.promise}</span>
</div>
</div>

<div style={css("margin-top: 48px")}>
<h3 style={css("margin: 0 0 8px; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px")}>{t.apoyo.faq.title}</h3>
<div className="faq">
{t.apoyo.faq.items.map((f, i) => (<div key={i}><details open={WIDE}><summary><h4>{f.q}</h4></summary><p>{f.a}{f.link ? (<React.Fragment> <a href={f.link} style={css("color: #F8C24B; font-weight: 700")}>{f.linkText}</a>.</React.Fragment>) : null}</p><small>{f.src}{f.flagged ? (<React.Fragment> · <Flag t={t} /></React.Fragment>) : null}</small></details></div>))}
</div>
</div>

<div id="testimonios" style={css("margin-top: 48px")}>
<div style={css("display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 32px")}>{t.testi.title}</h3>
<span style={css("font-size: 14px; font-weight: 600; color: #F8C24B")}>{t.testi.status}</span>
</div>
<div className="strip" style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; margin-top: 16px")}>
{[['cas1', IMG.cas1], ['cas2', IMG.cas2]].map(([k, src]) => (<figure key={k} style={css("margin: 0")}><img src={src} alt={t.photos[k]} loading="lazy" style={css("display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 18px")} /><figcaption style={css("margin-top: 8px; font-size: 13px; font-weight: 600; color: #BFE6CF")}>{t.photos[k]}</figcaption></figure>))}
</div>
<div style={css("display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; margin-top: 18px")}>
{t.testi.items.map((q, i) => (<figure key={i} style={css("margin: 0; background: #CFEFEA; color: #062420; border-radius: 24px 24px 24px 6px; padding: 22px 24px")}><blockquote style={css("margin: 0; font-size: 20px; font-weight: 500; line-height: 1.4")}>{q.quote}</blockquote><figcaption style={css("margin-top: 10px; font-size: 14px; font-weight: 600; color: #0F4D2C")}>{q.who} · {q.event}</figcaption></figure>))}
</div>
</div>

<form id="formulario" className="form" onSubmit={submit} style={css("margin-top: 48px; background: #FFFFFF; color: #062420; border-radius: 26px; padding: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px 16px; align-content: start")}>
<div style={css("grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px 16px")}>
<h3 style={css("margin: 0; font-family: 'Jost', sans-serif; font-weight: 300; font-size: 30px; color: #0B6E99")}>{F.title}</h3>
<span style={css("font-size: 13.5px; color: #2D5A52")}><span className="req">*</span> {F.required.replace('* ', '')}</span>
</div>
<label style={css(label)}><span>{F.org}<Req /></span><input name="organizacion" type="text" required autoComplete="organization" style={css(field)} /></label>
<label style={css(label)}><span>{F.name}<Req /></span><input name="contacto" type="text" required autoComplete="name" style={css(field)} /></label>
<label style={css(label)}><span>{F.email}<Req /></span><input name="correo" type="email" required autoComplete="email" style={css(field)} /></label>
<label style={css(label)}><span>{F.phone}</span><input name="whatsapp" type="tel" autoComplete="tel" style={css(field)} /></label>
<label style={css(label)}><span>{F.type}<Req /></span><select name="tipo" required value={type} onChange={(e) => setType(e.target.value)} style={css(field)}><option value="" disabled>{F.typePick}</option>{F.types.map((o, i) => (<option key={i} value={String(i)}>{o}</option>))}</select></label>
{isOther ? (<label style={css(label)}><span>{F.other}<Req /></span><input name="tipo_otro" type="text" required style={css(field)} /></label>) : null}
<label style={css(label)}><span>{F.origin}<Req /></span><input name="origen" type="text" required style={css(field)} /></label>
<label className="f-half" style={css(label)}><span>{F.size}<Req /></span><select name="tamano" required value={size} onChange={(e) => { setSize(e.target.value); setCard(''); }} style={css(field)}><option value="" disabled>{F.sizePick}</option>{SIZE_OPTIONS.es.map((o, i) => (<option key={i} value={o}>{SIZE_OPTIONS[lang][i]}</option>))}</select></label>
<label className="f-half" style={css(label)}><span>{F.attendees}</span><input name="asistentes" type="number" min="1" inputMode="numeric" style={css(field)} /></label>
<fieldset style={css("grid-column: 1 / -1; border: 0; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px 16px; align-items: end")}>
<legend style={css("font-size: 14px; font-weight: 600; padding: 0; margin-bottom: 4px")}>{lang === 'es' ? 'Fechas tentativas' : 'Tentative dates'}<Req /></legend>
<label style={css(label)}><span>{F.month}</span><select name="mes" required defaultValue="" style={css(field)}><option value="" disabled>{F.monthPick}</option>{MONTH_NAMES[lang].map((m, i) => (<option key={i} value={String(i + 1)}>{m}</option>))}</select></label>
<label style={css(label)}><span>{F.year}</span><select name="anio" required defaultValue="" style={css(field)}><option value="" disabled>{F.yearPick}</option>{YEARS.map((y) => (<option key={y} value={y}>{y}</option>))}</select></label>
<label style={css("display: flex; gap: 10px; align-items: center; font-size: 15px; min-height: 48px")}><input name="fechas_flexibles" type="checkbox" style={css("width: 22px; height: 22px; margin: 0")} />{F.flexible}</label>
</fieldset>
<label className="f-half" style={css(label)}><span>{F.rooms}</span><input name="habitaciones_pico" type="number" min="0" inputMode="numeric" style={css(field)} /></label>
<label className="f-half" style={css(label)}><span>{F.nights}</span><input name="noches" type="number" min="0" inputMode="numeric" style={css(field)} /></label>
<label style={css("grid-column: 1 / -1; " + label)}><span>{F.space}</span><input name="salones" type="text" style={css(field)} /></label>
<label style={css("grid-column: 1 / -1; " + label)}><span>{F.source}</span><input name="fuente" type="text" style={css(field)} /></label>
<div className="hp" aria-hidden="true"><label>{F.honeypot}<input name="sitio_web" type="text" tabIndex={-1} autoComplete="off" /></label></div>
<input type="hidden" name="tarjeta" value={card} />
<div style={css("grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px")}>
<label style={css("display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px")}><input name="consentimiento" type="checkbox" required style={css("width: 22px; height: 22px; margin: 0; flex: 0 0 auto")} /><span>{F.consent}<Req /></span></label>
<span style={css("font-size: 13.5px; color: #2D5A52; padding-left: 32px")}>{F.privacy} <Flag t={t} /></span>
</div>
<button type="submit" style={css("grid-column: 1 / -1; justify-self: start; background: #F8C24B; color: #062420; font-weight: 700; font-size: 18px; padding: 14px 34px; border: 0; border-radius: 999px; cursor: pointer")}>{F.submit}</button>
{sent ? (<div role="status" tabIndex={-1} ref={statusRef} style={css("grid-column: 1 / -1; margin: 0; background: #E8F7F3; color: #0F4D2C; border-radius: 14px; padding: 14px 18px")}><strong style={css("display: block; font-size: 17px")}>{F.sentTitle}</strong><span style={css("font-size: 15.5px")}>{F.sent}</span></div>) : null}
</form>
</div>
</section>

<footer style={css("background: #062F45; color: #D6E9F2")}>
<div style={css("max-width: 1240px; margin: 0 auto; padding: 32px 24px 88px; display: flex; flex-wrap: wrap; gap: 10px 32px; font-size: 14px")}>
<span style={css("font-weight: 700; color: #FFFFFF; flex: 1 1 100%")}>{t.footer.official}</span>
<span style={css("flex: 1 1 100%")}>{t.footer.contact} · <a href={waLink(t.apoyo.waText)} target="_blank" rel="noopener noreferrer" style={css("color: #9FE0C9; font-weight: 700")}>{t.apoyo.contact.wa}</a></span>
<span>{t.footer.data}</span>
<span>{t.photos.credit}</span>
</div>
</footer>

<a className="wa-fab" href={waLink(t.apoyo.waText)} target="_blank" rel="noopener noreferrer"><ChatIcon size={20} />{t.apoyo.waFab}</a>

</div></React.Fragment>);
}

createRoot(document.getElementById('root')).render(<Guide />);
