"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { getRoadFrame, ROAD_CURVE } from "@/lib/cityPath";
import { SIGNBOARD_STOPS } from "@/data/portfolio";
import {
  BuildingStyle,
  createBuildingFacadeTexture,
  createMatteRoadTexture,
  createSidewalkTexture,
} from "@/lib/nycTextures";

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const STYLES: BuildingStyle[] = ["brick", "glass", "artdeco", "soho"];
const AWNING_COLORS = ["#7f1d1d", "#14532d", "#1e3a8a", "#78350f", "#312e81"];

function createRibbonGeometry(
  segments: number,
  halfWidth: number,
  lateralOffset: number,
  yOffset: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const { point, right } = getRoadFrame(t);

    const leftPt = point
      .clone()
      .addScaledVector(right, lateralOffset - halfWidth);
    const rightPt = point
      .clone()
      .addScaledVector(right, lateralOffset + halfWidth);

    positions.push(leftPt.x, yOffset, leftPt.z);
    positions.push(rightPt.x, yOffset, rightPt.z);

    uvs.push(0, t * 28);
    uvs.push(1, t * 28);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

interface BuildingSpec {
  pos: THREE.Vector3;
  rotY: number;
  w: number;
  h: number;
  d: number;
  style: BuildingStyle;
  hasSetback: boolean;
  hasWaterTower: boolean;
  sideSign: number;
}

function populateBuildingInstances(
  mesh: THREE.InstancedMesh | null,
  list: readonly BuildingSpec[],
  dummy: THREE.Object3D
) {
  if (!mesh) return;
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    dummy.position.set(b.pos.x, b.pos.y, b.pos.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.scale.set(b.d, b.h, b.w);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

export function NewYorkStreet() {
  const brickRef = useRef<THREE.InstancedMesh>(null);
  const glassRef = useRef<THREE.InstancedMesh>(null);
  const artDecoRef = useRef<THREE.InstancedMesh>(null);
  const sohoRef = useRef<THREE.InstancedMesh>(null);

  const setbacksRef = useRef<THREE.InstancedMesh>(null);
  const cornicesRef = useRef<THREE.InstancedMesh>(null);
  const waterTanksRef = useRef<THREE.InstancedMesh>(null);
  const awningsRef = useRef<THREE.InstancedMesh>(null);
  const treeTrunksRef = useRef<THREE.InstancedMesh>(null);
  const treeCrownsRef = useRef<THREE.InstancedMesh>(null);
  const lampPostsRef = useRef<THREE.InstancedMesh>(null);
  const lampArmsRef = useRef<THREE.InstancedMesh>(null);
  const lampBulbsRef = useRef<THREE.InstancedMesh>(null);

  const roadGeo = useMemo(() => createRibbonGeometry(120, 4.8, 0, 0.02), []);
  const leftSidewalkGeo = useMemo(
    () => createRibbonGeometry(120, 2.3, -7.1, 0.14),
    []
  );
  const rightSidewalkGeo = useMemo(
    () => createRibbonGeometry(120, 2.3, 7.1, 0.14),
    []
  );

  const textures = useMemo(() => {
    if (typeof document === "undefined") return null;
    return {
      road: createMatteRoadTexture(),
      sidewalk: createSidewalkTexture(),
      brick: createBuildingFacadeTexture("brick", 11),
      glass: createBuildingFacadeTexture("glass", 29),
      artdeco: createBuildingFacadeTexture("artdeco", 47),
      soho: createBuildingFacadeTexture("soho", 73),
    };
  }, []);

  const buildings = useMemo<BuildingSpec[]>(() => {
    const items: BuildingSpec[] = [];
    for (let i = 0; i < 64; i++) {
      const sideSign = i % 2 === 0 ? -1 : 1;
      const t = 0.03 + (Math.floor(i / 2) / 32) * 0.94;

      // Leave lot clear for dedicated 3D project conference hall buildings
      const occupiesConferenceLot = SIGNBOARD_STOPS.some(
        (stop) =>
          stop.conferenceBuilding &&
          stop.conferenceBuilding.sideSign === sideSign &&
          Math.abs(t - stop.t) < 0.058
      );
      if (occupiesConferenceLot) continue;

      const { point, tangent, right } = getRoadFrame(t);

      const style = STYLES[Math.floor(seededRandom(i * 5) * STYLES.length)];
      const w = 5.4 + seededRandom(i * 11) * 4.2;
      const d = 5.2 + seededRandom(i * 13) * 3.0;
      const baseH =
        style === "glass" || style === "artdeco"
          ? 18 + seededRandom(i * 17) * 22
          : 11 + seededRandom(i * 17) * 11;

      const lateral = sideSign * (9.7 + d * 0.5 + seededRandom(i * 19) * 1.1);
      const pos = point.clone().addScaledVector(right, lateral);
      pos.y = baseH * 0.5;

      const rotY = Math.atan2(tangent.x, tangent.z);

      items.push({
        pos,
        rotY,
        w,
        h: baseH,
        d,
        style,
        hasSetback: seededRandom(i * 23) > 0.38,
        hasWaterTower:
          (style === "brick" || style === "soho") && seededRandom(i * 29) > 0.45,
        sideSign,
      });
    }
    return items;
  }, []);

  const grouped = useMemo(() => {
    return {
      brick: buildings.filter((b) => b.style === "brick"),
      glass: buildings.filter((b) => b.style === "glass"),
      artdeco: buildings.filter((b) => b.style === "artdeco"),
      soho: buildings.filter((b) => b.style === "soho"),
      setbacks: buildings.filter((b) => b.hasSetback),
      waterTowers: buildings.filter((b) => b.hasWaterTower),
    };
  }, [buildings]);

  const isClearOfBoards = (t: number) => {
    // Keep a generous sightline corridor clear around every signboard
    return !SIGNBOARD_STOPS.some(
      (stop) => t >= stop.t - 0.055 && t <= stop.t + 0.025
    );
  };

  const trees = useMemo(() => {
    const list: { pos: THREE.Vector3; scale: number }[] = [];
    for (let i = 0; i < 32; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const t = 0.03 + (Math.floor(i / 2) / 16) * 0.94;
      if (!isClearOfBoards(t)) continue;
      const { point, right } = getRoadFrame(t);
      const pos = point.clone().addScaledVector(right, side * 5.75);
      list.push({
        pos,
        scale: 0.85 + seededRandom(i * 41) * 0.45,
      });
    }
    return list;
  }, []);

  const lamps = useMemo(() => {
    const list: { pos: THREE.Vector3; rotY: number; side: number }[] = [];
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const t = 0.04 + (Math.floor(i / 2) / 14) * 0.92;
      if (!isClearOfBoards(t)) continue;
      const { point, tangent, right } = getRoadFrame(t);
      const pos = point.clone().addScaledVector(right, side * 5.15);
      list.push({
        pos,
        rotY: Math.atan2(tangent.x, tangent.z),
        side,
      });
    }
    return list;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    populateBuildingInstances(brickRef.current, grouped.brick, dummy);
    populateBuildingInstances(glassRef.current, grouped.glass, dummy);
    populateBuildingInstances(artDecoRef.current, grouped.artdeco, dummy);
    populateBuildingInstances(sohoRef.current, grouped.soho, dummy);

    // Stepped upper setbacks
    if (setbacksRef.current) {
      grouped.setbacks.forEach((b, i) => {
        const subH = b.h * 0.28;
        dummy.position.set(b.pos.x, b.h + subH * 0.5, b.pos.z);
        dummy.rotation.set(0, b.rotY, 0);
        dummy.scale.set(b.d * 0.68, subH, b.w * 0.68);
        dummy.updateMatrix();
        setbacksRef.current!.setMatrixAt(i, dummy.matrix);
      });
      setbacksRef.current.instanceMatrix.needsUpdate = true;
    }

    // Roof cornices
    if (cornicesRef.current) {
      buildings.forEach((b, i) => {
        dummy.position.set(b.pos.x, b.h + 0.18, b.pos.z);
        dummy.rotation.set(0, b.rotY, 0);
        dummy.scale.set(b.d + 0.35, 0.36, b.w + 0.35);
        dummy.updateMatrix();
        cornicesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      cornicesRef.current.instanceMatrix.needsUpdate = true;
    }

    // NYC Rooftop Water Towers
    if (waterTanksRef.current) {
      grouped.waterTowers.forEach((b, i) => {
        const topY = b.hasSetback ? b.h * 1.28 : b.h;
        dummy.position.set(b.pos.x, topY + 1.3, b.pos.z);
        dummy.rotation.set(0, b.rotY, 0);
        dummy.scale.set(1.1, 1.5, 1.1);
        dummy.updateMatrix();
        waterTanksRef.current!.setMatrixAt(i, dummy.matrix);
      });
      waterTanksRef.current.instanceMatrix.needsUpdate = true;
    }

    // Ground-floor Storefront Awnings
    if (awningsRef.current) {
      buildings.forEach((b, i) => {
        const normalX = Math.cos(b.rotY);
        const normalZ = -Math.sin(b.rotY);
        const faceOffset = -b.sideSign * (b.d * 0.5 + 0.45);
        dummy.position.set(
          b.pos.x + normalX * faceOffset,
          2.65,
          b.pos.z + normalZ * faceOffset
        );
        dummy.rotation.set(0, b.rotY, b.sideSign * 0.25);
        dummy.scale.set(1.0, 0.25, b.w * 0.72);
        dummy.updateMatrix();
        awningsRef.current!.setMatrixAt(i, dummy.matrix);
        awningsRef.current!.setColorAt(
          i,
          color.set(AWNING_COLORS[i % AWNING_COLORS.length])
        );
      });
      awningsRef.current.instanceMatrix.needsUpdate = true;
      if (awningsRef.current.instanceColor) {
        awningsRef.current.instanceColor.needsUpdate = true;
      }
    }

    // Sidewalk Trees
    if (treeTrunksRef.current && treeCrownsRef.current) {
      trees.forEach((tr, i) => {
        dummy.position.set(tr.pos.x, 1.35 * tr.scale, tr.pos.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.18 * tr.scale, 2.5 * tr.scale, 0.18 * tr.scale);
        dummy.updateMatrix();
        treeTrunksRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(tr.pos.x, 2.9 * tr.scale, tr.pos.z);
        dummy.scale.set(1.35 * tr.scale, 1.45 * tr.scale, 1.35 * tr.scale);
        dummy.updateMatrix();
        treeCrownsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      treeTrunksRef.current.instanceMatrix.needsUpdate = true;
      treeCrownsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Streetlamps
    if (lampPostsRef.current && lampArmsRef.current && lampBulbsRef.current) {
      lamps.forEach((l, i) => {
        dummy.position.set(l.pos.x, 2.5, l.pos.z);
        dummy.rotation.set(0, l.rotY, 0);
        dummy.scale.set(0.12, 5.0, 0.12);
        dummy.updateMatrix();
        lampPostsRef.current!.setMatrixAt(i, dummy.matrix);

        const normalX = Math.cos(l.rotY);
        const normalZ = -Math.sin(l.rotY);
        const armOffset = -l.side * 0.55;
        dummy.position.set(
          l.pos.x + normalX * armOffset,
          4.95,
          l.pos.z + normalZ * armOffset
        );
        dummy.scale.set(1.15, 0.1, 0.1);
        dummy.updateMatrix();
        lampArmsRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(
          l.pos.x + normalX * (armOffset * 1.7),
          4.86,
          l.pos.z + normalZ * (armOffset * 1.7)
        );
        dummy.scale.set(0.32, 0.12, 0.22);
        dummy.updateMatrix();
        lampBulbsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      lampPostsRef.current.instanceMatrix.needsUpdate = true;
      lampArmsRef.current.instanceMatrix.needsUpdate = true;
      lampBulbsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [buildings, grouped, trees, lamps]);

  const endFrame = useMemo(() => ROAD_CURVE.getPointAt(1), []);

  return (
    <group>
      {/* Matte City Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -110]}>
        <planeGeometry args={[340, 360]} />
        <meshStandardMaterial color="#1d2029" roughness={1} metalness={0} />
      </mesh>

      {/* Curved Matte NYC Asphalt Road (NO SHINE) */}
      <mesh geometry={roadGeo}>
        <meshStandardMaterial
          map={textures?.road ?? null}
          roughness={0.96}
          metalness={0.0}
        />
      </mesh>

      {/* Curved Concrete Sidewalks */}
      <mesh geometry={leftSidewalkGeo}>
        <meshStandardMaterial
          map={textures?.sidewalk ?? null}
          roughness={0.92}
          metalness={0.0}
        />
      </mesh>
      <mesh geometry={rightSidewalkGeo}>
        <meshStandardMaterial
          map={textures?.sidewalk ?? null}
          roughness={0.92}
          metalness={0.0}
        />
      </mesh>

      {/* 4 Architectural Building Styles */}
      {grouped.brick.length > 0 && (
        <instancedMesh
          ref={brickRef}
          args={[undefined, undefined, grouped.brick.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            map={textures?.brick ?? null}
            roughness={0.85}
            metalness={0.05}
          />
        </instancedMesh>
      )}

      {grouped.glass.length > 0 && (
        <instancedMesh
          ref={glassRef}
          args={[undefined, undefined, grouped.glass.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            map={textures?.glass ?? null}
            roughness={0.28}
            metalness={0.45}
          />
        </instancedMesh>
      )}

      {grouped.artdeco.length > 0 && (
        <instancedMesh
          ref={artDecoRef}
          args={[undefined, undefined, grouped.artdeco.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            map={textures?.artdeco ?? null}
            roughness={0.78}
            metalness={0.08}
          />
        </instancedMesh>
      )}

      {grouped.soho.length > 0 && (
        <instancedMesh
          ref={sohoRef}
          args={[undefined, undefined, grouped.soho.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            map={textures?.soho ?? null}
            roughness={0.72}
            metalness={0.18}
          />
        </instancedMesh>
      )}

      {/* Stepped Upper Setbacks */}
      {grouped.setbacks.length > 0 && (
        <instancedMesh
          ref={setbacksRef}
          args={[undefined, undefined, grouped.setbacks.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            map={textures?.artdeco ?? null}
            color="#94a3b8"
            roughness={0.7}
            metalness={0.15}
          />
        </instancedMesh>
      )}

      {/* Roof Cornices */}
      <instancedMesh
        ref={cornicesRef}
        args={[undefined, undefined, buildings.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.85} />
      </instancedMesh>

      {/* Iconic NYC Wooden Water Towers */}
      {grouped.waterTowers.length > 0 && (
        <instancedMesh
          ref={waterTanksRef}
          args={[undefined, undefined, grouped.waterTowers.length]}
          frustumCulled={false}
        >
          <cylinderGeometry args={[0.75, 0.75, 1.4, 10]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </instancedMesh>
      )}

      {/* Storefront Awnings */}
      <instancedMesh
        ref={awningsRef}
        args={[undefined, undefined, buildings.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.85} />
      </instancedMesh>

      {/* Sidewalk Trees */}
      <instancedMesh
        ref={treeTrunksRef}
        args={[undefined, undefined, trees.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.4, 0.6, 1, 7]} />
        <meshStandardMaterial color="#4a3525" roughness={0.95} />
      </instancedMesh>
      <instancedMesh
        ref={treeCrownsRef}
        args={[undefined, undefined, trees.length]}
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#2d5a36" roughness={0.88} />
      </instancedMesh>

      {/* NYC Streetlamps */}
      <instancedMesh
        ref={lampPostsRef}
        args={[undefined, undefined, lamps.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.5, 0.8, 1, 8]} />
        <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.4} />
      </instancedMesh>
      <instancedMesh
        ref={lampArmsRef}
        args={[undefined, undefined, lamps.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.4} />
      </instancedMesh>
      <instancedMesh
        ref={lampBulbsRef}
        args={[undefined, undefined, lamps.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#fef3c7" toneMapped={false} />
      </instancedMesh>

      {/* Distant NYC Skyline Towers */}
      <group position={[endFrame.x - 16, 0, endFrame.z - 46]}>
        {/* Empire-State-Style Stepped Tower */}
        <mesh position={[0, 24, 0]}>
          <boxGeometry args={[12, 48, 12]} />
          <meshStandardMaterial
            map={textures?.artdeco ?? null}
            color="#a8a29e"
            roughness={0.75}
          />
        </mesh>
        <mesh position={[0, 53, 0]}>
          <boxGeometry args={[7, 12, 7]} />
          <meshStandardMaterial color="#b5aa99" roughness={0.7} />
        </mesh>
        <mesh position={[0, 65, 0]}>
          <cylinderGeometry args={[0.35, 1.5, 15, 10]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#fb923c"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Neighboring Glass Skyscraper */}
        <mesh position={[22, 21, -8]}>
          <boxGeometry args={[11, 42, 11]} />
          <meshStandardMaterial
            map={textures?.glass ?? null}
            roughness={0.25}
            metalness={0.5}
          />
        </mesh>
        {/* Left Brick/Stone Tower */}
        <mesh position={[-20, 18, -6]}>
          <boxGeometry args={[10, 36, 10]} />
          <meshStandardMaterial
            map={textures?.brick ?? null}
            roughness={0.85}
          />
        </mesh>
      </group>
    </group>
  );
}
