import { getProject, types } from "@theatre/core";
import { blockIds } from "../data/chain";

const sheetName = "Jornada";
const objectName = "Sinal";
export const duration = blockIds.length - 1;

function track(property: string, values: readonly number[]) {
  return {
    type: "BasicKeyframedTrack" as const,
    keyframes: values.map((value, position) => ({
      id: `${property}-${position}`,
      type: "bezier" as const,
      position,
      value,
      connectedRight: position < values.length - 1,
      handles: [0.67, 0.67, 0.33, 0.33] as [number, number, number, number],
    })),
  };
}

const state = {
  definitionVersion: "0.4.0",
  revisionHistory: [],
  sheetsById: {
    [sheetName]: {
      staticOverrides: { byObject: {} },
      sequence: {
        type: "PositionalSequence" as const,
        length: duration,
        subUnitsPerUnit: 30,
        tracksByObject: {
          [objectName]: {
            trackIdByPropPath: { '["travel"]': "travel", '["pulse"]': "pulse" },
            trackData: {
              travel: track(
                "travel",
                blockIds.map((_, index) => index / duration),
              ),
              pulse: track("pulse", [0.78, 0.85, 0.96, 0.84, 0.76, 0.92, 0.8]),
            },
          },
        },
      },
    },
  },
};

export async function createTimeline() {
  const project = getProject("Signal Chain Story", { state });
  const sheet = project.sheet(sheetName);
  const signal = sheet.object(objectName, {
    travel: types.number(0, { range: [0, 1] }),
    pulse: types.number(0.78, { range: [0, 1] }),
  });
  await project.ready;
  return {
    seek(position: number) {
      sheet.sequence.position = position;
      return signal.value;
    },
  };
}
