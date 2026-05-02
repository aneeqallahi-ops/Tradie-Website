import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import { useWebGLSupport } from "./useWebGLSupport";

function Particles({ count = 80 }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 20 - 10;
      const speed = 0.05 + Math.random() * 0.1;
      const offset = Math.random() * Math.PI * 2;
      temp.push({ x, y, z, speed, offset });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      const { x, y, z, speed, offset } = particle;
      const t = state.clock.elapsedTime * speed + offset;
      
      dummy.position.set(
        x + Math.sin(t) * 2,
        y + Math.cos(t) * 2 + state.pointer.y * 2, // Subtle parallax
        z + state.pointer.x * 2
      );
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.15} />
    </instancedMesh>
  );
}

export function ParticleField() {
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  if (prefersReducedMotion || !webglSupported) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <CanvasErrorBoundary fallback={null}>
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }} frameloop="demand" dpr={[1, 2]}>
          <Particles />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
