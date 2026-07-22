import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";

/**
 * An abstract "neural presence" — a glowing distorted core (the mind) sitting
 * on a sleek monochrome figure. Reads as an AI avatar without trying to be a
 * literal human, which keeps it premium and intentional.
 */
export default function Mannequin() {
  const coreRef = useRef();
  const haloRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.4;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.25;
    }
  });

  return (
    <group position={[0, 1.4, 0]} scale={1.1}>
      {/* the "mind" — a living distorted core */}
      <mesh ref={coreRef} position={[0, 0.95, 0]}>
        <icosahedronGeometry args={[0.28, 6]} />
        <MeshDistortMaterial
          color="#e5e5e5"
          emissive="#ffffff"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.15}
          distort={0.35}
          speed={1.6}
        />
      </mesh>

      {/* halo orbiting the mind */}
      <mesh ref={haloRef} position={[0, 0.95, 0]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.45, 0.008, 16, 96]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.1}
          emissive="#ffffff"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* neck */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.07, 0.09, 0.18, 24]} />
        <meshStandardMaterial metalness={0.9} roughness={0.25} color="#c8c8c8" />
      </mesh>

      {/* torso — tapered, smooth */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.26, 0.42, 0.78, 48]} />
        <meshStandardMaterial metalness={0.92} roughness={0.28} color="#bdbdbd" />
      </mesh>

      {/* shoulders accent */}
      <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.05, 0.5, 8, 16]} />
        <meshStandardMaterial metalness={0.85} roughness={0.3} color="#a8a8a8" />
      </mesh>

      {/* stem into the pedestal */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.1, 0.11, 0.62, 32]} />
        <meshStandardMaterial metalness={0.7} roughness={0.4} color="#9a9a9a" />
      </mesh>

      {/* pedestal ring */}
      <mesh position={[0, -0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.32, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.15}
          emissive="#ffffff"
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}
