import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Cylinder, Torus, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import { useWebGLSupport } from "./useWebGLSupport";

function HeroFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="absolute w-72 h-72 bg-primary/25 rounded-full blur-[120px]" />
      <div className="absolute w-48 h-48 border-4 border-primary/40 rounded-3xl rotate-12" />
      <div className="absolute w-32 h-32 border-2 border-fuchsia-400/40 rounded-full -rotate-6 translate-x-12 translate-y-8" />
    </div>
  );
}

function Cluster() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.002;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      // Subtle cursor follow
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * 0.5, 0.05);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, state.pointer.y * 0.5, 0.05);
    }
  });

  const materialProps = {
    roughness: 0.2,
    metalness: 0.8,
    color: "#6d28d9", // Deep violet
    emissive: "#4c1d95",
    emissiveIntensity: 0.2,
  };

  const accentMaterialProps = {
    ...materialProps,
    color: "#d946ef", // Magenta
    emissive: "#c026d3",
  };

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Central chunky piece */}
        <RoundedBox args={[2, 2, 2]} radius={0.4} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial {...materialProps} />
        </RoundedBox>

        {/* Orbiting pieces */}
        <Torus args={[1.5, 0.3, 16, 64]} position={[0, 0, 0]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <meshStandardMaterial {...accentMaterialProps} />
        </Torus>

        <Cylinder args={[0.5, 0.5, 2, 32]} position={[2, 1, -1]} rotation={[Math.PI / 3, 0, 0]}>
          <meshStandardMaterial {...materialProps} />
        </Cylinder>
        
        <RoundedBox args={[1, 1.5, 1]} radius={0.2} position={[-1.5, -1, 1]} rotation={[0, Math.PI / 6, Math.PI / 4]}>
          <meshStandardMaterial {...accentMaterialProps} />
        </RoundedBox>
      </Float>

      {/* Ambient spheres */}
      <Float speed={1.5} floatIntensity={2} position={[3, 2, -2]}>
        <Sphere args={[0.3, 32, 32]}>
          <meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={0.5} />
        </Sphere>
      </Float>
      
      <Float speed={1.2} floatIntensity={2.5} position={[-3, -2, 2]}>
        <Sphere args={[0.4, 32, 32]}>
          <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={0.4} />
        </Sphere>
      </Float>

      <Float speed={1} floatIntensity={1.5} position={[1, -3, -1]}>
        <Sphere args={[0.2, 32, 32]}>
          <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={0.6} />
        </Sphere>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (prefersReducedMotion || !webglSupported) {
    return <HeroFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroFallback />}>
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} frameloop="demand" dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#e879f9" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#818cf8" />
      <Environment preset="city" />
      
      {/* Isometric Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} metalness={0.2} />
      </mesh>
      
      <Cluster />
    </Canvas>
    </CanvasErrorBoundary>
  );
}
