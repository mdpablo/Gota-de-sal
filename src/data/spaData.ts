export type Language = 'es' | 'en';
export type ServiceCategory = 'in-home' | 'studio';

export interface DurationPrice {
  id: string;
  durationLabel: string;
  priceUsd: number;
  priceCrc?: string;
}

export interface SpaService {
  id: string;
  category: ServiceCategory;
  name: string;
  subtitle: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  highlights: {
    es: string[];
    en: string[];
  };
  options: DurationPrice[];
  featured?: boolean;
}

export interface SpatialScene {
  id: string;
  category: ServiceCategory | 'philosophy';
  eyebrow: {
    es: string;
    en: string;
  };
  title: {
    es: string;
    en: string;
  };
  scriptTag: string;
  description: {
    es: string;
    en: string;
  };
  image: string;
  imageAlt: {
    es: string;
    en: string;
  };
  priceBadge: string;
  durationBadge: string;
  linkedServiceId?: string;
}

export const CONTACT_INFO = {
  brandName: 'Gota de Sal',
  brandSubtitle: 'Experiencia Spa',
  tagline: 'ESENCIA • PRESENCIA • CONEXIÓN',
  recipientName: 'Maria Fernanda Torres Guevara',
  email: 'fer_tg@hotmail.es',
  phoneDisplay: '+506 87316137',
  phoneHref: 'tel:+50687316137',
  whatsappHref: 'https://wa.me/50687316137',
  location: 'Costa Rica',
} as const;

export const SPA_SERVICES: SpaService[] = [
  // In-Home Spa
  {
    id: 'marea-serena',
    category: 'in-home',
    name: 'Marea Serena',
    subtitle: {
      es: 'Masaje relajante suave en tu espacio',
      en: 'Gentle relaxing massage in your space',
    },
    description: {
      es: 'Masaje relajante de cuerpo completo con aceites botánicos tibios y ritmo fluido inspirado en la marea para favorecer la relajación y liberar el estrés cotidiano.',
      en: 'Full-body relaxing massage with warm botanical oils and a gentle tidal rhythm designed for deep muscle relaxation and everyday stress relief.',
    },
    highlights: {
      es: ['Camilla y linos orgánicos incluidos', 'Aromaterapia botánica', 'Ritmo envolvente y restaurador'],
      en: ['Organic linens & table included', 'Botanical aromatherapy', 'Flowing restorative rhythm'],
    },
    options: [
      { id: 'marea-serena-60', durationLabel: '60 min', priceUsd: 85, priceCrc: '₡38.000' },
      { id: 'marea-serena-75', durationLabel: '75 min', priceUsd: 85, priceCrc: '₡38.000' },
    ],
  },
  {
    id: 'marea-profunda',
    category: 'in-home',
    name: 'Marea Profunda',
    subtitle: {
      es: 'Terapia descontracturante consciente',
      en: 'Mindful muscle tension therapy',
    },
    description: {
      es: 'Terapia descontracturante prolongada que alivia cada contractura profunda en espalda, cuello y hombros, devolviendo ligereza y bienestar.',
      en: 'Extended therapeutic massage targeting deep muscle tension in the back, neck, and shoulders to restore ease, mobility, and well-being.',
    },
    highlights: {
      es: ['Presión personalizada', 'Compresas tibias', 'Enfoque descontracturante'],
      en: ['Customized pressure', 'Warm herbal compresses', 'Deep tension release'],
    },
    options: [
      { id: 'marea-profunda-90', durationLabel: '90 min', priceUsd: 100, priceCrc: '₡45.000' },
    ],
    featured: true,
  },
  {
    id: 'oceano-interior',
    category: 'in-home',
    name: 'Océano Interior',
    subtitle: {
      es: 'Experiencia spa holístico de 2 horas',
      en: 'Two-hour holistic spa experience',
    },
    description: {
      es: 'Nuestro ritual holístico a domicilio más completo: masaje integral lento, terapia craneofacial, reflexología suave y relajación sensorial profunda.',
      en: 'Our most complete holistic in-home spa experience: unhurried full-body massage, craniofacial therapy, gentle reflexology, and deep relaxation.',
    },
    highlights: {
      es: ['Experiencia integral de 120 min', 'Masaje facial y craneal', 'Ritual de aromaterapia y respiración'],
      en: ['Complete 120 min ritual', 'Cranial & facial massage', 'Aromatherapy & breathwork ritual'],
    },
    options: [
      { id: 'oceano-interior-120', durationLabel: '120 min', priceUsd: 130, priceCrc: '₡60.000' },
    ],
  },

  // Studio
  {
    id: 'anti-stress',
    category: 'studio',
    name: 'Anti-Stress',
    subtitle: {
      es: 'Masaje relajante sensorial en studio',
      en: 'Relaxing sensory studio massage',
    },
    description: {
      es: 'Masaje relajante con movimientos largos, cálidos y rítmicos pensados para aquietar el sistema nervioso y renovar tu bienestar en nuestro studio.',
      en: 'Relaxing massage with long, warm, rhythmic strokes crafted for deep muscle relaxation and calm at our wellness studio.',
    },
    highlights: {
      es: ['Aceites esenciales cálidos', 'Ambiente sonoro envolvente', 'Disponible en 60–75m o 90m'],
      en: ['Warm essential oils', 'Immersive soundscape', 'Available in 60–75m or 90m'],
    },
    options: [
      { id: 'anti-stress-60-75', durationLabel: '60–75 min', priceUsd: 70 },
      { id: 'anti-stress-90', durationLabel: '90 min', priceUsd: 80 },
    ],
  },
  {
    id: 'therapeutic',
    category: 'studio',
    name: 'Therapeutic',
    subtitle: {
      es: 'Terapia clínica y recuperación corporal',
      en: 'Clinical massage therapy & recovery',
    },
    description: {
      es: 'Sesión de terapia en clínica enfocada en aliviar contractura postural y fatiga muscular combinando técnicas miofasciales y presión controlada.',
      en: 'Focused clinic therapy session to relieve postural muscle tension and fatigue combining myofascial techniques with controlled pressure.',
    },
    highlights: {
      es: ['Evaluación inicial breve', 'Trabajo focalizado por zonas', 'Mejora de movilidad'],
      en: ['Brief intake assessment', 'Targeted zone therapy', 'Improved mobility'],
    },
    options: [
      { id: 'therapeutic-90', durationLabel: '90 min', priceUsd: 100 },
    ],
  },
  {
    id: 'deep-tissue',
    category: 'studio',
    name: 'Deep Tissue',
    subtitle: {
      es: 'Masaje de tejido profundo y precisión',
      en: 'Precision deep tissue massage',
    },
    description: {
      es: 'Masaje de tejido profundo con técnica intensa y lenta sobre capas musculares profundas y fascia, ideal para deportistas o contracturas crónicas.',
      en: 'Deep tissue massage applying slow, intentional pressure across deep muscle layers and fascia—ideal for athletes or chronic muscle tension.',
    },
    highlights: {
      es: ['Liberación miofascial profunda', 'Presión firme y consciente', 'Recuperación muscular'],
      en: ['Deep myofascial release', 'Firm mindful pressure', 'Athletic recovery'],
    },
    options: [
      { id: 'deep-tissue-90', durationLabel: '90 min', priceUsd: 115 },
    ],
  },
  {
    id: 'gota-de-sal-signature',
    category: 'studio',
    name: 'Gota de Sal Signature',
    subtitle: {
      es: 'Experiencia spa holístico de autor',
      en: 'Signature holistic spa experience',
    },
    description: {
      es: 'Dos horas de pura presencia en nuestro studio: fusión de masaje terapéutico, calor mineral, aromaterapia exclusiva y relajación holística.',
      en: 'Two hours of pure presence at our studio: a holistic fusion of therapeutic massage, mineral warmth, bespoke aromatherapy, and deep relaxation.',
    },
    highlights: {
      es: ['Ritual exclusivo de 120 min', 'Piedras cálidas y aromaterapia', 'Esencia • Presencia • Conexión'],
      en: ['Exclusive 120 min ritual', 'Warm stones & aromatherapy', 'Essence • Presence • Connection'],
    },
    options: [
      { id: 'signature-120', durationLabel: '120 min', priceUsd: 130 },
    ],
    featured: true,
  },
];

export const SPATIAL_SCENES: SpatialScene[] = [
  {
    id: 'scene-inhome',
    category: 'in-home',
    eyebrow: {
      es: '01 · Spa a Domicilio',
      en: '01 · In-Home Spa',
    },
    title: {
      es: 'Masaje a Domicilio, Tu Santuario',
      en: 'In-Home Massage, Your Sanctuary',
    },
    scriptTag: 'Marea Serena · Profunda · Océano',
    description: {
      es: 'Transformamos tu espacio con camilla profesional, linos naturales, masaje relajante o descontracturante y bienestar sin salir de casa.',
      en: 'We transform your space with a spa table, natural linens, warm botanical oils, and relaxing massage therapy without leaving home.',
    },
    image: '/images/scene-inhome.jpg',
    imageAlt: {
      es: 'Experiencia spa a domicilio con camilla de masaje relajante, linos cálidos, aceite esencial botánico y sal marina',
      en: 'In-home spa experience setup with sunlit massage table, folded linens, botanical essential oil, and sea salt for muscle relaxation',
    },
    priceBadge: '$85 – $130 · ₡38.000 – ₡60.000',
    durationBadge: '60 – 120 min',
    linkedServiceId: 'marea-serena',
  },
  {
    id: 'scene-studio',
    category: 'studio',
    eyebrow: {
      es: '02 · Studio y Clínica',
      en: '02 · Studio & Clinic',
    },
    title: {
      es: 'Studio de Terapia y Calma',
      en: 'Massage Therapy Studio & Clinic',
    },
    scriptTag: 'Anti-Stress · Therapeutic · Deep Tissue',
    description: {
      es: 'Un studio y clínica íntima diseñada en tonos arena y madera para terapia de tejido profundo, alivio de contracturas y relajación.',
      en: 'An intimate studio and wellness clinic in warm sand and wood tones crafted for deep tissue therapy, muscle tension relief, and relaxation.',
    },
    image: '/images/scene-studio.jpg',
    imageAlt: {
      es: 'Studio y clínica holística de masaje terapéutico y tejido profundo con paredes de travertino, linterna de bronce y piedras volcánicas',
      en: 'Minimalist holistic massage studio and therapy clinic with travertine walls, bronze lantern, and smooth basalt stones',
    },
    priceBadge: '$70 – $115',
    durationBadge: '60 – 90 min',
    linkedServiceId: 'anti-stress',
  },
  {
    id: 'scene-signature',
    category: 'studio',
    eyebrow: {
      es: '03 · Ritual de Autor',
      en: '03 · Signature Ritual',
    },
    title: {
      es: 'Gota de Sal Signature Holístico',
      en: 'Gota de Sal Holistic Signature',
    },
    scriptTag: 'Experiencia Insignia',
    description: {
      es: '120 minutos de experiencia spa holístico: aceites botánicos tibios, sal marina y masaje terapéutico a tu medida.',
      en: '120 minutes of holistic spa experience: warm botanical oils, sea-salt minerals, and bespoke therapeutic massage.',
    },
    image: '/images/scene-signature.jpg',
    imageAlt: {
      es: 'Ritual de experiencia spa holístico con aceite botánico dorado, cristales de sal marina y hojas secas para masaje relajante',
      en: 'Holistic spa experience still life with golden botanical massage oil, coarse sea salt crystals, and dried botanicals on travertine',
    },
    priceBadge: '$130',
    durationBadge: '120 min',
    linkedServiceId: 'gota-de-sal-signature',
  },
  {
    id: 'scene-essence',
    category: 'philosophy',
    eyebrow: {
      es: '04 · Filosofía Orgánica',
      en: '04 · Organic Philosophy',
    },
    title: {
      es: 'Esencia, Bienestar y Relajación',
      en: 'Essence, Well-being & Relaxation',
    },
    scriptTag: 'Armonía Fibonacci',
    description: {
      es: 'Cada terapia holística honra el ritmo natural de tu cuerpo junto a una terapeuta dedicada a tu relajación y equilibrio.',
      en: 'Every holistic therapy honors your body’s natural rhythm with a dedicated massage therapist focused on lasting well-being.',
    },
    image: '/images/scene-essence.jpg',
    imageAlt: {
      es: 'Composición zen de bienestar holístico y relajación con piedras de río, caracola en espiral y gota de agua sobre piedra cálida',
      en: 'Zen holistic well-being and relaxation composition with smooth river stones, spiral seashell, and water droplet on warm stone',
    },
    priceBadge: 'Ritual Personalizado',
    durationBadge: 'Bespoke',
    linkedServiceId: 'oceano-interior',
  },
];

export const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
] as const;
