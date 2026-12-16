import { Component, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function ArchitectureLayersMesh({ paused }: { paused: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (paused || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={groupRef} rotation={[0.38, 0.6, 0]}>
      {/* Layer 1: Interface plane */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[2.5, 0.14, 1.8]} />
        <meshStandardMaterial color="#BEC8FF" roughness={0.35} metalness={0.15} />
      </mesh>
      {/* Layer 2: Backend / REST Service plane */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.9, 0.2, 2.1]} />
        <meshStandardMaterial color="#3548F4" roughness={0.25} metalness={0.2} />
      </mesh>
      {/* Layer 3: Database persistence tier */}
      <mesh position={[0, -1.05, 0]}>
        <boxGeometry args={[2.5, 0.22, 1.8]} />
        <meshStandardMaterial color="#1B2640" roughness={0.45} metalness={0.25} />
      </mesh>
      {/* Coral indicator node */}
      <mesh position={[1.15, 0.24, 0.72]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial color="#FF806B" emissive="#FF806B" emissiveIntensity={0.35} />
      </mesh>
      {/* Vertical backbone connectors */}
      <mesh position={[-0.75, 0, -0.45]}>
        <cylinderGeometry args={[0.03, 0.03, 2.2, 12]} />
        <meshStandardMaterial color="#BEC8FF" />
      </mesh>
      <mesh position={[0.75, 0, 0.45]}>
        <cylinderGeometry args={[0.03, 0.03, 2.2, 12]} />
        <meshStandardMaterial color="#BEC8FF" />
      </mesh>
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticFallbackCard() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-bg-dark text-ink-light rounded-2xl border border-line-dark p-6">
      <svg viewBox="0 0 260 190" className="w-full max-w-[240px] h-auto" aria-hidden="true">
        <polygon points="130,18 228,54 130,90 32,54" fill="#BEC8FF" fillOpacity="0.85" />
        <polygon points="130,68 238,108 130,148 22,108" fill="#3548F4" />
        <polygon points="130,118 228,154 130,186 32,154" fill="#1B2640" stroke="#BEC8FF" strokeOpacity="0.4" />
        <circle cx="192" cy="96" r="7" fill="#FF806B" />
      </svg>
    </div>
  );
}

/**
 * Lightweight 3D architectural layer visualization rendered only when visible
 * on capable devices and gracefully degraded to a clean isometric SVG otherwise.
 */
export function SystemTopology3D() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ok = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setWebglReady(ok);
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (reducedMotion || !webglReady) {
    return <StaticFallbackCard />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[220px] rounded-2xl bg-bg-dark border border-line-dark overflow-hidden relative"
      aria-label="Interactive 3D three-tier system architecture visualization"
    >
      <WebGLErrorBoundary fallback={<StaticFallbackCard />}>
        <Canvas
          camera={{ position: [0, 0.4, 5.2], fov: 42 }}
          dpr={[1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 6, 4]} intensity={1.3} />
          <pointLight position={[-4, -2, -2]} intensity={0.6} color="#BEC8FF" />
          <ArchitectureLayersMesh paused={!inView} />
        </Canvas>
      </WebGLErrorBoundary>
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-accent-secondary/85">
        <span>3D Tier Stack · UI / API / DB</span>
        <span className="text-accent-coral">WebGL</span>
      </div>
    </div>
  );
}
