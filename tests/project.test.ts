// @vitest-environment jsdom
import { expect, it } from "vitest";
import { createTimeline, duration } from "../src/theatre/project";

it("interpreta os keyframes no Theatre.js e permite retroceder", async () => {
  const timeline = await createTimeline();
  expect(timeline.seek(0).travel).toBeCloseTo(0);
  expect(timeline.seek(duration).travel).toBeCloseTo(1);
  const middle = timeline.seek(duration / 2);
  expect(middle.travel).toBeCloseTo(0.5);
  expect(middle.pulse).toBeCloseTo(0.84);
  expect(timeline.seek(duration / 4).travel).toBeCloseTo(0.25);
});
