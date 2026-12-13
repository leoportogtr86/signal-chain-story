// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { App } from "../src/App";

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

it("troca preset, parâmetros e selo sem reordenar os capítulos", () => {
  const selector = host.querySelector("select")!;
  const delay = () => host.querySelector("#dly")!.textContent;
  expect(delay()).toContain("375 ms");
  expect(host.querySelector("#nr .status")!.textContent).toContain("Desligado");
  act(() => {
    selector.value = "crunch";
    selector.dispatchEvent(new Event("change", { bubbles: true }));
  });
  expect(host.querySelector(".preset-note strong")!.textContent).toBe(
    "Crunch vintage",
  );
  expect(delay()).toContain("300 ms");
  expect(delay()).toContain("Desligado");
  expect(host.querySelector(".experience")!.getAttribute("style")).toContain(
    "#78510a",
  );
  expect(Array.from(host.querySelectorAll("section"), ({ id }) => id)).toEqual([
    "guitar",
    "nr",
    "fx",
    "amp",
    "cab",
    "dly",
    "rvb",
  ]);
});

it("com movimento reduzido mantém textos, navegação e preset sem tocar a timeline", () => {
  expect(host.querySelectorAll("main section h2")).toHaveLength(7);
  expect(host.querySelectorAll("nav a")).toHaveLength(7);
  expect(host.querySelector("select")?.labels?.[0]?.textContent).toContain(
    "Preset",
  );
  expect(host.querySelector(".stage")?.hasAttribute("data-motion")).toBe(false);
});
