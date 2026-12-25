/**
 * Hand-drawn "CAITLYNE CORRY." lettering, built from pencil strokes.
 *
 * Each glyph is a list of strokes in the order a person would draw them. Points live in a
 * unit box (x: 0..width, y: 0 top .. 1 baseline). Every letter is then jittered with a
 * seeded generator so scale, tilt, baseline and spacing feel uneven, and so the server and
 * the client always produce the identical drawing.
 */

type Point = readonly [number, number];
type Glyph = { width: number; strokes: Point[][] };

const GLYPHS: Record<string, Glyph> = {
  C: {
    width: 0.9,
    strokes: [
      [[0.84, 0.17], [0.62, 0.03], [0.34, 0.02], [0.12, 0.2], [0.04, 0.5], [0.12, 0.8], [0.34, 0.97], [0.6, 0.97], [0.86, 0.82]],
    ],
  },
  A: {
    width: 0.92,
    strokes: [
      [[0.04, 0.98], [0.24, 0.52], [0.45, 0.03], [0.67, 0.52], [0.88, 0.98]],
      [[0.2, 0.69], [0.46, 0.66], [0.73, 0.7]],
    ],
  },
  I: {
    width: 0.2,
    strokes: [[[0.1, 0.03], [0.12, 0.5], [0.09, 0.97]]],
  },
  T: {
    width: 0.74,
    strokes: [
      [[0.02, 0.05], [0.36, 0.02], [0.71, 0.04]],
      [[0.37, 0.03], [0.36, 0.5], [0.38, 0.98]],
    ],
  },
  L: {
    width: 0.6,
    strokes: [[[0.1, 0.02], [0.12, 0.5], [0.1, 0.95], [0.3, 0.97], [0.56, 0.95]]],
  },
  Y: {
    width: 0.84,
    strokes: [
      [[0.04, 0.03], [0.22, 0.26], [0.41, 0.52]],
      [[0.8, 0.03], [0.6, 0.28], [0.41, 0.52], [0.4, 0.76], [0.42, 0.98]],
    ],
  },
  N: {
    width: 0.8,
    strokes: [
      [[0.1, 0.98], [0.11, 0.5], [0.1, 0.03]],
      [[0.1, 0.06], [0.4, 0.5], [0.7, 0.94]],
      [[0.7, 0.97], [0.71, 0.5], [0.69, 0.03]],
    ],
  },
  E: {
    width: 0.76,
    strokes: [
      [[0.12, 0.03], [0.1, 0.5], [0.12, 0.97]],
      [[0.12, 0.04], [0.4, 0.02], [0.67, 0.05]],
      [[0.12, 0.5], [0.36, 0.48], [0.58, 0.5]],
      [[0.12, 0.96], [0.4, 0.98], [0.7, 0.96]],
    ],
  },
  O: {
    width: 1,
    strokes: [
      [[0.52, 0.02], [0.22, 0.1], [0.05, 0.5], [0.2, 0.88], [0.5, 0.98], [0.8, 0.88], [0.95, 0.5], [0.8, 0.12], [0.5, 0.03], [0.4, 0.05]],
    ],
  },
  R: {
    width: 0.82,
    strokes: [
      [[0.1, 0.98], [0.11, 0.5], [0.1, 0.03]],
      [[0.1, 0.04], [0.45, 0.02], [0.7, 0.15], [0.68, 0.38], [0.45, 0.52], [0.1, 0.52]],
      [[0.4, 0.52], [0.6, 0.75], [0.78, 0.98]],
    ],
  },
  ".": {
    width: 0.24,
    strokes: [[[0.05, 0.9], [0.17, 0.88], [0.19, 0.99], [0.07, 1.01], [0.04, 0.92]]],
  },
};

const LINE = "CAITLYNE CORRY.".split("");

const HEIGHT = 100;
const PAD_Y = 12;
const PAD_X = 8;
const WORD_GAP = 52;

export const WORDMARK_VIEWBOX = { width: 0, height: HEIGHT + PAD_Y * 2 };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => Math.round(n * 100) / 100;

/** Catmull-Rom through the points, expressed as cubic Béziers so the pencil line stays soft. */
function smooth(points: Point[]): string {
  const p = points;
  let d = `M${round(p[0][0])} ${round(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p[i + 1];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(p2[0])} ${round(p2[1])}`;
  }
  return d;
}

function polylineLength(points: Point[]) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }
  return total;
}

export type PencilPass = { d: string; width: number; opacity: number };
export type WordmarkStroke = {
  passes: PencilPass[];
  isPeriod: boolean;
  delay: number;
  duration: number;
};

function build() {
  const rand = mulberry32(20260613);
  const between = (min: number, max: number) => min + rand() * (max - min);

  type Placed = { strokes: Point[][]; isPeriod: boolean };
  const placed: Placed[] = [];
  let cursor = PAD_X;

  for (const char of LINE) {
    if (char === " ") {
      cursor += WORD_GAP;
      continue;
    }
    const glyph = GLYPHS[char];
    const scaleX = between(0.93, 1.07);
    const scaleY = between(0.94, 1.06);
    const tilt = between(-0.05, 0.05);
    const drop = between(-3, 3.5);
    const w = glyph.width * HEIGHT * scaleX;
    const cx = w / 2;
    const cy = HEIGHT / 2;

    const strokes = glyph.strokes.map((stroke) =>
      stroke.map(([x, y]): Point => {
        const px = x * HEIGHT * scaleX - cx;
        const py = y * HEIGHT * scaleY - cy;
        const rx = px * Math.cos(tilt) - py * Math.sin(tilt);
        const ry = px * Math.sin(tilt) + py * Math.cos(tilt);
        return [cursor + cx + rx, PAD_Y + cy + ry + drop];
      }),
    );

    placed.push({ strokes, isPeriod: char === "." });
    cursor += w + between(9, 21);
  }

  WORDMARK_VIEWBOX.width = Math.ceil(cursor - 8 + PAD_X);

  const jitter = (points: Point[], amount: number): Point[] =>
    points.map(([x, y]) => [x + between(-amount, amount), y + between(-amount, amount)]);

  type Flat = { points: Point[]; isPeriod: boolean; length: number };
  const flat: Flat[] = placed.flatMap((letter) =>
    letter.strokes.map((points) => ({
      points,
      isPeriod: letter.isPeriod,
      length: polylineLength(points),
    })),
  );

  const letterStrokes = flat.filter((s) => !s.isPeriod);
  const totalLength = letterStrokes.reduce((sum, s) => sum + s.length, 0);
  const DRAW_TIME = 1.78;
  const PAUSE = 0.02;
  const PERIOD_TIME = 0.16;

  let clock = 0.05;
  const result: WordmarkStroke[] = flat.map((stroke) => {
    const duration = stroke.isPeriod ? PERIOD_TIME : (DRAW_TIME * stroke.length) / totalLength;
    const delay = clock;
    clock += duration + PAUSE;

    const heavy = stroke.isPeriod ? 15 : between(8.5, 10.5);
    const passes: PencilPass[] = [
      { d: smooth(jitter(stroke.points, 0.7)), width: heavy, opacity: 0.88 },
      { d: smooth(jitter(stroke.points, 1.6)), width: heavy * 0.6, opacity: 0.75 },
      { d: smooth(jitter(stroke.points, 2.4)), width: 2.2, opacity: 0.55 },
    ];

    return { passes, isPeriod: stroke.isPeriod, delay: round(delay), duration: round(duration) };
  });

  return result;
}

export const WORDMARK_STROKES = build();
