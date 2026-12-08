import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

// WCAG 2.x AA minimum for normal-size text.
const AA = 4.5;

type RGB = [number, number, number];

const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

function tokensIn(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  const body = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*oklch\(([^)]+)\)/g)].map(
      ([, name, value]) => [name, value],
    ),
  );
}

// OKLCH -> gamma-encoded sRGB, clipped to gamut (https://bottosson.github.io/posts/oklab/).
function toSrgb(oklch: string): RGB {
  const [L, C, H] = oklch.split("/")[0].trim().split(/\s+/).map(Number);
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return linear.map((c) => {
    const x = Math.min(1, Math.max(0, c));
    return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  }) as RGB;
}

function luminance(rgb: RGB): number {
  const [r, g, b] = rgb.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: RGB, b: RGB): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Browsers composite alpha in gamma-encoded sRGB.
const over = (fg: RGB, bg: RGB, alpha: number) =>
  fg.map((c, i) => c * alpha + bg[i] * (1 - alpha)) as RGB;

// [text token, background token] pairs that components render together.
const pairs = [
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["primary-foreground", "primary"],
  ["secondary-foreground", "secondary"],
  ["accent-foreground", "accent"],
  ["muted-foreground", "background"],
  ["muted-foreground", "muted"],
  ["primary", "background"],
  ["destructive", "background"],
  ["sidebar-foreground", "sidebar"],
  ["sidebar-primary-foreground", "sidebar-primary"],
  ["sidebar-accent-foreground", "sidebar-accent"],
] as const;

// Destructive button tint opacity per mode, from components/ui/button.tsx.
const modes = [
  { name: "light", tokens: tokensIn(":root"), tint: 0.1 },
  {
    name: "dark",
    tokens: { ...tokensIn(":root"), ...tokensIn(".dark") },
    tint: 0.2,
  },
];

describe.each(modes)("$name theme", ({ tokens, tint }) => {
  const color = (name: string) => toSrgb(tokens[name]);

  test.each(pairs)("%s on %s meets AA", (text, background) => {
    expect(contrast(color(text), color(background))).toBeGreaterThanOrEqual(AA);
  });

  test("destructive button text on its tint meets AA", () => {
    const tinted = over(color("destructive"), color("background"), tint);
    expect(contrast(color("destructive"), tinted)).toBeGreaterThanOrEqual(AA);
  });
});
