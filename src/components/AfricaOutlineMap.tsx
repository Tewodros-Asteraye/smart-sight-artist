import { useId } from 'react';

export const AFRICA_MAINLAND_PATH =
  'M122 15 Q128 16 127 21 Q124 26 128 31 Q136 33 145 36 Q153 43 158 40 Q162 35 169 38 Q181 39 197 39 Q206 39 211 45 Q217 61 227 81 Q235 97 245 109 Q254 118 263 117 Q273 112 281 113 Q283 118 275 128 Q265 143 254 156 Q243 169 237 177 Q235 186 240 201 Q244 214 235 223 Q223 231 217 241 Q212 254 205 268 Q197 281 183 288 Q169 293 158 289 Q152 281 148 265 Q142 248 136 226 Q132 208 135 192 Q134 180 125 170 Q117 161 121 148 Q121 142 113 143 Q106 143 99 136 Q88 136 74 139 Q61 143 52 140 Q41 134 31 122 Q22 111 18 101 Q18 89 21 75 Q26 62 38 49 Q49 36 58 26 Q65 20 79 20 Q96 18 112 16 Q118 15 122 15 Z';

export const MADAGASCAR_PATH =
  'M274 204 Q278 210 276 221 Q274 235 268 249 Q263 257 256 255 Q251 249 253 237 Q255 225 262 214 Q269 205 274 204 Z';

/** Projected Addis Ababa, Ethiopia coordinates in the 0 0 300 310 viewBox */
export const ETHIOPIA_MARKER = { cx: 233, cy: 124 };

export type AfricaOutlineMapVariant = 'hero' | 'about' | 'solutions' | 'dmrv';

export interface AfricaOutlineMapProps {
  variant: AfricaOutlineMapVariant;
  /** Required for variant="about" masked landscape image */
  imageHref?: string;
  className?: string;
  showMarker?: boolean;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

export function AfricaOutlineMap({
  variant,
  imageHref,
  className = '',
  showMarker = false,
  ariaLabel,
  ariaHidden,
}: AfricaOutlineMapProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `africa-clip-${uid}`;
  const fillGradId = `africa-fill-${uid}`;
  const strokeGradId = `africa-stroke-${uid}`;
  const glowFilterId = `africa-glow-${uid}`;

  const defaultHidden = ariaHidden ?? (variant === 'hero' || variant === 'about');
  const defaultLabel =
    ariaLabel ??
    (variant === 'dmrv'
      ? 'Geographically accurate outline of Africa and Madagascar without project pins or country coverage'
      : 'Geographically accurate outline of Africa and Madagascar');

  const roleProp = defaultHidden ? undefined : ('img' as const);

  return (
    <svg
      viewBox="0 0 300 310"
      className={className}
      focusable="false"
      role={roleProp}
      aria-label={defaultHidden ? undefined : defaultLabel}
      aria-hidden={defaultHidden ? true : undefined}
    >
      <defs>
        {variant === 'hero' && (
          <>
            <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
              <stop offset="50%" stopColor="rgba(253,230,138,0.82)" />
              <stop offset="100%" stopColor="rgba(163,230,53,0.72)" />
            </linearGradient>
            <radialGradient id={fillGradId} cx="52%" cy="44%" r="58%">
              <stop offset="0%" stopColor="rgba(254,240,138,0.22)" />
              <stop offset="55%" stopColor="rgba(132,204,22,0.10)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
            </radialGradient>
            <filter id={glowFilterId} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </>
        )}

        {variant === 'about' && (
          <>
            <clipPath id={clipId}>
              <path d={AFRICA_MAINLAND_PATH} />
              <path d={MADAGASCAR_PATH} />
            </clipPath>
            <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ecfccb" />
              <stop offset="50%" stopColor="#84e34a" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </>
        )}
      </defs>

      {variant === 'hero' && (
        <>
          <g fill={`url(#${fillGradId})`}>
            <path d={AFRICA_MAINLAND_PATH} className="hero-africa-fill" />
            <path d={MADAGASCAR_PATH} className="hero-africa-fill" />
          </g>
          <g
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="2.1"
            strokeLinejoin="round"
            filter={`url(#${glowFilterId})`}
          >
            <path d={AFRICA_MAINLAND_PATH} className="hero-africa-stroke" />
            <path d={MADAGASCAR_PATH} className="hero-africa-stroke" />
          </g>
        </>
      )}

      {variant === 'about' && (
        <>
          {imageHref && (
            <image
              href={imageHref}
              x="0"
              y="0"
              width="300"
              height="310"
              preserveAspectRatio="xMidYMin slice"
              clipPath={`url(#${clipId})`}
            />
          )}
          <g
            fill="rgba(8,47,27,0.16)"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          >
            <path d={AFRICA_MAINLAND_PATH} />
            <path d={MADAGASCAR_PATH} />
          </g>
        </>
      )}

      {variant === 'solutions' && (
        <>
          <g className="sol-africa-fill" strokeLinejoin="round">
            <path d={AFRICA_MAINLAND_PATH} />
            <path d={MADAGASCAR_PATH} />
          </g>
          <g className="sol-africa-contour" strokeLinejoin="round">
            <path d={AFRICA_MAINLAND_PATH} />
            <path d={MADAGASCAR_PATH} />
          </g>
        </>
      )}

      {variant === 'dmrv' && (
        <>
          <g strokeLinejoin="round">
            <path d={AFRICA_MAINLAND_PATH} />
            <path d={MADAGASCAR_PATH} />
          </g>
          <g className="dmrv-africa-contour" strokeLinejoin="round">
            <path d={AFRICA_MAINLAND_PATH} />
            <path d={MADAGASCAR_PATH} />
          </g>
        </>
      )}

      {showMarker && variant !== 'dmrv' && (
        <g>
          <circle
            cx={ETHIOPIA_MARKER.cx}
            cy={ETHIOPIA_MARKER.cy}
            r="4.5"
            fill="#bef264"
            stroke={variant === 'about' ? '#082f1b' : undefined}
            strokeWidth={variant === 'about' ? 1.5 : undefined}
          />
          <circle
            cx={ETHIOPIA_MARKER.cx}
            cy={ETHIOPIA_MARKER.cy}
            r="11"
            fill="none"
            stroke={variant === 'about' ? '#bef264' : 'rgba(190,242,100,0.65)'}
            strokeWidth="1.3"
            className="hero-africa-pulse"
          />
        </g>
      )}
    </svg>
  );
}
