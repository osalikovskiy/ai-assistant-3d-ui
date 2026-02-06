import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  Vignette,
  DepthOfField,
} from "@react-three/postprocessing";
import Mannequin from "./Mannequin";
import Particles from "./Particles";
import GroundGrid from "./GroundGrid";

function CameraRig() {
  const { camera } = useThree();
  const target = [0, 1.2, 0];

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.15;

    const radius = 5;
    const x = Math.sin(t) * radius * 0.4;
    const z = 5 + Math.cos(t) * radius * 0.2;

    camera.position.x += (x - camera.position.x) * 0.03;
    camera.position.y += (2 - camera.position.y) * 0.03;
    camera.position.z += (z - camera.position.z) * 0.03;
    camera.lookAt(...target);
  });

  return null;
}

function FloatingPanel({ position, rotation, scale }) {
  const ref = useRef();

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.03;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
        <planeGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          metalness={0.95}
          roughness={0.08}
          color="#f5f5f5"
          emissive="#ffffff"
          emissiveIntensity={0.22}
        />
      </mesh>
    </Float>
  );
}

function HaloRing() {
  return (
    <mesh position={[1.6, 1.8, -1.6]} rotation={[Math.PI / 2.8, 0, 0]}>
      <torusGeometry args={[2.2, 0.03, 32, 128]} />
      <meshStandardMaterial
        color="#ffffff"
        metalness={1}
        roughness={0.1}
        emissive="#ffffff"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

export default function SceneContent() {
  return (
    <>
      {/* slightly off-black background */}
      <color attach="background" args={["#020204"]} />

      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight
        intensity={1.6}
        position={[4, 4, 3]}
        color="#ffffff"
      />
      <spotLight
        intensity={1.4}
        position={[-4, 5, 2]}
        angle={0.6}
        penumbra={0.4}
        color="#f5f5f5"
      />

      <Environment preset="warehouse" />

      <group position={[0, -1.3, 0]}>
        {/* Main mannequin on the right */}
        <Float speed={1} rotationIntensity={0.4} floatIntensity={0.5}>
          <group position={[1.6, 0, 0]}>
            <Mannequin />
          </group>
        </Float>

        {/* Bright halo and panels around mannequin */}
        <HaloRing />

        <FloatingPanel
          position={[0.2, 1.5, -1.2]}
          rotation={[-0.1, -0.3, 0.05]}
          scale={1.1}
        />
        <FloatingPanel
          position={[2.4, 1.2, 0]}
          rotation={[-0.2, 0.4, -0.2]}
          scale={0.8}
        />
        <FloatingPanel
          position={[1.4, 0.4, -2]}
          rotation={[0.15, 0.2, 0.1]}
          scale={0.7}
        />

        {/* Ground + particles */}
        <GroundGrid />
        <Particles />
      </group>

      <CameraRig />

      {/* Post-processing for glow & depth */}
      <EffectComposer>
        <Bloom
          intensity={1.1}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.3}
        />
        <Vignette eskil offset={0.2} darkness={0.85} />
        <DepthOfField
          focusDistance={0.02}
          focalLength={0.015}
          bokehScale={2.3}
        />
      </EffectComposer>
    </>
  );
}