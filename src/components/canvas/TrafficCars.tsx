"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ROAD_CURVE } from "@/lib/cityPath";

interface CarSpec {
  offsetT: number;
  speed: number;
  lane: 1 | -1;
  color: string;
  isTaxi: boolean;
}

const CAR_COLORS = [
  "#f59e0b", // NYC Yellow Cab
  "#f59e0b",
  "#eab308",
  "#1e293b", // Black Town Car
  "#dc2626", // Crimson Sedan
  "#2563eb", // Deep Blue
  "#cbd5e1", // Silver
];

const dummy = new THREE.Object3D();
const tmpPos = new THREE.Vector3();
const tmpTan = new THREE.Vector3();
const tmpRight = new THREE.Vector3();

export function TrafficCars() {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const cabinRef = useRef<THREE.InstancedMesh>(null);
  const wheelsRef = useRef<THREE.InstancedMesh>(null);
  const headLightRef = useRef<THREE.InstancedMesh>(null);
  const tailLightRef = useRef<THREE.InstancedMesh>(null);

  const cars = useMemo<CarSpec[]>(() => {
    const list: CarSpec[] = [];
    for (let i = 0; i < 14; i++) {
      const lane: 1 | -1 = i % 2 === 0 ? 1 : -1;
      const color = CAR_COLORS[i % CAR_COLORS.length];
      list.push({
        offsetT: (i / 14 + (i % 3) * 0.03) % 1,
        speed: 0.02 + (i % 4) * 0.0045,
        lane,
        color,
        isTaxi: i % CAR_COLORS.length < 3,
      });
    }
    return list;
  }, []);

  useEffect(() => {
    const color = new THREE.Color();
    if (bodyRef.current) {
      cars.forEach((c, i) => {
        bodyRef.current!.setColorAt(i, color.set(c.color));
      });
      if (bodyRef.current.instanceColor) {
        bodyRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [cars]);

  useFrame((state) => {
    if (
      !bodyRef.current ||
      !cabinRef.current ||
      !wheelsRef.current ||
      !headLightRef.current ||
      !tailLightRef.current
    ) {
      return;
    }

    const elapsed = state.clock.elapsedTime;

    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      const rawT =
        car.lane === 1
          ? (car.offsetT + elapsed * car.speed) % 1
          : (1 + car.offsetT - ((elapsed * car.speed) % 1)) % 1;

      ROAD_CURVE.getPointAt(rawT, tmpPos);
      ROAD_CURVE.getTangentAt(rawT, tmpTan).normalize();
      tmpRight.set(-tmpTan.z, 0, tmpTan.x).normalize();

      tmpPos.addScaledVector(tmpRight, car.lane * 2.25);

      const yaw =
        car.lane === 1
          ? Math.atan2(tmpTan.x, tmpTan.z)
          : Math.atan2(-tmpTan.x, -tmpTan.z);

      const fwdX = Math.sin(yaw);
      const fwdZ = Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      // Car lower chassis
      dummy.position.set(tmpPos.x, 0.44, tmpPos.z);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(1.58, 0.5, 3.45);
      dummy.updateMatrix();
      bodyRef.current.setMatrixAt(i, dummy.matrix);

      // Tinted glass & roof cabin
      dummy.position.set(tmpPos.x - fwdX * 0.12, 0.88, tmpPos.z - fwdZ * 0.12);
      dummy.scale.set(1.3, 0.44, 1.8);
      dummy.updateMatrix();
      cabinRef.current.setMatrixAt(i, dummy.matrix);

      // 4 Wheels per car
      const wheelOffsets = [
        [0.78, 1.05],
        [-0.78, 1.05],
        [0.78, -1.05],
        [-0.78, -1.05],
      ];
      wheelOffsets.forEach(([wx, wz], wIdx) => {
        dummy.position.set(
          tmpPos.x + rightX * wx + fwdX * wz,
          0.26,
          tmpPos.z + rightZ * wx + fwdZ * wz
        );
        dummy.rotation.set(0, yaw, Math.PI * 0.5);
        dummy.scale.set(0.52, 0.22, 0.52);
        dummy.updateMatrix();
        wheelsRef.current!.setMatrixAt(i * 4 + wIdx, dummy.matrix);
      });

      // Headlights
      dummy.rotation.set(0, yaw, 0);
      dummy.position.set(
        tmpPos.x + fwdX * 1.73,
        0.46,
        tmpPos.z + fwdZ * 1.73
      );
      dummy.scale.set(1.24, 0.14, 0.06);
      dummy.updateMatrix();
      headLightRef.current.setMatrixAt(i, dummy.matrix);

      // Taillights
      dummy.position.set(
        tmpPos.x - fwdX * 1.73,
        0.48,
        tmpPos.z - fwdZ * 1.73
      );
      dummy.scale.set(1.24, 0.14, 0.06);
      dummy.updateMatrix();
      tailLightRef.current.setMatrixAt(i, dummy.matrix);
    }

    bodyRef.current.instanceMatrix.needsUpdate = true;
    cabinRef.current.instanceMatrix.needsUpdate = true;
    wheelsRef.current.instanceMatrix.needsUpdate = true;
    headLightRef.current.instanceMatrix.needsUpdate = true;
    tailLightRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh
        ref={bodyRef}
        args={[undefined, undefined, cars.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.28} metalness={0.55} />
      </instancedMesh>

      <instancedMesh
        ref={cabinRef}
        args={[undefined, undefined, cars.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f172a" roughness={0.15} metalness={0.75} />
      </instancedMesh>

      <instancedMesh
        ref={wheelsRef}
        args={[undefined, undefined, cars.length * 4]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.5, 0.5, 1, 10]} />
        <meshStandardMaterial color="#18181b" roughness={0.9} />
      </instancedMesh>

      <instancedMesh
        ref={headLightRef}
        args={[undefined, undefined, cars.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#fef08a" toneMapped={false} />
      </instancedMesh>

      <instancedMesh
        ref={tailLightRef}
        args={[undefined, undefined, cars.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ef4444" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
