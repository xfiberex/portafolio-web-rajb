import { describe, expect, it } from "vitest";
import { skills, tecnologias } from "./skills";

describe("competencias", () => {
  it("ninguna aparece dos veces, ni entre la cinta y las listas", () => {
    const todas = [...tecnologias, ...skills.flatMap((s) => s.items)].map((n) => n.toLowerCase());
    const repetidas = todas.filter((n, i) => todas.indexOf(n) !== i);
    expect(repetidas).toEqual([]);
  });
});
