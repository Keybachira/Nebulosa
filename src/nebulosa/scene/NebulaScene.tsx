import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import type { Nebula } from "../types";
import { NebulaClouds } from "./NebulaClouds";
import { Starfield } from "./Starfield";

type Props = {
  nebula: Nebula;
  autoRotate: boolean;
};

export function NebulaScene({ nebula, autoRotate }: Props) {
  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  const isNarrow = useMemo(() => {
    if (typeof window === "undefined") return true;
    return window.innerWidth < 640;
  }, []);
  const particleCount = isNarrow ? 3800 : 7200;
  const starCount = isNarrow ? 1400 : 2400;

  return (
    <Canvas
      className="h-full w-full touch-none"
      camera={{ position: [0, 0.35, 9.2], fov: 48, near: 0.1, far: 90 }}
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#07070c");
      }}
    >
      <Starfield count={starCount} />
      <NebulaClouds
        key={nebula.id}
        nebula={nebula}
        count={particleCount}
        reduceMotion={reduceMotion}
      />
      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.055}
        autoRotate={autoRotate && !reduceMotion}
        autoRotateSpeed={0.28}
        minDistance={4.2}
        maxDistance={16}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI - 0.35}
      />
    </Canvas>
  );
}
