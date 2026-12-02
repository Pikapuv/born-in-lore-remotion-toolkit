import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useVideoConfig,
} from "remotion";
import { BilActor, type ActorPoseOption } from "./BilActor";
import {
  CampfireFx,
  DesertWindFx,
  DustPuffs,
  LanternFx,
  QuickDrawBurst,
  type DustBurst,
} from "./StageEffects";

/** Shared beat shape for John BIL stages. */
export type BilBeat = {
  id: string;
  chapter: string;
  mood: "hook" | "cradle" | "camp" | "cta";
  cast: Array<"johnAdult" | "johnBaby" | "dutch" | "abigail">;
  johnPose:
    | "idle"
    | "handsHips"
    | "walk"
    | "kneel"
    | "sad"
    | "child"
    | "draw"
    | "talk";
  bg: string;
  stamp?: string;
  lines: string[];
};

/** Unified group PNG aspect ratios from scripts/extract_bil_chars.py. */
const ASPECT = {
  john: 610 / 1116,
  baby: 904 / 693,
  dutch: 612 / 1124,
  abigail: 512 / 1094,
} as const;

const JOHN_POSES: ActorPoseOption[] = [
  { key: "adult", src: "characters/bil/john-adult.png" },
  { key: "draw", src: "characters/bil/john-draw.png" },
  { key: "walkA", src: "characters/bil/john-walk-a.png" },
  { key: "walkPass", src: "characters/bil/john-walk-pass.png" },
  { key: "walkB", src: "characters/bil/john-walk-b.png" },
  { key: "sad", src: "characters/bil/john-sad.png" },
];

const BABY_POSES: ActorPoseOption[] = [
  { key: "sleep", src: "characters/bil/john-baby.png" },
  { key: "awake", src: "characters/bil/john-baby-awake.png" },
];

const DUTCH_POSES: ActorPoseOption[] = [
  { key: "stance", src: "characters/bil/dutch.png" },
  { key: "point", src: "characters/bil/dutch-point.png" },
];

const ABIGAIL_POSES: ActorPoseOption[] = [
  { key: "worried", src: "characters/bil/abigail.png" },
  { key: "reach", src: "characters/bil/abigail-reach.png" },
];

const moodWash: Record<BilBeat["mood"], string> = {
  hook: "linear-gradient(180deg, rgba(255,165,85,0.14) 0%, transparent 42%, rgba(55,26,8,0.16) 100%)",
  cradle: "linear-gradient(180deg, rgba(35,20,12,0.18) 0%, transparent 45%, rgba(16,10,6,0.24) 100%)",
  camp: "linear-gradient(180deg, rgba(80,35,16,0.2) 0%, rgba(220,105,38,0.1) 52%, rgba(18,9,5,0.24) 100%)",
  cta: "linear-gradient(180deg, rgba(255,135,65,0.16) 0%, transparent 44%, rgba(36,14,6,0.2) 100%)",
};

const captionVeil: Record<BilBeat["mood"], string> = {
  hook: "linear-gradient(180deg, transparent 58%, rgba(22,12,5,0.58) 100%)",
  cradle: "linear-gradient(180deg, transparent 56%, rgba(12,8,5,0.68) 100%)",
  camp: "linear-gradient(180deg, transparent 58%, rgba(16,8,4,0.64) 100%)",
  cta: "linear-gradient(180deg, transparent 58%, rgba(22,10,4,0.62) 100%)",
};

/** Quantize frame for snappy stepped 2D animation cadence ("on twos"). */
const qFrame = (f: number, step = 2) => Math.floor(f / step) * step;

const clampOpts = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const ChapterStamp: React.FC<{
  text: string;
  frame: number;
}> = ({ text, frame }) => {
  const { fps } = useVideoConfig();
  const s = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        top: 120,
        transform: `scale(${s}) rotate(-6deg)`,
        zIndex: 35,
        fontFamily: "Impact, Haettenschweiler, Arial Black, sans-serif",
        fontSize: text.length > 12 ? 52 : 64,
        letterSpacing: "0.06em",
        color: "#f5f0e4",
        textShadow:
          "3px 3px 0 #111, -2px -2px 0 #111, 2px -2px 0 #111, -2px 2px 0 #111, 0 8px 0 rgba(0,0,0,0.35)",
        maxWidth: 720,
        lineHeight: 1.05,
        textTransform: "uppercase",
      }}
    >
      {text}
    </div>
  );
};

export const BilStage: React.FC<{
  beat: BilBeat;
  frame: number;
  durationInFrames: number;
  //** Optional camera scale / offset. */
  camScale?: number;
  camX?: number;
  camY?: number;
  //** Hide chapter stamp when another UI owns that role. */
  hideStamp?: boolean;
}> = ({
  beat,
  frame,
  durationInFrames,
  camScale = 1,
  camX = 0,
  camY = 0,
  hideStamp = false,
}) => {
  const { fps } = useVideoConfig();
  const t = durationInFrames <= 1 ? 0 : frame / (durationInFrames - 1);
  const qf = qFrame(frame, 2);

  // Subtle plate parallax (+ optional camera punch via camScale/camX/camY)
  const panX = interpolate(t, [0, 1], [14, -22], clampOpts) + camX;
  const baseZoom = interpolate(t, [0, 1], [1.01, 1.045], clampOpts);
  const zoom = baseZoom * camScale;
  const panY = interpolate(t, [0, 1], [4, -6], clampOpts) + camY;

  const cast = new Set(beat.cast);

  // ── BEAT 1: HOOK (desert fort, John strides in -> talks -> quick-draw snap!) ──
  const hookEnterDelay = hideStamp ? 14 : 2;
  const hookDrawAt = Math.round(durationInFrames * 0.52);

  const renderHookActors = () => {
    const enterSpring = spring({
      frame: Math.max(0, frame - hookEnterDelay),
      fps,
      config: { damping: 14, stiffness: 150, mass: 0.9 },
    });
    const landAge = frame - (hookEnterDelay + 9);
    const landSquash =
      landAge >= 0 && landAge <= 8
        ? Math.sin((landAge / 8) * Math.PI) * 0.065
        : 0;

    // Anticipation dip just before quick-draw
    const anticAge = frame - (hookDrawAt - 5);
    const anticDip =
      anticAge >= 0 && anticAge < 5
        ? Math.sin((anticAge / 5) * Math.PI)
        : 0;

    // Snappy spring recoil on quick-draw snap
    const drawSpring =
      frame >= hookDrawAt
        ? spring({
            frame: frame - hookDrawAt,
            fps,
            config: { damping: 11, stiffness: 220, mass: 0.7 },
          })
        : 0;
    const drawPunch =
      frame >= hookDrawAt && frame < hookDrawAt + 12
        ? (1 - drawSpring) * 0.09
        : 0;

    const isDraw = frame >= hookDrawAt;
    const talkBounce = isDraw
      ? Math.sin(qf * 0.24) * 3
      : Math.abs(Math.sin(qf * 0.22)) * -7;
    const talkLean = isDraw
      ? -1.5 + Math.sin(qf * 0.16) * 1.1 + (1 - drawSpring) * 4
      : Math.sin(qf * 0.18) * 1.9 - anticDip * 3.5;

    const centerX =
      interpolate(enterSpring, [0, 1], [1260, 960]) +
      (isDraw ? drawSpring * -18 : 0);
    const feetY = 805;
    const offsetY = talkBounce + anticDip * 14 - drawPunch * 20;
    const scaleX = 1 + landSquash + anticDip * 0.06 - drawPunch * 0.4;
    const scaleY = 1 - landSquash - anticDip * 0.065 + drawPunch * 0.55;

    const dustBursts: DustBurst[] = [
      { atFrame: hookEnterDelay + 8, x: 1020, y: feetY, dir: 1, scale: 1.05 },
      { atFrame: hookDrawAt, x: 900, y: feetY, dir: -1, scale: 1.15 },
      { atFrame: hookDrawAt, x: 1015, y: feetY, dir: 1, scale: 1.0 },
    ];

    return (
      <>
        <DesertWindFx frame={frame} />
        <QuickDrawBurst frame={frame} atFrame={hookDrawAt} cx={955} cy={530} />
        <DustPuffs frame={frame} bursts={dustBursts} zIndex={13} />
        <BilActor
          poses={JOHN_POSES}
          activePose={isDraw ? "draw" : "adult"}
          aspectRatio={ASPECT.john}
          centerX={centerX}
          feetY={feetY}
          height={545}
          offsetY={offsetY}
          rotate={talkLean}
          scaleX={scaleX}
          scaleY={scaleY}
          zIndex={12}
          shadowWidthRatio={isDraw ? 0.72 : 0.58}
          shadowOpacity={0.44}
        />
      </>
    );
  };

  // ── BEAT 2: CRADLE (cabin interior, rocking cradle -> baby John wakes up!) ──
  const renderCradleActors = () => {
    const enterSpring = spring({
      frame,
      fps,
      config: { damping: 16, stiffness: 120 },
    });
    const wakeAt = Math.round(durationInFrames * 0.44);
    const isAwake = frame >= wakeAt;

    // Gentle stir wiggle right before eyes open
    const stirAge = frame - (wakeAt - 6);
    const stirPulse =
      stirAge >= 0 && stirAge <= 8
        ? Math.sin((stirAge / 8) * Math.PI) * 0.03
        : 0;

    // Smooth rocking on curved runners (slightly calmer after baby opens eyes)
    const rockAmp = interpolate(
      frame,
      [wakeAt, wakeAt + 28],
      [3.6, 2.0],
      clampOpts,
    );
    const rock = Math.sin(qf * 0.14);
    const rotate = rock * rockAmp;
    const rollX = rock * (rockAmp * 2.4);

    const scale = interpolate(enterSpring, [0, 1], [0.94, 1]);

    return (
      <>
        {/* Soft warm floor shadow patch cleanly grounding hero cradle over BG cabin floor */}
        <div
          style={{
            position: "absolute",
            left: 610,
            top: 560,
            width: 680,
            height: 350,
            borderRadius: "42%",
            background:
              "radial-gradient(ellipse at 50% 58%, rgba(44,24,11,0.92) 0%, rgba(44,24,11,0.72) 56%, rgba(44,24,11,0) 82%)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
        <LanternFx frame={frame} />
        <BilActor
          poses={BABY_POSES}
          activePose={isAwake ? "awake" : "sleep"}
          aspectRatio={ASPECT.baby}
          centerX={942 + rollX}
          feetY={892}
          height={525}
          offsetY={-Math.abs(rock) * 2.5}
          rotate={rotate}
          scaleX={scale + stirPulse}
          scaleY={scale - stirPulse * 0.6}
          pivotY={92}
          zIndex={12}
          shadowWidthRatio={0.82}
          shadowOpacity={0.55}
          shadowOffsetX={-rollX * 0.55}
          rimGlow="drop-shadow(-4px -2px 10px rgba(255,190,90,0.16))"
        />
      </>
    );
  };

  // ── BEAT 3: CAMP (dusk gang camp, Dutch recruits + John 4-phase walk cycle!) ──
  const renderCampActors = () => {
    const dutchEnter = spring({
      frame,
      fps,
      config: { damping: 14, stiffness: 145 },
    });
    const dutchX = interpolate(dutchEnter, [0, 1], [460, 650]);
    const dutchPointOn =
      (frame >= 22 && frame < 66) || frame >= 84;
    const dutchSwapAge =
      frame >= 84 ? frame - 84 : frame >= 22 ? frame - 22 : 99;
    const dutchPop =
      dutchSwapAge >= 0 && dutchSwapAge < 8
        ? Math.sin((dutchSwapAge / 8) * Math.PI) * 0.04
        : 0;
    const dutchBob = Math.abs(Math.sin(qf * 0.2)) * -5;
    const dutchLean = dutchPointOn
      ? 2.2 + Math.sin(qf * 0.22) * 1.4
      : Math.sin(qf * 0.14) * 1.2;

    // John genuine 4-phase walk cycle across camp right of fire, then plants stance!
    const walkStart = 4;
    const walkStop = Math.round(durationInFrames * 0.74);
    const isWalking = frame >= walkStart && frame < walkStop;
    const walkT = interpolate(frame, [walkStart, walkStop], [0, 1], clampOpts);

    // 4-step hand-animated cycle: Contact A -> Passing -> Contact B -> Passing (6 frames/pose)
    const STEP_FRAMES = 6;
    const walkStepIdx = Math.floor(Math.max(0, frame - walkStart) / STEP_FRAMES);
    const cycle: Array<"walkA" | "walkPass" | "walkB"> = [
      "walkA",
      "walkPass",
      "walkB",
      "walkPass",
    ];
    const johnActivePose = isWalking ? cycle[walkStepIdx % 4] : "adult";

    const isPassing = isWalking && johnActivePose === "walkPass";
    const stepPhase = ((Math.max(0, frame - walkStart) % STEP_FRAMES) / STEP_FRAMES);

    // Subtle settle when halting into adult stance
    const stopAge = frame - walkStop;
    const stopSquash =
      stopAge >= 0 && stopAge <= 8
        ? Math.sin((stopAge / 8) * Math.PI) * 0.055
        : 0;

    const johnX = interpolate(walkT, [0, 1], [1055, 1315]);
    const johnFeetY = 792;
    const johnOffsetY = isWalking
      ? isPassing
        ? -13 - Math.sin(stepPhase * Math.PI) * 4
        : Math.sin(stepPhase * Math.PI) * 2
      : Math.sin(qf * 0.16) * 3;
    const johnLean = isWalking
      ? isPassing
        ? 1.0
        : 2.6
      : Math.sin(qf * 0.14) * 1.2;
    const johnScaleX = isWalking
      ? isPassing
        ? 0.98
        : 1.03
      : 1 + stopSquash;
    const johnScaleY = isWalking
      ? isPassing
        ? 1.025
        : 0.97
      : 1 - stopSquash;

    // Spawn dust puffs right behind trailing boot on each contact stride + stop!
    const dustBursts: DustBurst[] = [];
    for (let s = 0; ; s += 2) {
      const fContact = walkStart + s * STEP_FRAMES;
      if (fContact >= walkStop) break;
      const p = (fContact - walkStart) / Math.max(1, walkStop - walkStart);
      const bx = interpolate(p, [0, 1], [1055, 1315]) - 42;
      dustBursts.push({
        atFrame: fContact,
        x: bx,
        y: johnFeetY,
        dir: -1,
        scale: 0.82,
      });
    }
    dustBursts.push({
      atFrame: walkStop,
      x: 1295,
      y: johnFeetY,
      dir: 1,
      scale: 0.95,
    });

    const fireRim = "drop-shadow(0 0 12px rgba(255,140,48,0.22))";

    return (
      <>
        <CampfireFx frame={frame} />
        <DustPuffs frame={frame} bursts={dustBursts} zIndex={13} />

        {cast.has("dutch") ? (
          <BilActor
            poses={DUTCH_POSES}
            activePose={dutchPointOn ? "point" : "stance"}
            aspectRatio={ASPECT.dutch}
            centerX={dutchX}
            feetY={790}
            height={492}
            offsetY={dutchBob}
            rotate={dutchLean}
            scaleX={1 - dutchPop * 0.4}
            scaleY={1 + dutchPop}
            zIndex={10}
            shadowWidthRatio={0.56}
            shadowOpacity={0.48}
            rimGlow={fireRim}
          />
        ) : null}

        {cast.has("johnAdult") ? (
          <BilActor
            poses={JOHN_POSES}
            activePose={johnActivePose}
            aspectRatio={ASPECT.john}
            centerX={johnX}
            feetY={johnFeetY}
            height={500}
            offsetY={johnOffsetY}
            rotate={johnLean}
            scaleX={johnScaleX}
            scaleY={johnScaleY}
            zIndex={12}
            shadowWidthRatio={isPassing ? 0.46 : 0.64}
            shadowOpacity={0.48}
            rimGlow={fireRim}
          />
        ) : null}
      </>
    );
  };

  // ── BEAT 4: CTA (desert fort farewell, John hat-off -> Abigail reaches out!) ──
  const renderCtaActors = () => {
    const johnEnter = spring({
      frame,
      fps,
      config: { damping: 16, stiffness: 130 },
    });
    const hatOffAt = Math.round(durationInFrames * 0.24);
    const isHatOff = frame >= hatOffAt;
    const hatDipAge = frame - (hatOffAt - 5);
    const hatDip =
      hatDipAge >= 0 && hatDipAge < 6
        ? Math.sin((hatDipAge / 6) * Math.PI)
        : 0;
    const postHatSettle =
      frame >= hatOffAt
        ? spring({
            frame: frame - hatOffAt,
            fps,
            config: { damping: 16, stiffness: 120 },
          })
        : 0;

    const johnX = interpolate(johnEnter, [0, 1], [670, 775]);
    const johnSway = isHatOff
      ? 1.4 * postHatSettle + Math.sin(qf * 0.1) * 0.9
      : Math.sin(qf * 0.14) * 1.1;
    const johnBob = Math.sin(qf * 0.1) * 2.5 + hatDip * 7;

    // Abigail enters from right, then steps half a pace closer & reaches out tenderly
    const abiEnter = spring({
      frame: Math.max(0, frame - 4),
      fps,
      config: { damping: 16, stiffness: 120 },
    });
    const reachAt = Math.round(durationInFrames * 0.42);
    const isReaching = frame >= reachAt;
    const stepCloser = spring({
      frame: Math.max(0, frame - reachAt),
      fps,
      config: { damping: 18, stiffness: 95 },
    });
    const abiX =
      interpolate(abiEnter, [0, 1], [1260, 1110]) - stepCloser * 68;
    const abiBob = Math.sin((qf + 6) * 0.11) * 2.6;
    const abiSway = isReaching
      ? -1.6 * stepCloser + Math.sin((qf + 4) * 0.1) * 1.1
      : Math.sin((qf + 4) * 0.12) * 0.9;

    return (
      <>
        <DesertWindFx frame={frame} />

        {cast.has("johnAdult") ? (
          <BilActor
            poses={JOHN_POSES}
            activePose={isHatOff ? "sad" : "adult"}
            aspectRatio={ASPECT.john}
            centerX={johnX}
            feetY={802}
            height={522}
            offsetY={johnBob}
            rotate={johnSway}
            scaleX={1 + hatDip * 0.03}
            scaleY={1 - hatDip * 0.035}
            zIndex={12}
            shadowWidthRatio={0.56}
            shadowOpacity={0.44}
          />
        ) : null}

        {cast.has("abigail") ? (
          <BilActor
            poses={ABIGAIL_POSES}
            activePose={isReaching ? "reach" : "worried"}
            aspectRatio={ASPECT.abigail}
            centerX={abiX}
            feetY={802}
            height={488}
            offsetY={abiBob}
            rotate={abiSway}
            flip
            zIndex={11}
            shadowWidthRatio={0.58}
            shadowOpacity={0.42}
          />
        ) : null}
      </>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#cbb58a", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "50% 62%",
        }}
      >
        <Img
          src={staticFile(beat.bg)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        <AbsoluteFill
          style={{ background: moodWash[beat.mood], pointerEvents: "none" }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at 50% 48%, transparent 46%, rgba(28,16,8,0.32) 100%)",
            pointerEvents: "none",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse 85% 28% at 50% 78%, rgba(40,24,12,0.22) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {beat.mood === "hook" ? renderHookActors() : null}
        {beat.mood === "cradle" ? renderCradleActors() : null}
        {beat.mood === "camp" ? renderCampActors() : null}
        {beat.mood === "cta" ? renderCtaActors() : null}

        {beat.stamp && !hideStamp ? (
          <ChapterStamp text={beat.stamp} frame={frame} />
        ) : null}
      </div>

      <AbsoluteFill
        style={{ background: captionVeil[beat.mood], pointerEvents: "none" }}
      />
    </AbsoluteFill>
  );
};

