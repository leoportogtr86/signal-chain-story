import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { createTimeline } from "./project";
import { timelinePosition } from "./progress";

type Timeline = Awaited<ReturnType<typeof createTimeline>>;
type Module = typeof import("./project");
const query = "(prefers-reduced-motion: reduce)";
const loadProject = (): Promise<Module> => import("./project");

export function useMotion(
  stage: RefObject<HTMLElement | null>,
  chapters: RefObject<HTMLDivElement | null>,
  steps: number,
  load = loadProject,
) {
  const state = useRef<{ timeline?: Timeline; progress: number }>({
    progress: 0,
  });
  const paint = useCallback(
    (progress: number) => {
      state.current.progress = progress;
      const target = stage.current;
      const timeline = state.current.timeline;
      if (!target || !timeline) return;
      try {
        const point = timelinePosition(progress, steps);
        const { travel, pulse } = timeline.seek(point);
        target.style.setProperty("--travel", `${travel * 100}%`);
        target.style.setProperty("--pulse", String(pulse));
        const index = Math.round(point);
        const chapter = chapters.current?.children.item(index);
        if (chapter instanceof HTMLElement) {
          const offset = Math.abs(point - index);
          chapter.style.setProperty("--entry-offset", `${offset * 12}px`);
        }
      } catch (error) {
        state.current.timeline = undefined;
        delete target.dataset.motion;
        console.warn(
          "Não foi possível reproduzir a timeline; mostrando a cadeia estática.",
          error,
        );
      }
    },
    [chapters, stage, steps],
  );

  useEffect(() => {
    const target = stage.current;
    if (!target) return;
    const preference = window.matchMedia(query);
    let generation = 0;
    const apply = () => {
      const current = ++generation;
      state.current.timeline = undefined;
      delete target.dataset.motion;
      if (preference.matches) return;
      load()
        .then(({ createTimeline: create }) => create())
        .then((timeline) => {
          if (generation !== current) return;
          state.current.timeline = timeline;
          target.dataset.motion = "true";
          paint(state.current.progress);
        })
        .catch((error: unknown) => {
          if (generation === current)
            console.warn(
              "Theatre.js indisponível; mostrando a cadeia estática.",
              error,
            );
        });
    };
    apply();
    preference.addEventListener("change", apply);
    return () => {
      generation += 1;
      state.current.timeline = undefined;
      delete target.dataset.motion;
      preference.removeEventListener("change", apply);
    };
  }, [load, paint, stage]);

  return paint;
}
