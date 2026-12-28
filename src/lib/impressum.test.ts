import { describe, expect, it } from "vitest";
import { anschriftZeilen } from "./impressum";

describe("Anschrift im Impressum", () => {
  it("wird an Komma und Umbruch getrennt", () => {
    expect(anschriftZeilen("Musterweg 1, 12345 Musterstadt")).toEqual(["Musterweg 1", "12345 Musterstadt"]);
    expect(anschriftZeilen("Musterweg 1\r\n12345 Musterstadt\n")).toEqual(["Musterweg 1", "12345 Musterstadt"]);
  });

  it("darf fehlen", () => {
    expect(anschriftZeilen(undefined)).toBeUndefined();
    expect(anschriftZeilen("  ")).toBeUndefined();
  });

  it("steht nicht im Bauprotokoll, wenn sie unvollständig ist", () => {
    expect(() => anschriftZeilen("Geheimweg 1")).toThrow(/^(?!.*Geheimweg).*Komma/);
  });
});
