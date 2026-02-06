import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import SceneContent from "./SceneContent";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      if (typeof window === "undefined") return;
      setIsMobile(window.innerWidth < breakpoint);
    };

    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);

  return isMobile;
}

export default function ThreeBackground() {
  const isMobile = useIsMobile();

  // На мобиле — простой градиент вместо тяжёлой 3D-сцены
  if (isMobile) {
    return (
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(0,0,0,0.9),_rgba(0,0,0,1))]" />
    );
  }

  // Десктоп — полноценный Canvas
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 1.6, 5.5], fov: 40 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}