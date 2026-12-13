import { useCallback, useRef, useState, type CSSProperties } from "react";
import { BlockSection } from "./components/BlockSection";
import { ChainStage } from "./components/ChainStage";
import { PresetPicker } from "./components/PresetPicker";
import { ProgressRail } from "./components/ProgressRail";
import { chain } from "./data/chain";
import { copy } from "./data/copy";
import { presets } from "./data/presets";
import { validPresets } from "./data/validate";

import { useMotion } from "./theatre/useMotion";
import { useScrollProgress } from "./theatre/useScrollProgress";

const available = validPresets(presets);

export function App() {
  const [selected, setSelected] = useState(available[0]?.id ?? "");
  const preset = available.find(({ id }) => id === selected) ?? available[0];
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const chapters = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const paint = useMotion(stage, chapters, chain.length - 1);
  const onProgress = useCallback(
    (progress: number) => {
      const index = Math.round(progress * (chain.length - 1));
      if (activeRef.current !== index) {
        activeRef.current = index;
        setActive(index);
      }
      paint(progress);
    },
    [paint],
  );
  useScrollProgress(chapters, onProgress);
  return (
    <div
      id="inicio"
      className="experience"
      style={{ "--accent": preset?.accentColor ?? "#a94026" } as CSSProperties}
    >
      <a className="skip" href="#guitar">
        {copy.skip}
      </a>
      <header className="topbar">
        <a className="wordmark" href="#inicio">
          {copy.brand}
        </a>
        {preset && (
          <PresetPicker
            presets={available}
            value={preset.id}
            onChange={setSelected}
          />
        )}
      </header>
      <main>
        <div className="intro">
          <div className="intro-copy">
            <h1>
              {copy.title}
              <span>.</span>
            </h1>
            <p>{copy.intro}</p>
            <a className="start" href="#guitar">
              {copy.start} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <svg
            className="hero-cable"
            viewBox="0 0 450 380"
            fill="none"
            aria-hidden="true"
          >
            <path d="M525 52 C290 30 246 76 288 123 S428 155 390 234 S186 336 121 254 Q77 202 104 145" />
            <g transform="translate(104 145) rotate(29)">
              <rect x="-13" y="-38" width="26" height="43" rx="5" />
              <rect
                className="tip"
                x="-6"
                y="-64"
                width="12"
                height="26"
                rx="2"
              />
              <path className="groove" d="M-12-27H12 M-6-50H6" />
            </g>
          </svg>
        </div>
        <div className="journey">
          <aside className="station">
            <div className="preset-note">
              {preset ? (
                <>
                  <strong>{preset.name}</strong>
                  <p>{preset.character}</p>
                  <small>{copy.examples}</small>
                </>
              ) : (
                copy.unavailable
              )}
            </div>
            <ChainStage
              blocks={chain}
              preset={preset}
              active={active}
              stageRef={stage}
            />
            <ProgressRail blocks={chain} active={active} />
          </aside>
          <div className="chapters" ref={chapters}>
            {chain.map((block, index) => (
              <BlockSection
                key={block.id}
                block={block}
                index={index}
                total={chain.length}
                settings={preset?.blocks[block.id]}
                presetId={preset?.id}
                active={index === active}
              />
            ))}
          </div>
        </div>
        <footer className="outro">
          <h2>{copy.finish}</h2>
          <p>{copy.outro}</p>
          <a href="#inicio">
            {copy.back} <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </main>
    </div>
  );
}
