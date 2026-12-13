import { expect, it } from "vitest";
import { chapterProgress, timelinePosition } from "../src/theatre/progress";

it("mapeia começo, meio e fim e limita o que passa dos extremos", () => {
  expect([0, 0.5, 1].map((value) => timelinePosition(value, 6))).toEqual([
    0, 3, 6,
  ]);
  expect([-0.5, 1.5, NaN].map((value) => timelinePosition(value, 6))).toEqual([
    0, 6, 0,
  ]);
});
it("mapeia capítulos de alturas diferentes sem saltos e nos dois sentidos", () => {
  const points = [50, 350, 850];
  expect(
    [0, 200, 350, 600, 850, 900, 350, 50].map((position) =>
      chapterProgress(points, position),
    ),
  ).toEqual([0, 0.25, 0.5, 0.75, 1, 1, 0.5, 0]);
});
