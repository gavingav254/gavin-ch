import { cn } from '@/utils/cn';

export type SceneVariant = 'hero' | 'intro' | 'lab' | 'detail';

/**
 * Static stand-in used whenever 3D is unavailable, switched off or reduced.
 * It is deliberately quiet: the story never depends on WebGL being present.
 */
export function SceneFallback({ variant = 'hero', className }: { variant?: SceneVariant; className?: string }) {
  const showFigure = variant === 'hero' || variant === 'intro' || variant === 'detail';

  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(183,255,74,0.10), rgba(8,10,13,0) 60%)',
        }}
      />
      <div className="grid-lines absolute inset-0 opacity-70" />

      {showFigure ? (
        <svg
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 text-soft/25"
          aria-hidden="true"
          focusable="false"
        >
          <polygon
            points="200,36 342,118 342,282 200,364 58,282 58,118"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <polygon
            points="200,84 302,142 302,258 200,316 98,258 98,142"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.6"
          />
          <g stroke="currentColor" strokeWidth="1" opacity="0.45">
            <line x1="200" y1="36" x2="200" y2="84" />
            <line x1="342" y1="118" x2="302" y2="142" />
            <line x1="342" y1="282" x2="302" y2="258" />
            <line x1="200" y1="364" x2="200" y2="316" />
            <line x1="58" y1="282" x2="98" y2="258" />
            <line x1="58" y1="118" x2="98" y2="142" />
          </g>
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="52"
            fill="none"
            stroke="#b7ff4a"
            strokeOpacity="0.35"
            strokeWidth="1"
            transform="rotate(-18 200 200)"
          />
          <circle cx="200" cy="200" r="4" fill="#b7ff4a" />
        </svg>
      ) : null}

      <p className="tech-label absolute bottom-4 left-4">Static view</p>
    </div>
  );
}
