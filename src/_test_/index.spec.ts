import { describe, expect, it } from "bun:test";
import ColorCombos from "..";

describe("ColorCombos", (): void => {
  const mockColorArray = ["white", "red"];

  const mockColorObject = {
    red: "red",
    white: "white",
  };

  const mockThresholdColors = ["#FFFFFF", "#1276CE", "#A6A6A6", "#12CE54"];
  const mockRGB = ["rgb(255,255,255)", "rgb(0,25,255)"];
  const mockRGBa = ["rgb(255,255,255)", "rgba(0,25,255, 0.4)"];
  const mockHSL = ["hsl(134,90%, 76%)", "hsl(4,90%, 40%)"];

  it("should return some color combos from an array of colors", (): void => {
    expect(ColorCombos(mockColorArray)).toEqual([
      {
        color: [255, 255, 255],
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            color: [255, 0, 0],
            contrast: 3.9984767707539985,
            hex: "#FF0000",
            model: "rgb",
            valpha: 1,
          },
        ],
        hex: "#FFFFFF",
        model: "rgb",
        valpha: 1,
      },
      {
        color: [255, 0, 0],
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            color: [255, 255, 255],
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
            model: "rgb",
            valpha: 1,
          },
        ],
        hex: "#FF0000",
        model: "rgb",
        valpha: 1,
      },
    ]);
  });

  it("should return some color combos from an object of colors", (): void => {
    expect(ColorCombos(mockColorObject)).toEqual([
      {
        color: [255, 0, 0],
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            color: [255, 255, 255],
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
            model: "rgb",
            valpha: 1,
          },
        ],
        hex: "#FF0000",
        model: "rgb",
        valpha: 1,
      },
      {
        color: [255, 255, 255],
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            color: [255, 0, 0],
            contrast: 3.9984767707539985,
            hex: "#FF0000",
            model: "rgb",
            valpha: 1,
          },
        ],
        hex: "#FFFFFF",
        model: "rgb",
        valpha: 1,
      },
    ]);
  });

  it("should return return false if not passed an array or object", (): void => {
    // @ts-expect-error ColorCombos rejects a bare string at runtime and in types.
    expect(ColorCombos("#ddd")).toEqual(false);
  });

  it("should return a compact combo when passed compact", (): void => {
    expect(ColorCombos(mockColorObject, { compact: true })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
          },
        ],
        hex: "#FF0000",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FF0000",
          },
        ],
        hex: "#FFFFFF",
      },
    ]);
  });

  it("should filter out dupes", (): void => {
    expect(ColorCombos(["white", "red", "white"], { compact: true })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FF0000",
          },
        ],
        hex: "#FFFFFF",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
          },
        ],
        hex: "#FF0000",
      },
    ]);
  });

  it("should not filter out dupes when passed uniq false", (): void => {
    expect(ColorCombos(["white", "red", "white"], { compact: true, uniq: false })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FF0000",
          },
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: false,
            },
            apca: {
              lc: 0,
              minimumFontSize: {
                100: "prohibited",
                200: "prohibited",
                300: "prohibited",
                400: "prohibited",
                500: "prohibited",
                600: "prohibited",
                700: "prohibited",
                800: "prohibited",
                900: "prohibited",
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: false, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: false, thresholdLc: 45 },
                minimumText: { meets: false, thresholdLc: 30 },
                nonText: { meets: false, thresholdLc: 15 },
              },
            },
            contrast: 1,
            hex: "#FFFFFF",
          },
        ],
        hex: "#FFFFFF",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
          },
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: 64.12621538179167,
              minimumFontSize: {
                100: 69,
                200: 46,
                300: 34,
                400: 22.5,
                500: 19.5,
                600: 17.5,
                700: 15.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FFFFFF",
          },
        ],
        hex: "#FF0000",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: false,
            },
            apca: {
              lc: 0,
              minimumFontSize: {
                100: "prohibited",
                200: "prohibited",
                300: "prohibited",
                400: "prohibited",
                500: "prohibited",
                600: "prohibited",
                700: "prohibited",
                800: "prohibited",
                900: "prohibited",
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: false, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: false, thresholdLc: 45 },
                minimumText: { meets: false, thresholdLc: 30 },
                nonText: { meets: false, thresholdLc: 15 },
              },
            },
            contrast: 1,
            hex: "#FFFFFF",
          },
          {
            accessibility: {
              aa: false,
              aaa: false,
              aaaLarge: false,
              aaLarge: true,
            },
            apca: {
              lc: -69.62096287964845,
              minimumFontSize: {
                100: 64,
                200: 44,
                300: 28,
                400: 19.75,
                500: 18.5,
                600: 16.5,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 3.9984767707539985,
            hex: "#FF0000",
          },
        ],
        hex: "#FFFFFF",
      },
    ]);
  });

  it("should only return combonations that meet a contrast threshold", (): void => {
    expect(ColorCombos(mockThresholdColors, { compact: true, threshold: 3.5 })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: false,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: -77.20616360358589,
              minimumFontSize: {
                100: 58,
                200: 40,
                300: 24,
                400: 18,
                500: 16,
                600: 15,
                700: 14,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: true, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 4.658034537943552,
            hex: "#1276CE",
          },
        ],
        hex: "#FFFFFF",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: false,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: 71.7454569867887,
              minimumFontSize: {
                100: 63,
                200: 43,
                300: 27,
                400: 19,
                500: 17.5,
                600: 16,
                700: 14.5,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 4.658034537943552,
            hex: "#FFFFFF",
          },
        ],
        hex: "#1276CE",
      },
      { combinations: [], hex: "#A6A6A6" },
      { combinations: [], hex: "#12CE54" },
    ]);
  });

  it("should work with rgb values", (): void => {
    expect(ColorCombos(mockRGB, { compact: true })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: true,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: -90.15148299542585,
              minimumFontSize: {
                100: 48,
                200: 32,
                300: 21,
                400: 16,
                500: 15.5,
                600: 14.5,
                700: 14,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: true, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: true, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 8.12991671155036,
            hex: "#0019FF",
          },
        ],
        hex: "#FFFFFF",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: true,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: 85.27887403533782,
              minimumFontSize: {
                100: 52,
                200: 34,
                300: 22,
                400: 16.5,
                500: 15.625,
                600: 14.625,
                700: 14,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: true, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 8.12991671155036,
            hex: "#FFFFFF",
          },
        ],
        hex: "#0019FF",
      },
    ]);
  });

  it("should work with rgba values", (): void => {
    expect(ColorCombos(mockRGBa, { compact: true })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: true,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: -90.15148299542585,
              minimumFontSize: {
                100: 48,
                200: 32,
                300: 21,
                400: 16,
                500: 15.5,
                600: 14.5,
                700: 14,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: true, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: true, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 8.12991671155036,
            hex: "#0019FF",
          },
        ],
        hex: "#FFFFFF",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: true,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: 85.27887403533782,
              minimumFontSize: {
                100: 52,
                200: 34,
                300: 22,
                400: 16.5,
                500: 15.625,
                600: 14.625,
                700: 14,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: true, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 8.12991671155036,
            hex: "#FFFFFF",
          },
        ],
        hex: "#0019FF",
      },
    ]);
  });

  it("should work with hsl values", (): void => {
    expect(ColorCombos(mockHSL, { compact: true })).toEqual([
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: false,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: -65.14751177505009,
              minimumFontSize: {
                100: 68,
                200: 46,
                300: 32,
                400: 21.75,
                500: 19,
                600: 17,
                700: 15,
                800: 16,
                900: 18,
              },
              polarity: "light-on-dark",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 4.739544356484656,
            hex: "#C2160A",
          },
        ],
        hex: "#8BF9A4",
      },
      {
        combinations: [
          {
            accessibility: {
              aa: true,
              aaa: false,
              aaaLarge: true,
              aaLarge: true,
            },
            apca: {
              lc: 61.54670985326327,
              minimumFontSize: {
                100: 71,
                200: 47,
                300: 39,
                400: 23.5,
                500: 20.5,
                600: 18,
                700: 16,
                800: 16,
                900: 18,
              },
              polarity: "dark-on-light",
              readability: {
                bodyText: { meets: false, thresholdLc: 75 },
                contentText: { meets: true, thresholdLc: 60 },
                fluentText: { meets: false, thresholdLc: 90 },
                largeText: { meets: true, thresholdLc: 45 },
                minimumText: { meets: true, thresholdLc: 30 },
                nonText: { meets: true, thresholdLc: 15 },
              },
            },
            contrast: 4.739544356484656,
            hex: "#8BF9A4",
          },
        ],
        hex: "#C2160A",
      },
    ]);
  });

  it("should include fontRequirement when fontSize and fontWeight are provided", (): void => {
    const result = ColorCombos(["white", "red"], {
      apca: { fontSize: 16, fontWeight: 400 },
      compact: true,
    });

    expect(result).not.toBe(false);

    if (result) {
      const combo1 = result[0]?.combinations[0];
      const combo2 = result[1]?.combinations[0];
      // white on red: Lc -69.62, min font size at 400 is 19.75
      // 16px < 19.75px, so meetsRequirement should be false
      expect(combo1?.apca?.fontRequirement).toEqual({
        fontSize: 16,
        fontWeight: 400,
        meetsRequirement: false,
        minimumFontSize: 19.75,
      });

      // red on white: Lc 64.12, min font size at 400 is 22.5
      // 16px < 22.5px, so meetsRequirement should be false
      expect(combo2?.apca?.fontRequirement).toEqual({
        fontSize: 16,
        fontWeight: 400,
        meetsRequirement: false,
        minimumFontSize: 22.5,
      });
    }
  });

  it("should return meetsRequirement true when font size meets minimum", (): void => {
    const result = ColorCombos(["white", "red"], {
      apca: { fontSize: 24, fontWeight: 400 },
      compact: true,
    });

    expect(result).not.toBe(false);

    if (result) {
      const combo1 = result[0]?.combinations[0];
      const combo2 = result[1]?.combinations[0];
      // white on red: min font size at 400 is 19.75, 24px >= 19.75px
      expect(combo1?.apca?.fontRequirement?.meetsRequirement).toBe(true);
      // red on white: min font size at 400 is 22.5, 24px >= 22.5px
      expect(combo2?.apca?.fontRequirement?.meetsRequirement).toBe(true);
    }
  });

  it("should return meetsRequirement false when contrast is too low", (): void => {
    // Two very similar colors with low contrast
    const result = ColorCombos(["#808080", "#909090"], {
      apca: { fontSize: 48, fontWeight: 400 },
      compact: true,
    });

    expect(result).not.toBe(false);

    if (result) {
      const combo1 = result[0]?.combinations[0];
      // Low contrast should return 'prohibited' for minimum font size
      expect(combo1?.apca?.fontRequirement?.meetsRequirement).toBe(false);
      expect(combo1?.apca?.fontRequirement?.minimumFontSize).toBe("prohibited");
    }
  });
});
