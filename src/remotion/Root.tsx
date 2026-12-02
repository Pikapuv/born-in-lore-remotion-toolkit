import React from "react";
import { Composition } from "remotion";
import { BornAsJohn15 } from "./BornAsJohn15";
import { JOHN15_VIDEO_META } from "./scripts/john-15s-newsreel-source";

export const FPS = JOHN15_VIDEO_META.fps;
export const WIDTH = JOHN15_VIDEO_META.width;
export const HEIGHT = JOHN15_VIDEO_META.height;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BornAsJohn15"
      component={BornAsJohn15}
      durationInFrames={
        JOHN15_VIDEO_META.fps * JOHN15_VIDEO_META.durationSec
      }
      fps={JOHN15_VIDEO_META.fps}
      width={JOHN15_VIDEO_META.width}
      height={JOHN15_VIDEO_META.height}
      defaultProps={{}}
    />
  );
};
