import { expect, it } from "vitest";
import { presets } from "../src/data/presets";

function luminance(hex: string): number {
  const rgb =
    hex
      .slice(1)
      .match(/../g)
      ?.map((part) => parseInt(part, 16) / 255) ?? [];
  const channels = rgb.map((value) =>
    value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4),
  );
  return (
    (channels[0] ?? 0) * 0.2126 +
    (channels[1] ?? 0) * 0.7152 +
    (channels[2] ?? 0) * 0.0722
  );
}

it("mantém contraste AA do conteúdo e da cor de destaque de cada preset sobre o papel", () => {
  const paper = luminance("#f5f1e8");
  for (const color of [
    "#24221f",
    "#645950",
    ...presets.map(({ accentColor }) => accentColor),
  ]) {
    expect((paper + 0.05) / (luminance(color) + 0.05)).toBeGreaterThanOrEqual(
      4.5,
    );
  }
});
