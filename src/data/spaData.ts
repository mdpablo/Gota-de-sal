export type Language = 'es' | 'en';
export type ServiceCategory = 'in-home' | 'studio';

export interface DurationPrice {
  id: string;
  durationLabel: string;
  priceUsd: number;
  priceCrc: string;
}

export interface SpaService {
  id: string;
  category: ServiceCategory;
  name: {
    es: string;
    en: string;
  };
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
    name: {
      es: 'MAREA SERENA · SERENE TIDE',
      en: 'MAREA SERENA · SERENE TIDE',
    },
    subtitle: {
      es: 'Relajación integral en tu espacio',
      en: 'Full-body relaxation in your space',
    },
    description: {
      es: 'Una experiencia de relajación integral, en una secuencia fluida que invita a volver a la calma.',
      en: 'Full-body relaxation in a flowing sequence that invites you to return to inner calm.',
    },
    highlights: {
      es: ['Camilla y linos orgánicos incluidos', 'Aromaterapia botánica', 'Secuencia fluida y restauradora'],
      en: ['Organic linens & table included', 'Botanical aromatherapy', 'Flowing restorative sequence'],
    },
    options: [
      { id: 'marea-serena-60', durationLabel: '60 MIN', priceUsd: 85, priceCrc: '₡38.000' },
    ],
  },
  {
    id: 'marea-profunda',
    category: 'in-home',
    name: {
      es: 'MAREA PROFUNDA · DEEP TIDE',
      en: 'MAREA PROFUNDA · DEEP TIDE',
    },
    subtitle: {
      es: 'Experiencia personalizada a domicilio',
      en: 'Personalized in-home experience',
    },
    description: {
      es: 'Una experiencia personalizada con mayor dedicación a las zonas que necesitan atención.',
      en: 'A personalized experience with more time dedicated to areas that need attention.',
    },
    highlights: {
      es: ['Presión personalizada', 'Compresas tibias', 'Mayor dedicación por zonas'],
      en: ['Customized pressure', 'Warm herbal compresses', 'Focused attention to key areas'],
    },
    options: [
      { id: 'marea-profunda-90', durationLabel: '90 MIN', priceUsd: 100, priceCrc: '₡45.000' },
    ],
    featured: true,
  },
  {
    id: 'oceano-interior',
    category: 'in-home',
    name: {
      es: 'OCÉANO INTERIOR · INNER OCEAN',
      en: 'OCÉANO INTERIOR · INNER OCEAN',
    },
    subtitle: {
      es: 'Trabajo corporal completo de 120 min',
      en: 'Complete 120-min bodywork immersion',
    },
    description: {
      es: 'Una experiencia de conexión profunda que permite dedicar mayor atención a cada parte del cuerpo, integrando sus necesidades en un trabajo corporal completo.',
      en: 'A deeply immersive experience that allows more attention to each part of the body, integrating its needs into a complete bodywork session.',
    },
    highlights: {
      es: ['Trabajo corporal completo de 120 min', 'Atención integral a cada zona', 'Ritual de aromaterapia y calma'],
      en: ['Complete 120 min bodywork session', 'Attentive full-body integration', 'Aromatherapy & calm ritual'],
    },
    options: [
      { id: 'oceano-interior-120', durationLabel: '120 MIN', priceUsd: 135, priceCrc: '₡60.000' },
    ],
  },

  // Studio
  {
    id: 'anti-stress',
    category: 'studio',
    name: {
      es: 'EXPERIENCIA ANTI-ESTRÉS',
      en: 'ANTI-STRESS EXPERIENCE',
    },
    subtitle: {
      es: 'Relajación profunda en estudio',
      en: 'Deep relaxation at the studio',
    },
    description: {
      es: 'Una experiencia profundamente relajante diseñada para calmar el sistema nervioso, liberar la tensión acumulada y restaurar el equilibrio natural y el bienestar del cuerpo.',
      en: "A deeply relaxing experience designed to calm the nervous system, release accumulated tension, and restore the body's natural balance and well-being.",
    },
    highlights: {
      es: ['Aceites esenciales cálidos', 'Ambiente sonoro envolvente', 'Disponible en 60 min o 90 min'],
      en: ['Warm essential oils', 'Immersive soundscape', 'Available in 60 min or 90 min'],
    },
    options: [
      { id: 'anti-stress-60', durationLabel: '60 MIN', priceUsd: 70, priceCrc: '₡30.000' },
      { id: 'anti-stress-90', durationLabel: '90 MIN', priceUsd: 80, priceCrc: '₡35.000' },
    ],
  },
  {
    id: 'personalized-wellness',
    category: 'studio',
    name: {
      es: 'MASAJE DE BIENESTAR PERSONALIZADO',
      en: 'PERSONALIZED WELLNESS MASSAGE',
    },
    subtitle: {
      es: 'Alivio de tensión y soltura corporal',
      en: 'Muscle tension relief & ease of movement',
    },
    description: {
      es: 'Una experiencia de masaje personalizada, enfocada en aliviar la tensión muscular y atender las zonas de tensión acumulada o restricción de movimiento, favoreciendo una mayor sensación de soltura y bienestar corporal.',
      en: 'A personalized massage experience focused on relieving muscle tension and addressing areas of accumulated tension or restricted movement, encouraging greater ease of movement and overall physical well-being.',
    },
    highlights: {
      es: ['Evaluación inicial breve', 'Trabajo focalizado por zonas', 'Mayor soltura y movilidad'],
      en: ['Brief intake assessment', 'Targeted zone therapy', 'Greater ease of movement'],
    },
    options: [
      { id: 'personalized-wellness-90', durationLabel: '90 MIN', priceUsd: 100, priceCrc: '₡44.000' },
    ],
  },
  {
    id: 'deep-tissue',
    category: 'studio',
    name: {
      es: 'EXPERIENCIA DE TEJIDO PROFUNDO',
      en: 'DEEP TISSUE EXPERIENCE',
    },
    subtitle: {
      es: 'Masaje firme e intensivo en estudio',
      en: 'Firm and intensive deep bodywork',
    },
    description: {
      es: 'Un masaje firme e intensivo que trabaja las capas más profundas del tejido muscular para liberar tensiones persistentes, favorecer la función muscular y cultivar una mayor conciencia corporal.',
      en: 'A firm and intensive massage that works into the deeper layers of muscle tissue to help release persistent tension, support muscle function, and encourage greater body awareness.',
    },
    highlights: {
      es: ['Capas profundas del tejido muscular', 'Presión firme e intensiva', 'Mayor conciencia corporal'],
      en: ['Deeper layers of muscle tissue', 'Firm and intensive pressure', 'Greater body awareness'],
    },
    options: [
      { id: 'deep-tissue-90', durationLabel: '90 MIN', priceUsd: 115, priceCrc: '₡50.000' },
    ],
  },
  {
    id: 'gota-de-sal-signature',
    category: 'studio',
    name: {
      es: 'EXPERIENCIA INSIGNIA DE GOTA DE SAL',
      en: 'GOTA DE SAL SIGNATURE EXPERIENCE',
    },
    subtitle: {
      es: 'Relajación profunda, equilibrio y renovación',
      en: 'Deep relaxation, balance, and renewal',
    },
    description: {
      es: 'Una experiencia de bienestar distintiva que combina el tacto intuitivo, la conciencia corporal y técnicas corporales para promover la relajación profunda, el equilibrio y la renovación.',
      en: 'A signature wellness experience that combines intuitive touch, body awareness, and bodywork techniques to promote deep relaxation, balance, and renewal.',
    },
    highlights: {
      es: ['Experiencia distintiva de 120 min', 'Tacto intuitivo y conciencia corporal', 'Esencia • Presencia • Conexión'],
      en: ['Signature 120 min experience', 'Intuitive touch & body awareness', 'Essence • Presence • Connection'],
    },
    options: [
      { id: 'signature-120', durationLabel: '120 MIN', priceUsd: 125, priceCrc: '₡55.000' },
    ],
    featured: true,
  },
];

export const SPATIAL_SCENES: SpatialScene[] = [
  {
    id: 'scene-inhome',
    category: 'in-home',
    eyebrow: {
      es: '01 · Experiencia Spa a Domicilio',
      en: '01 · In-Home Spa Experience',
    },
    title: {
      es: 'Masaje a Domicilio, Tu Santuario',
      en: 'In-Home Massage, Your Sanctuary',
    },
    scriptTag: 'Marea Serena · Marea Profunda · Océano Interior',
    description: {
      es: 'Transformamos tu espacio con camilla profesional, linos naturales, masaje relajante o descontracturante y bienestar sin salir de casa.',
      en: 'We transform your space with a spa table, natural linens, warm botanical oils, and relaxing massage therapy without leaving home.',
    },
    image: '/images/scene-inhome.jpg',
    imageAlt: {
      es: 'Experiencia spa a domicilio con camilla de masaje relajante, linos cálidos, aceite esencial botánico y sal marina',
      en: 'In-home spa experience setup with sunlit massage table, folded linens, botanical essential oil, and sea salt for muscle relaxation',
    },
    priceBadge: '$85 – $135 · ₡38.000 – ₡60.000',
    durationBadge: '60 – 120 MIN',
    linkedServiceId: 'marea-serena',
  },
  {
    id: 'scene-studio',
    category: 'studio',
    eyebrow: {
      es: '02 · Experiencias de Masaje en Estudio',
      en: '02 · Studio Massage Experiences',
    },
    title: {
      es: 'Studio de Terapia y Calma',
      en: 'Massage Therapy Studio & Clinic',
    },
    scriptTag: 'Anti-Stress · Personalized Wellness · Deep Tissue',
    description: {
      es: 'Un studio y clínica íntima diseñada en tonos arena y madera para terapia de tejido profundo, alivio de contracturas y relajación.',
      en: 'An intimate studio and wellness clinic in warm sand and wood tones crafted for deep tissue therapy, muscle tension relief, and relaxation.',
    },
    image: '/images/scene-studio.jpg',
    imageAlt: {
      es: 'Studio y clínica holística de masaje de tejido profundo y relajación con paredes de travertino, linterna de bronce y piedras volcánicas',
      en: 'Minimalist holistic massage studio and wellness clinic with travertine walls, bronze lantern, and smooth basalt stones',
    },
    priceBadge: '$70 – $125 · ₡30.000 – ₡55.000',
    durationBadge: '60 – 120 MIN',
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
      es: 'Experiencia Insignia de Gota de Sal',
      en: 'Gota de Sal Signature Experience',
    },
    scriptTag: 'Experiencia Insignia',
    description: {
      es: 'Una experiencia de bienestar distintiva que combina el tacto intuitivo, la conciencia corporal y técnicas corporales para promover la relajación profunda, el equilibrio y la renovación.',
      en: 'A signature wellness experience that combines intuitive touch, body awareness, and bodywork techniques to promote deep relaxation, balance, and renewal.',
    },
    image: '/images/scene-signature.jpg',
    imageAlt: {
      es: 'Experiencia insignia de Gota de Sal con aceite botánico dorado, cristales de sal marina y hojas secas para relajación profunda',
      en: 'Gota de Sal Signature Experience still life with golden botanical massage oil, coarse sea salt crystals, and dried botanicals on travertine',
    },
    priceBadge: '$125 · ₡55.000',
    durationBadge: '120 MIN',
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
