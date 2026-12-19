"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SIGNBOARD_STOPS } from "@/data/portfolio";
import { getRoadFrame } from "@/lib/cityPath";
import { useNavigationStore } from "@/store/useNavigationStore";

const AERIAL_CAM_POS = new THREE.Vector3(8, 26, 24);
const AERIAL_LOOK_AT = new THREE.Vector3(0, 8, -24);

// Pre-allocated vectors to avoid per-frame garbage collection
const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();
const roadCamPos = new THREE.Vector3();
const roadCamLook = new THREE.Vector3();
const currentLook = new THREE.Vector3().copy(AERIAL_LOOK_AT);
const pullBackVec = new THREE.Vector3();
const stop0Pos = new THREE.Vector3();
const stop0Look = new THREE.Vector3();

const UP_AXIS = new THREE.Vector3(0, 1, 0);
const confOrigin = new THREE.Vector3();
const confApproachPos = new THREE.Vector3();
const confApproachLook = new THREE.Vector3();
const confInsidePos = new THREE.Vector3();
const confInsideLook = new THREE.Vector3();
const confStartPos = new THREE.Vector3();
const confStartLook = new THREE.Vector3();
const streetPos = new THREE.Vector3();
const streetLook = new THREE.Vector3();

function localToWorld(
  origin: THREE.Vector3,
  rotationY: number,
  x: number,
  y: number,
  z: number,
  out: THREE.Vector3
) {
  return out.set(x, y, z).applyAxisAngle(UP_AXIS, rotationY).add(origin);
}

function fitBoardInPortrait(
  camPos: THREE.Vector3,
  lookPos: THREE.Vector3,
  boardWidth: number,
  fovDeg: number,
  aspect: number
) {
  // Tighter horizontal margin so the board fills ~94% of mobile width with larger readable text
  const halfWidthWithMargin = boardWidth * 0.5 + 0.18;
  const tanHalfV = Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
  const requiredDist = halfWidthWithMargin / Math.max(0.24, aspect * tanHalfV);
  const currentDist = camPos.distanceTo(lookPos);
  const extraDist = Math.max(0, requiredDist - currentDist);
  pullBackVec.copy(camPos).sub(lookPos).normalize();
  camPos.addScaledVector(pullBackVec, extraDist);
  camPos.y += 0.25;
  lookPos.y -= 0.72;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function CameraRig() {
  const activeStop = useNavigationStore((s) => s.activeStop);
  const dwellProgress = useNavigationStore((s) => s.dwellProgress);
  const introPhase = useNavigationStore((s) => s.introPhase);
  const setIntroPhase = useNavigationStore((s) => s.setIntroPhase);
  const conferenceProjectIndex = useNavigationStore(
    (s) => s.conferenceProjectIndex
  );
  const conferencePhase = useNavigationStore((s) => s.conferencePhase);
  const setConferencePhase = useNavigationStore((s) => s.setConferencePhase);
  const finishExitConference = useNavigationStore(
    (s) => s.finishExitConference
  );

  const initialized = useRef(false);
  const currentT = useRef(SIGNBOARD_STOPS[0].t);
  const zoomProgress = useRef(0);
  const confTimer = useRef(0);
  const lastConfPhase = useRef(conferencePhase);

  useEffect(() => {
    if (lastConfPhase.current !== conferencePhase) {
      lastConfPhase.current = conferencePhase;
      confTimer.current = 0;
    }
  }, [conferencePhase]);

  // Automatically swoop down from above the NYC skyline after 1.1s
  useEffect(() => {
    if (introPhase !== "aerial") return;
    const timer = setTimeout(() => {
      setIntroPhase("zooming");
    }, 1100);
    return () => clearTimeout(timer);
  }, [introPhase, setIntroPhase]);

  useFrame((state, delta) => {
    const { camera, size, pointer } = state;
    const stop = SIGNBOARD_STOPS[activeStop] ?? SIGNBOARD_STOPS[0];
    const isPortrait = size.width < size.height;
    const aspect = size.width / Math.max(1, size.height);
    const dt = Math.min(delta, 0.1);

    // Adjust FOV smoothly for portrait mobile vs desktop
    const perspCam = camera as THREE.PerspectiveCamera;
    const desiredFov =
      conferenceProjectIndex !== null
        ? isPortrait
          ? 78
          : 45
        : introPhase !== "arrived"
          ? 48
          : isPortrait
            ? 56
            : 40;
    if (Math.abs(perspCam.fov - desiredFov) > 0.1) {
      perspCam.fov = THREE.MathUtils.lerp(perspCam.fov, desiredFov, 0.08);
      perspCam.updateProjectionMatrix();
    }

    // Conference Hall Camera Sequence (sideways across road -> open doors -> inside -> exit)
    if (conferenceProjectIndex !== null) {
      const projStop = SIGNBOARD_STOPS.find(
        (s) => s.projectIndex === conferenceProjectIndex
      );
      const conf = projStop?.conferenceBuilding;
      if (projStop && conf) {
        confOrigin.set(...conf.position);
        // Approach from across the street facing the entrance doors
        localToWorld(confOrigin, conf.rotationY, 0, 2.35, -10.8, confApproachPos);
        localToWorld(confOrigin, conf.rotationY, 0, 2.65, 2.0, confApproachLook);
        // Inside: positioned cleanly behind the table so the big board is easy to read and the room is visible
        localToWorld(
          confOrigin,
          conf.rotationY,
          0,
          isPortrait ? 2.6 : 2.5,
          isPortrait ? -5.35 : -2.6,
          confInsidePos
        );
        localToWorld(confOrigin, conf.rotationY, 0, 3.05, 5.64, confInsideLook);

        if (confTimer.current === 0) {
          confStartPos.copy(camera.position);
          confStartLook.copy(currentLook);
        }

        confTimer.current += dt;

        if (conferencePhase === "approaching") {
          const e = easeInOutCubic(Math.min(1, confTimer.current / 1.25));
          camera.position.copy(confStartPos).lerp(confApproachPos, e);
          currentLook.copy(confStartLook).lerp(confApproachLook, e);
          camera.lookAt(currentLook);
          if (confTimer.current >= 1.25) {
            setConferencePhase("entering");
          }
          return;
        }

        if (conferencePhase === "entering") {
          const e = easeInOutCubic(Math.min(1, confTimer.current / 1.35));
          camera.position.copy(confStartPos).lerp(confInsidePos, e);
          currentLook.copy(confStartLook).lerp(confInsideLook, e);
          camera.lookAt(currentLook);
          if (confTimer.current >= 1.35) {
            setConferencePhase("inside");
          }
          return;
        }

        if (conferencePhase === "inside") {
          targetPos.copy(confInsidePos);
          targetLook.copy(confInsideLook);
          if (!isPortrait) {
            targetPos.x += pointer.x * 0.22;
            targetPos.y += pointer.y * 0.14;
          }
          const damp = 1 - Math.exp(-5.0 * dt);
          camera.position.lerp(targetPos, damp);
          currentLook.lerp(targetLook, damp);
          camera.lookAt(currentLook);
          return;
        }

        if (conferencePhase === "exiting") {
          const total = 1.45;
          const tNorm = Math.min(1, confTimer.current / total);
          if (tNorm < 0.45) {
            const e = easeInOutCubic(tNorm / 0.45);
            camera.position.copy(confStartPos).lerp(confApproachPos, e);
            currentLook.copy(confStartLook).lerp(confApproachLook, e);
          } else {
            const e = easeInOutCubic((tNorm - 0.45) / 0.55);
            streetPos.set(...projStop.cameraPosition);
            streetLook.set(...projStop.cameraLookAt);
            camera.position.copy(confApproachPos).lerp(streetPos, e);
            currentLook.copy(confApproachLook).lerp(streetLook, e);
          }
          camera.lookAt(currentLook);
          if (confTimer.current >= total) {
            finishExitConference();
          }
          return;
        }
      }
    }

    // Phase 1: Moderate aerial view above the NYC avenue
    if (introPhase === "aerial") {
      const drift = Math.sin(state.clock.elapsedTime * 0.4) * 1.2;
      targetPos.set(AERIAL_CAM_POS.x + drift, AERIAL_CAM_POS.y, AERIAL_CAM_POS.z);
      targetLook.copy(AERIAL_LOOK_AT);

      if (!initialized.current) {
        camera.position.copy(targetPos);
        currentLook.copy(targetLook);
        camera.lookAt(currentLook);
        initialized.current = true;
        return;
      }

      camera.position.lerp(targetPos, 0.08);
      currentLook.lerp(targetLook, 0.08);
      camera.lookAt(currentLook);
      return;
    }

    // Phase 2: Smooth swoop down to Board 01
    if (introPhase === "zooming") {
      zoomProgress.current = Math.min(1, zoomProgress.current + dt / 1.8);
      const e = easeInOutCubic(zoomProgress.current);

      const firstStop = SIGNBOARD_STOPS[0];
      stop0Pos.set(...firstStop.cameraPosition);
      stop0Look.set(...firstStop.cameraLookAt);

      if (isPortrait) {
        fitBoardInPortrait(stop0Pos, stop0Look, firstStop.boardSize[0], 56, aspect);
      }

      targetPos.copy(AERIAL_CAM_POS).lerp(stop0Pos, e);
      targetLook.copy(AERIAL_LOOK_AT).lerp(stop0Look, e);

      camera.position.copy(targetPos);
      currentLook.copy(targetLook);
      camera.lookAt(currentLook);

      if (zoomProgress.current >= 1) {
        currentT.current = firstStop.t;
        setIntroPhase("arrived");
      }
      return;
    }

    // Phase 3: Arrived — Drive along curved avenue between roadside boards
    const tDamp = 1 - Math.exp(-3.4 * dt);
    currentT.current = THREE.MathUtils.lerp(currentT.current, stop.t, tDamp);

    const distToStop = Math.abs(currentT.current - stop.t);
    const transitWeight = THREE.MathUtils.smoothstep(distToStop, 0.004, 0.05);

    const camFrame = getRoadFrame(Math.max(0.01, currentT.current - 0.04));
    const lookFrame = getRoadFrame(Math.min(0.99, currentT.current + 0.02));
    roadCamPos.copy(camFrame.point).add(new THREE.Vector3(0, 2.7, 0));
    roadCamLook.copy(lookFrame.point).add(new THREE.Vector3(0, 2.5, 0));

    targetPos.set(...stop.cameraPosition);
    targetLook.set(...stop.cameraLookAt);

    if (transitWeight < 0.15) {
      pullBackVec.copy(targetLook).sub(targetPos).normalize();
      targetPos.addScaledVector(pullBackVec, dwellProgress * 0.45);
    }

    targetPos.lerp(roadCamPos, transitWeight);
    targetLook.lerp(roadCamLook, transitWeight);

    if (isPortrait) {
      fitBoardInPortrait(targetPos, targetLook, stop.boardSize[0], desiredFov, aspect);
    } else {
      targetPos.x += pointer.x * 0.28;
      targetPos.y += pointer.y * 0.15;
    }

    const dampFactor = 1 - Math.exp(-5.0 * dt);
    camera.position.lerp(targetPos, dampFactor);
    currentLook.lerp(targetLook, dampFactor);
    camera.lookAt(currentLook);
  });

  return null;
}
