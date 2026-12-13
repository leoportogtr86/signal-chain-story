export function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

export function timelinePosition(progress: number, duration: number): number {
  return (
    clampProgress(progress) *
    (Number.isFinite(duration) ? Math.max(0, duration) : 0)
  );
}

/** Pontos medidos por capítulo; o trecho entre dois pontos é linear. */
export function chapterProgress(
  points: readonly number[],
  position: number,
): number {
  if (points.length < 2) return 0;
  for (let index = 1; index < points.length; index += 1) {
    const start = points[index - 1] ?? 0;
    const end = points[index] ?? start;
    if (position <= end) {
      const span = end - start;
      const fraction = span > 0 ? clampProgress((position - start) / span) : 0;
      return (index - 1 + fraction) / (points.length - 1);
    }
  }
  return 1;
}
