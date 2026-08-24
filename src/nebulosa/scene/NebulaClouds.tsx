import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Nebula } from "../types";
import { buildNebulaGeometry } from "./geometry";
import { nebulaFrag, nebulaVert } from "./shaders";
import { makeGlowTexture } from "./textures";

type Props = {
  nebula: Nebula;
  count: number;
  reduceMotion: boolean;
};

export function NebulaClouds({ nebula, count, reduceMotion }: Props) {
  const dpr = useThree((s) => s.gl.getPixelRatio());
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const opacity = useRef(0);
  const geometry = useMemo(
    () => buildNebulaGeometry(nebula, count),
    [nebula, count],
  );
  const glow = useMemo(() => makeGlowTexture(), []);

  useEffect(() => {
    opacity.current = 0;
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      glow.dispose();
    };
  }, [glow]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.1);
    opacity.current = Math.min(1, opacity.current + d * 1.35);
    if (mat.current) {
      mat.current.uniforms.uTime.value += d;
      mat.current.uniforms.uOpacity.value = opacity.current;
    }
    if (group.current && !reduceMotion) {
      group.current.rotation.y += d * 0.018;
    }
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={mat}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={nebulaVert}
          fragmentShader={nebulaFrag}
          uniforms={{
            uTime: { value: 0 },
            uOpacity: { value: 0 },
            uPixelRatio: { value: dpr },
            uSwirl: { value: reduceMotion ? 0 : 0.045 },
          }}
        />
      </points>
      <sprite scale={[6.4, 6.4, 1]}>
        <spriteMaterial
          map={glow}
          color={nebula.palette.inner}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.55}
        />
      </sprite>
      <sprite scale={[2.6, 2.6, 1]} position={[0.15, 0.1, 0.2]}>
        <spriteMaterial
          map={glow}
          color={nebula.palette.core}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.85}
        />
      </sprite>
      <sprite scale={[9.5, 5.2, 1]} position={[-0.8, 0.2, -0.4]}>
        <spriteMaterial
          map={glow}
          color={nebula.palette.outer}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.28}
        />
      </sprite>
    </group>
  );
}
