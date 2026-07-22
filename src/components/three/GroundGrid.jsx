import React from "react";
import { Grid } from "@react-three/drei";

/**
 * Infinite, distance-faded reflective grid floor — gives the scene depth and a
 * sense of an endless neural space without a hard visible edge.
 */
export default function GroundGrid() {
  return (
    <Grid
      position={[0, 0.01, 0]}
      args={[30, 30]}
      cellSize={0.5}
      cellThickness={0.6}
      cellColor="#2a2a2a"
      sectionSize={2.5}
      sectionThickness={1}
      sectionColor="#4a4a4a"
      fadeDistance={22}
      fadeStrength={1.2}
      followCamera={false}
      infiniteGrid
    />
  );
}
