import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'white-medallion' | 'white' | 'bronze' | 'espresso';
}

const LOGO_SRC = '/images/gota-de-sal-logo.png';

/**
 * Renders the Gota de Sal brand logo image across branding placements
 * while preserving the existing medallion/transparent container styles.
 */
export const SpiralDropletLogo: React.FC<LogoProps> = ({
  className = '',
  size = 44,
  variant = 'white-medallion',
}) => {
  if (variant === 'white-medallion') {
    return (
      <span
        className={className}
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: size,
          height: size,
          borderRadius: '9999px',
          backgroundColor: '#3D2B1F',
          border: '1.5px solid #8C6A43',
          boxShadow: 'inset 0 0 0 2.5px #3D2B1F, inset 0 0 0 3.25px rgba(250, 248, 244, 0.22)',
          overflow: 'hidden',
          padding: Math.max(4, Math.round(size * 0.14)),
        }}
      >
        <img
          src={LOGO_SRC}
          alt=""
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </span>
    );
  }

  if (variant === 'bronze' || variant === 'espresso') {
    const fill = variant === 'bronze' ? '#8C6A43' : '#3D2B1F';
    return (
      <span
        className={className}
        aria-hidden="true"
        style={{
          display: 'inline-block',
          flexShrink: 0,
          width: size,
          height: size,
          backgroundColor: fill,
          WebkitMaskImage: `url(${LOGO_SRC})`,
          maskImage: `url(${LOGO_SRC})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
      />
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        objectFit: 'contain',
      }}
    />
  );
};

interface BotanicalProps {
  className?: string;
}

/**
 * Recreates the Fibonacci nautilus / botanical tree line-art motif:
 * golden-ratio spiral chambers unfurling into delicate organic leaves and roots.
 */
export const FibonacciBotanical: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle golden-ratio construction arcs */}
    <circle
      cx="210"
      cy="210"
      r="192"
      stroke="currentColor"
      strokeOpacity="0.14"
      strokeWidth="0.9"
      strokeDasharray="3 6"
    />
    <circle cx="210" cy="210" r="158" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />

    {/* Primary Fibonacci Nautilus Spiral */}
    <path
      d="M210 356C128 356 64 292 64 210C64 132 124 72 200 72C264 72 316 122 316 186C316 238 274 280 222 280C180 280 146 246 146 204C146 171 172 145 205 145C231 145 252 166 252 192C252 212 236 228 216 228C200 228 188 216 188 201C188 189 197 180 208 180C216 180 223 187 223 195"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />

    {/* Nautilus radial chamber lines */}
    <path
      d="M208 195C192 172 166 150 132 146M216 204C226 175 248 140 278 118M218 214C244 220 274 218 308 204M204 222C196 252 196 286 208 326M192 212C158 228 124 252 94 284"
      stroke="currentColor"
      strokeOpacity="0.28"
      strokeWidth="0.95"
      strokeLinecap="round"
    />

    {/* Organic botanical tree trunk & branches emerging from the spiral */}
    <path
      d="M210 356C210 318 206 290 212 252M212 252C217 216 238 176 268 136M212 252C192 220 166 196 132 176M238 182C264 176 288 164 312 144M178 210C156 198 138 178 126 152"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />

    {/* Botanical leaves along the golden spiral */}
    <path
      d="M268 136C276 116 294 106 308 106C305 122 292 138 268 136Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M294 156C314 146 334 148 344 158C330 168 310 170 294 156Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M244 106C250 86 264 72 278 68C278 84 268 100 244 106Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M150 112C136 94 134 76 142 64C154 74 160 92 150 112Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M132 176C112 168 94 172 82 184C96 192 116 192 132 176Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <path
      d="M104 236C84 238 68 250 62 264C78 266 96 256 104 236Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.06"
    />

    {/* Delicate roots beneath */}
    <path
      d="M210 356C198 372 180 382 162 386M210 356C224 374 242 384 262 386M210 356C210 374 208 388 204 398"
      stroke="currentColor"
      strokeOpacity="0.55"
      strokeWidth="1.15"
      strokeLinecap="round"
    />

    {/* Fine salt-crystal nodes */}
    <circle cx="210" cy="195" r="2.6" fill="currentColor" fillOpacity="0.5" />
    <circle cx="316" cy="186" r="2" fill="currentColor" fillOpacity="0.35" />
    <circle cx="94" cy="156" r="1.8" fill="currentColor" fillOpacity="0.35" />
    <circle cx="288" cy="272" r="1.8" fill="currentColor" fillOpacity="0.3" />
  </svg>
);

export const BotanicalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`botanical-divider ${className}`} aria-hidden="true">
    <svg width="160" height="22" viewBox="0 0 160 22" fill="none">
      <line x1="0" y1="11" x2="58" y2="11" stroke="currentColor" strokeOpacity="0.35" />
      <path
        d="M80 3C80 3 74 9.5 74 13.5C74 16.8 76.7 19.5 80 19.5C83.3 19.5 86 16.8 86 13.5C86 9.5 80 3 80 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M80 17C77.8 17 76.3 15.4 76.3 13.5C76.3 11.8 77.7 10.4 79.4 10.4C80.8 10.4 81.9 11.5 81.9 12.9C81.9 14 81 14.9 79.9 14.9"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <line x1="102" y1="11" x2="160" y2="11" stroke="currentColor" strokeOpacity="0.35" />
    </svg>
  </div>
);
