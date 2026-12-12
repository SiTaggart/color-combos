import { calcAPCA, fontLookupAPCA } from "apca-w3";
import Color from "color";
import uniq from "lodash.uniq";

type ParsedColor = ReturnType<typeof Color>;

function isColorRecord(
  value: Array<string> | { [name: string]: string },
): value is { [name: string]: string } {
  return typeof value === "object" && !Array.isArray(value);
}

function isPxSize(value: string | number | undefined): value is number {
  return typeof value === "number";
}

export interface Accessibility {
  aa: boolean;
  aaa: boolean;
  aaaLarge: boolean;
  aaLarge: boolean;
}

export interface ApcaEvaluation {
  meets: boolean;
  thresholdLc: number;
}

export type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export interface MinimumFontSize {
  100: number | "prohibited";
  200: number | "prohibited";
  300: number | "prohibited";
  400: number | "prohibited";
  500: number | "prohibited";
  600: number | "prohibited";
  700: number | "prohibited";
  800: number | "prohibited";
  900: number | "prohibited";
}

export interface ApcaOptions {
  fontSize?: number;
  fontWeight?: FontWeight;
}

export interface FontRequirement {
  fontSize: number;
  fontWeight: FontWeight;
  meetsRequirement: boolean;
  minimumFontSize: number | "prohibited";
}

export interface ApcaAccessibility {
  fontRequirement?: FontRequirement;
  lc: number;
  minimumFontSize: MinimumFontSize;
  polarity: "light-on-dark" | "dark-on-light";
  readability: {
    bodyText: ApcaEvaluation;
    contentText: ApcaEvaluation;
    fluentText: ApcaEvaluation;
    largeText: ApcaEvaluation;
    minimumText: ApcaEvaluation;
    nonText: ApcaEvaluation;
  };
}

export interface Combination {
  accessibility: Accessibility;
  apca?: ApcaAccessibility;
  color?: Array<number>;
  contrast: number;
  hex: string;
  model?: string;
  valpha?: number;
}

export interface ColorCombo {
  color?: Array<number>;
  combinations: Array<Combination>;
  hex: string;
  model?: string;
  valpha?: number;
}

interface Options {
  apca?: ApcaOptions;
  compact?: boolean;
  threshold?: number;
  uniq?: boolean;
}

const ColorCombos = (
  colors: Array<string> | { [name: string]: string },
  options: Options = {},
): Array<ColorCombo> | false => {
  let arr: Array<ParsedColor> = [];
  let results: Array<ColorCombo> = [];

  const MINIMUMS = {
    aa: 4.5,
    aaa: 7,
    aaaLarge: 4.5,
    aaLarge: 3,
  };

  const DEFAULT_OPTIONS: Options = {
    compact: false,
    threshold: 0,
    uniq: true,
  };

  const combinedOptions = Object.assign<Options, Options>(DEFAULT_OPTIONS, options);

  if (Array.isArray(colors)) {
    const uniqueColors = combinedOptions.uniq ? uniq(colors) : colors;

    arr = uniqueColors.map((color) => Color(color));
  } else if (isColorRecord(colors)) {
    arr = Object.values(colors).map((value) => Color(value));

    if (combinedOptions.uniq) {
      arr = uniq(arr);
    }
  } else {
    return false;
  }

  results = arr.map((color): ColorCombo => {
    const result: ColorCombo = combinedOptions.compact
      ? {
          combinations: [],
          hex: "",
        }
      : {
          color: color.color,
          combinations: [],
          hex: "",
          model: color.model,
          valpha: color.valpha,
        };

    result.hex = color.hex();

    result.combinations = arr
      .filter((bg): boolean => color !== bg)
      .filter((bg): boolean => {
        if (combinedOptions.threshold !== undefined) {
          return color.contrast(bg) > combinedOptions.threshold;
        }

        return true;
      })
      .map((bg): Combination => {
        let combination: Combination = combinedOptions.compact
          ? {
              accessibility: {
                aa: false,
                aaa: false,
                aaaLarge: false,
                aaLarge: false,
              },
              contrast: 0,
              hex: "",
            }
          : {
              accessibility: {
                aa: false,
                aaa: false,
                aaaLarge: false,
                aaLarge: false,
              },
              color: bg.color,
              contrast: 0,
              hex: "",
              model: bg.model,
              valpha: bg.valpha,
            };

        combination = Object.assign(combination, {
          contrast: color.contrast(bg),
          hex: bg.hex(),
        });

        combination.accessibility = {
          aa: combination.contrast >= MINIMUMS.aa,
          aaa: combination.contrast >= MINIMUMS.aaa,
          aaaLarge: combination.contrast >= MINIMUMS.aaaLarge,
          aaLarge: combination.contrast >= MINIMUMS.aaLarge,
        };

        const apcaLc = calcAPCA(color.hex(), bg.hex());
        const absLc = Math.abs(apcaLc);

        // Returns: [lc, 100, 200, 300, 400, 500, 600, 700, 800, 900]
        // APCA uses sentinel values: 999 = prohibited, 777 = non-text only
        // Valid font sizes are always < 400px, so we use this as the threshold
        const APCA_PROHIBITED_THRESHOLD = 400;
        const fontLookup = fontLookupAPCA(apcaLc);

        const parseSize = (val: string | number | undefined): number | "prohibited" => {
          if (isPxSize(val) && val < APCA_PROHIBITED_THRESHOLD) {
            return val;
          }

          return "prohibited";
        };

        const minimumFontSize: MinimumFontSize = {
          100: parseSize(fontLookup[1]),
          200: parseSize(fontLookup[2]),
          300: parseSize(fontLookup[3]),
          400: parseSize(fontLookup[4]),
          500: parseSize(fontLookup[5]),
          600: parseSize(fontLookup[6]),
          700: parseSize(fontLookup[7]),
          800: parseSize(fontLookup[8]),
          900: parseSize(fontLookup[9]),
        };

        const apca: ApcaAccessibility = {
          lc: apcaLc,
          minimumFontSize,
          polarity: apcaLc < 0 ? "light-on-dark" : "dark-on-light",
          readability: {
            bodyText: { meets: absLc >= 75, thresholdLc: 75 },
            contentText: { meets: absLc >= 60, thresholdLc: 60 },
            fluentText: { meets: absLc >= 90, thresholdLc: 90 },
            largeText: { meets: absLc >= 45, thresholdLc: 45 },
            minimumText: { meets: absLc >= 30, thresholdLc: 30 },
            nonText: { meets: absLc >= 15, thresholdLc: 15 },
          },
        };

        const apcaOptions = combinedOptions.apca;

        if (
          apcaOptions !== undefined &&
          apcaOptions.fontSize &&
          apcaOptions.fontWeight &&
          Number.isFinite(apcaOptions.fontSize)
        ) {
          const { fontSize, fontWeight } = apcaOptions;
          const minSize = minimumFontSize[fontWeight];

          apca.fontRequirement = {
            fontSize,
            fontWeight,
            meetsRequirement: minSize !== "prohibited" && fontSize >= minSize,
            minimumFontSize: minSize,
          };
        }

        combination.apca = apca;

        return combination;
      });

    return result;
  });

  return results;
};

export default ColorCombos;
