import type { Metadata } from 'next';
import {
  SITE_CONFIG,
  getCanonicalUrl,
  getLanguageAlternates,
  type Locale,
  type PageKey,
} from '@/config/site';
import { getDictionary } from '@/i18n';

export function buildPageMetadata(locale: Locale, page: PageKey): Metadata {
  const dict = getDictionary(locale);
  const meta = dict.meta[page];
  const canonicalUrl = getCanonicalUrl(locale, page);
  const alternates = getLanguageAlternates(page);
  const ogImageUrl = `${SITE_CONFIG.siteUrl}/brand/og-${locale}.png`;

  const verificationOther: Record<string, string> = {};
  if (SITE_CONFIG.bingSiteVerification) {
    verificationOther['msvalidate.01'] = SITE_CONFIG.bingSiteVerification;
  }

  const ibrahimaPortraitUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.portraits.heroDesk}`;
  const ahmedPortraitUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.portraits.ahmedHeroDesk}`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: SITE_CONFIG.name,
    authors: [
      { name: 'Ibrahima Traoré', url: SITE_CONFIG.siteUrl },
      { name: 'Ahmed Diabaté', url: SITE_CONFIG.siteUrl },
    ],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    keywords: [
      'Ibrahima Traore',
      'Ibrahima Traoré',
      'Ahmed Diabate',
      'Ahmed Diabaté',
      'Ibrahima Traore Ahmed Diabate',
      'Banajou Kounka Transport & Immobilier',
      'Banajou Kounka',
      'Sport World Africa',
      'Kouankan IV SL',
      'CEO Spain USA Guinea',
      'Transport Logistics Real Estate Guinea USA',
      'Football Representation Spain',
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: alternates,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: dict.ogLocale,
      alternateLocale: ['en_US', 'fr_FR', 'es_ES'].filter((l) => l !== dict.ogLocale),
      type: page === 'profile' ? 'profile' : 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${dict.home.hero.role}`,
        },
        {
          url: ibrahimaPortraitUrl,
          width: 800,
          height: 840,
          alt: `Ibrahima Traoré — Co-Founder & CEO (${dict.home.hero.entitiesValue})`,
        },
        {
          url: ahmedPortraitUrl,
          width: 800,
          height: 840,
          alt: `Ahmed Diabaté — Co-Founder & CEO (Banajou Kounka Transport & Immobilier)`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [ogImageUrl, ibrahimaPortraitUrl, ahmedPortraitUrl],
    },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(SITE_CONFIG.googleSiteVerification || Object.keys(verificationOther).length > 0
      ? {
          verification: {
            ...(SITE_CONFIG.googleSiteVerification
              ? { google: SITE_CONFIG.googleSiteVerification }
              : {}),
            ...(Object.keys(verificationOther).length > 0 ? { other: verificationOther } : {}),
          },
        }
      : {}),
  };
}
