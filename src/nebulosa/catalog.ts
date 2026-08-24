import type { Nebula } from "./types";

export const NEBULAE: Nebula[] = [
  {
    id: "orion",
    name: "Órion",
    designation: "M42",
    constellation: "Órion",
    distance: "1 344 a.l.",
    discovered: "1610",
    summary:
      "A maternidade estelar mais próxima da Terra. Um berço de gás ionizado onde se formam sóis novos, visível a olho nu no inverno boreal.",
    palette: {
      core: "#f3e6c8",
      inner: "#c45c3e",
      outer: "#3d8b8a",
      dust: "#1c2430",
    },
    shape: "core",
    seed: 42,
  },
  {
    id: "carina",
    name: "Carina",
    designation: "NGC 3372",
    constellation: "Carina",
    distance: "8 500 a.l.",
    discovered: "1752",
    summary:
      "Uma das maiores nebulosas da Via Láctea. Alberga Eta Carinae e pilares de poeira esculpidos por ventos estelares violentos.",
    palette: {
      core: "#f0d7b0",
      inner: "#d4785a",
      outer: "#4a9aa3",
      dust: "#1a222c",
    },
    shape: "sprawl",
    seed: 1752,
  },
  {
    id: "helix",
    name: "Hélice",
    designation: "NGC 7293",
    constellation: "Aquário",
    distance: "650 a.l.",
    discovered: "1824",
    summary:
      "Uma nebulosa planetária em anel — o envoltório ejetado por uma estrela moribunda. Da Terra parece um olho aberto no Aquário.",
    palette: {
      core: "#f2dcc4",
      inner: "#7eb8c9",
      outer: "#3a7a86",
      dust: "#141c24",
    },
    shape: "ring",
    seed: 7293,
  },
  {
    id: "crab",
    name: "Caranguejo",
    designation: "M1",
    constellation: "Touro",
    distance: "6 500 a.l.",
    discovered: "1731",
    summary:
      "O resto da supernova observada em 1054. No centro pulsa um pulsar — o cadáver de uma estrela que explodiu há milénios.",
    palette: {
      core: "#f0e6d4",
      inner: "#d4a574",
      outer: "#5b8f8a",
      dust: "#161820",
    },
    shape: "crab",
    seed: 1054,
  },
  {
    id: "eagle",
    name: "Águia",
    designation: "M16",
    constellation: "Serpente",
    distance: "7 000 a.l.",
    discovered: "1745",
    summary:
      "Casa dos Pilares da Criação. Torres de hidrogénio e poeira onde novas estrelas ainda se condensam, fotografadas pelo Hubble.",
    palette: {
      core: "#ead9c4",
      inner: "#c97b6a",
      outer: "#5a8f9a",
      dust: "#1a1e28",
    },
    shape: "pillars",
    seed: 16,
  },
  {
    id: "horsehead",
    name: "Cabeça de Cavalo",
    designation: "B33",
    constellation: "Órion",
    distance: "1 375 a.l.",
    discovered: "1888",
    summary:
      "Uma silhueta de poeira fria recortada contra o brilho de IC 434. Um dos perfis mais reconhecíveis do céu nocturno.",
    palette: {
      core: "#e8c8b0",
      inner: "#a34a3a",
      outer: "#2f4a62",
      dust: "#0e1218",
    },
    shape: "lane",
    seed: 1888,
  },
  {
    id: "lagoon",
    name: "Lagoa",
    designation: "M8",
    constellation: "Sagitário",
    distance: "4 100 a.l.",
    discovered: "1654",
    summary:
      "Uma nuvem brilhante no coração do Sagitário, atravessada por uma faixa escura que lhe deu o nome de lagoa.",
    palette: {
      core: "#f0d4d0",
      inner: "#c46a78",
      outer: "#3d8a9a",
      dust: "#161c26",
    },
    shape: "sprawl",
    seed: 8,
  },
  {
    id: "veil",
    name: "Véu",
    designation: "NGC 6960",
    constellation: "Cisne",
    distance: "2 400 a.l.",
    discovered: "1784",
    summary:
      "Filamentos de uma supernova que explodiu há cerca de 8 000 anos. Rendas de gás a expandir-se no Cisne.",
    palette: {
      core: "#e8f0f2",
      inner: "#7eb8c9",
      outer: "#c45c6a",
      dust: "#12161c",
    },
    shape: "filaments",
    seed: 6960,
  },
];

export function nebulaById(id: string): Nebula {
  return NEBULAE.find((n) => n.id === id) ?? NEBULAE[0];
}

export function neighborId(id: string, dir: -1 | 1): string {
  const i = NEBULAE.findIndex((n) => n.id === id);
  const next = (i + dir + NEBULAE.length) % NEBULAE.length;
  return NEBULAE[next].id;
}
