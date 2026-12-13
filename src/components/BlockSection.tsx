import type { ChainBlock } from "../data/chain";
import { copy } from "../data/copy";
import type { BlockSettings } from "../data/presets";

export function BlockSection({
  block,
  settings,
  index,
  total,
  active,
  presetId,
}: {
  block: ChainBlock;
  settings: BlockSettings | undefined;
  index: number;
  total: number;
  active: boolean;
  presetId: string | undefined;
}) {
  const label = `title-${block.id}`;
  return (
    <section
      id={block.id}
      className="chapter"
      data-active={active}
      aria-labelledby={label}
      tabIndex={-1}
    >
      <div className="chapter-inner">
        <p className="chapter-index">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
        <h2 id={label}>{block.name}</h2>
        <p className="explanation">{block.description}</p>
        {settings && (
          <div className="settings">
            <div className="settings-values" key={presetId}>
              <p className="status" data-enabled={settings.enabled}>
                <span aria-hidden="true">{settings.enabled ? "●" : "○"}</span>{" "}
                {settings.enabled ? copy.enabled : copy.disabled}
              </p>
              <dl>
                {settings.params.map(({ label: name, value }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
