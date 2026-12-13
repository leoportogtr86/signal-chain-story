import { useEffect, type RefObject } from "react";
import { chapterProgress } from "./progress";

export function useScrollProgress(
  chapters: RefObject<HTMLDivElement | null>,
  onProgress: (progress: number) => void,
) {
  useEffect(() => {
    const container = chapters.current;
    if (!container) return;
    const sections = Array.from(container.querySelectorAll("section"));
    let points: number[] = [];
    let frame = 0;
    const draw = () => {
      frame = 0;
      onProgress(chapterProgress(points, window.scrollY));
    };
    const requestDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const measure = () => {
      const trigger =
        window.innerWidth > 720
          ? window.innerHeight * 0.42
          : Math.min(275, window.innerHeight * 0.68);
      points = sections.map(
        (section) =>
          section.getBoundingClientRect().top + window.scrollY - trigger,
      );
      requestDraw();
    };
    measure();
    window.addEventListener("scroll", requestDraw, { passive: true });
    window.addEventListener("resize", measure);
    const observer =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(measure)
        : undefined;
    observer?.observe(container);
    if (document.body) observer?.observe(document.body);
    document.fonts?.ready
      .then(() => {
        if (!cancelled) measure();
      })
      .catch(() => undefined);
    let cancelled = false;
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [chapters, onProgress]);
}
