import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Line, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import type { Experiment } from '@/types';
import { SceneCanvas } from './SceneCanvas';

interface LabSceneProps {
  experiments: Experiment[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

function Graph({ experiments, selectedId, onSelect }: Omit<LabSceneProps, 'className'>) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  useCursor(hovered !== null);

  const positions = useMemo(() => {
    const total = experiments.length;
    return experiments.map((_, index) => {
      const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
      return new THREE.Vector3(
        Math.cos(angle) * 2.9,
        Math.sin(angle) * 1.85,
        Math.sin(index * 1.9) * 0.7,
      );
    });
  }, [experiments]);

  const links = useMemo(() => {
    const seen = new Set<string>();
    const result: { key: string; from: number; to: number }[] = [];

    experiments.forEach((experiment, index) => {
      experiment.related.forEach((relatedId) => {
        const target = experiments.findIndex((candidate) => candidate.id === relatedId);
        if (target === -1 || target === index) return;
        const key = [index, target].sort((a, b) => a - b).join('-');
        if (seen.has(key)) return;
        seen.add(key);
        result.push({ key, from: index, to: target });
      });
    });

    return result;
  }, [experiments]);

  useFrame((state, delta) => {
    const current = group.current;
    if (!current) return;
    current.rotation.y += Math.min(delta, 0.1) * 0.08;
    current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color="#0f151c" metalness={1} roughness={0.25} envMapIntensity={1.4} />
      </mesh>
      <mesh scale={1.04}>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshBasicMaterial color="#b7ff4a" wireframe transparent opacity={0.3} />
      </mesh>

      {links.map((link) => (
        <Line
          key={link.key}
          points={[positions[link.from], positions[link.to]]}
          color="#e7e9ed"
          lineWidth={1}
          transparent
          opacity={0.22}
        />
      ))}

      {experiments.map((experiment, index) => {
        const selected = experiment.id === selectedId;
        const isHovered = hovered === experiment.id;

        return (
          <group key={experiment.id} position={positions[index]}>
            <mesh
              scale={selected ? 1.6 : isHovered ? 1.3 : 1}
              onClick={(event) => {
                event.stopPropagation();
                onSelect(experiment.id);
              }}
              onPointerOver={(event) => {
                event.stopPropagation();
                setHovered(experiment.id);
              }}
              onPointerOut={() => setHovered(null)}
            >
              <icosahedronGeometry args={[0.16, 1]} />
              <meshStandardMaterial
                color={selected ? '#b7ff4a' : '#e7e9ed'}
                emissive={selected ? '#b7ff4a' : '#000000'}
                emissiveIntensity={selected ? 0.6 : 0}
                metalness={0.4}
                roughness={0.35}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function LabScene({ experiments, selectedId, onSelect, className }: LabSceneProps) {
  return (
    <SceneCanvas
      variant="lab"
      className={className}
      camera={{ position: [0, 0, 7], fov: 42 }}
      interactive
    >
      <ambientLight intensity={0.3} />
      <pointLight color="#b7ff4a" intensity={6} distance={14} position={[3, 2, 4]} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="ring" color="#b7ff4a" intensity={2} position={[0, 0, -5]} scale={5} />
        <Lightformer
          form="rect"
          color="#e7e9ed"
          intensity={1.2}
          position={[-5, 3, 3]}
          scale={[6, 3, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <Graph experiments={experiments} selectedId={selectedId} onSelect={onSelect} />
    </SceneCanvas>
  );
}
