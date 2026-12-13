import { describe, expect, it } from "vitest";
import { blockIds, chain } from "../src/data/chain";
import { presets } from "../src/data/presets";
import { isPreset, validPresets } from "../src/data/validate";

describe("cadeia de sinal", () => {
  it("mantém a ordem fixa e os textos completos", () => {
    expect(chain.map((block) => block.id)).toEqual([
      "guitar",
      "nr",
      "fx",
      "amp",
      "cab",
      "dly",
      "rvb",
    ]);
    expect(
      chain.every(
        (block) => block.name && block.shortName && block.description,
      ),
    ).toBe(true);
  });
});
describe("presets", () => {
  it("tem IDs únicos e todos os blocos e parâmetros válidos", () => {
    expect(presets.length).toBeGreaterThanOrEqual(3);
    expect(validPresets(presets)).toEqual(presets);
    for (const preset of presets)
      expect(Object.keys(preset.blocks)).toEqual(blockIds);
  });
  it("rejeita cor, parâmetro vazio e bloco ausente", () => {
    const sample = presets[0]!;
    const blocks = {
      ...sample.blocks,
      amp: { enabled: true, params: [{ label: "Ganho", value: " " }] },
    };
    expect(isPreset({ ...sample, accentColor: "vermelho" })).toBe(false);
    expect(isPreset({ ...sample, blocks })).toBe(false);
    expect(isPreset({ ...sample, blocks: {} })).toBe(false);
  });
  it("ignora dados quebrados e duplicatas sem deslocar os válidos", () => {
    expect(validPresets([null, ...presets, presets[0]])).toEqual(presets);
  });
});
