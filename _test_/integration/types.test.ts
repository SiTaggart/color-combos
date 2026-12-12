import { describe, expect, it } from "bun:test";
import ColorCombos from "../../dist/index.mjs";

// This file tests that TypeScript definitions work correctly
describe("ColorCombos TypeScript Integration", () => {
  it("should accept array of colors", () => {
    const colors: Array<string> = ["red", "blue", "green"];
    const result = ColorCombos(colors);
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should accept object of colors", () => {
    const colors = {
      primary: "#FF0000",
      secondary: "#00FF00",
      tertiary: "#0000FF",
    };

    const result = ColorCombos(colors);
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should accept options parameter", () => {
    const colors = ["white", "black"];

    // Test with all options
    const result1 = ColorCombos(colors, {
      compact: true,
      threshold: 4.5,
      uniq: false,
    });

    expect(result1).toBeDefined();

    // Test with partial options
    const result2 = ColorCombos(colors, { compact: true });
    expect(result2).toBeDefined();

    // Test with no options
    const result3 = ColorCombos(colors);
    expect(result3).toBeDefined();
  });

  it("should return properly typed results", () => {
    const result = ColorCombos(["white", "black"]);

    // Check structure of result
    if (result && result[0]) {
      expect(result[0].hex).toBe("#FFFFFF");
      expect(Array.isArray(result[0].combinations)).toBe(true);
      expect(Array.isArray(result[0].color)).toBe(true);
      expect(result[0].model).toBe("rgb");
      expect(result[0].valpha).toBe(1);

      if (result[0].combinations[0]) {
        const combo = result[0].combinations[0];
        expect(combo.hex).toBe("#000000");
        expect(combo.contrast).toBe(21);
        expect(combo.accessibility.aa).toBe(true);
        expect(combo.accessibility.aaLarge).toBe(true);
        expect(combo.accessibility.aaa).toBe(true);
        expect(combo.accessibility.aaaLarge).toBe(true);
        expect(combo.apca).toBeDefined();
        expect(Number.isFinite(combo.apca?.lc)).toBe(true);
        expect(combo.apca?.polarity).toBe("light-on-dark");
        expect(combo.apca?.readability.bodyText.thresholdLc).toBe(75);
        expect(combo.apca?.readability.bodyText.meets).toBe(true);

        const fontSizes = combo.apca?.minimumFontSize;

        if (fontSizes) {
          for (const weight of [100, 200, 300, 400, 500, 600, 700, 800, 900] as const) {
            const size = fontSizes[weight];
            expect(size === "prohibited" || Number.isFinite(size)).toBe(true);
          }
        }
      }
    }
  });

  it("should return properly typed compact results", () => {
    const result = ColorCombos(["white", "black"], { compact: true });

    if (result && result[0]) {
      expect(result[0].hex).toBe("#FFFFFF");
      expect(Array.isArray(result[0].combinations)).toBe(true);
      // In compact mode, these should not exist
      expect(result[0].color).toBeUndefined();
      expect(result[0].model).toBeUndefined();
      expect(result[0].valpha).toBeUndefined();
    }
  });
});
