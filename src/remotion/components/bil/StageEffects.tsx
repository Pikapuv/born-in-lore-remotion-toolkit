import React from "react";
import { interpolate } from "remotion";

const W = 1920;
const H = 1080;

const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export type DustBurst = {
  /** Frame when puff spawns. */
  atFrame: number;
  /** Origin X in stage coords. */
  x: number;
  /** Origin Y (boot floor line). */
  y: number;
  /** Direction puff drifts (-1 left, +1 right). */
  dir?: number;
  /** Size scale. */
  scale?: number;
};

/** Hand-drawn western dust puffs for boot stomps, walk steps, and quick-draw snap. */
export const DustPuffs: React.FC<{
  frame: number;
  bursts: DustBurst[];
  zIndex?: number;
}> = ({ frame, bursts, zIndex = 14 }) => {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
      }}
    >
      {bursts.map((b, bi) => {
        const age = frame - b.atFrame;
        if (age < 0 || age > 18) return null;
        const p = age / 18;
        const dir = b.dir ?? -1;
        const sc = b.scale ?? 1;
        const opacity = interpolate(p, [0, 0.18, 1], [0, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const puffs = [
          { dx: 0, dy: -6, r: 16, spd: 1.0 },
          { dx: dir * 18, dy: -16, r: 22, spd: 1.35 },
          { dx: dir * 32, dy: -8, r: 14, spd: 1.65 },
        ];

        return (
          <g key={`dust-${bi}-${b.atFrame}`} opacity={opacity}>
            {puffs.map((pf, pi) => {
              const cx = b.x + pf.dx * sc + dir * p * 44 * pf.spd * sc;
              const cy = b.y + pf.dy * sc - p * 26 * pf.spd * sc;
              const r = pf.r * sc * (0.55 + p * 0.95);
              return (
                <circle
                  key={pi}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="#d8c094"
                  stroke="#3b2a19"
                  strokeWidth={2.2}
                  strokeOpacity={0.55}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

/** Subtle comic action impact arcs on John's quick-draw snap. */
export const QuickDrawBurst: React.FC<{
  frame: number;
  atFrame: number;
  cx: number;
  cy: number;
}> = ({ frame, atFrame, cx, cy }) => {
  const age = frame - atFrame;
  if (age < 0 || age > 10) return null;
  const p = age / 10;
  const opacity = interpolate(p, [0, 0.25, 1], [0.85, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const angles = [-155, -125, -90, -55, -25, 15, 165];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 15,
      }}
    >
      <g opacity={opacity}>
        {angles.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const r1 = 150 + p * 70 + (i % 2) * 20;
          const r2 = r1 + 55 + (1 - p) * 40;
          return (
            <line
              key={i}
              x1={cx + Math.cos(rad) * r1}
              y1={cy + Math.sin(rad) * r1}
              x2={cx + Math.cos(rad) * r2}
              y2={cy + Math.sin(rad) * r2}
              stroke="#f5ecd8"
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </svg>
  );
};

/** Beat 2 (cradle): warm pulsing lantern glow + floating golden dust motes. */
export const LanternFx: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 0.85 + Math.sin(frame * 0.23) * 0.1 + Math.sin(frame * 0.51) * 0.05;
  const motes = Array.from({ length: 14 }, (_, i) => {
    const baseX = 520 + seeded(i * 3.1) * 860;
    const baseY = 260 + seeded(i * 5.7) * 520;
    const x = baseX + Math.sin(frame * 0.04 + i * 1.7) * 28;
    const y = baseY - ((frame * (0.45 + seeded(i) * 0.5)) % 140);
    const r = 2.2 + seeded(i * 9.2) * 3.2;
    const alpha = 0.25 + Math.sin(frame * 0.1 + i * 2.1) * 0.2;
    return { x, y, r, alpha };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 14 }}
    >
      <defs>
        <radialGradient id="bil-lantern-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffcf6b" stopOpacity={0.34 * pulse} />
          <stop offset="45%" stopColor="#e68a2e" stopOpacity={0.14 * pulse} />
          <stop offset="100%" stopColor="#e68a2e" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={686} cy={368} r={340 * (0.96 + pulse * 0.05)} fill="url(#bil-lantern-glow)" />
      {motes.map((m, i) => (
        <circle
          key={i}
          cx={m.x}
          cy={m.y}
          r={m.r}
          fill="#ffe4a3"
          opacity={Math.max(0.05, m.alpha)}
        />
      ))}
    </svg>
  );
};

/** Beat 3 (camp): warm flickering campfire pool + rising deterministic spark embers. */
export const CampfireFx: React.FC<{ frame: number }> = ({ frame }) => {
  const flicker =
    0.88 +
    Math.sin(frame * 0.42) * 0.08 +
    Math.sin(frame * 0.93) * 0.05;

  const embers = Array.from({ length: 18 }, (_, i) => {
    const cycle = 55 + (i % 5) * 14;
    const prog = ((frame + i * 11) % cycle) / cycle;
    const x =
      960 +
      (seeded(i * 7.3) - 0.5) * 140 +
      Math.sin(prog * 6 + i * 1.9) * 34 +
      prog * 48;
    const y = 760 - prog * 460;
    const r = (2.2 + seeded(i * 4.1) * 3.2) * (1 - prog * 0.55);
    const opacity = interpolate(prog, [0, 0.15, 0.8, 1], [0, 0.9, 0.7, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { x, y, r, opacity, hot: i % 3 === 0 };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 14 }}
    >
      <defs>
        <radialGradient id="bil-fire-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffaa3b" stopOpacity={0.32 * flicker} />
          <stop offset="50%" stopColor="#d95b1e" stopOpacity={0.14 * flicker} />
          <stop offset="100%" stopColor="#d95b1e" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={960} cy={765} rx={420 * flicker} ry={210 * flicker} fill="url(#bil-fire-glow)" />
      {embers.map((e, i) => (
        <circle
          key={i}
          cx={e.x}
          cy={e.y}
          r={e.r}
          fill={e.hot ? "#fff1b5" : "#ff8d29"}
          opacity={e.opacity}
        />
      ))}
    </svg>
  );
};

/** Beats 1 & 4 (desert fort): subtle drifting desert sand/wind streaks. */
export const DesertWindFx: React.FC<{ frame: number }> = ({ frame }) => {
  const streaks = Array.from({ length: 7 }, (_, i) => {
    const speed = 11 + (i % 3) * 4;
    const x = ((frame * speed + i * 320) % (W + 400)) - 220;
    const y = 460 + seeded(i * 13.7) * 380;
    const len = 110 + seeded(i * 8.1) * 140;
    const opacity = 0.14 + seeded(i * 2.9) * 0.12;
    return { x, y, len, opacity };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 14 }}
    >
      {streaks.map((s, i) => (
        <path
          key={i}
          d={`M ${s.x} ${s.y} Q ${s.x + s.len * 0.5} ${s.y - 10} ${s.x + s.len} ${s.y + 4}`}
          fill="none"
          stroke="#efe2c4"
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={s.opacity}
        />
      ))}
    </svg>
  );
};
