import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG, getLocalizedPath, type Locale } from '@/config/site';
import type { SiteDictionary } from '@/i18n';
import { ExecutivePortraitCard } from './PitchGeometry';
import { SignatureLogo } from './SignatureLogo';

interface CeoMessageSectionProps {
  locale: Locale;
  dict: SiteDictionary;
  sectionTheme?: 'ivory' | 'sage';
}

/**
 * Joint "Message from the Co-CEOs" section featuring both Co-Founders
 * (Ibrahima Traoré & Ahmed Diabaté), dual desk portraits, and joint sign-off.
 */
export function CeoMessageSection({
  locale,
  dict,
  sectionTheme = 'ivory',
}: CeoMessageSectionProps) {
  const msg = dict.ceoMessage;
  const bgClass = sectionTheme === 'sage' ? 'section-sage' : 'section-ivory';

  return (
    <section
      className={`section ${bgClass} ceo-message-section`}
      aria-labelledby="ceo-message-heading"
    >
      <div className="container">
        <div className="ceo-message-grid">
          {/* Left Column: Dual Co-Founder Executive Portraits */}
          <div className="ceo-message-portrait-col">
            <div className="ceo-dual-portrait-grid">
              <ExecutivePortraitCard
                src={SITE_CONFIG.portraits.heroDesk}
                alt={`${msg.founderOneCaption} — ${msg.role}`}
                caption={msg.founderOneCaption}
                subcaption={msg.jurisdiction}
                aspectRatio="4 / 4.5"
              />
              <ExecutivePortraitCard
                src={SITE_CONFIG.portraits.ahmedHeroDesk}
                alt={`${msg.founderTwoCaption} — ${msg.role}`}
                caption={msg.founderTwoCaption}
                subcaption={msg.jurisdiction}
                aspectRatio="4 / 4.5"
              />
            </div>
          </div>

          {/* Right Column: Joint Architectural Executive Letterhead */}
          <article className="ceo-letter-card">
            <div className="ceo-letter-top-bar">
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                {msg.eyebrow}
              </span>
              <svg
                className="ceo-letter-monogram"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="60"
                  height="60"
                  rx="2"
                  fill="#173B38"
                  stroke="#A17D43"
                  strokeWidth="1.5"
                />
                <text
                  x="32"
                  y="28"
                  textAnchor="middle"
                  fill="#F7F5EF"
                  fontFamily="var(--font-serif)"
                  fontSize="14"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  IT
                </text>
                <line
                  x1="16"
                  y1="32"
                  x2="48"
                  y2="32"
                  stroke="#A17D43"
                  strokeWidth="1"
                />
                <text
                  x="32"
                  y="49"
                  textAnchor="middle"
                  fill="#F7F5EF"
                  fontFamily="var(--font-serif)"
                  fontSize="14"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  AD
                </text>
              </svg>
            </div>

            <blockquote className="ceo-quote-headline" id="ceo-message-heading">
              {msg.quoteHeadline}
            </blockquote>

            <p className="ceo-salutation">{msg.salutation}</p>

            <div className="ceo-letter-body">
              <p className="body-copy ceo-dropcap-paragraph">{msg.paragraph1}</p>
              <p className="body-copy">{msg.paragraph2}</p>
              <p className="body-copy">{msg.paragraph3}</p>
            </div>

            <footer className="ceo-letter-footer">
              <div className="ceo-signoff-block">
                <span className="ceo-signoff-label">{msg.signOffLabel}</span>
                <SignatureLogo
                  variant="forest"
                  className="ceo-letter-signature"
                  ariaLabel={msg.name}
                  includeSelectableText={false}
                />
                <p className="ceo-signoff-name">{msg.name}</p>
                <p className="ceo-signoff-role">{msg.role}</p>
              </div>

              <div className="ceo-letter-action">
                <Link
                  href={getLocalizedPath(locale, 'contact')}
                  className="editorial-link"
                >
                  <span>{msg.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
