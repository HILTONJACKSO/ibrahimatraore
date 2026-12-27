import React from 'react';
import { SITE_CONFIG, getCanonicalUrl, type Locale, type PageKey } from '@/config/site';
import type { SiteDictionary } from '@/i18n';

interface StructuredDataProps {
  locale: Locale;
  dict: SiteDictionary;
  page: PageKey;
}

export function StructuredData({ locale, dict, page }: StructuredDataProps) {
  const siteUrl = SITE_CONFIG.siteUrl;
  const pageUrl = getCanonicalUrl(locale, page);
  const ibrahimaId = `${siteUrl}/#ibrahima-traore`;
  const ahmedId = `${siteUrl}/#ahmed-diabate`;
  const swaId = `${siteUrl}/#sport-world-africa`;
  const kouankanId = `${siteUrl}/#kouankan-iv-sl`;
  const banajouId = `${siteUrl}/#banajou-kounka`;
  const websiteId = `${siteUrl}/#website`;

  const sameAsLinks = Object.values(SITE_CONFIG.socialLinks).filter(Boolean);
  const coFoundersRef = [{ '@id': ibrahimaId }, { '@id': ahmedId }];
  const allCompaniesRef = [{ '@id': swaId }, { '@id': kouankanId }, { '@id': banajouId }];

  const sportWorldAfricaOrg = {
    '@type': 'Organization',
    '@id': swaId,
    name: 'Sport World Africa',
    description: dict.home.companiesOverview.sportWorldAfrica.copy,
    url: `${getCanonicalUrl(locale, 'companies')}#sport-world-africa`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ES',
    },
    founder: coFoundersRef,
  };

  const kouankanOrg = {
    '@type': 'Organization',
    '@id': kouankanId,
    name: 'Kouankan IV SL',
    legalName: 'Kouankan IV SL',
    description: dict.home.companiesOverview.kouankan.copy,
    url: `${getCanonicalUrl(locale, 'companies')}#kouankan-iv-sl`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ES',
    },
    founder: coFoundersRef,
  };

  const banajouOrg = {
    '@type': 'Organization',
    '@id': banajouId,
    name: 'Banajou Kounka Transport & Immobilier',
    alternateName: [
      'BANAJOU KOUNKA TRANSPORT & IMMOBILIER',
      'Banajou Kounka',
    ],
    description: dict.home.companiesOverview.banajou.copy,
    url: `${getCanonicalUrl(locale, 'companies')}#banajou-kounka`,
    areaServed: ['US', 'GN'],
    founder: coFoundersRef,
  };

  const ibrahimaPortraits = [
    {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#portrait-ibrahima-desk`,
      url: `${siteUrl}${SITE_CONFIG.portraits.heroDesk}`,
      contentUrl: `${siteUrl}${SITE_CONFIG.portraits.heroDesk}`,
      caption: `Ibrahima Traoré — ${dict.home.hero.role}`,
      name: 'Ibrahima Traoré — Co-Founder & CEO Executive Portrait',
      description: dict.meta.home.description,
      representativeOfPage: true,
      width: 800,
      height: 840,
      creditText: 'Ibrahima Traoré & Ahmed Diabaté',
      copyrightNotice: '© Ibrahima Traoré & Ahmed Diabaté',
    },
    {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#portrait-ibrahima-office`,
      url: `${siteUrl}${SITE_CONFIG.portraits.officeStanding}`,
      contentUrl: `${siteUrl}${SITE_CONFIG.portraits.officeStanding}`,
      caption: `Ibrahima Traoré — Executive Leadership Portrait`,
      name: 'Ibrahima Traoré — Office Portrait',
      description: dict.meta.profile.description,
      width: 800,
      height: 900,
      creditText: 'Ibrahima Traoré & Ahmed Diabaté',
      copyrightNotice: '© Ibrahima Traoré & Ahmed Diabaté',
    },
  ];

  const ahmedPortraits = [
    {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#portrait-ahmed-desk`,
      url: `${siteUrl}${SITE_CONFIG.portraits.ahmedHeroDesk}`,
      contentUrl: `${siteUrl}${SITE_CONFIG.portraits.ahmedHeroDesk}`,
      caption: `Ahmed Diabaté — ${dict.home.hero.role}`,
      name: 'Ahmed Diabaté — Co-Founder & CEO Executive Portrait',
      description: dict.meta.home.description,
      representativeOfPage: true,
      width: 800,
      height: 840,
      creditText: 'Ibrahima Traoré & Ahmed Diabaté',
      copyrightNotice: '© Ibrahima Traoré & Ahmed Diabaté',
    },
    {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#portrait-ahmed-office`,
      url: `${siteUrl}${SITE_CONFIG.portraits.ahmedPortrait}`,
      contentUrl: `${siteUrl}${SITE_CONFIG.portraits.ahmedPortrait}`,
      caption: `Ahmed Diabaté — CEO of Banajou Kounka Transport & Immobilier`,
      name: 'Ahmed Diabaté — Office Portrait',
      description: dict.meta.profile.description,
      width: 800,
      height: 900,
      creditText: 'Ibrahima Traoré & Ahmed Diabaté',
      copyrightNotice: '© Ibrahima Traoré & Ahmed Diabaté',
    },
  ];

  const ibrahimaEntity: Record<string, unknown> = {
    '@type': 'Person',
    '@id': ibrahimaId,
    name: 'Ibrahima Traoré',
    givenName: 'Ibrahima',
    familyName: 'Traoré',
    alternateName: [
      'Ibrahima Traore',
      'Ibrahima Traore CEO',
      'Ibrahima Traoré — Sport World Africa',
      'Ibrahima Traoré — Kouankan IV SL',
      'Ibrahima Traoré — Banajou Kounka Transport & Immobilier',
    ],
    jobTitle: dict.home.hero.role,
    description: dict.meta.home.description,
    url: getCanonicalUrl(locale, 'home'),
    mainEntityOfPage: getCanonicalUrl(locale, 'profile'),
    image: ibrahimaPortraits,
    worksFor: allCompaniesRef,
    founder: allCompaniesRef,
    affiliation: allCompaniesRef,
    colleague: [{ '@id': ahmedId }],
    knowsLanguage: ['en', 'fr', 'es'],
    knowsAbout: [
      'Football representation',
      'European football club pathways',
      'Sporting investment',
      'Commercial transport and logistics',
      'Real estate development',
      'Sport World Africa',
      'Kouankan IV SL',
      'Banajou Kounka Transport & Immobilier',
    ],
  };

  if (SITE_CONFIG.verifiedEmail) {
    ibrahimaEntity.email = `mailto:${SITE_CONFIG.verifiedEmail}`;
  }
  if (sameAsLinks.length > 0) {
    ibrahimaEntity.sameAs = sameAsLinks;
  }

  const ahmedEntity: Record<string, unknown> = {
    '@type': 'Person',
    '@id': ahmedId,
    name: 'Ahmed Diabaté',
    givenName: 'Ahmed',
    familyName: 'Diabaté',
    alternateName: [
      'Ahmed Diabate',
      'Ahmed Diabate CEO',
      'Ahmed Diabaté — Banajou Kounka Transport & Immobilier',
      'Ahmed Diabate — BANAJOU KOUNKA TRANSPORT & IMMOBILIER',
      'Ahmed Diabaté — Sport World Africa',
      'Ahmed Diabaté — Kouankan IV SL',
    ],
    jobTitle: dict.home.hero.role,
    description: dict.meta.profile.description,
    url: getCanonicalUrl(locale, 'home'),
    mainEntityOfPage: getCanonicalUrl(locale, 'profile'),
    image: ahmedPortraits,
    worksFor: allCompaniesRef,
    founder: allCompaniesRef,
    affiliation: allCompaniesRef,
    colleague: [{ '@id': ibrahimaId }],
    knowsLanguage: ['en', 'fr', 'es'],
    knowsAbout: [
      'Transport and fleet logistics',
      'Real estate development',
      'USA and Guinea commercial operations',
      'Sporting investment',
      'Football representation',
      'Banajou Kounka Transport & Immobilier',
      'Sport World Africa',
      'Kouankan IV SL',
    ],
  };

  const pageType =
    page === 'home' || page === 'profile'
      ? 'ProfilePage'
      : page === 'contact'
      ? 'ContactPage'
      : 'WebPage';

  const pageMeta = dict.meta[page];

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ibrahima Traoré & Ahmed Diabaté',
      item: getCanonicalUrl(locale, 'home'),
    },
  ];

  if (page !== 'home') {
    const pageLabel =
      page === 'profile'
        ? dict.nav.profile
        : page === 'companies'
        ? dict.nav.companies
        : page === 'partnerships'
        ? dict.nav.partnerships
        : page === 'contact'
        ? dict.nav.contact
        : dict.nav.privacy;

    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: pageLabel,
      item: pageUrl,
    });
  }

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  const faqByLocale = {
    en: [
      {
        q: 'Who are Ibrahima Traoré and Ahmed Diabaté?',
        a: 'Ibrahima Traoré and Ahmed Diabaté are business partners, co-owners, and Co-CEOs leading Sport World Africa, Kouankan IV SL (Spain), and Banajou Kounka Transport & Immobilier (USA and Guinea).',
      },
      {
        q: 'What companies do Ibrahima Traoré and Ahmed Diabaté co-own together?',
        a: 'Together they own and lead Banajou Kounka Transport & Immobilier (transport logistics and real estate across the USA and Guinea), Sport World Africa (football representation in Spain), and Kouankan IV SL (sporting and commercial investment in Spain).',
      },
      {
        q: 'How can partners contact Ibrahima Traoré and Ahmed Diabaté?',
        a: 'Business partners, football clubs, investors, and transport or real estate stakeholders can contact their joint executive office at https://ibrahimatraore.net/en/contact/.',
      },
    ],
    fr: [
      {
        q: 'Qui sont Ibrahima Traoré et Ahmed Diabaté ?',
        a: 'Ibrahima Traoré et Ahmed Diabaté sont associés, copropriétaires et co-PDG à la tête de Sport World Africa, Kouankan IV SL (Espagne) et Banajou Kounka Transport & Immobilier (États-Unis et Guinée).',
      },
      {
        q: 'Quelles entreprises Ibrahima Traoré et Ahmed Diabaté dirigent-ils ensemble ?',
        a: 'Ils codétiennent et dirigent Banajou Kounka Transport & Immobilier (transport, logistique et promotion immobilière entre les États-Unis et la Guinée), Sport World Africa (représentation de footballeurs en Espagne) et Kouankan IV SL (investissement sportif et commercial en Espagne).',
      },
      {
        q: 'Comment contacter Ibrahima Traoré et Ahmed Diabaté ?',
        a: 'Les partenaires commerciaux, investisseurs, clubs de football et acteurs du transport ou de l’immobilier peuvent joindre leur direction conjointe sur https://ibrahimatraore.net/fr/contact/.',
      },
    ],
    es: [
      {
        q: '¿Quiénes son Ibrahima Traoré y Ahmed Diabaté?',
        a: 'Ibrahima Traoré y Ahmed Diabaté son socios empresariales, copropietarios y co-CEOs al frente de Sport World Africa, Kouankan IV SL (España) y Banajou Kounka Transport & Immobilier (Estados Unidos y Guinea).',
      },
      {
        q: '¿Qué empresas codirigen Ibrahima Traoré y Ahmed Diabaté?',
        a: 'Juntos lideran Banajou Kounka Transport & Immobilier (transporte, logística y promoción inmobiliaria entre EE. UU. y Guinea), Sport World Africa (representación futbolística en España) y Kouankan IV SL (inversión deportiva y comercial en España).',
      },
      {
        q: '¿Cómo contactar con Ibrahima Traoré y Ahmed Diabaté?',
        a: 'Los socios, inversores, clubes de fútbol y operadores de transporte o inmobiliaria pueden contactar directamente en https://ibrahimatraore.net/es/contact/.',
      },
    ],
  };

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: 'Ibrahima Traoré & Ahmed Diabaté',
      alternateName: [
        'Ibrahima Traore & Ahmed Diabate Official Website',
        'Banajou Kounka Transport & Immobilier',
        'Sport World Africa · Kouankan IV SL',
      ],
      description: dict.meta.home.description,
      inLanguage: ['en', 'fr', 'es'],
      publisher: coFoundersRef,
    },
    sportWorldAfricaOrg,
    kouankanOrg,
    banajouOrg,
    ibrahimaEntity,
    ahmedEntity,
    breadcrumbSchema,
    {
      '@type': pageType,
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageMeta.title,
      description: pageMeta.description,
      inLanguage: dict.htmlLang,
      isPartOf: { '@id': websiteId },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      mainEntity: coFoundersRef,
      primaryImageOfPage: { '@id': `${siteUrl}/#portrait-ibrahima-desk` },
      about: [...coFoundersRef, ...allCompaniesRef],
    },
  ];

  if (page === 'home' || page === 'profile') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqByLocale[locale].map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
