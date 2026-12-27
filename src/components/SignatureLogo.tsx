import React from 'react';

export interface SignatureLogoProps {
  variant?: 'forest' | 'ivory' | 'monochrome';
  className?: string;
  includeSelectableText?: boolean;
  ariaLabel?: string;
  compact?: boolean;
  subtitle?: string;
}

export function SignatureLogo({
  variant = 'forest',
  className = 'brand-signature-svg',
  includeSelectableText = true,
  ariaLabel = 'Ibrahima Traoré & Ahmed Diabaté',
  compact = false,
  subtitle,
}: SignatureLogoProps) {
  const isIvory = variant === 'ivory';
  const textColor = isIvory
    ? '#F7F5EF'
    : variant === 'monochrome'
    ? '#172522'
    : '#173B38';
  const accentColor = isIvory
    ? '#D2AF74'
    : variant === 'monochrome'
    ? '#172522'
    : '#A17D43';
  const sealBg = isIvory ? 'rgba(247, 245, 239, 0.08)' : '#173B38';
  const sealBorder = isIvory ? 'rgba(210, 175, 116, 0.72)' : '#A17D43';
  const sealText = '#F7F5EF';

  return (
    <span
      className={`joint-brand-lockup ${compact ? 'joint-brand-lockup-compact' : ''} ${className}`}
      style={{ color: textColor }}
    >
      <span
        className="joint-brand-seal"
        style={{
          backgroundColor: sealBg,
          borderColor: sealBorder,
          color: sealText,
        }}
        aria-hidden="true"
      >
        <span>IT</span>
        <span className="joint-brand-seal-dot" style={{ color: accentColor }}>
          ·
        </span>
        <span>AD</span>
      </span>

      <span className="joint-brand-text-group">
        <span className="joint-brand-names">
          Ibrahima Traoré{' '}
          <span className="joint-brand-amp" style={{ color: accentColor }}>
            &amp;
          </span>{' '}
          Ahmed Diabaté
        </span>
        {subtitle && (
          <span
            className="joint-brand-subtitle"
            style={{
              color: isIvory ? 'rgba(247, 245, 239, 0.72)' : 'var(--color-text-supporting)',
            }}
          >
            {subtitle}
          </span>
        )}
      </span>
      {includeSelectableText && <span className="sr-only">{ariaLabel}</span>}
    </span>
  );
}
