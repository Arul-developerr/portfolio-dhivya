import { Component, ReactNode, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInViewport } from '../hooks/useInViewport';

function AmbientPrism({ activeIndex }: { activeIndex: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.14;
    meshRef.current.rotation.y += (activeIndex * 0.45 - meshRef.current.rotation.y) * 0.04 + delta * 0.12;
  });

  return (
    <mesh ref={meshRef} scale={1.9}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#D4A95A" wireframe transparent opacity={0.32} />
    </mesh>
  );
}

class ErrorGuard extends Component<{ children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    if (this.state.err) return null;
    return this.props.children;
  }
}

export function ShowcaseBackdrop3D({ activeIndex }: { activeIndex: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(ref, '120px');

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-65">
      <ErrorGuard>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.25]} frameloop={inView ? 'always' : 'demand'}>
          <ambientLight intensity={1} />
          <AmbientPrism activeIndex={activeIndex} />
        </Canvas>
      </ErrorGuard>
    </div>
  );
}
