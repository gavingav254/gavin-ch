import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { MediaMotif } from '@/types';
import { SceneCanvas } from './SceneCanvas';

function Geometry({ motif }: { motif: MediaMotif }) {
  switch (motif) {
    case 'assistant':
      return (
        <>
          <icosahedronGeometry args={[1.05, 1]} />
        </>
      );
    case 'marketplace':
      return <torusKnotGeometry args={[0.85, 0.24, 140, 20]} />;
    case 'streaming':
      return <torusGeometry args={[0.95, 0.3, 24, 96]} />;
    case 'food':
      return <dodecahedronGeometry args={[1.05, 0]} />;
    case 'language':
      return <octahedronGeometry args={[1.2, 0]} />;
    case 'service':
      return <icosahedronGeometry args={[1.05, 0]} />;
    default:
      return <icosahedronGeometry args={[1.05, 1]} />;
  }
}

function Artifact({ motif }: { motif: MediaMotif }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const current = mesh.current;
    if (!current) return;
    const step = Math.min(delta, 0.1);
    current.rotation.y += step * 0.22;
    current.rotation.x += step * 0.07;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={mesh}>
        <Geometry motif={motif} />
        <meshStandardMaterial color="#0f151c" metalness={1} roughness={0.24} envMapIntensity={1.5} flatShading />
      </mesh>
      <mesh scale={1.03}>
        <Geometry motif={motif} />
        <meshBasicMaterial color="#b7ff4a" wireframe transparent opacity={0.16} />
      </mesh>
    </Float>
  );
}

/** Small 3D artefact used on project case-study pages, one shape per project motif. */
export default function WorkshopScene({ motif, className }: { motif: MediaMotif; className?: string }) {
  return (
    <SceneCanvas variant="detail" className={className} camera={{ position: [0, 0, 4.6], fov: 40 }}>
      <ambientLight intensity={0.25} />
      <pointLight color="#b7ff4a" intensity={8} distance={10} position={[2, 2, 3]} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="ring" color="#b7ff4a" intensity={2.2} position={[0, 0, -5]} scale={5} />
        <Lightformer
          form="rect"
          color="#e7e9ed"
          intensity={1.2}
          position={[-5, 3, 3]}
          scale={[6, 3, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <Artifact motif={motif} />

      <Sparkles count={30} scale={[6, 4, 3]} size={1.4} speed={0.2} opacity={0.4} color="#b7ff4a" />
    </SceneCanvas>
  );
}
