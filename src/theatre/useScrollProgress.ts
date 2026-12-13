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
      points = sections.map((section) => {
        const anchor =
          parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return section.getBoundingClientRect().top + window.scrollY - anchor;
      });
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
    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) measure();
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [chapters, onProgress]);
}
