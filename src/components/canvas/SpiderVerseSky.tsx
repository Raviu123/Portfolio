"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SIGNBOARD_STOPS } from "@/data/portfolio";
import { useNavigationStore } from "@/store/useNavigationStore";

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uOctaves;
  uniform vec3 uSunDir;

  varying vec3 vWorldPosition;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uOctaves) break;
      value += amp * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  vec3 eval5(float p, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4) {
    if (p < 0.25) return mix(c0, c1, smoothstep(0.0, 0.25, p));
    if (p < 0.50) return mix(c1, c2, smoothstep(0.25, 0.50, p));
    if (p < 0.75) return mix(c2, c3, smoothstep(0.50, 0.75, p));
    return mix(c3, c4, smoothstep(0.75, 1.0, p));
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float h = clamp(dir.y, -0.05, 1.0);
    vec3 sunDir = normalize(uSunDir);

    // 5 Keyframes: 0.0 Dawn -> 0.25 Morning -> 0.50 Midday -> 0.75 Golden Hour -> 1.0 Dusk
    vec3 zenith = eval5(
      uProgress,
      vec3(0.16, 0.17, 0.38), // Dawn lavender-indigo
      vec3(0.14, 0.42, 0.78), // Morning cerulean
      vec3(0.08, 0.34, 0.74), // Midday deep azure
      vec3(0.17, 0.26, 0.52), // Golden hour slate-blue
      vec3(0.06, 0.05, 0.18)  // Dusk deep twilight
    );

    vec3 midSky = eval5(
      uProgress,
      vec3(0.68, 0.38, 0.54), // Dawn rose-violet
      vec3(0.36, 0.64, 0.90), // Morning sky blue
      vec3(0.28, 0.62, 0.94), // Midday bright blue
      vec3(0.66, 0.44, 0.52), // Golden hour dusty rose
      vec3(0.46, 0.16, 0.42)  // Dusk magenta-plum
    );

    vec3 horizon = eval5(
      uProgress,
      vec3(0.99, 0.68, 0.44), // Dawn warm peach
      vec3(0.82, 0.89, 0.96), // Morning mist
      vec3(0.68, 0.85, 0.98), // Midday pale horizon
      vec3(0.99, 0.58, 0.28), // Golden hour amber
      vec3(0.96, 0.32, 0.20)  // Dusk fiery sunset
    );

    vec3 skyCol = mix(horizon, midSky, smoothstep(0.0, 0.24, h));
    skyCol = mix(skyCol, zenith, smoothstep(0.18, 0.78, h));

    // Mie forward scattering + sun glow + crisp sun disc
    float sunDot = max(dot(dir, sunDir), 0.0);
    vec3 sunColor = eval5(
      uProgress,
      vec3(1.00, 0.78, 0.48),
      vec3(1.00, 0.96, 0.86),
      vec3(1.00, 0.98, 0.92),
      vec3(1.00, 0.66, 0.28),
      vec3(1.00, 0.36, 0.18)
    );

    float wideGlow = pow(sunDot, 6.0) * 0.38;
    float tightHalo = pow(sunDot, 48.0) * 0.65;
    float sunDisc = smoothstep(0.9978, 0.9988, sunDot) * 1.6;
    skyCol += sunColor * (wideGlow + tightHalo + sunDisc);

    // Procedural Lit FBM Clouds (projected on sky plane above horizon)
    if (dir.y > 0.015) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      cloudUv = cloudUv * 1.15 + vec2(uTime * 0.014, uTime * 0.006);

      float n1 = fbm(cloudUv);
      float n2 = uOctaves > 2.5 ? fbm(cloudUv * 2.1 - vec2(uTime * 0.01, 0.0)) : n1;
      float density = smoothstep(0.46, 0.82, n1 * 0.72 + n2 * 0.28);

      // Cloud sun-facing highlight vs cool shadowed base
      float cloudLight = clamp(0.45 + 0.55 * sunDot + (1.0 - n2) * 0.25, 0.0, 1.0);

      vec3 cloudShadow = eval5(
        uProgress,
        vec3(0.46, 0.35, 0.52),
        vec3(0.66, 0.75, 0.88),
        vec3(0.72, 0.80, 0.90),
        vec3(0.48, 0.34, 0.48),
        vec3(0.22, 0.12, 0.30)
      );

      vec3 cloudLit = eval5(
        uProgress,
        vec3(1.00, 0.76, 0.58), // Dawn coral-gold
        vec3(1.00, 0.98, 0.95), // Morning white
        vec3(1.00, 1.00, 1.00), // Midday bright white
        vec3(1.00, 0.72, 0.40), // Golden hour gold
        vec3(0.98, 0.42, 0.32)  // Dusk fiery rim
      );

      vec3 cloudCol = mix(cloudShadow, cloudLit, cloudLight);
      // Extra silver-lining near the sun
      cloudCol += sunColor * pow(sunDot, 10.0) * 0.45;

      float horizonFade = smoothstep(0.015, 0.22, dir.y);
      skyCol = mix(skyCol, cloudCol, density * horizonFade * 0.88);
    }

    // Subtle emerging dusk stars in upper twilight sky
    float duskMask = smoothstep(0.70, 1.0, uProgress) * smoothstep(0.20, 0.65, dir.y);
    if (duskMask > 0.01) {
      vec2 starGrid = floor(dir.xz / (dir.y + 0.3) * 140.0);
      float starRnd = hash21(starGrid);
      if (starRnd > 0.992) {
        float twinkle = 0.6 + 0.4 * sin(uTime * 2.5 + starRnd * 80.0);
        skyCol += vec3(0.95, 0.97, 1.0) * duskMask * twinkle * 0.85;
      }
    }

    gl_FragColor = vec4(skyCol, 1.0);
  }
`;

const FOG_KEYS = [
  new THREE.Color("#e8997e"), // Dawn
  new THREE.Color("#b6d4f0"), // Morning
  new THREE.Color("#93c5fd"), // Midday
  new THREE.Color("#e39664"), // Golden Hour
  new THREE.Color("#6e294e"), // Dusk
];

const SUN_KEYS = [
  new THREE.Color("#ffbe85"),
  new THREE.Color("#fff3d6"),
  new THREE.Color("#fffaf0"),
  new THREE.Color("#ff9f4d"),
  new THREE.Color("#ff5c38"),
];

const HEMI_SKY_KEYS = [
  new THREE.Color("#f0abfc"),
  new THREE.Color("#93c5fd"),
  new THREE.Color("#bae6fd"),
  new THREE.Color("#fdba74"),
  new THREE.Color("#a855f7"),
];

const tmpFog = new THREE.Color();
const tmpSun = new THREE.Color();
const tmpHemi = new THREE.Color();

function sampleColor5(keys: THREE.Color[], p: number, out: THREE.Color) {
  const scaled = THREE.MathUtils.clamp(p, 0, 1) * 4;
  const idx = Math.min(3, Math.floor(scaled));
  const frac = scaled - idx;
  out.copy(keys[idx]).lerp(keys[idx + 1], frac);
}

export function SpiderVerseSky() {
  const activeStop = useNavigationStore((s) => s.activeStop);
  const qualityTier = useNavigationStore((s) => s.qualityTier);
  const progressRef = useRef(0);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uOctaves: { value: 4 },
      uSunDir: { value: new THREE.Vector3(0.55, 0.16, -0.85) },
    }),
    []
  );

  useFrame((state, delta) => {
    const targetProgress = activeStop / Math.max(1, SIGNBOARD_STOPS.length - 1);
    const dt = Math.min(delta, 0.1);
    const damp = 1 - Math.exp(-3.0 * dt);
    progressRef.current = THREE.MathUtils.lerp(
      progressRef.current,
      targetProgress,
      damp
    );

    const p = progressRef.current;
    const sunX = THREE.MathUtils.lerp(0.62, -0.52, p);
    const sunY = 0.11 + Math.sin(p * Math.PI) * 0.56;
    const sunZ = -0.84;

    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = p;
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uOctaves.value =
        qualityTier === "high" ? 4 : qualityTier === "medium" ? 3 : 2;
      materialRef.current.uniforms.uSunDir.value
        .set(sunX, sunY, sunZ)
        .normalize();
    }

    sampleColor5(FOG_KEYS, p, tmpFog);
    sampleColor5(SUN_KEYS, p, tmpSun);
    sampleColor5(HEMI_SKY_KEYS, p, tmpHemi);

    if (state.scene.fog && state.scene.fog instanceof THREE.FogExp2) {
      state.scene.fog.color.copy(tmpFog);
      state.scene.fog.density = 0.0085;
    }

    if (sunLightRef.current) {
      sunLightRef.current.color.copy(tmpSun);
      sunLightRef.current.intensity = 1.05 + Math.sin(p * Math.PI) * 0.45;
      sunLightRef.current.position.set(
        sunX * 55,
        sunY * 55 + 8,
        -95 + sunZ * 55
      );
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.color.copy(tmpHemi);
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiLightRef}
        args={["#f0abfc", "#1f2433", 0.65]}
      />
      <directionalLight
        ref={sunLightRef}
        intensity={1.2}
        position={[25, 20, -45]}
      />
      <mesh position={[0, 0, -95]} frustumCulled={false}>
        <sphereGeometry args={[290, 40, 24]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={SKY_VERT}
          fragmentShader={SKY_FRAG}
          uniforms={uniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
