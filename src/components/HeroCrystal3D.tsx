import { Component, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInViewport } from '../hooks/useInViewport';
import { StaticCrystalFallback } from './StaticCrystalFallback';

function FloatingOrchidCrystal({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.65 - groupRef.current.rotation.y) * 0.06 + delta * 0.22;
      groupRef.current.rotation.x += (-pointer.y * 0.45 - groupRef.current.rotation.x) * 0.06;
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.14;
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.32;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.24;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.18, 0]} />
        <meshPhysicalMaterial
          color="#E882B2"
          roughness={0.14}
          metalness={0.08}
          transmission={0.52}
          thickness={1.4}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh scale={1.24}>
        <icosahedronGeometry args={[1.18, 0]} />
        <meshBasicMaterial color="#D4A95A" wireframe transparent opacity={0.38} />
      </mesh>
      <mesh ref={ringARef} rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[1.82, 0.022, 16, 80]} />
        <meshStandardMaterial color="#D4A95A" metalness={0.78} roughness={0.22} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-0.9, 0.6, 0.4]}>
        <torusGeometry args={[2.12, 0.016, 16, 80]} />
        <meshStandardMaterial color="#B8A1E8" metalness={0.45} roughness={0.35} />
      </mesh>
    </group>
  );
}

class ThreeErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroCrystal3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(containerRef, '100px');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      if (!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))) {
        setHasWebGL(false);
      }
    } catch {
      setHasWebGL(false);
    }

    const onMove = (e: MouseEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        setPointer({
          x: Math.max(-1, Math.min(1, e.gamma / 35)),
          y: Math.max(-1, Math.min(1, (e.beta - 35) / 35)),
        });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, []);

  if (!hasWebGL) return <StaticCrystalFallback />;

  return (
    <div
      ref={containerRef}
      className="w-full h-[270px] sm:h-[340px] lg:h-[390px]"
      aria-label="Interactive 3D rose-orchid and champagne-gold geometric crystal"
    >
      <ThreeErrorBoundary fallback={<StaticCrystalFallback />}>
        <Canvas
          camera={{ position: [0, 0, 5.3], fov: 42 }}
          dpr={[1, 1.5]}
          frameloop={inView ? 'always' : 'demand'}
        >
          <ambientLight intensity={1.2} />
          <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFF8F3" />
          <pointLight position={[-4, -3, 3]} intensity={1.1} color="#D4A95A" />
          <pointLight position={[3, -2, -3]} intensity={0.95} color="#FFC9B5" />
          <FloatingOrchidCrystal pointer={pointer} />
        </Canvas>
      </ThreeErrorBoundary>
    </div>
  );
}
