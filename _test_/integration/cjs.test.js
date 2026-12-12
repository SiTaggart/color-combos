import { describe, expect, it } from "bun:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const imported = require("../../dist/index.js");

const ColorCombos = imported.default;

describe("ColorCombos CJS Integration", () => {
  const mockColorArray = ["white", "red"];

  const mockColorObject = {
    red: "red",
    white: "white",
  };

  const mockThresholdColors = ["#FFFFFF", "#1276CE", "#A6A6A6", "#12CE54"];
  const mockRGB = ["rgb(255,255,255)", "rgb(0,25,255)"];
  const mockRGBa = ["rgb(255,255,255)", "rgba(0,25,255, 0.4)"];
  const mockHSL = ["hsl(134,90%, 76%)", "hsl(4,90%, 40%)"];

  it("should return some color combos from an array of colors", () => {
    const result = ColorCombos(mockColorArray);
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FFFFFF");
    expect(result[1].hex).toBe("#FF0000");
    expect(result[0].combinations[0].contrast).toBeCloseTo(3.998476770753998, 5);
  });

  it("should return some color combos from an object of colors", () => {
    const result = ColorCombos(mockColorObject);
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FF0000");
    expect(result[1].hex).toBe("#FFFFFF");
    expect(result[0].combinations[0].contrast).toBeCloseTo(3.998476770753998, 5);
  });

  it("should return false if not passed an array or object", () => {
    expect(ColorCombos("#ddd")).toBe(false);
  });

  it("should return a compact combo when passed compact option", () => {
    const result = ColorCombos(mockColorObject, { compact: true });
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FF0000");
    expect(result[1].hex).toBe("#FFFFFF");
    // In compact mode, only hex and combinations are returned
    expect(result[0].color).toBeUndefined();
    expect(result[0].model).toBeUndefined();
    expect(result[0].valpha).toBeUndefined();
  });

  it("should filter out duplicates by default", () => {
    const result = ColorCombos(["white", "red", "white"], { compact: true });
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FFFFFF");
    expect(result[1].hex).toBe("#FF0000");
  });

  it("should not filter out duplicates when uniq is false", () => {
    const result = ColorCombos(["white", "red", "white"], {
      compact: true,
      uniq: false,
    });

    expect(result).toHaveLength(3);
    expect(result[0].hex).toBe("#FFFFFF");
    expect(result[1].hex).toBe("#FF0000");
    expect(result[2].hex).toBe("#FFFFFF");
  });

  it("should only return combinations that meet a contrast threshold", () => {
    const result = ColorCombos(mockThresholdColors, {
      compact: true,
      threshold: 3.5,
    });

    expect(result).toHaveLength(4);

    // Only combinations meeting threshold should be included
    const whiteCombo = result.find((c) => c.hex === "#FFFFFF");
    expect(whiteCombo.combinations).toHaveLength(1);
    expect(whiteCombo.combinations[0].hex).toBe("#1276CE");
    expect(whiteCombo.combinations[0].contrast).toBeGreaterThan(3.5);
  });

  it("should work with rgb values", () => {
    const result = ColorCombos(mockRGB, { compact: true });
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FFFFFF");
    expect(result[1].hex).toBe("#0019FF");
  });

  it("should work with rgba values", () => {
    const result = ColorCombos(mockRGBa, { compact: true });
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#FFFFFF");
    expect(result[1].hex).toBe("#0019FF");
  });

  it("should work with hsl values", () => {
    const result = ColorCombos(mockHSL, { compact: true });
    expect(result).toHaveLength(2);
    expect(result[0].hex).toBe("#8BF9A4");
    expect(result[1].hex).toBe("#C2160A");
  });

  it("should provide correct accessibility ratings", () => {
    const result = ColorCombos(["white", "black"]);
    const whiteCombo = result.find((c) => c.hex === "#FFFFFF");
    const blackCombo = whiteCombo.combinations.find((c) => c.hex === "#000000");

    expect(blackCombo.accessibility.aa).toBe(true);
    expect(blackCombo.accessibility.aaLarge).toBe(true);
    expect(blackCombo.accessibility.aaa).toBe(true);
    expect(blackCombo.accessibility.aaaLarge).toBe(true);
    expect(blackCombo.contrast).toBe(21);
  });

  it("should include all properties in non-compact mode", () => {
    const result = ColorCombos(["white"]);
    expect(result[0]).toHaveProperty("color");
    expect(result[0]).toHaveProperty("model");
    expect(result[0]).toHaveProperty("valpha");
    expect(result[0]).toHaveProperty("hex");
    expect(result[0]).toHaveProperty("combinations");
  });

  it("should provide APCA accessibility data", () => {
    const result = ColorCombos(["white", "black"]);
    const whiteCombo = result.find((c) => c.hex === "#FFFFFF");
    const blackCombo = whiteCombo.combinations.find((c) => c.hex === "#000000");

    // APCA should be present
    expect(blackCombo.apca).toBeDefined();
    expect(Number.isFinite(blackCombo.apca.lc)).toBe(true);
    expect(blackCombo.apca.polarity).toBe("light-on-dark");

    // White on black should have high negative Lc (around -108)
    expect(blackCombo.apca.lc).toBeLessThan(-100);

    // Readability thresholds should all be met for max contrast
    expect(blackCombo.apca.readability.fluentText.meets).toBe(true);
    expect(blackCombo.apca.readability.bodyText.meets).toBe(true);
    expect(blackCombo.apca.readability.contentText.meets).toBe(true);
    expect(blackCombo.apca.readability.largeText.meets).toBe(true);
    expect(blackCombo.apca.readability.minimumText.meets).toBe(true);
    expect(blackCombo.apca.readability.nonText.meets).toBe(true);
  });

  it("should detect correct APCA polarity", () => {
    const result = ColorCombos(["black", "white"]);
    const blackCombo = result.find((c) => c.hex === "#000000");
    const whiteCombo = blackCombo.combinations.find((c) => c.hex === "#FFFFFF");

    // Black text on white background = dark-on-light (positive Lc)
    expect(whiteCombo.apca.polarity).toBe("dark-on-light");
    expect(whiteCombo.apca.lc).toBeGreaterThan(100);
  });

  it("should provide minimumFontSize lookup table", () => {
    const result = ColorCombos(["white", "black"]);
    const whiteCombo = result.find((c) => c.hex === "#FFFFFF");
    const blackCombo = whiteCombo.combinations.find((c) => c.hex === "#000000");

    // minimumFontSize should be an object with font weights as keys
    expect(blackCombo.apca.minimumFontSize).toBeDefined();
    expect(Number.isFinite(blackCombo.apca.minimumFontSize[400])).toBe(true);
    expect(Number.isFinite(blackCombo.apca.minimumFontSize[700])).toBe(true);

    // For max contrast (white on black), all weights should have valid font sizes
    for (const weight of [100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      expect(blackCombo.apca.minimumFontSize[weight]).not.toBe("prohibited");
    }
  });

  it("should provide fontRequirement when fontSize and fontWeight are provided", () => {
    const result = ColorCombos(["white", "black"], {
      apca: { fontSize: 16, fontWeight: 400 },
    });

    const whiteCombo = result.find((c) => c.hex === "#FFFFFF");
    const blackCombo = whiteCombo.combinations.find((c) => c.hex === "#000000");

    // fontRequirement should be present
    expect(blackCombo.apca.fontRequirement).toBeDefined();
    expect(blackCombo.apca.fontRequirement.fontSize).toBe(16);
    expect(blackCombo.apca.fontRequirement.fontWeight).toBe(400);
    expect(Number.isFinite(blackCombo.apca.fontRequirement.minimumFontSize)).toBe(true);

    // 16px at 400 weight should meet requirements for max contrast
    expect(blackCombo.apca.fontRequirement.meetsRequirement).toBe(true);
  });
});
