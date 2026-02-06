import React from "react";
import { Float } from "@react-three/drei";

function Panel({ position, rotation, scale }) {
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh position={position} rotation={rotation} scale={scale}>
        <planeGeometry args={[1.6, 0.9]} />
        <meshStandardMaterial
          metalness={0.9}
          roughness={0.1}
          color="#d9d9d9"
          emissive="#ffffff"
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingPanels() {
  return (
    <group>
      <Panel position={[1.6, 2.1, -1.2]} rotation={[-0.2, -0.4, 0.1]} scale={1.1} />
      <Panel position={[-1.8, 1.7, -0.6]} rotation={[-0.1, 0.4, -0.1]} scale={0.9} />
      <Panel position={[0.2, 0.9, -1.8]} rotation={[0.1, 0.2, 0]} scale={0.7} />
    </group>
  );
}