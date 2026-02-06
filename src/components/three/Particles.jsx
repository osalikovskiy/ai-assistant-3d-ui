import React, { useMemo } from "react";

export default function Particles() {
  const count = 600;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * 10;
      arr[i + 1] = Math.random() * 4 + 1;
      arr[i + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          itemSize={3}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffffff" opacity={0.65} transparent />
    </points>
  );
}