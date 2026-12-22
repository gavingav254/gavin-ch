import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';

function Artifact() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const current = mesh.current;
    if (!current) return;
    const step = Math.min(delta, 0.1);
    current.rotation.y += step * 0.35;
    current.rotation.x += step * 0.12;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[0.95, 0.26, 160, 24]} />
        <meshStandardMaterial color="#0f151c" metalness={1} roughness={0.2} envMapIntensity={1.5} />
      </mesh>
    </Float>
  );
}

export default function IntroScene({ className }: { className?: string }) {
  return (
    <SceneCanvas variant="intro" className={className} camera={{ position: [0, 0, 5], fov: 42 }}>
      <ambientLight intensity={0.2} />
      <pointLight color="#b7ff4a" intensity={10} distance={12} position={[2, 2, 3]} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="ring" color="#b7ff4a" intensity={2.6} position={[0, 0, -5]} scale={5} />
        <Lightformer
          form="rect"
          color="#e7e9ed"
          intensity={1.2}
          position={[-5, 3, 3]}
          scale={[6, 3, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <Artifact />

      <Sparkles count={40} scale={[7, 5, 3]} size={1.6} speed={0.25} opacity={0.5} color="#b7ff4a" />
    </SceneCanvas>
  );
}
