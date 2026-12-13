import type { ChainBlock } from "../data/chain";
import { copy } from "../data/copy";

export function ProgressRail({
  blocks,
  active,
}: {
  blocks: readonly ChainBlock[];
  active: number;
}) {
  return (
    <nav className="progress" aria-label={copy.progress}>
      <p className="progress-label">
        {copy.blockNumber(active, blocks.length)}
      </p>
      <ol>
        {blocks.map((block, index) => (
          <li key={block.id}>
            <a
              href={`#${block.id}`}
              aria-label={block.name}
              aria-current={index === active ? "step" : undefined}
            >
              {block.shortName}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
