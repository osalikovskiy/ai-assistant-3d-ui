import React from "react";
import { Sparkles } from "@react-three/drei";

/**
 * Two layers of drifting glints — a dense fine layer and a few larger, brighter
 * motes — to give the air in the scene some life and depth.
 */
export default function Particles() {
  return (
    <group>
      <Sparkles
        count={220}
        scale={[10, 5, 8]}
        position={[0, 2, 0]}
        size={1.4}
        speed={0.35}
        opacity={0.55}
        color="#ffffff"
      />
      <Sparkles
        count={40}
        scale={[8, 4, 6]}
        position={[0, 2, 0]}
        size={3.2}
        speed={0.2}
        opacity={0.8}
        color="#ffffff"
      />
    </group>
  );
}
