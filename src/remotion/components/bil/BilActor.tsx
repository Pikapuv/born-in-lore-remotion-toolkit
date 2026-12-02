import React from "react";
import { Img, staticFile } from "remotion";

export type ActorPoseOption = {
  key: string;
  src: string;
};

export type BilActorProps = {
  /** All pose variants for this actor (kept mounted for instant zero-flicker swaps). */
  poses: ActorPoseOption[];
  /** Currently active pose key. */
  activePose: string;
  /** Natural width / height ratio of the unified character group PNGs. */
  aspectRatio: number;
  /** Horizontal center point (px in 1920×1080 stage coords). */
  centerX: number;
  /** Ground contact Y point where boots / rockers touch the floor. */
  feetY: number;
  /** Rendered height of the character canvas (px). */
  height: number;
  /** Vertical offset above/below ground (negative = jump/rise). */
  offsetY?: number;
  /** Root rotation around ground pivot (degrees). */
  rotate?: number;
  /** Squash/stretch horizontal scale multiplier. */
  scaleX?: number;
  /** Squash/stretch vertical scale multiplier. */
  scaleY?: number;
  /** Mirror horizontally. */
  flip?: boolean;
  /** Layer z-index. */
  zIndex?: number;
  /** Ground shadow horizontal width multiplier (0 disables shadow). */
  shadowWidthRatio?: number;
  /** Ground shadow opacity (0..1). */
  shadowOpacity?: number;
  /** Horizontal offset for ground shadow (e.g. during cradle rock). */
  shadowOffsetX?: number;
  /** Pivot Y percentage for rotation (default 98% = boot soles). */
  pivotY?: number;
  /** Overall opacity (0..1). */
  opacity?: number;
  /** Extra CSS filter (e.g. warm fire rim light or subtle shadow). */
  rimGlow?: string;
};

/**
 * Keyframe-driven 2D character actor with grounded shadow, squash-and-stretch,
 * and instant pose-sheet swapping (zero severed limbs, zero clip seams).
 */
export const BilActor: React.FC<BilActorProps> = ({
  poses,
  activePose,
  aspectRatio,
  centerX,
  feetY,
  height,
  offsetY = 0,
  rotate = 0,
  scaleX = 1,
  scaleY = 1,
  flip = false,
  zIndex = 12,
  shadowWidthRatio = 0.62,
  shadowOpacity = 0.42,
  shadowOffsetX = 0,
  pivotY = 98,
  opacity = 1,
  rimGlow,
}) => {
  const width = height * aspectRatio;
  // Each unified PNG has ~1.5% bottom margin; nudge down slightly so soles sit right on feetY
  const bottomMarginPx = height * 0.015;
  const left = centerX - width / 2;
  const top = feetY - height + bottomMarginPx;

  // Shadow shrinks slightly as character lifts off ground
  const liftFactor = Math.max(0.75, Math.min(1.12, 1 + offsetY * 0.004));
  const shadowW = width * shadowWidthRatio * liftFactor * Math.abs(scaleX);
  const shadowH = Math.max(14, height * 0.038);

  const filterChain = rimGlow
    ? `drop-shadow(0 8px 0 rgba(22,12,5,0.18)) ${rimGlow}`
    : "drop-shadow(0 8px 0 rgba(22,12,5,0.18))";

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height,
        zIndex,
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* Grounded contact shadow stays anchored to floor even during bounce */}
      {shadowWidthRatio > 0 && shadowOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            left: (width - shadowW) / 2 + shadowOffsetX,
            bottom: bottomMarginPx - shadowH * 0.35,
            width: shadowW,
            height: shadowH,
            borderRadius: "50%",
            background: `radial-gradient(ellipse at 50% 50%, rgba(18,10,4,${shadowOpacity}) 0%, rgba(18,10,4,${shadowOpacity * 0.45}) 58%, rgba(18,10,4,0) 100%)`,
            filter: "blur(3px)",
            zIndex: 0,
          }}
        />
      ) : null}

      {/* Character body with ground-anchored pivot for squash/stretch & tilt */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: [
            `translateY(${offsetY}px)`,
            `scaleX(${(flip ? -1 : 1) * scaleX})`,
            `scaleY(${scaleY})`,
            `rotate(${rotate}deg)`,
          ].join(" "),
          transformOrigin: `50% ${pivotY}%`,
          filter: filterChain,
          zIndex: 1,
        }}
      >
        {poses.map((p) => {
          const isActive = p.key === activePose;
          return (
            <Img
              key={p.key}
              src={staticFile(p.src)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
                opacity: isActive ? 1 : 0,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
