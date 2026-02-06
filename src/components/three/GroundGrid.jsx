import React from "react";

export default function GroundGrid() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[20, 20, 40, 40]} />
      <meshStandardMaterial color="#111111" wireframe />
    </mesh>
  );
}