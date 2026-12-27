import React from 'react';
import { SITE_CONFIG } from '@/config/site';

interface HeroPitchCompositionProps {
  jurisdictionLabel: string;
  jurisdictionValue: string;
  entitiesLabel: string;
  entitiesValue: string;
  founderOneName: string;
  founderOneRole: string;
  founderTwoName: string;
  founderTwoRole: string;
  ariaLabel: string;
}

export function HeroPitchComposition({
  jurisdictionLabel,
  jurisdictionValue,
  entitiesLabel,
  entitiesValue,
  founderOneName,
  founderOneRole,
  founderTwoName,
  founderTwoRole,
  ariaLabel,
}: HeroPitchCompositionProps) {
  const founderOneImg = SITE_CONFIG.portraits.heroDesk;
  const founderOneWebp = founderOneImg.replace(/\.jpg$/i, '.webp');
  const founderTwoImg = SITE_CONFIG.portraits.ahmedHeroDesk;
  const founderTwoWebp = founderTwoImg.replace(/\.jpg$/i, '.webp');

  return (
    <div className="pitch-architectural-frame" aria-label={ariaLabel}>
      <div className="hero-dual-stage">
        <div className="hero-dual-portraits">
          {/* Co-Founder 1: Ibrahima Traore */}
          <figure className="hero-founder-card">
            <div className="hero-founder-photo-wrap">
              <picture>
                <source srcSet={founderOneWebp} type="image/webp" />
                <img
                  src={founderOneImg}
                  alt={`${founderOneName} — ${founderOneRole}`}
                  width={800}
                  height={840}
                  fetchPriority="high"
                />
              </picture>
            </div>
            <figcaption className="hero-founder-caption">
              <span className="hero-founder-name">{founderOneName}</span>
              <span className="hero-founder-role">{founderOneRole}</span>
            </figcaption>
          </figure>

          {/* Co-Founder 2: Ahmed Diabate */}
          <figure className="hero-founder-card">
            <div className="hero-founder-photo-wrap">
              <picture>
                <source srcSet={founderTwoWebp} type="image/webp" />
                <img
                  src={founderTwoImg}
                  alt={`${founderTwoName} — ${founderTwoRole}`}
                  width={800}
                  height={840}
                  fetchPriority="high"
                />
              </picture>
            </div>
            <figcaption className="hero-founder-caption">
              <span className="hero-founder-name">{founderTwoName}</span>
              <span className="hero-founder-role">{founderTwoRole}</span>
            </figcaption>
          </figure>
        </div>

        {/* Centered Joint Co-Ownership Crest Seal */}
        <div className="hero-joint-crest" aria-hidden="true">
          <img
            src="/brand/monogram-joint.svg"
            alt=""
            width={40}
            height={40}
            style={{ borderRadius: '50%' }}
          />
        </div>
      </div>

      {/* Executive Metadata Strip */}
      <div className="hero-meta-strip">
        <div>
          <span className="meta-item-label">{jurisdictionLabel}</span>
          <span className="meta-item-value">{jurisdictionValue}</span>
        </div>
        <div>
          <span className="meta-item-label">{entitiesLabel}</span>
          <span className="meta-item-value">{entitiesValue}</span>
        </div>
      </div>
    </div>
  );
}

interface ExecutivePortraitCardProps {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  aspectRatio?: string;
  objectPosition?: string;
}

export function ExecutivePortraitCard({
  src,
  alt,
  caption,
  subcaption,
  aspectRatio = '4 / 4.5',
  objectPosition = 'center top',
}: ExecutivePortraitCardProps) {
  const webpSrc = src.replace(/\.jpg$/i, '.webp');

  return (
    <figure className="pitch-architectural-frame" style={{ margin: 0 }}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio,
          overflow: 'hidden',
          backgroundColor: '#173B38',
          border: '1px solid rgba(161, 125, 67, 0.45)',
        }}
      >
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition,
              display: 'block',
            }}
          />
        </picture>
      </div>
      {(caption || subcaption) && (
        <figcaption style={{ marginTop: '1.15rem' }}>
          {caption && (
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                fontWeight: 600,
                color: 'var(--color-text-main)',
              }}
            >
              {caption}
            </p>
          )}
          {subcaption && (
            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-supporting)',
                marginTop: '0.2rem',
              }}
            >
              {subcaption}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export function StatementPitchGraphic() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxWidth: '320px', height: 'auto', justifySelf: 'end' }}
      aria-hidden="true"
    >
      <circle
        cx="160"
        cy="110"
        r="86"
        stroke="#A17D43"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <circle
        cx="160"
        cy="110"
        r="54"
        stroke="#F7F5EF"
        strokeWidth="1"
        strokeOpacity="0.22"
      />
      <line
        x1="20"
        y1="110"
        x2="300"
        y2="110"
        stroke="#A17D43"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      <path
        d="M 48 176 C 104 146, 160 110, 272 44"
        stroke="#A17D43"
        strokeWidth="1.6"
        strokeDasharray="4 6"
      />
      <circle cx="160" cy="110" r="4.5" fill="#A17D43" />
      <circle cx="48" cy="176" r="3.5" fill="#F7F5EF" fillOpacity="0.7" />
      <circle cx="272" cy="44" r="3.5" fill="#A17D43" />
    </svg>
  );
}
