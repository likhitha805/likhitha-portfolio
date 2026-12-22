import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import ThreeErrorBoundary from './ThreeErrorBoundary';

function ParticleCloud({ count = 1100 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      arr[i * 3 + 2] = radius * Math.cos(phi) - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.035;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.08;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.032}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

function GeometricCore() {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.12;
      meshRef.current.rotation.y += delta * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.15;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
      <group position={[2.6, 0.1, -1.8]}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.18} />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.015, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.32} />
        </mesh>
      </group>
    </Float>
  );
}

const NeuralBackground = () => (
  <ThreeErrorBoundary fallback={null}>
    <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <ParticleCloud />
        <GeometricCore />
      </Canvas>
    </div>
  </ThreeErrorBoundary>
);

export default NeuralBackground;
