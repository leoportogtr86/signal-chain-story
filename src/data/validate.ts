import { blockIds } from "./chain";
import type { Preset } from "./presets";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

export function isPreset(value: unknown): value is Preset {
  if (
    !record(value) ||
    !text(value.id) ||
    !text(value.name) ||
    !text(value.character) ||
    typeof value.accentColor !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(value.accentColor) ||
    !record(value.blocks)
  )
    return false;
  const blocks = value.blocks;
  return blockIds.every((id) => {
    const block = blocks[id];
    return (
      record(block) &&
      typeof block.enabled === "boolean" &&
      Array.isArray(block.params) &&
      block.params.length > 0 &&
      block.params.every(
        (item: unknown) => record(item) && text(item.label) && text(item.value),
      )
    );
  });
}

export function validPresets(values: readonly unknown[]): Preset[] {
  const seen = new Set<string>();
  return values.filter(isPreset).filter((preset) => {
    if (seen.has(preset.id)) return false;
    seen.add(preset.id);
    return true;
  });
}
