import type { MediaMotif, ProjectMedia as ProjectMediaType } from '@/types';
import { cn } from '@/utils/cn';

function MotifArt({ motif }: { motif: MediaMotif }) {
  const stroke = 'currentColor';

  switch (motif) {
    case 'assistant':
      return (
        <g fill="none" stroke={stroke}>
          <circle cx="160" cy="96" r="62" strokeOpacity="0.18" />
          <circle cx="160" cy="96" r="42" strokeOpacity="0.32" />
          <circle cx="160" cy="96" r="7" fill="#b7ff4a" stroke="none" />
          {[-64, -48, -32, -16, 0, 16, 32, 48, 64].map((offset, index) => (
            <line
              key={offset}
              x1={160 + offset}
              y1={96 - (index % 2 === 0 ? 10 : 18)}
              x2={160 + offset}
              y2={96 + (index % 2 === 0 ? 10 : 18)}
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
          ))}
        </g>
      );
    case 'marketplace':
      return (
        <g fill="none" stroke={stroke} strokeOpacity="0.35">
          <path d="M60 150 L120 70 L200 120 L260 60" />
          <path d="M120 70 L160 160 L200 120" strokeOpacity="0.2" />
          <circle cx="60" cy="150" r="5" fill="#b7ff4a" stroke="none" />
          <circle cx="120" cy="70" r="5" />
          <circle cx="200" cy="120" r="5" />
          <circle cx="260" cy="60" r="5" fill="#b7ff4a" stroke="none" />
          <circle cx="160" cy="160" r="4" strokeOpacity="0.5" />
        </g>
      );
    case 'streaming':
      return (
        <g fill="none" stroke={stroke}>
          <rect x="70" y="52" width="180" height="104" strokeOpacity="0.28" />
          <rect x="82" y="64" width="156" height="80" strokeOpacity="0.18" />
          <path d="M150 86 L184 104 L150 122 Z" fill="#b7ff4a" stroke="none" />
          <line x1="70" y1="168" x2="250" y2="168" strokeOpacity="0.25" />
          <line x1="70" y1="168" x2="150" y2="168" stroke="#b7ff4a" strokeOpacity="0.9" />
        </g>
      );
    case 'food':
      return (
        <g fill="none" stroke={stroke}>
          <path d="M52 140 C 96 60, 150 160, 196 92 S 250 78, 268 62" strokeOpacity="0.35" />
          <circle cx="52" cy="140" r="5" />
          <circle cx="196" cy="92" r="5" strokeOpacity="0.6" />
          <circle cx="268" cy="62" r="6" fill="#b7ff4a" stroke="none" />
          <path d="M268 62 l-6 14 h12 z" fill="#b7ff4a" stroke="none" opacity="0.5" />
        </g>
      );
    case 'language':
      return (
        <g fill="none" stroke={stroke} strokeWidth="1.5">
          <path d="M92 66 L72 96 L92 126" strokeOpacity="0.45" />
          <path d="M228 66 L248 96 L228 126" strokeOpacity="0.45" />
          <line x1="112" y1="80" x2="180" y2="80" stroke="#b7ff4a" />
          <line x1="112" y1="96" x2="208" y2="96" strokeOpacity="0.4" />
          <line x1="112" y1="112" x2="164" y2="112" strokeOpacity="0.25" />
          <line x1="150" y1="150" x2="170" y2="150" strokeOpacity="0.2" />
        </g>
      );
    case 'service':
      return (
        <g fill="none" stroke={stroke}>
          <path d="M40 150 L110 120 L176 138 L240 84 L284 96" strokeOpacity="0.32" />
          <path d="M40 60 L110 120" strokeOpacity="0.15" />
          <circle cx="40" cy="150" r="5" />
          <circle cx="110" cy="120" r="5" />
          <circle cx="176" cy="138" r="5" />
          <circle cx="240" cy="84" r="6" fill="#b7ff4a" stroke="none" />
          <circle cx="284" cy="96" r="4" strokeOpacity="0.5" />
        </g>
      );
    default:
      return null;
  }
}

/**
 * Project media. Real screenshots are rendered when present; otherwise a labelled
 * placeholder is drawn, so a card is never empty and never implies a product that does not exist.
 */
export function ProjectMedia({
  media,
  className,
  showCaption = true,
}: {
  media: ProjectMediaType;
  className?: string;
  showCaption?: boolean;
}) {
  if (media.kind === 'image' && media.src) {
    return (
      <figure className={cn('overflow-hidden border border-soft/10 bg-graphite', className)}>
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        {showCaption ? (
          <figcaption className="border-t border-soft/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {media.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={cn('overflow-hidden border border-soft/10 bg-graphite', className)}>
      <div className="relative aspect-[16/10] w-full text-soft/70">
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full"
          role="img"
          aria-label={media.alt}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern id="media-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity="0.06" />
            </pattern>
          </defs>
          <rect width="320" height="200" fill="url(#media-grid)" />
          <MotifArt motif={media.motif} />
        </svg>
        <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          Preview pending
        </span>
      </div>
      {showCaption ? (
        <figcaption className="border-t border-soft/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {media.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
