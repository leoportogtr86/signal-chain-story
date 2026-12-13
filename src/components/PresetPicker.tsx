import { copy } from "../data/copy";
import type { Preset } from "../data/presets";

export function PresetPicker({
  presets,
  value,
  onChange,
}: {
  presets: readonly Preset[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <label className="preset-picker">
      <span>{copy.picker}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      >
        {presets.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.name}
          </option>
        ))}
      </select>
    </label>
  );
}
