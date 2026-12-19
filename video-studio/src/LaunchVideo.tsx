import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import {
  LaunchConfig,
  LaunchIntroScene,
  LaunchOutroScene,
  LaunchStackScene,
} from "./shared/LaunchChrome";
import { DataVizProblemScene, DataVizShowcaseScene } from "./projects/DataVizLaunch";
import {
  OfflineDocProblemScene,
  OfflineDocShowcaseScene,
} from "./projects/OfflineDocLaunch";
import {
  InterviewProblemScene,
  InterviewShowcaseScene,
} from "./projects/InterviewAILaunch";

export const ProjectLaunchVideo: React.FC<LaunchConfig> = (config) => {
  const [s0, s1, s2, s3, s4] = config.scenes;
  const tf = config.transitionFrames;

  // Compute exact audio start frames accounting for TransitionSeries overlaps
  const starts = [
    0,
    s0.durationFrames - tf,
    s0.durationFrames + s1.durationFrames - tf * 2,
    s0.durationFrames + s1.durationFrames + s2.durationFrames - tf * 3,
    s0.durationFrames + s1.durationFrames + s2.durationFrames + s3.durationFrames - tf * 4,
  ];
  const totalFrames = starts[4] + s4.durationFrames;

  const ProblemScene =
    config.id === "datavizai"
      ? DataVizProblemScene
      : config.id === "offlinedocai"
        ? OfflineDocProblemScene
        : InterviewProblemScene;

  const ShowcaseScene =
    config.id === "datavizai"
      ? DataVizShowcaseScene
      : config.id === "offlinedocai"
        ? OfflineDocShowcaseScene
        : InterviewShowcaseScene;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fafaf8" }}>
      {/* Warm ambient launch chord bed */}
      <Audio src={staticFile("audio/bg_ambient.wav")} volume={0.38} />

      {/* Synced voiceover + transition SFX per scene */}
      {config.scenes.map((sc, idx) => (
        <React.Fragment key={sc.key}>
          <Sequence from={starts[idx] + 8} durationInFrames={sc.durationFrames}>
            <Audio src={staticFile(sc.file)} volume={1.0} />
          </Sequence>
          <Sequence from={starts[idx]} durationInFrames={30}>
            <Audio
              src={staticFile(idx === 0 ? "audio/chime.wav" : "audio/whoosh.wav")}
              volume={0.45}
            />
          </Sequence>
        </React.Fragment>
      ))}
      <Sequence from={Math.max(0, totalFrames - 36)} durationInFrames={36}>
        <Audio src={staticFile("audio/chime.wav")} volume={0.42} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={s0.durationFrames}>
          <LaunchIntroScene data={config} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />
        <TransitionSeries.Sequence durationInFrames={s1.durationFrames}>
          <ProblemScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: tf })}
        />
        <TransitionSeries.Sequence durationInFrames={s2.durationFrames}>
          <ShowcaseScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: tf })}
        />
        <TransitionSeries.Sequence durationInFrames={s3.durationFrames}>
          <LaunchStackScene data={config} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: tf })}
        />
        <TransitionSeries.Sequence durationInFrames={s4.durationFrames}>
          <LaunchOutroScene data={config} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
