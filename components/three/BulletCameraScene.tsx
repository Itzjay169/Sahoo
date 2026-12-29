"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface BulletCameraSceneProps {
  isNight: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const IR_LED_COUNT = 12;
const IR_RING_RADIUS = 0.27;
const POWER_ON_DURATION_S = 1.4;

// Builds the bullet CCTV camera solely from Three.js primitives (mount plate, swivel arm,
// cylindrical body, open-top sunshade hood, bezel, glass lens, IR LED ring, and layered FOV cone)
// so it stays fast on mid-range Android GPUs with zero external GLTF download overhead.
export function BulletCameraScene({ isNight, pointerRef }: BulletCameraSceneProps) {
  const headRef = useRef<THREE.Group>(null);
  const coneMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerConeMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const elapsedRef = useRef(0);

  const irOffsets = useMemo(() => {
    return Array.from({ length: IR_LED_COUNT }, (_, idx) => {
      const angle = (idx / IR_LED_COUNT) * Math.PI * 2;
      return {
        x: Math.cos(angle) * IR_RING_RADIUS,
        y: Math.sin(angle) * IR_RING_RADIUS,
      };
    });
  }, []);

  const outerConeGeometry = useMemo(() => {
    const geom = new THREE.ConeGeometry(0.95, 2.3, 36, 1, true);
    geom.translate(0, -1.15, 0);
    geom.rotateX(Math.PI / 2);
    return geom;
  }, []);

  const innerConeGeometry = useMemo(() => {
    const geom = new THREE.ConeGeometry(0.46, 1.9, 28, 1, true);
    geom.translate(0, -0.95, 0);
    geom.rotateX(Math.PI / 2);
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      outerConeGeometry.dispose();
      innerConeGeometry.dispose();
    };
  }, [outerConeGeometry, innerConeGeometry]);

  // Smoothly tracks pointer input after a brief power-on gimbal sweep on first load.
  useFrame((state, delta) => {
    const head = headRef.current;
    if (!head) return;

    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    let targetYaw = pointerRef.current.x * 0.36;
    let targetPitch = -pointerRef.current.y * 0.22;

    if (t < POWER_ON_DURATION_S) {
      const progress = t / POWER_ON_DURATION_S;
      const sweep = Math.sin(progress * Math.PI * 2) * (1 - progress) * 0.32;
      const nod = Math.sin(progress * Math.PI) * (1 - progress) * -0.12;
      targetYaw += sweep;
      targetPitch += nod;
    } else {
      targetYaw += Math.sin(state.clock.elapsedTime * 0.45) * 0.035;
    }

    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetYaw, 0.08);
    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetPitch, 0.08);

    const pulse = Math.sin(state.clock.elapsedTime * 1.4) * 0.012;
    const ramp = t < POWER_ON_DURATION_S ? t / POWER_ON_DURATION_S : 1;

    if (coneMaterialRef.current) {
      const base = isNight ? 0.16 : 0.1;
      coneMaterialRef.current.opacity = Math.max(0, (base + pulse) * ramp);
    }
    if (innerConeMaterialRef.current) {
      const base = isNight ? 0.1 : 0.06;
      innerConeMaterialRef.current.opacity = Math.max(0, base * ramp);
    }
  });

  const shellColor = isNight ? "#d0dae0" : "#f2f6fa";
  const accentBlue = isNight ? "#266db2" : "#0b4b8f";
  const trimColor = isNight ? "#182633" : "#10243a";
  const coneColor = isNight ? "#5ee28e" : "#1070d0";
  const irLedColor = isNight ? "#ff4d57" : "#2f4050";

  return (
    <group position={[-0.18, 0.04, 0]} rotation={[0.04, -0.34, 0]}>
      <ambientLight intensity={isNight ? 0.55 : 0.92} />
      <directionalLight
        position={[3.8, 4.6, 4.8]}
        intensity={isNight ? 1.25 : 1.85}
        color={isNight ? "#d4eee1" : "#ffffff"}
      />
      <directionalLight
        position={[-3.4, -1.2, 2.8]}
        intensity={isNight ? 0.6 : 0.72}
        color={isNight ? "#5ee28e" : "#7cb4ee"}
      />
      <directionalLight
        position={[0, 2.6, -3.5]}
        intensity={isNight ? 0.55 : 0.45}
        color={isNight ? "#63b0ff" : "#dcebff"}
      />

      {/* Wall mount plate and four corner bolts anchored behind the swivel arm */}
      <group position={[-0.58, -0.14, -1.24]} rotation={[0, 0.36, 0]}>
        <mesh>
          <boxGeometry args={[0.88, 1.02, 0.14]} />
          <meshStandardMaterial color={shellColor} metalness={0.3} roughness={0.42} />
        </mesh>
        {[
          [-0.31, 0.36],
          [0.31, 0.36],
          [-0.31, -0.36],
          [0.31, -0.36],
        ].map(([bx, by]) => (
          <mesh key={`${bx}-${by}`} position={[bx, by, 0.085]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.05, 16]} />
            <meshStandardMaterial color="#4b5e71" metalness={0.82} roughness={0.22} />
          </mesh>
        ))}

        {/* Swivel arm extending to the gimbal ball joint */}
        <mesh position={[0.18, 0.04, 0.36]} rotation={[0.12, 0.24, 0]}>
          <boxGeometry args={[0.24, 0.22, 0.72]} />
          <meshStandardMaterial color={trimColor} metalness={0.48} roughness={0.36} />
        </mesh>
        <mesh position={[0.26, 0.12, 0.7]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshStandardMaterial color={accentBlue} metalness={0.42} roughness={0.3} />
        </mesh>
      </group>

      {/* Gimbal head group that tracks pointer input and runs the power-on sweep */}
      <group ref={headRef} position={[0.08, 0.08, -0.18]}>
        {/* Main cylindrical body */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.42, 1.48, 40]} />
          <meshStandardMaterial color={shellColor} metalness={0.26} roughness={0.32} />
        </mesh>

        {/* Logo-blue collar band near the rear housing */}
        <mesh position={[0, 0, -0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.432, 0.432, 0.22, 40]} />
          <meshStandardMaterial color={accentBlue} metalness={0.38} roughness={0.3} />
        </mesh>

        {/* Subtle orange stripe ring near the mid-barrel referencing the logo accent */}
        <mesh position={[0, 0, -0.37]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.422, 0.422, 0.04, 40]} />
          <meshStandardMaterial
            color={isNight ? "#5ee28e" : "#f57000"}
            metalness={0.25}
            roughness={0.3}
          />
        </mesh>

        {/* Rear waterproof cap */}
        <mesh position={[0, 0, -0.76]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.42, 0.12, 32]} />
          <meshStandardMaterial color={trimColor} metalness={0.5} roughness={0.38} />
        </mesh>

        {/* Open-ended top sunshade hood: after rotateX(PI/2), theta=PI sits at +Y (top). */}
        <mesh position={[0, 0.045, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry
            args={[0.455, 0.46, 1.66, 36, 1, true, Math.PI * 0.48, Math.PI * 1.04]}
          />
          <meshStandardMaterial
            color={shellColor}
            metalness={0.22}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Dark front optic bezel framing the IR face */}
        <mesh position={[0, 0, 0.74]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.405, 0.16, 40]} />
          <meshStandardMaterial color={trimColor} metalness={0.58} roughness={0.28} />
        </mesh>

        {/* Matte interior face plate carrying the IR LED ring */}
        <mesh position={[0, 0, 0.822]}>
          <circleGeometry args={[0.355, 40]} />
          <meshStandardMaterial color="#0b121a" roughness={0.78} metalness={0.2} />
        </mesh>

        {/* Concentric metallic lens barrel ring */}
        <mesh position={[0, 0, 0.835]}>
          <torusGeometry args={[0.16, 0.028, 18, 40]} />
          <meshStandardMaterial color="#51687f" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Inner dark optical baffle */}
        <mesh position={[0, 0, 0.826]}>
          <circleGeometry args={[0.145, 32]} />
          <meshStandardMaterial color="#05090e" roughness={0.9} metalness={0.1} />
        </mesh>

        {/* Curved glossy glass lens element with clearcoat specular reflection */}
        <mesh position={[0, 0, 0.818]} scale={[1, 1, 0.45]}>
          <sphereGeometry args={[0.135, 28, 28]} />
          <meshPhysicalMaterial
            color={isNight ? "#123b2a" : "#0b2548"}
            emissive={isNight ? "#1b6a44" : "#0c3568"}
            emissiveIntensity={isNight ? 0.55 : 0.35}
            roughness={0.06}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Small aperture glint inside the glass lens */}
        <mesh position={[-0.038, 0.042, 0.878]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color={isNight ? "#9bffc1" : "#cfe6ff"} transparent opacity={0.72} />
        </mesh>

        {/* Circular ring of 12 infrared LEDs that illuminate in Night Vision mode */}
        {irOffsets.map((led, index) => (
          <mesh key={index} position={[led.x, led.y, 0.83]}>
            <sphereGeometry args={[0.027, 12, 12]} />
            <meshStandardMaterial
              color={irLedColor}
              emissive={isNight ? "#ff2c3c" : "#182430"}
              emissiveIntensity={isNight ? 2.2 : 0.12}
              roughness={0.24}
              toneMapped={!isNight}
            />
          </mesh>
        ))}

        {/* Layered translucent field-of-view beam */}
        <mesh geometry={outerConeGeometry} position={[0, 0, 0.86]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial
            ref={coneMaterialRef}
            color={coneColor}
            transparent
            opacity={isNight ? 0.16 : 0.1}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={isNight ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </mesh>
        <mesh geometry={innerConeGeometry} position={[0, 0, 0.86]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial
            ref={innerConeMaterialRef}
            color={coneColor}
            transparent
            opacity={isNight ? 0.1 : 0.06}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={isNight ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </mesh>
      </group>
    </group>
  );
}
