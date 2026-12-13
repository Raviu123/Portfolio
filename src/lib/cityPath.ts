import * as THREE from "three";

export const ROAD_CONTROL_POINTS = [
  new THREE.Vector3(0, 0, 16),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(6, 0, -22),
  new THREE.Vector3(13, 0, -44),
  new THREE.Vector3(3, 0, -66),
  new THREE.Vector3(-11, 0, -88),
  new THREE.Vector3(-14, 0, -110),
  new THREE.Vector3(-2, 0, -132),
  new THREE.Vector3(10, 0, -154),
  new THREE.Vector3(5, 0, -176),
  new THREE.Vector3(-3, 0, -198),
  new THREE.Vector3(-6, 0, -222),
];

export const ROAD_CURVE = new THREE.CatmullRomCurve3(
  ROAD_CONTROL_POINTS,
  false,
  "catmullrom",
  0.5
);

export const STOP_T_VALUES = [
  0.06, 0.18, 0.30, 0.43, 0.56, 0.69, 0.82, 0.93,
] as const;

export interface RoadFrame {
  point: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
}

export function getRoadFrame(t: number): RoadFrame {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  const point = ROAD_CURVE.getPointAt(clamped);
  const tangent = ROAD_CURVE.getTangentAt(clamped).normalize();
  // Right-hand perpendicular vector on XZ plane
  const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
  return { point, tangent, right };
}
