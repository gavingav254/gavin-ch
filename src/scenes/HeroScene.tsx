import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { DeviceTier } from '@/hooks/useDeviceTier';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { scrollState } from '@/utils/scroll';
import { SceneCanvas } from './SceneCanvas';

function Sculpture({ tier }: { tier: DeviceTier }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const current = group.current;
    if (!current) return;

    const step = Math.min(delta, 0.1);
    const time = state.clock.elapsedTime;
    const heroProgress = Math.min(1, Math.max(0, scrollState.y / window.innerHeight));

    current.rotation.y += step * 0.16;
    current.rotation.x = THREE.MathUtils.lerp(current.rotation.x, -pointer.current.y * 0.22, 0.04);
    current.rotation.z = THREE.MathUtils.lerp(current.rotation.z, pointer.current.x * 0.12, 0.04);
    current.position.x = THREE.MathUtils.lerp(current.position.x, pointer.current.x * 0.18, 0.03);
    current.position.y = Math.sin(time * 0.6) * 0.08 - heroProgress * 0.7;

    const scale = 1 - heroProgress * 0.18;
    current.scale.setScalar(THREE.MathUtils.lerp(current.scale.x, scale, 0.08));

    if (ringA.current) ringA.current.rotation.z += step * 0.4;
    if (ringB.current) ringB.current.rotation.z -= step * 0.24;
  });

  return (
    <group ref={group}>
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial color="#0f151c" metalness={1} roughness={0.22} envMapIntensity={1.6} />
        </mesh>

        <mesh scale={1.02}>
          <icosahedronGeometry args={[1.2, 2]} />
          <meshBasicMaterial color="#b7ff4a" wireframe transparent opacity={0.14} />
        </mesh>

        {tier === 'high' ? (
          <mesh scale={1.42}>
            <icosahedronGeometry args={[1.2, 3]} />
            <meshPhysicalMaterial
              color="#e7e9ed"
              metalness={0}
              roughness={0.08}
              transmission={1}
              thickness={0.7}
              ior={1.35}
              envMapIntensity={1.1}
            />
          </mesh>
        ) : null}

        <mesh scale={0.42}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#b7ff4a" />
        </mesh>
      </Float>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.012, 12, 120]} />
        <meshStandardMaterial
          color="#b7ff4a"
          metalness={0.6}
          roughness={0.3}
          emissive="#b7ff4a"
          emissiveIntensity={0.4}
        />
      </mesh>

      <mesh ref={ringB} rotation={[Math.PI / 3, -0.4, 0.2]}>
        <torusGeometry args={[2.4, 0.008, 12, 120]} />
        <meshStandardMaterial color="#e7e9ed" metalness={1} roughness={0.3} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ className }: { className?: string }) {
  const { deviceTier } = usePreferences();

  return (
    <SceneCanvas variant="hero" className={className} camera={{ position: [0, 0, 6.4], fov: 40 }}>
      <ambientLight intensity={0.25} />
      <pointLight color="#b7ff4a" intensity={8} distance={12} position={[2.5, 2, 3]} />
      <directionalLight color="#e7e9ed" intensity={0.6} position={[-4, 5, 4]} />

      <Environment resolution={deviceTier === 'high' ? 256 : 128} frames={1}>
        <Lightformer form="ring" color="#b7ff4a" intensity={2.4} position={[0, 0, -5]} scale={5} />
        <Lightformer
          form="rect"
          color="#e7e9ed"
          intensity={1.4}
          position={[-5, 3, 3]}
          scale={[6, 3, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          color="#5d7388"
          intensity={0.9}
          position={[6, -3, 2]}
          scale={[8, 2, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      <Sculpture tier={deviceTier} />

      <Sparkles
        count={deviceTier === 'low' ? 24 : 70}
        scale={[9, 6, 4]}
        size={deviceTier === 'low' ? 1.2 : 1.8}
        speed={0.2}
        opacity={0.45}
        color="#b7ff4a"
      />
    </SceneCanvas>
  );
}
