
// src/components/three/Mannequin.jsx
import React from "react";

export default function Mannequin() {
  // Временный «манекен» из простых фигур
  return (
    <group position={[0, 1.4, 0]} scale={1.1}>
      {/* Голова */}
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial metalness={0.8} roughness={0.2} color="#d4d4d4" />
      </mesh>

      {/* Тело */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.32, 0.4, 0.9, 32]} />
        <meshStandardMaterial metalness={0.9} roughness={0.3} color="#bfbfbf" />
      </mesh>

      {/* Подставка */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.8, 24]} />
        <meshStandardMaterial metalness={0.7} roughness={0.4} color="#a3a3a3" />
      </mesh>
    </group>
  );
}