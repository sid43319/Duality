import type { CSSProperties } from 'react';
import { lightOf, type Point, type Profile } from '../model';
import type { Character } from '../types';

/**
 * The focused character's story, drawn on the moral map: their defining moments in story order
 * (numbered dots joined by a line that reddens as their choices darken), plus the centre of the
 * face they show and the centre of the self they hide, joined by a dashed "split" line.
 * Every dot and marker gets a plain-English label, placed so labels don't collide.
 */

type Seg = { a: Point; c1: Point; c2: Point; b: Point };

/** Catmull-Rom through the points, as one cubic Bézier per gap (same curve as smooth() in MoralMap). */
function segments(pts: Point[]): Seg[] {
  const out: Seg[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    out.push({
      a: p1, b: p2,
      c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
    });
  }
  return out;
}
const at = (s: Seg, t: number): Point => {
  const u = 1 - t;
  return {
    x: u * u * u * s.a.x + 3 * u * u * t * s.c1.x + 3 * u * t * t * s.c2.x + t * t * t * s.b.x,
    y: u * u * u * s.a.y + 3 * u * u * t * s.c1.y + 3 * u * t * t * s.c2.y + t * t * t * s.b.y,
  };
};
const segD = (s: Seg) => `M${s.a.x},${s.a.y} C${s.c1.x},${s.c1.y} ${s.c2.x},${s.c2.y} ${s.b.x},${s.b.y}`;

/** Bone for a light moment, red for a dark one. */
const BONE = [236, 230, 220], RED = [225, 29, 46];
function tone(light: number) {
  const t = Math.max(0, Math.min(1, (68 - light) / 46));
  const [r, g, b] = BONE.map((v, i) => Math.round(v + (RED[i] - v) * t));
  return `rgb(${r},${g},${b})`;
}

/* ── text measuring (canvas, with a rough fallback) ── */
let ctx: CanvasRenderingContext2D | null | undefined;
function textW(s: string, size: number, weight = 700, spacing = 0) {
  if (ctx === undefined) ctx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
  if (!ctx) return s.length * size * 0.58 + spacing * s.length;
  ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`;
  return ctx.measureText(s).width + spacing * s.length;
}

const SIZES = {
  home: { nr: 13, on: 16, fs: 17, fk: 10.5, ph: 26, px: 9, gap: 7, far: 30, mk: 11, ring: 3 },
  solo: { nr: 15, on: 20, fs: 23, fk: 14, ph: 34, px: 11, gap: 7, far: 34, mk: 14, ring: 3.5 },
};

type Kind = 'moment' | 'face' | 'mask' | 'split';
interface Tag {
  key: string; kind: Kind; side?: 'face' | 'mask'; on?: boolean;
  kicker?: string; text: string;
  anchor: Point; ar: number; away: Point | null;
  w: number; h: number;
  box?: { x0: number; y0: number; x1: number; y1: number }; far?: boolean; score?: number;
}

export interface ArcInput {
  c: Character; p: Profile;
  X: (v: number) => number; Y: (v: number) => number;
  W: number; H: number; solo: boolean; step: number | null;
  /** Where the focused face token sits, and its radius, so labels keep off it. */
  token: Point | null; tokenR: number;
}

/** Everything the drawing and its labels need. Cheap enough to compute on every render. */
export function arcLayout({ c, p, X, Y, W, H, solo, step, token, tokenR }: ArcInput) {
  const S = solo ? SIZES.solo : SIZES.home;
  const pts = p.arc.map((q) => ({ x: X(q.x), y: Y(q.y) }));
  const segs = segments(pts);
  const face = p.facePos && { x: X(p.facePos.x), y: Y(p.facePos.y) };
  const mask = p.maskPos && { x: X(p.maskPos.x), y: Y(p.maskPos.y) };
  const n = pts.length;
  const rOf = (i: number) => (step === i ? S.on : S.nr);

  // Points along the drawing, so labels prefer not to sit on top of the line.
  const samples: Point[] = [];
  segs.forEach((s) => { for (let k = 1; k < 10; k++) samples.push(at(s, k / 10)); });
  if (face && mask) for (let k = 1; k < 12; k++) samples.push({ x: face.x + ((mask.x - face.x) * k) / 12, y: face.y + ((mask.y - face.y) * k) / 12 });

  const norm = (v: Point) => { const d = Math.hypot(v.x, v.y); return d < 0.01 ? null : { x: v.x / d, y: v.y / d }; };
  const size = (kicker: string | undefined, text: string) => {
    const kw = kicker ? textW(kicker.toUpperCase(), S.fk, 800, S.fk * 0.08) + 6 : 0;
    return { w: kw + textW(text, S.fs) + S.px * 2, h: S.ph };
  };

  const tags: Tag[] = [];
  if (face && mask) {
    tags.push({ key: 'face', kind: 'face', kicker: 'The face', text: c.face, anchor: face, ar: S.mk + 2, away: token && norm({ x: face.x - token.x, y: face.y - token.y }), ...size('The face', c.face) });
    tags.push({ key: 'mask', kind: 'mask', kicker: 'The mask', text: c.mask, anchor: mask, ar: S.mk + 2, away: token && norm({ x: mask.x - token.x, y: mask.y - token.y }), ...size('The mask', c.mask) });
  }
  // On the small map only the current moment and the two ends of the story are named.
  const named = Array.from({ length: n }, (_, i) => i).filter((i) => !solo || i === 0 || i === n - 1 || i === step);
  const order = [...named].sort((a, b) => {
    const rank = (i: number) => (i === step ? 0 : i === 0 ? 1 : i === n - 1 ? 2 : 3);
    return rank(a) - rank(b) || a - b;
  });
  for (const i of order) {
    const m = c.moments[i];
    const kicker = i === 0 ? 'Start' : i === n - 1 ? 'End' : undefined;
    const prev = pts[i - 1] ?? pts[i], next = pts[i + 1] ?? pts[i];
    const away = norm({ x: pts[i].x - (prev.x + next.x) / 2, y: pts[i].y - (prev.y + next.y) / 2 });
    tags.push({ key: `m${i}`, kind: 'moment', side: m.side, on: step === i, kicker, text: m.title, anchor: pts[i], ar: rOf(i), away, ...size(kicker, m.title) });
  }
  if (face && mask && Math.hypot(face.x - mask.x, face.y - mask.y) > S.mk * 5) {
    const mid = { x: (face.x + mask.x) / 2, y: (face.y + mask.y) / 2 };
    tags.push({ key: 'split', kind: 'split', text: 'the split', anchor: mid, ar: 4, away: norm({ x: -(mask.y - face.y), y: mask.x - face.x }), ...size(undefined, 'the split') });
  }

  // Fixed things labels should keep off: the dots, the two markers, the face token.
  const circles: { x: number; y: number; r: number; own: string }[] = pts.map((q, i) => ({ ...q, r: rOf(i) + 3, own: `m${i}` }));
  if (face) circles.push({ ...face, r: S.mk + 4, own: 'face' });
  if (mask) circles.push({ ...mask, r: S.mk + 4, own: 'mask' });
  if (token) circles.push({ ...token, r: tokenR + 10, own: '' });

  type Box = NonNullable<Tag['box']>;
  const hitBox = (a: Box, b: Box) => a.x0 < b.x1 + 3 && b.x0 < a.x1 + 3 && a.y0 < b.y1 + 3 && b.y0 < a.y1 + 3;
  const hitCircle = (b: Box, q: { x: number; y: number; r: number }) => {
    const dx = q.x - Math.max(b.x0, Math.min(b.x1, q.x)), dy = q.y - Math.max(b.y0, Math.min(b.y1, q.y));
    return dx * dx + dy * dy < q.r * q.r;
  };
  const DIRS = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]];
  const placed: Box[] = [];
  for (const t of tags) {
    let best: { box: Box; far: boolean; score: number } | null = null;
    for (const far of [false, true]) {
      DIRS.forEach(([dx, dy], k) => {
        const reach = (t.ar + S.gap + (far ? S.far : 0)) * (dx && dy ? 0.72 : 1);
        const cx = t.anchor.x + dx * (reach + t.w / 2), cy = t.anchor.y + dy * (reach + t.h / 2);
        const box = { x0: cx - t.w / 2, x1: cx + t.w / 2, y0: cy - t.h / 2, y1: cy + t.h / 2 };
        let score = k * 1.5 + (far ? 22 : 0);
        if (box.x0 < 4 || box.x1 > W - 4 || box.y0 < 4 || box.y1 > H - 4) score += 5000;
        score += placed.filter((q) => hitBox(q, box)).length * 600;
        for (const q of circles) if (q.own !== t.key && hitCircle(box, q)) score += q.own ? 150 : 400;
        score += samples.filter((s) => s.x > box.x0 - 2 && s.x < box.x1 + 2 && s.y > box.y0 - 2 && s.y < box.y1 + 2).length * 7;
        if (t.away) { const l = Math.hypot(dx, dy); score += (1 - (dx * t.away.x + dy * t.away.y) / l) * 7; }
        if (!best || score < best.score) best = { box, far, score };
      });
    }
    const b = best!;
    t.box = b.box; t.far = b.far; t.score = b.score;
    placed.push(b.box);
  }
  // The split's own label is a nicety: drop it rather than let it cover anything.
  const shown = tags.filter((t) => t.kind !== 'split' || (t.score ?? 0) < 150);

  const beat = Math.min(0.14, 1.1 / Math.max(1, n));
  return {
    S, pts, segs, face, mask, tags: shown, beat,
    lights: c.moments.map(lightOf),
    sides: c.moments.map((m) => m.side),
  };
}

const delay = (s: number) => ({ animationDelay: `${s.toFixed(2)}s` }) as CSSProperties;

/** The line, the dots and the two markers. Sits under the focused face token. */
export function ArcTrail({ L, uid, W, H, solo, step, label }: { L: ReturnType<typeof arcLayout>; uid: string; W: number; H: number; solo: boolean; step: number | null; label: string }) {
  const { S, pts, segs, face, mask, tags, beat, lights, sides } = L;
  const n = pts.length;
  return (
    <g className="trail st" role="img" aria-label={label}>
      <rect className={`st-veil${solo ? ' solo' : ''}`} width={W} height={H} />
      <defs>
        {segs.map((s, i) => (
          <linearGradient key={i} id={`${uid}-g${i}`} gradientUnits="userSpaceOnUse" x1={s.a.x} y1={s.a.y} x2={s.b.x + 0.01} y2={s.b.y + 0.01}>
            <stop offset="0" stopColor={tone(lights[i])} />
            <stop offset="1" stopColor={tone(lights[i + 1])} />
          </linearGradient>
        ))}
        {face && mask && (
          <linearGradient id={`${uid}-split`} gradientUnits="userSpaceOnUse" x1={face.x} y1={face.y} x2={mask.x + 0.01} y2={mask.y + 0.01}>
            <stop offset="0" stopColor="#ece6dc" /><stop offset="1" stopColor="#e11d2e" />
          </linearGradient>
        )}
      </defs>

      {face && mask && (
        <g className="st-split" style={delay(0.1 + n * beat)}>
          <line className="st-split-case" x1={face.x} y1={face.y} x2={mask.x} y2={mask.y} />
          <line className="st-split-line" x1={face.x} y1={face.y} x2={mask.x} y2={mask.y} stroke={`url(#${uid}-split)`} />
        </g>
      )}

      {segs.map((s, i) => (
        <g key={i}>
          <path d={segD(s)} pathLength={1} className="st-case st-draw" style={delay(0.1 + i * beat)} />
          <path d={segD(s)} pathLength={1} className="st-seg st-draw" stroke={`url(#${uid}-g${i})`} style={delay(0.1 + i * beat)} />
        </g>
      ))}

      {/* A small chevron mid-way along each step shows which way the story runs. */}
      {segs.map((s, i) => {
        if (Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y) < S.nr * 4.5) return null;
        const m = at(s, 0.5), d = { x: s.c2.x + s.b.x - s.a.x - s.c1.x, y: s.c2.y + s.b.y - s.a.y - s.c1.y };
        const ang = (Math.atan2(d.y, d.x) * 180) / Math.PI;
        const k = S.nr * 0.42;
        return (
          <g key={`c${i}`} className="st-chev" transform={`translate(${m.x},${m.y}) rotate(${ang})`}>
            <path className="st-fade" style={delay(0.1 + (i + 0.6) * beat)} d={`M${-k},${-k} L${k * 0.6},0 L${-k},${k}`} />
          </g>
        );
      })}

      {tags.filter((t) => t.far && t.box).map((t) => {
        const b = t.box!;
        const cx = Math.max(b.x0, Math.min(b.x1, t.anchor.x)), cy = Math.max(b.y0, Math.min(b.y1, t.anchor.y));
        return <line key={`l-${t.key}`} className="st-leader st-fade" style={delay(0.3 + n * beat)} x1={t.anchor.x} y1={t.anchor.y} x2={cx} y2={cy} />;
      })}

      {pts.map((q, i) => (
        <g key={i} transform={`translate(${q.x},${q.y})`}>
          <g className={`st-node ${sides[i]}${step === i ? ' on' : ''}`} style={delay(0.1 + Math.max(0, i - 0.3) * beat)}>
            <circle r={step === i ? S.on : S.nr} />
            <text y={S.nr * 0.36} textAnchor="middle" fontSize={S.nr * (i >= 9 ? 0.9 : 1.02)}>{i + 1}</text>
          </g>
        </g>
      ))}

      {face && mask && (['face', 'mask'] as const).map((k) => {
        const q = k === 'face' ? face : mask;
        return (
          <g key={k} transform={`translate(${q.x},${q.y})`}>
            <rect className={`st-mark ${k} st-fade`} style={delay(0.15 + n * beat)} x={-S.mk} y={-S.mk} width={S.mk * 2} height={S.mk * 2} rx="2" transform="rotate(45)" />
          </g>
        );
      })}
    </g>
  );
}

/** The labels, drawn over everything (including the focused face) so they always read. */
export function ArcTags({ L, n }: { L: ReturnType<typeof arcLayout>; n: number }) {
  const { S, tags, beat } = L;
  return (
    <g className="st-tags" aria-hidden>
      {tags.map((t) => {
        const b = t.box!;
        const kw = t.kicker ? textW(t.kicker.toUpperCase(), S.fk, 800, S.fk * 0.08) + 6 : 0;
        const cls = t.kind === 'moment' ? `st-pill ${t.side}${t.on ? ' on' : ''}` : `st-pill ${t.kind}-tag`;
        const i = t.kind === 'moment' ? Number(t.key.slice(1)) : n;
        return (
          <g key={t.key} className={cls}>
            <g className="st-fade" style={delay(0.2 + i * beat)}>
              <rect x={b.x0} y={b.y0} width={b.x1 - b.x0} height={b.y1 - b.y0} rx={S.ph / 2} />
              <text x={b.x0 + S.px} y={b.y0 + S.ph / 2 + S.fs * 0.35} fontSize={S.fs}>
                {t.kicker && <tspan className="k" fontSize={S.fk} dy={-S.fs * 0.06}>{t.kicker.toUpperCase()}</tspan>}
                {t.kicker
                  ? <tspan x={b.x0 + S.px + kw} dy={S.fs * 0.06}>{t.text}</tspan>
                  : t.text}
              </text>
            </g>
          </g>
        );
      })}
    </g>
  );
}
