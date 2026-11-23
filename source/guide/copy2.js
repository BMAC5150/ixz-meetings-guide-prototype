var COPY = {
  es: {
    draft: 'BORRADOR para revisión de la OCV · No publicar · «Por confirmar» = dato aún sin verificar',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Guía oficial para reuniones',
    nav: [
      { id: 'inicio', label: 'Inicio' }, { id: 'grupo', label: 'Tu grupo' }, { id: 'llegar', label: 'Cómo llegar' },
      { id: 'sedes', label: 'Sedes' }, { id: 'experiencias', label: 'Experiencias' }, { id: 'apoyo', label: 'Apoyo' }
    ],
    cta: 'Cuéntanos de tu evento',
    factsheet: 'Ficha técnica',
    factsheetUrl: '#apoyo',
    flag: 'Por confirmar',
    hero: {
      umbrella: 'Un viaje. Dos paraísos.',
      promiseA: 'Auténticamente mexicano.',
      promiseB: 'Exclusividad para inspirar.',
      photo: 'Foto por comisionar: la bahía de Zihuatanejo al amanecer'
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
        { range: '20–60', title: 'Consejos y retiros', text: 'Hoteles boutique o sala privada.', tone: 'ok' },
        { range: '100–300', title: 'Lo que mejor hacemos', text: 'Convenciones, incentivos y reuniones de empresa.', tone: 'best' },
        { range: '300–800', title: 'Con nuestro apoyo', text: 'Varios hoteles y el salón más grande.', tone: 'ok' }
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
    sedes: {
      q: '¿Dónde sesionamos?',
      lead: 'Cada sede en la misma ficha, en orden alfabético.',
      note: 'Datos publicados por cada recinto, sin inspección. Capacidades máximas.',
      venues: [
        { img: '/_blob/a48dc6b6068ccfc1e64071d3a443aaae', imgAlt: 'Azul Ixtapa', name: 'Azul Ixtapa', zone: 'Ixtapa', n1: '1,790.75 m²', l1: 'salón principal', n2: '2,400', l2: 'en auditorio', rooms: '≈ 723 habitaciones, 2 hoteles' },
        { img: '/_blob/d98dd333cf9051f18eeae15aa1df4be0', imgAlt: 'El Partenón', name: 'El Partenón', zone: 'Zihuatanejo', n1: '500', l1: 'personas', n2: 'Foro', l2: 'al aire libre', rooms: 'Recinto municipal, sin hospedaje' },
        { img: '/_blob/a29b8c097b354e6e15cc981ea49c7f79', imgAlt: 'Las Brisas Ixtapa', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', n1: '936 m²', l1: 'salón principal', n2: '1,100', l2: 'en auditorio', rooms: '416 habitaciones' },
        { img: '/_blob/692c6d40c4b0ff3cc0638b876cdbe4c8', imgAlt: 'Thompson Zihuatanejo', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', n1: '12', l1: 'sala de consejo', n2: '300', l2: 'en la playa', rooms: '56 habitaciones' }
      ],
      plan: 'Plano PDF · próximamente',
      more: 'Más sedes conforme cada hotel entregue su ficha.'
    },
    exp: {
      q: 'Reuniones que inspiran',
      meetTitle: 'Para la reunión',
      incTitle: 'Para incentivos',
      meeting: [
        { title: 'Plenaria en El Partenón', text: 'Foro al aire libre, hasta 500.' },
        { title: 'Recepción en Capricho del Rey', text: 'Cena o coctel del grupo.' },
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
    draft: 'DRAFT for OCV review · Do not publish · "To confirm" = not yet verified',
    brandTop: 'Ixtapa · Zihuatanejo',
    brandSub: 'Official meetings guide',
    nav: [
      { id: 'inicio', label: 'Home' }, { id: 'grupo', label: 'Your group' }, { id: 'llegar', label: 'Getting here' },
      { id: 'sedes', label: 'Venues' }, { id: 'experiencias', label: 'Experiences' }, { id: 'apoyo', label: 'Support' }
    ],
    cta: 'Tell us about your event',
    factsheet: 'Fact sheet',
    factsheetUrl: '#apoyo',
    flag: 'To confirm',
    hero: {
      umbrella: 'One trip. Two paradises.',
      promiseA: 'Authentically Mexican.',
      promiseB: 'Exclusivity for inspiration.',
      photo: 'Photo to commission: Zihuatanejo bay at dawn'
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
        { range: '20–60', title: 'Boards and retreats', text: 'Boutique hotels or a private room.', tone: 'ok' },
        { range: '100–300', title: 'What we do best', text: 'Conferences, incentives and company meetings.', tone: 'best' },
        { range: '300–800', title: 'With our support', text: 'Several hotels and the largest hall.', tone: 'ok' }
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
    sedes: {
      q: 'Where do we meet?',
      lead: 'Every venue on the same sheet, in alphabetical order.',
      note: 'Figures published by each venue, not inspected. Maximum capacities.',
      venues: [
        { img: '/_blob/a48dc6b6068ccfc1e64071d3a443aaae', imgAlt: 'Azul Ixtapa', name: 'Azul Ixtapa', zone: 'Ixtapa', n1: '1,790.75 m²', l1: 'main hall', n2: '2,400', l2: 'theatre-style', rooms: '≈ 723 rooms, 2 hotels' },
        { img: '/_blob/d98dd333cf9051f18eeae15aa1df4be0', imgAlt: 'El Partenón', name: 'El Partenón', zone: 'Zihuatanejo', n1: '500', l1: 'people', n2: 'Forum', l2: 'open-air', rooms: 'Municipal venue, no rooms' },
        { img: '/_blob/a29b8c097b354e6e15cc981ea49c7f79', imgAlt: 'Las Brisas Ixtapa', name: 'Las Brisas Ixtapa', zone: 'Ixtapa', n1: '936 m²', l1: 'main hall', n2: '1,100', l2: 'theatre-style', rooms: '416 rooms' },
        { img: '/_blob/692c6d40c4b0ff3cc0638b876cdbe4c8', imgAlt: 'Thompson Zihuatanejo', name: 'Thompson Zihuatanejo', zone: 'Zihuatanejo', n1: '12', l1: 'boardroom', n2: '300', l2: 'on the beach', rooms: '56 rooms' }
      ],
      plan: 'Floor plan PDF · soon',
      more: 'More venues as each hotel returns its sheet.'
    },
    exp: {
      q: 'Meetings that inspire',
      meetTitle: 'For the meeting',
      incTitle: 'For incentives',
      meeting: [
        { title: 'Plenary at El Partenón', text: 'Open-air forum, up to 500.' },
        { title: 'Reception at Capricho del Rey', text: 'Group dinner or cocktail.' },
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
