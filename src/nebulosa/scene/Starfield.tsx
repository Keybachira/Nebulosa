import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildStarGeometry } from "./geometry";
import { starFrag, starVert } from "./shaders";

export function Starfield({ count }: { count: number }) {
  const dpr = useThree((s) => s.gl.getPixelRatio());
  const geometry = useMemo(() => buildStarGeometry(count, 901, 28), [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={starVert}
        fragmentShader={starFrag}
        uniforms={{ uPixelRatio: { value: dpr } }}
      />
    </points>
  );
}
