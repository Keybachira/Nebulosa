export type NebulaShape =
  | "core"
  | "ring"
  | "filaments"
  | "pillars"
  | "lane"
  | "sprawl"
  | "crab";

export type NebulaPalette = {
  core: string;
  inner: string;
  outer: string;
  dust: string;
};

export type Nebula = {
  id: string;
  name: string;
  designation: string;
  constellation: string;
  distance: string;
  discovered: string;
  summary: string;
  palette: NebulaPalette;
  shape: NebulaShape;
  seed: number;
};
