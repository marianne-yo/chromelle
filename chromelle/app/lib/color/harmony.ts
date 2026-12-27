import { converter, clampChroma, formatHex, type Oklch } from 'culori';

const toOklch = converter('oklch');

const OFFSETS = {
  complementary: [0, 180],
  analogous: [-30, 0, 30],
  triadic: [0, 120, 240],
  split: [0, 150, 210],
};

export type Rule = keyof typeof OFFSETS | 'monochromatic';

const toHex = (color: Oklch) => formatHex(clampChroma(color, 'oklch'));

export function harmony(seed: string, rule: Rule): string[] {
  const base = toOklch(seed);
  if (!base) throw new Error(`Invalid color: ${seed}`);

  if (rule === 'monochromatic') {
    // keep the seed, add darker and lighter versions of its hue
    return [
      toHex(base),
      ...[0.3, 0.45, 0.75, 0.9].map((l) => toHex({ ...base, l })),
    ];
  }

  return OFFSETS[rule].map((offset) =>
    toHex({ ...base, h: ((base.h ?? 0) + offset + 360) % 360 })
  );
}