import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import { useWebGLSupport } from "./useWebGLSupport";

function StepsFallback() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-8">
      {[
        "01 - Connect your bank and accounting tool",
        "02 - We watch the money in real time",
        "03 - BAS countdown ticks before the ATO does",
        "04 - A real CPA signs off every quarter",
      ].map((step, i) => (
        <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center max-w-md w-full">
          <span className="text-primary font-display text-2xl font-bold block mb-2">{step.split(" - ")[0]}</span>
          <span className="text-white/80 font-mono text-sm">{step.split(" - ")[1]}</span>
        </div>
      ))}
    </div>
  );
}

function InfinityLoop() {
  const knotRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (knotRef.current) {
      knotRef.current.rotation.y += 0.001;
      knotRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        color1: { value: new THREE.Color("#8b5cf6") }, // Violet
        color2: { value: new THREE.Color("#d946ef") }, // Magenta
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color1;
        uniform vec3 color2;
        varying vec2 vUv;
        void main() {
          vec3 finalColor = mix(color1, color2, vUv.x);
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
      wireframe: true,
    });
  }, []);

  return (
    <group>
      <mesh ref={knotRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[3, 0.8, 200, 32]} />
        <primitive object={shaderMaterial} attach="material" />
      </mesh>

      {/* Floating Nodes */}
      <StepNode position={[-4, 2, 1]} number="01" label="Connect your bank & accounting tool" delay={0} />
      <StepNode position={[4, 2, -1]} number="02" label="We watch the money in real time" delay={0.2} />
      <StepNode position={[-3, -2, 2]} number="03" label="BAS countdown ticks before ATO does" delay={0.4} />
      <StepNode position={[3, -2, -2]} number="04" label="A real CPA signs off every quarter" delay={0.6} />
    </group>
  );
}

function StepNode({ position, number, label, delay }: { position: [number, number, number], number: string, label: string, delay: number }) {
  return (
    <Float speed={2} floatIntensity={1} position={position}>
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={0.5} roughness={0.2} metalness={0.8} />
      </mesh>
      <Html center distanceFactor={15} zIndexRange={[100, 0]} className="pointer-events-none">
        <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: `${delay}s`, animationFillMode: 'both' }}>
          <div className="font-display text-4xl font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">{number}</div>
          <div className="bg-black/80 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-white font-mono text-xs text-center w-48 shadow-xl">
            {label}
          </div>
        </div>
      </Html>
    </Float>
  );
}

export default function StepByStepScene() {
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (prefersReducedMotion || !webglSupported) {
    return <StepsFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<StepsFallback />}>
      <Canvas camera={{ position: [0, 0, 12], fov: 45 }} frameloop="demand" dpr={[1, 2]}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#d946ef" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        <Environment preset="city" />
        <InfinityLoop />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
