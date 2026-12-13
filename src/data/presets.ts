import type { BlockId } from "./chain";

export interface BlockSettings {
  enabled: boolean;
  params: { label: string; value: string }[];
}
export interface Preset {
  id: string;
  name: string;
  character: string;
  accentColor: string;
  blocks: Record<BlockId, BlockSettings>;
}

function settings(
  enabled: boolean,
  ...values: [string, string][]
): BlockSettings {
  return {
    enabled,
    params: values.map(([label, value]) => ({ label, value })),
  };
}

export const presets: Preset[] = [
  {
    id: "clean",
    name: "Clean ambiente",
    character:
      "Ataque limpo, ecos sincopados e uma cauda longa para deixar os acordes respirarem.",
    accentColor: "#a94026",
    blocks: {
      guitar: settings(
        true,
        ["Captador", "Braço"],
        ["Volume", "100%"],
        ["Tonalidade", "80%"],
      ),
      nr: settings(false, ["Limiar", "−62 dBFS"], ["Liberação", "180 ms"]),
      fx: settings(
        true,
        ["Tipo", "Chorus"],
        ["Velocidade", "0,8 Hz"],
        ["Mix", "18%"],
      ),
      amp: settings(
        true,
        ["Perfil", "Combo limpo"],
        ["Ganho", "24%"],
        ["EQ · G/M/A", "45% / 48% / 58%"],
      ),
      cab: settings(
        true,
        ["Formato", "2 × 12″ aberta"],
        ["Microfone", "Dinâmico, fora do eixo"],
        ["Corte alto", "7,2 kHz"],
      ),
      dly: settings(
        true,
        ["Tempo", "375 ms · colcheia pontuada a 120 BPM"],
        ["Feedback", "28%"],
        ["Mix", "24%"],
      ),
      rvb: settings(
        true,
        ["Tipo", "Hall"],
        ["Decaimento", "3,8 s"],
        ["Mix", "22%"],
      ),
    },
  },
  {
    id: "crunch",
    name: "Crunch vintage",
    character:
      "Saturação moderada que responde à palhetada, sem ecos atravessando o riff.",
    accentColor: "#78510a",
    blocks: {
      guitar: settings(
        true,
        ["Captador", "Ponte"],
        ["Volume", "85%"],
        ["Tonalidade", "75%"],
      ),
      nr: settings(true, ["Limiar", "−55 dBFS"], ["Liberação", "130 ms"]),
      fx: settings(
        true,
        ["Tipo", "Overdrive"],
        ["Drive", "22%"],
        ["Nível", "+3 dB"],
      ),
      amp: settings(
        true,
        ["Perfil", "Cabeçote britânico"],
        ["Ganho", "48%"],
        ["EQ · G/M/A", "42% / 65% / 54%"],
      ),
      cab: settings(
        true,
        ["Formato", "4 × 12″ fechada"],
        ["Microfone", "Dinâmico, borda do cone"],
        ["Corte alto", "5,8 kHz"],
      ),
      dly: settings(
        false,
        ["Tempo", "300 ms · colcheia a 100 BPM"],
        ["Feedback", "15%"],
        ["Mix", "10%"],
      ),
      rvb: settings(
        true,
        ["Tipo", "Room"],
        ["Decaimento", "1,1 s"],
        ["Mix", "9%"],
      ),
    },
  },
  {
    id: "lead",
    name: "Lead com delay",
    character:
      "Médios à frente, mais sustain e repetições espaçadas para frases de solo.",
    accentColor: "#3f547d",
    blocks: {
      guitar: settings(
        true,
        ["Captador", "Ponte, humbucker"],
        ["Volume", "100%"],
        ["Tonalidade", "90%"],
      ),
      nr: settings(true, ["Limiar", "−49 dBFS"], ["Liberação", "220 ms"]),
      fx: settings(
        true,
        ["Tipo", "Boost"],
        ["Drive", "8%"],
        ["Nível", "+5 dB"],
      ),
      amp: settings(
        true,
        ["Perfil", "Canal lead"],
        ["Ganho", "62%"],
        ["EQ · G/M/A", "45% / 70% / 56%"],
      ),
      cab: settings(
        true,
        ["Formato", "4 × 12″ fechada"],
        ["Microfone", "Dinâmico, fora do eixo"],
        ["Corte alto", "6,4 kHz"],
      ),
      dly: settings(
        true,
        ["Tempo", "500 ms · semínima a 120 BPM"],
        ["Feedback", "24%"],
        ["Mix", "19%"],
      ),
      rvb: settings(
        true,
        ["Tipo", "Plate"],
        ["Decaimento", "2,2 s"],
        ["Mix", "13%"],
      ),
    },
  },
];
