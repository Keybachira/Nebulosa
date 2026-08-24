import * as THREE from "three";
import type { Nebula, NebulaShape } from "../types";
import { gaussian, hexToRgb, mixRgb, mulberry32 } from "./math";

function samplePosition(shape: NebulaShape, rng: () => number): [number, number, number] {
  const g = () => gaussian(rng);
  switch (shape) {
    case "ring": {
      const theta = rng() * Math.PI * 2;
      const r = 3.15 + g() * 0.42;
      return [Math.cos(theta) * r, g() * 0.32, Math.sin(theta) * r];
    }
    case "filaments": {
      const arm = Math.floor(rng() * 6);
      const t = g() * 3.1;
      const theta = arm * 1.047 + t * 0.38;
      return [Math.cos(theta) * Math.abs(t), g() * 0.48, Math.sin(theta) * Math.abs(t)];
    }
    case "pillars": {
      const col = Math.floor(rng() * 3);
      return [(col - 1) * 1.55 + g() * 0.32, rng() * 4.1 - 1.15, g() * 0.42];
    }
    case "lane": {
      let x = g() * 2.5;
      let y = g() * 1.7;
      const z = g() * 1.9;
      if (Math.abs(y - 0.32 * x) < 0.38 && rng() < 0.72) {
        y += (y >= 0.32 * x ? 1 : -1) * (0.55 + rng() * 0.5);
      }
      return [x, y, z];
    }
    case "crab": {
      const r = Math.abs(g()) * 2.15;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      return [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.68,
        r * Math.sin(phi) * Math.sin(theta),
      ];
    }
    case "sprawl":
      return [g() * 3.35, g() * 1.75, g() * 2.55];
    default: {
      const r = Math.abs(g()) * 1.05 + Math.abs(g()) * 0.85;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      return [
        r * Math.sin(phi) * Math.cos(theta) * 1.45,
        r * Math.cos(phi) * 0.82,
        r * Math.sin(phi) * Math.sin(theta) * 1.2,
      ];
    }
  }
}

export function buildNebulaGeometry(nebula: Nebula, count: number) {
  const rng = mulberry32(nebula.seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const core = hexToRgb(nebula.palette.core);
  const inner = hexToRgb(nebula.palette.inner);
  const outer = hexToRgb(nebula.palette.outer);

  for (let i = 0; i < count; i++) {
    const [x, y, z] = samplePosition(nebula.shape, rng);
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    const dist = Math.sqrt(x * x + y * y + z * z);
    const t = Math.min(1, dist / 4.2);
    const rgb = t < 0.45 ? mixRgb(core, inner, t / 0.45) : mixRgb(inner, outer, (t - 0.45) / 0.55);
    colors[i * 3] = rgb[0];
    colors[i * 3 + 1] = rgb[1];
    colors[i * 3 + 2] = rgb[2];
    sizes[i] = (0.55 + rng() * 1.8) * (t < 0.3 ? 1.35 : 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.computeBoundingSphere();
  return geo;
}

export function buildStarGeometry(count: number, seed: number, radius: number) {
  const rng = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const u = rng();
    const v = rng();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = radius * (0.55 + rng() * 0.45);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const tint = 0.82 + rng() * 0.18;
    const cool = rng() > 0.7;
    colors[i * 3] = cool ? tint * 0.86 : tint;
    colors[i * 3 + 1] = tint * (cool ? 0.92 : 0.96);
    colors[i * 3 + 2] = cool ? tint : tint * 0.88;
    sizes[i] = rng() > 0.94 ? 2.4 + rng() * 1.6 : 0.6 + rng() * 1.1;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return geo;
}
