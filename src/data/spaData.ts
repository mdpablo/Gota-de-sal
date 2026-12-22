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
      es: 'Calma suave en tu espacio',
      en: 'Gentle calm in your space',
    },
    description: {
      es: 'Masaje relajante de cuerpo completo con aceites botánicos tibios y ritmo fluido inspirado en la marea para liberar el estrés cotidiano.',
      en: 'Full-body relaxing massage with warm botanical oils and a gentle tidal rhythm designed to dissolve everyday tension.',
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
      es: 'Liberación muscular consciente',
      en: 'Mindful deep release',
    },
    description: {
      es: 'Trabajo terapéutico prolongado que desbloquea contracturas profundas en espalda, cuello y hombros, devolviendo ligereza y amplitud.',
      en: 'Extended therapeutic bodywork targeting deep tension in the back, neck, and shoulders to restore ease and mobility.',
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
      es: 'Inmersión holística de 2 horas',
      en: 'Two-hour holistic immersion',
    },
    description: {
      es: 'Nuestro ritual a domicilio más completo: masaje integral lento, trabajo craneofacial, reflexología suave y pausa sensorial profunda.',
      en: 'Our most complete in-home ritual: unhurried full-body massage, craniofacial release, gentle reflexology, and deep sensory stillness.',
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
      es: 'Relajación sensorial en estudio',
      en: 'Sensory relaxation at the studio',
    },
    description: {
      es: 'Movimientos largos, cálidos y rítmicos pensados para aquietar el sistema nervioso y reconectar cuerpo y mente.',
      en: 'Long, warm, rhythmic strokes crafted to quiet the nervous system and reconnect body and mind.',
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
      es: 'Equilibrio y recuperación corporal',
      en: 'Targeted recovery & balance',
    },
    description: {
      es: 'Sesión enfocada en aliviar sobrecargas posturales y fatiga muscular combinando técnicas miofasciales y presión controlada.',
      en: 'Focused session to relieve postural strain and muscular fatigue combining myofascial techniques with controlled pressure.',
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
      es: 'Tejido profundo y precisión',
      en: 'Precision deep bodywork',
    },
    description: {
      es: 'Técnica intensa y lenta sobre capas musculares profundas y fascia, ideal para deportistas o tensiones crónicas.',
      en: 'Slow, intentional pressure across deep muscle layers and fascia—ideal for athletes or chronic tension.',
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
      es: 'Nuestro ritual insignia de autor',
      en: 'Our signature house ritual',
    },
    description: {
      es: 'Dos horas de pura presencia: fusión de masaje terapéutico, calor mineral, aromaterapia exclusiva y cierre sensorial con esencias botánicas.',
      en: 'Two hours of pure presence: a fusion of therapeutic bodywork, mineral warmth, bespoke aromatherapy, and a botanical sensory finish.',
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
      es: 'Tu Hogar, Tu Santuario',
      en: 'Your Home, Your Sanctuary',
    },
    scriptTag: 'Marea Serena · Profunda · Océano',
    description: {
      es: 'Transformamos tu espacio con camilla profesional, linos naturales, aromas botánicos y calma sin salir de casa.',
      en: 'We transform your space with a spa table, natural linens, warm botanical oils, and serenity without leaving home.',
    },
    image: '/images/scene-inhome.jpg',
    imageAlt: {
      es: 'Camilla de masaje con linos cálidos, toallas dobladas, aceite esencial y sal marina en luz natural',
      en: 'Sunlit in-home massage setup with warm linen table, folded towels, essential oil and sea salt',
    },
    priceBadge: '$85 – $130 · ₡38.000 – ₡60.000',
    durationBadge: '60 – 120 min',
    linkedServiceId: 'marea-serena',
  },
  {
    id: 'scene-studio',
    category: 'studio',
    eyebrow: {
      es: '02 · Estudio Gota de Sal',
      en: '02 · The Studio',
    },
    title: {
      es: 'Calma en Piedra y Luz',
      en: 'Stillness in Stone & Light',
    },
    scriptTag: 'Anti-Stress · Therapeutic · Deep Tissue',
    description: {
      es: 'Un refugio íntimo diseñado en tonos arena y madera para desconectar del ruido y sumergirte en un descanso profundo.',
      en: 'An intimate sanctuary in warm sand and wood tones created to quiet the outside world and invite deep rest.',
    },
    image: '/images/scene-studio.jpg',
    imageAlt: {
      es: 'Estudio de spa minimalista con paredes de travertino, linterna de bronce y piedras volcánicas',
      en: 'Minimalist spa studio with travertine walls, bronze lantern, and smooth basalt massage stones',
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
      es: 'Gota de Sal Signature',
      en: 'Gota de Sal Signature',
    },
    scriptTag: 'Experiencia Insignia',
    description: {
      es: '120 minutos de alquimia sensorial: aceites botánicos tibios, minerales de sal marina y técnicas envolventes a tu medida.',
      en: '120 minutes of sensory alchemy: warm botanical oils, sea-salt minerals, and bespoke enveloping bodywork.',
    },
    image: '/images/scene-signature.jpg',
    imageAlt: {
      es: 'Aceite botánico dorado vertiéndose en cerámica artesanal junto a cristales de sal marina y hojas secas',
      en: 'Golden botanical oil pouring into handmade ceramic dish beside sea salt crystals and dried botanicals',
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
      es: 'Esencia, Presencia y Conexión',
      en: 'Essence, Presence & Connection',
    },
    scriptTag: 'Armonía Fibonacci',
    description: {
      es: 'Cada sesión honra los ritmos naturales del cuerpo—como la espiral de la caracola y el pulso sereno del océano.',
      en: 'Every ritual honors the body’s natural rhythm—like the golden spiral of a nautilus shell and the steady pulse of the sea.',
    },
    image: '/images/scene-essence.jpg',
    imageAlt: {
      es: 'Piedras de río, caracola en espiral y gota de agua sobre piedra cálida con sombras de hojas',
      en: 'River stones, spiral seashell, and luminous water droplet on warm stone with dappled leaf shadows',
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
