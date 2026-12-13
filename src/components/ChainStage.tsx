import type { ChainBlock } from "../data/chain";
import { copy } from "../data/copy";
import type { Preset } from "../data/presets";

export function ChainStage({
  blocks,
  preset,
  active,
}: {
  blocks: readonly ChainBlock[];
  preset?: Preset;
  active: number;
}) {
  return (
    <figure className="stage" aria-label={copy.diagram}>
      <figcaption>
        <span>{copy.input}</span>
        <span>{copy.output}</span>
      </figcaption>
      <div className="rack" aria-hidden="true">
        <div className="cable" />
        {blocks.map((block, index) => (
          <div
            className="node"
            key={block.id}
            data-current={index === active}
            data-enabled={preset?.blocks[block.id].enabled ?? true}
          >
            <span className="lamp" />
            <strong>{block.shortName}</strong>
          </div>
        ))}
      </div>
    </figure>
  );
}
