import { CONTACT_INFO, SPA_SERVICES, type Language } from '../data/spaData';

export const SITE_ORIGIN = 'https://www.gotadesalspa.com';

export const SEO_CONFIG: Record<
  Language,
  {
    path: string;
    canonical: string;
    locale: string;
    alternateLocale: string;
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogSiteName: string;
    ogImageAlt: string;
    businessName: string;
    alternateName: string;
    businessDescription: string;
    founderJobTitle: string;
    catalogName: string;
  }
> = {
  es: {
    path: '/',
    canonical: `${SITE_ORIGIN}/`,
    locale: 'es_CR',
    alternateLocale: 'en_US',
    title: 'Gota de Sal — Experiencia Spa | Masaje Terapéutico, Relajante y Studio Holístico',
    description:
      'Gota de Sal — Experiencia Spa en Costa Rica. Terapia de masaje relajante, descontracturante, tejido profundo y bienestar holístico con terapeuta especializada en clínica, studio y a domicilio.',
    keywords:
      'Masaje, Terapia, Terapeuta, Relajante, Experiencia Spa, Contractura, Bienestar, Tejido Profundo, Descontracturante, Relajación, Holístico, Clínica, Studio',
    ogTitle: 'Gota de Sal — Experiencia Spa | Masaje Terapéutico, Relajante y Studio Holístico',
    ogDescription:
      'Terapia de masaje relajante, descontracturante, tejido profundo y bienestar holístico en Costa Rica. Sesiones en studio y spa a domicilio.',
    ogSiteName: 'Gota de Sal — Experiencia Spa',
    ogImageAlt: 'Studio holístico Gota de Sal — Experiencia Spa para masaje relajante y terapia corporal',
    businessName: 'Gota de Sal — Experiencia Spa',
    alternateName: 'Gota de Sal Studio',
    businessDescription:
      'Experiencia spa y clínica de terapia de masaje en Costa Rica. Masaje relajante, descontracturante para alivio de contractura, tejido profundo y bienestar holístico en studio o a domicilio.',
    founderJobTitle: 'Terapeuta de Masaje Holístico y Bienestar',
    catalogName: 'Carta de Masajes y Experiencias Spa',
  },
  en: {
    path: '/en/',
    canonical: `${SITE_ORIGIN}/en/`,
    locale: 'en_US',
    alternateLocale: 'es_CR',
    title: 'Gota de Sal — Spa Experience | Holistic, Relaxing & Deep Tissue Massage Studio',
    description:
      'Gota de Sal — Holistic Spa Experience in Costa Rica. Relaxing massage therapy, deep tissue, muscle tension relief, and muscle relaxation with a dedicated therapist at our studio clinic or in-home.',
    keywords:
      'Massage, Therapy, Therapist, Relaxing, Spa Experience, Muscle Tension, Well-being, Deep Tissue, Muscle Relaxation, Relaxation, Holistic, Clinic, Studio',
    ogTitle: 'Gota de Sal — Spa Experience | Holistic, Relaxing & Deep Tissue Massage Studio',
    ogDescription:
      'Holistic massage therapy, deep tissue, and muscle relaxation in Costa Rica. Book an in-home or studio spa experience for lasting well-being.',
    ogSiteName: 'Gota de Sal — Spa Experience',
    ogImageAlt: 'Gota de Sal holistic massage therapy studio and spa clinic sanctuary',
    businessName: 'Gota de Sal — Spa Experience',
    alternateName: 'Gota de Sal Massage Therapy Studio',
    businessDescription:
      'Holistic massage therapy studio and wellness clinic in Costa Rica offering relaxing massage, deep tissue bodywork, muscle tension relief, and in-home spa experiences for complete well-being.',
    founderJobTitle: 'Holistic Massage Therapist',
    catalogName: 'Massage Therapy & Spa Experience Menu',
  },
};

export function detectLanguageFromPath(pathname: string): Language {
  const normalized = pathname.toLowerCase();
  if (normalized === '/en' || normalized.startsWith('/en/')) {
    return 'en';
  }
  return 'es';
}

export function buildStructuredData(lang: Language) {
  const cfg = SEO_CONFIG[lang];

  return {
    '@context': 'https://schema.org',
    '@type': ['HealthAndBeautyBusiness', 'DaySpa', 'LocalBusiness'],
    '@id': `${SITE_ORIGIN}/#business`,
    name: cfg.businessName,
    alternateName: cfg.alternateName,
    url: cfg.canonical,
    inLanguage: lang,
    description: cfg.businessDescription,
    slogan: CONTACT_INFO.tagline,
    logo: `${SITE_ORIGIN}/images/gota-de-sal-logo.png`,
    image: [
      `${SITE_ORIGIN}/images/scene-studio.jpg`,
      `${SITE_ORIGIN}/images/scene-inhome.jpg`,
      `${SITE_ORIGIN}/images/scene-signature.jpg`,
      `${SITE_ORIGIN}/images/scene-essence.jpg`,
    ],
    telephone: '+50687316137',
    email: CONTACT_INFO.email,
    priceRange: '$70 - $135',
    currenciesAccepted: 'USD, CRC',
    areaServed: {
      '@type': 'Country',
      name: CONTACT_INFO.location,
    },
    founder: {
      '@type': 'Person',
      name: CONTACT_INFO.recipientName,
      jobTitle: cfg.founderJobTitle,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'reservations',
      name: CONTACT_INFO.recipientName,
      telephone: '+50687316137',
      email: CONTACT_INFO.email,
      availableLanguage: lang === 'en' ? ['English', 'Spanish'] : ['Spanish', 'English'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: cfg.catalogName,
      itemListElement: SPA_SERVICES.map((service) => {
        const primaryOpt = service.options[0];
        const modeLabel =
          service.category === 'in-home'
            ? lang === 'es'
              ? 'Experiencia Spa a Domicilio'
              : 'In-Home Spa Experience'
            : lang === 'es'
              ? 'Experiencias de Masaje en Estudio'
              : 'Studio Massage Experiences';
        const priceSummary = service.options
          .map((o) => `$${o.priceUsd} / ${o.priceCrc} · ${o.durationLabel}`)
          .join(' | ');
        const localizedName = service.name[lang];
        return {
          '@type': 'Offer',
          name: `${localizedName} (${modeLabel} · ${priceSummary})`,
          price: String(primaryOpt.priceUsd),
          priceCurrency: 'USD',
          itemOffered: {
            '@type': 'Service',
            name: localizedName,
            serviceType: modeLabel,
            description: `${service.description[lang]} (${priceSummary})`,
          },
        };
      }),
    },
  };
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

export function syncDocumentSeo(lang: Language) {
  const cfg = SEO_CONFIG[lang];

  document.documentElement.lang = lang;
  document.title = cfg.title;

  setMetaContent('meta[name="description"]', cfg.description);
  setMetaContent('meta[name="keywords"]', cfg.keywords);
  setMetaContent('meta[property="og:title"]', cfg.ogTitle);
  setMetaContent('meta[property="og:description"]', cfg.ogDescription);
  setMetaContent('meta[property="og:url"]', cfg.canonical);
  setMetaContent('meta[property="og:locale"]', cfg.locale);
  setMetaContent('meta[property="og:locale:alternate"]', cfg.alternateLocale);
  setMetaContent('meta[property="og:site_name"]', cfg.ogSiteName);
  setMetaContent('meta[property="og:image:alt"]', cfg.ogImageAlt);
  setMetaContent('meta[name="twitter:title"]', cfg.ogTitle);
  setMetaContent('meta[name="twitter:description"]', cfg.ogDescription);

  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', cfg.canonical);
  }

  let jsonLdScript = document.getElementById('seo-jsonld') as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'seo-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = JSON.stringify(buildStructuredData(lang));
}
