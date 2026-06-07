'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

const CARDS = [
  { label: 'AI', color: '#6366f1', emoji: '◈', angle: 0 },
  { label: 'E-Commerce', color: '#8b5cf6', emoji: '◇', angle: 72 },
  { label: 'Web Dev', color: '#06b6d4', emoji: '⬡', angle: 144 },
  { label: 'Automation', color: '#f59e0b', emoji: '◉', angle: 216 },
  { label: 'Analytics', color: '#10b981', emoji: '▣', angle: 288 },
];

// Pre-compute stable particle positions once (not per render)
const PARTICLE_POSITIONS = Array.from({ length: 24 }, (_, i) => ({
  x: Math.sin((i / 24) * Math.PI * 2 * 3.7) * (2 + (i % 3)),
  y: Math.cos((i / 24) * Math.PI * 1.3) * 1.8,
  z: Math.sin((i / 24) * Math.PI * 0.9) * 2,
  color: (['#6366f1', '#8b5cf6', '#06b6d4'] as const)[i % 3],
}));

function HolographicCard({
  label,
  color,
  emoji,
  angle,
  radius,
}: {
  label: string;
  color: string;
  emoji: string;
  angle: number;
  radius: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const rad = (angle * Math.PI) / 180;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const speed = 0.18;
    const a = rad + t * speed;

    groupRef.current.position.set(
      Math.cos(a) * radius,
      Math.sin(t * 0.4 + rad) * 0.35,
      Math.sin(a) * radius * 0.45,
    );
    groupRef.current.rotation.y = -a + Math.PI / 2;
  });

  return (
    <group ref={groupRef}>
      {/* Glass card body */}
      <mesh>
        <boxGeometry args={[1.7, 1.0, 0.05]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.12}
          roughness={0.05}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Wireframe border */}
      <mesh>
        <boxGeometry args={[1.72, 1.02, 0.04]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          wireframe
          emissive={color}
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* HTML label — no font loading, always works */}
      <Html
        center
        position={[0, 0, 0.08]}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        distanceFactor={3}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            padding: '8px 16px',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: '16px', lineHeight: 1 }}>{emoji}</span>
          <span
            style={{
              color: color,
              fontSize: '11px',
              fontWeight: 700,
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textShadow: `0 0 12px ${color}`,
            }}
          >
            {label}
          </span>
        </div>
      </Html>
    </group>
  );
}

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.12;
    meshRef.current.rotation.y = t * 0.18;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.75, 3]} />
      <MeshDistortMaterial
        color="#6366f1"
        transparent
        opacity={0.55}
        roughness={0}
        metalness={1}
        distort={0.25}
        speed={2}
        emissive="#6366f1"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

function MouseParallax() {
  const { camera } = useThree();
  const smoothMouse = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const mx = state.pointer.x;
    const my = state.pointer.y;
    smoothMouse.current.x += (mx - smoothMouse.current.x) * 0.04;
    smoothMouse.current.y += (my - smoothMouse.current.y) * 0.04;
    camera.position.x = smoothMouse.current.x * 0.6;
    camera.position.y = 1 + smoothMouse.current.y * 0.3;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function FloatingParticles() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      // Gentle bob
      mesh.position.y = PARTICLE_POSITIONS[i].y + Math.sin(t * 0.6 + i) * 0.15;
    });
  });

  return (
    <>
      {PARTICLE_POSITIONS.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={[p.x, p.y, p.z]}
        >
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.55} />
        </mesh>
      ))}
    </>
  );
}

// Elliptical orbit ring using Torus (native drei — no Line conflicts)
function OrbitRing({ radius }: { radius: number }) {
  return (
    <Torus
      args={[radius, 0.006, 6, 128]}
      rotation={[Math.PI / 2, 0, 0]}
      scale={[1, 0.45, 1]}
    >
      <meshBasicMaterial color="#6366f1" transparent opacity={0.18} />
    </Torus>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 1, 6], fov: 50 }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 5]} intensity={1.2} color="#6366f1" />
      <pointLight position={[-4, -3, 4]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[0, 0, 3]} intensity={0.9} color="#06b6d4" />

      <MouseParallax />

      <Suspense fallback={null}>
        <CoreSphere />
        <OrbitRing radius={2.8} />

        {CARDS.map((card) => (
          <HolographicCard
            key={card.label}
            label={card.label}
            color={card.color}
            emoji={card.emoji}
            angle={card.angle}
            radius={2.8}
          />
        ))}

        <FloatingParticles />
      </Suspense>
    </Canvas>
  );
}
