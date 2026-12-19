import { create } from "zustand";
import { ProjectItem, SIGNBOARD_STOPS } from "@/data/portfolio";

export type QualityTier = "high" | "medium" | "low";
export type IntroPhase = "aerial" | "zooming" | "arrived";
export type ConferencePhase =
  | "outside"
  | "approaching"
  | "entering"
  | "inside"
  | "exiting";

interface NavigationState {
  activeStop: number;
  dwellProgress: number;
  introPhase: IntroPhase;
  selectedProject: ProjectItem | null;
  conferenceProjectIndex: number | null;
  conferencePhase: ConferencePhase;
  conferenceSlide: number;
  conferenceAutoPlay: boolean;
  videoPlaying: boolean;
  videoMuted: boolean;
  videoRestartNonce: number;
  qualityTier: QualityTier;
  is2DMode: boolean;
  isSceneReady: boolean;
  isMenuOpen: boolean;
  isMusicEnabled: boolean;

  setActiveStop: (index: number) => void;
  setDwellProgress: (progress: number) => void;
  setIntroPhase: (phase: IntroPhase) => void;
  nextStop: () => void;
  prevStop: () => void;
  setSelectedProject: (project: ProjectItem | null) => void;
  enterConference: (projectIndex: number) => void;
  setConferencePhase: (phase: ConferencePhase) => void;
  exitConference: () => void;
  finishExitConference: () => void;
  setConferenceSlide: (slide: number) => void;
  nextConferenceSlide: () => void;
  prevConferenceSlide: () => void;
  setConferenceAutoPlay: (autoPlay: boolean) => void;
  setVideoPlaying: (playing: boolean) => void;
  setVideoMuted: (muted: boolean) => void;
  restartVideo: () => void;
  setQualityTier: (tier: QualityTier) => void;
  setIs2DMode: (enabled: boolean) => void;
  setIsSceneReady: (ready: boolean) => void;
  setIsMenuOpen: (open: boolean) => void;
  setIsMusicEnabled: (enabled: boolean) => void;
}

const MAX_STOP = SIGNBOARD_STOPS.length - 1;

export const useNavigationStore = create<NavigationState>((set) => ({
  activeStop: 0,
  dwellProgress: 0,
  introPhase: "aerial",
  selectedProject: null,
  conferenceProjectIndex: null,
  conferencePhase: "outside",
  conferenceSlide: 0,
  conferenceAutoPlay: true,
  videoPlaying: true,
  videoMuted: false,
  videoRestartNonce: 0,
  qualityTier: "high",
  is2DMode: false,
  isSceneReady: false,
  isMenuOpen: false,
  isMusicEnabled: true,

  setActiveStop: (index) =>
    set({
      activeStop: Math.max(0, Math.min(MAX_STOP, index)),
      dwellProgress: 0,
      introPhase: "arrived",
      isMenuOpen: false,
      conferenceProjectIndex: null,
      conferencePhase: "outside",
      conferenceSlide: 0,
    }),

  setDwellProgress: (dwellProgress) =>
    set({ dwellProgress: Math.max(-1, Math.min(1, dwellProgress)) }),

  setIntroPhase: (introPhase) => set({ introPhase }),

  nextStop: () =>
    set((state) => {
      if (state.introPhase === "aerial") {
        return { introPhase: "zooming" };
      }
      return {
        activeStop: Math.min(MAX_STOP, state.activeStop + 1),
        dwellProgress: 0,
      };
    }),

  prevStop: () =>
    set((state) => ({
      activeStop: Math.max(0, state.activeStop - 1),
      dwellProgress: 0,
    })),

  setSelectedProject: (project) => set({ selectedProject: project }),

  enterConference: (projectIndex) =>
    set({
      conferenceProjectIndex: projectIndex,
      conferencePhase: "approaching",
      conferenceSlide: 0,
      conferenceAutoPlay: true,
      videoPlaying: true,
      selectedProject: null,
      isMenuOpen: false,
    }),

  setConferencePhase: (conferencePhase) => set({ conferencePhase }),

  exitConference: () =>
    set((state) =>
      state.conferenceProjectIndex !== null
        ? { conferencePhase: "exiting" }
        : {}
    ),

  finishExitConference: () =>
    set({
      conferenceProjectIndex: null,
      conferencePhase: "outside",
      conferenceSlide: 0,
    }),

  setConferenceSlide: (slide) =>
    set({ conferenceSlide: Math.max(0, Math.min(3, slide)) }),

  nextConferenceSlide: () =>
    set((state) => ({
      conferenceSlide: (state.conferenceSlide + 1) % 4,
    })),

  prevConferenceSlide: () =>
    set((state) => ({
      conferenceSlide: (state.conferenceSlide + 3) % 4,
    })),

  setConferenceAutoPlay: (conferenceAutoPlay) => set({ conferenceAutoPlay }),
  setVideoPlaying: (videoPlaying) => set({ videoPlaying }),
  setVideoMuted: (videoMuted) => set({ videoMuted }),
  restartVideo: () =>
    set((state) => ({
      videoRestartNonce: state.videoRestartNonce + 1,
      videoPlaying: true,
    })),

  setQualityTier: (qualityTier) => set({ qualityTier }),
  setIs2DMode: (is2DMode) => set({ is2DMode }),
  setIsSceneReady: (isSceneReady) => set({ isSceneReady }),
  setIsMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
  setIsMusicEnabled: (isMusicEnabled) => set({ isMusicEnabled }),
}));
