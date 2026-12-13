export const blockIds = [
  "guitar",
  "nr",
  "fx",
  "amp",
  "cab",
  "dly",
  "rvb",
] as const;
export type BlockId = (typeof blockIds)[number];

export interface ChainBlock {
  id: BlockId;
  name: string;
  shortName: string;
  description: string;
}

export const chain = [
  {
    id: "guitar",
    name: "Guitarra",
    shortName: "GTR",
    description:
      "O captador transforma a vibração das cordas em um sinal elétrico: aqui começa o timbre.",
  },
  {
    id: "nr",
    name: "Noise gate",
    shortName: "NR",
    description:
      "Reduz o ruído quando o sinal cai abaixo do limiar e abre de novo quando você toca.",
  },
  {
    id: "fx",
    name: "Efeitos",
    shortName: "FX",
    description:
      "Modulação dá movimento ao timbre; um drive antes do amp colore e pode empurrar a entrada.",
  },
  {
    id: "amp",
    name: "Amplificador",
    shortName: "AMP",
    description:
      "Define a resposta ao toque, a quantidade de saturação e o equilíbrio de graves, médios e agudos.",
  },
  {
    id: "cab",
    name: "Caixa",
    shortName: "CAB",
    description:
      "O alto-falante, a caixa e a posição do microfone moldam o espectro do sinal amplificado.",
  },
  {
    id: "dly",
    name: "Delay",
    shortName: "DLY",
    description:
      "Repete a nota com um intervalo definido; o feedback controla quantas repetições você percebe.",
  },
  {
    id: "rvb",
    name: "Reverb",
    shortName: "RVB",
    description:
      "Simula as reflexões de um espaço e acrescenta uma cauda depois que a nota acaba.",
  },
] as const satisfies readonly ChainBlock[];
