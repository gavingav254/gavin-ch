import { Component, Suspense, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { useInView } from '@/hooks/useInView';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { SceneFallback, type SceneVariant } from '@/scenes/SceneFallback';
import { cn } from '@/utils/cn';

interface SceneCanvasProps {
  children: ReactNode;
  variant?: SceneVariant;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
  /** Set when the scene itself is interactive (pointer events on the canvas). */
  interactive?: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('[scene] 3D rendering failed, showing the static fallback.', error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Host for every WebGL scene on the site.
 * Handles: WebGL availability, the visitor's 3D preference, context loss, error boundaries,
 * pausing when the scene leaves the viewport, and reducing motion.
 */
export function SceneCanvas({
  children,
  variant = 'hero',
  className,
  camera,
  interactive = false,
}: SceneCanvasProps) {
  const { threeEnabled, deviceTier, reducedMotion } = usePreferences();
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '300px' });
  const [contextLost, setContextLost] = useState(false);

  const fallback = <SceneFallback variant={variant} />;

  if (!threeEnabled || contextLost) {
    return (
      <div ref={ref} className={className} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  const dpr: [number, number] =
    deviceTier === 'high' ? [1, 2] : deviceTier === 'medium' ? [1, 1.5] : [1, 1];

  const frameloop = !inView ? 'never' : reducedMotion ? 'demand' : 'always';

  return (
    <div
      ref={ref}
      className={cn(className, interactive ? 'pointer-events-auto' : 'pointer-events-none')}
      aria-hidden="true"
    >
      <SceneErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={dpr}
            frameloop={frameloop}
            style={{ pointerEvents: interactive ? 'auto' : 'none' }}
            camera={{
              position: camera?.position ?? [0, 0, 6],
              fov: camera?.fov ?? 42,
              near: 0.1,
              far: 100,
            }}
            gl={{
              antialias: deviceTier !== 'low',
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                false,
              );
            }}
          >
            {children}
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}
