/**
 * Centralized production site configuration.
 * Only verified business facts present in this repository belong here.
 * Do not add fabricated addresses, ratings, pricing, or social handles.
 */
export const SITE_CONFIG = {
  brandName: 'ShiftEduTech',
  alternateName: 'Shift EduTech',
  siteName: 'ShiftEduTech',
  productionUrl: 'https://javacourse.melmaatech.in/',
  defaultTitle: 'Full Stack Java Course in Hyderabad with Placement',
  defaultDescription:
    'Join a 4-month Full Stack Java course in Hyderabad with placement support. Learn at Kondapur/KPHB or Eluru with Rama Chandra Rao. Book 3 free demo classes.',
  ogImageUrl: 'https://javacourse.melmaatech.in/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  logoUrl: 'https://javacourse.melmaatech.in/favicon.png',
  roadmapPdfPath: '/ShiftEduTech_Full_Stack_Java_RoadMap_2027.pdf',
  locale: 'en_IN',
  languages: ['en', 'te'] as const,
  foundingYear: '2017',
  themeColor: '#f97316',
  contact: {
    phoneDisplay: '+91 96405 91713',
    phoneHref: 'tel:+919640591713',
    phoneE164: '+919640591713',
    supportEmail: 'support@melmaa.com',
    supportEmailHref: 'mailto:support@melmaa.com',
    hrEmail: 'hr.shiftedutech@gmail.com',
    hrEmailHref: 'mailto:hr.shiftedutech@gmail.com',
    mapsUrl: 'https://share.google/AoRNyJz3Xge8wSQ73',
    locationsSummary: 'KPHB – Hyderabad & Eluru – AP',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/ShiftEduTech/',
    instagram: 'https://www.instagram.com/ShiftEduTech/',
    founderLinkedin: 'https://linkedin.com/in/ramachandraraop',
    founderInstagram: 'https://www.instagram.com/ramesh7._/',
  },
} as const;
