"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface BulletCameraSceneProps {
  isNight: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const IR_LED_COUNT = 16;
const IR_RING_RADIUS = 0.275;
const POWER_ON_DURATION_S = 1.45;

// Generates a lightweight procedural brushed-aluminum texture so the camera body and sunshade
// catch authentic metallic highlights without downloading external image files.
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#e6ebf1";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 1) {
      const shade = 220 + ((y * 17) % 24) - 8;
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
      ctx.fillRect(0, y, 256, 1);
    }
    ctx.fillStyle = "rgba(18, 36, 58, 0.05)";
    for (let i = 0; i < 120; i += 1) {
      const x = (i * 53) % 256;
      const y = (i * 97) % 256;
      ctx.fillRect(x, y, 42, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Builds a studio-lit bullet CCTV camera from Three.js primitives with procedural brushed
// metal texture, offline Lightformer softboxes, cooling fins, cable gland, multi-ring sapphire
// lens, and 16-LED infrared array that activates in Night Vision mode.
export function BulletCameraScene({ isNight, pointerRef }: BulletCameraSceneProps) {
  const headRef = useRef<THREE.Group>(null);
  const coneMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerConeMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const elapsedRef = useRef(0);

  const metalTexture = useMemo(() => createBrushedMetalTexture(), []);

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
    const geom = new THREE.ConeGeometry(0.95, 2.35, 40, 1, true);
    geom.translate(0, -1.175, 0);
    geom.rotateX(Math.PI / 2);
    return geom;
  }, []);

  const innerConeGeometry = useMemo(() => {
    const geom = new THREE.ConeGeometry(0.45, 1.9, 32, 1, true);
    geom.translate(0, -0.95, 0);
    geom.rotateX(Math.PI / 2);
    return geom;
  }, []);

  const cableGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -0.34, -0.64),
      new THREE.Vector3(-0.08, -0.62, -0.82),
      new THREE.Vector3(-0.28, -0.66, -1.04),
      new THREE.Vector3(-0.46, -0.45, -1.2),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.032, 10, false);
  }, []);

  useEffect(() => {
    return () => {
      metalTexture.dispose();
      outerConeGeometry.dispose();
      innerConeGeometry.dispose();
      cableGeometry.dispose();
    };
  }, [metalTexture, outerConeGeometry, innerConeGeometry, cableGeometry]);

  // Smoothly tracks pointer/touch input after a brief power-on gimbal sweep on first load.
  useFrame((state, delta) => {
    const head = headRef.current;
    if (!head) return;

    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    let targetYaw = pointerRef.current.x * 0.38;
    let targetPitch = -pointerRef.current.y * 0.24;

    if (t < POWER_ON_DURATION_S) {
      const progress = t / POWER_ON_DURATION_S;
      const sweep = Math.sin(progress * Math.PI * 2) * (1 - progress) * 0.34;
      const nod = Math.sin(progress * Math.PI) * (1 - progress) * -0.14;
      targetYaw += sweep;
      targetPitch += nod;
    } else {
      targetYaw += Math.sin(state.clock.elapsedTime * 0.45) * 0.035;
    }

    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetYaw, 0.08);
    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetPitch, 0.08);

    const pulse = Math.sin(state.clock.elapsedTime * 1.45) * 0.012;
    const ramp = t < POWER_ON_DURATION_S ? t / POWER_ON_DURATION_S : 1;

    if (coneMaterialRef.current) {
      const base = isNight ? 0.18 : 0.11;
      coneMaterialRef.current.opacity = Math.max(0, (base + pulse) * ramp);
    }
    if (innerConeMaterialRef.current) {
      const base = isNight ? 0.12 : 0.07;
      innerConeMaterialRef.current.opacity = Math.max(0, base * ramp);
    }
  });

  const shellColor = isNight ? "#c8d8d8" : "#f4f7fb";
  const accentBlue = isNight ? "#1e6ec0" : "#0b5fc7";
  const trimColor = isNight ? "#101e29" : "#0d2238";
  const coneColor = isNight ? "#5ee28e" : "#44a4ff";
  const irLedColor = isNight ? "#ff4757" : "#253445";

  return (
    <group position={[-0.14, 0.08, 0]} rotation={[0.05, -0.34, 0]}>
      {/* Offline studio environment softboxes for realistic glass and brushed metal reflections */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          scale={[6, 3, 1]}
          position={[0, 4, 4]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color={isNight ? "#5ee28e" : "#6bb6ff"}
          scale={5}
          position={[-4, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color={isNight ? "#ff9436" : "#ff9b42"}
          scale={[4, 2, 1]}
          position={[4, -2, 2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      <ambientLight intensity={isNight ? 0.42 : 0.65} />
      <directionalLight
        position={[4, 5, 4.5]}
        intensity={isNight ? 1.3 : 2.1}
        color={isNight ? "#c7f2dd" : "#fff9f0"}
      />
      <directionalLight
        position={[-3.6, -1.2, 2.5]}
        intensity={isNight ? 0.72 : 0.85}
        color={isNight ? "#5ee28e" : "#5cb0ff"}
      />

      {/* Wall mount plate, chamfered flange, stainless bolts, swivel arm, and cable pigtail */}
      <group position={[-0.58, -0.14, -1.26]} rotation={[0, 0.36, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 1.08, 0.14]} />
          <meshStandardMaterial
            map={metalTexture}
            color={shellColor}
            metalness={0.42}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0, 0.08]}>
          <boxGeometry args={[0.74, 0.9, 0.06]} />
          <meshStandardMaterial color={trimColor} metalness={0.6} roughness={0.32} />
        </mesh>
        {[
          [-0.35, 0.4],
          [0.35, 0.4],
          [-0.35, -0.4],
          [0.35, -0.4],
        ].map(([bx, by]) => (
          <mesh key={`${bx}-${by}`} position={[bx, by, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.044, 0.044, 0.055, 16]} />
            <meshStandardMaterial color="#8fa5bd" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}

        {/* Swivel arm with ball joint */}
        <mesh position={[0.18, 0.04, 0.36]} rotation={[0.12, 0.24, 0]}>
          <boxGeometry args={[0.24, 0.22, 0.74]} />
          <meshStandardMaterial color={trimColor} metalness={0.62} roughness={0.28} />
        </mesh>
        <mesh position={[0.25, 0.12, 0.7]}>
          <sphereGeometry args={[0.195, 28, 28]} />
          <meshStandardMaterial color={accentBlue} metalness={0.55} roughness={0.22} />
        </mesh>
      </group>

      {/* Rear braided power/Ethernet pigtail curve */}
      <mesh geometry={cableGeometry}>
        <meshStandardMaterial color="#0b131d" roughness={0.68} metalness={0.25} />
      </mesh>

      {/* Gimbal camera head group */}
      <group ref={headRef} position={[0.08, 0.08, -0.18]}>
        {/* Main brushed-aluminum cylindrical body */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.42, 1.5, 48]} />
          <meshStandardMaterial
            map={metalTexture}
            color={shellColor}
            metalness={0.38}
            roughness={0.28}
          />
        </mesh>

        {/* Subtle anodized cooling fin ribs */}
        {[-0.22, -0.06, 0.1].map((zPos) => (
          <mesh key={zPos} position={[0, 0, zPos]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.418, 0.418, 0.032, 48]} />
            <meshStandardMaterial color="#c9d6e5" metalness={0.62} roughness={0.26} />
          </mesh>
        ))}

        {/* Sahoo royal-blue anodized collar band */}
        <mesh position={[0, 0, -0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.435, 0.435, 0.22, 48]} />
          <meshStandardMaterial color={accentBlue} metalness={0.58} roughness={0.22} />
        </mesh>

        {/* Signature Sahoo orange precision stripe */}
        <mesh position={[0, 0, -0.37]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.426, 0.426, 0.045, 48]} />
          <meshStandardMaterial
            color={isNight ? "#5ee28e" : "#ff7e1a"}
            emissive={isNight ? "#1a5c38" : "#662800"}
            emissiveIntensity={0.25}
            metalness={0.32}
            roughness={0.24}
          />
        </mesh>

        {/* Rear waterproof cap and cable gland */}
        <mesh position={[0, 0, -0.77]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.42, 0.12, 36]} />
          <meshStandardMaterial color={trimColor} metalness={0.68} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.22, -0.68]}>
          <cylinderGeometry args={[0.055, 0.068, 0.16, 16]} />
          <meshStandardMaterial color="#1a2838" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Open-ended top weatherproof sunshade hood */}
        <mesh position={[0, 0.045, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry
            args={[0.46, 0.465, 1.72, 44, 1, true, Math.PI * 0.48, Math.PI * 1.04]}
          />
          <meshStandardMaterial
            map={metalTexture}
            color={shellColor}
            metalness={0.35}
            roughness={0.26}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Dark front optic bezel */}
        <mesh position={[0, 0, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.382, 0.408, 0.16, 48]} />
          <meshStandardMaterial color={trimColor} metalness={0.72} roughness={0.2} />
        </mesh>

        {/* Matte black interior PCB ring holding the IR array */}
        <mesh position={[0, 0, 0.832]}>
          <circleGeometry args={[0.358, 48]} />
          <meshStandardMaterial color="#090f16" roughness={0.82} metalness={0.18} />
        </mesh>

        {/* Outer metallic optical retainer ring */}
        <mesh position={[0, 0, 0.844]}>
          <torusGeometry args={[0.166, 0.028, 20, 48]} />
          <meshStandardMaterial color="#7089a3" metalness={0.92} roughness={0.16} />
        </mesh>

        {/* Inner dark optical baffle */}
        <mesh position={[0, 0, 0.836]}>
          <circleGeometry args={[0.148, 36]} />
          <meshStandardMaterial color="#04080c" roughness={0.92} metalness={0.1} />
        </mesh>

        {/* Multi-coated curved glass lens element catching real environment reflections */}
        <mesh position={[0, 0, 0.826]} scale={[1, 1, 0.48]}>
          <sphereGeometry args={[0.138, 36, 36]} />
          <meshPhysicalMaterial
            color={isNight ? "#0d3826" : "#072042"}
            emissive={isNight ? "#1a7a4d" : "#0f4280"}
            emissiveIntensity={isNight ? 0.65 : 0.4}
            roughness={0.04}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.02}
            reflectivity={1}
            ior={1.52}
          />
        </mesh>

        {/* Crisp optical aperture glint inside lens */}
        <mesh position={[-0.042, 0.046, 0.892]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color={isNight ? "#b3ffd0" : "#dceeff"} transparent opacity={0.82} />
        </mesh>

        {/* Circular ring of 16 infrared LEDs that illuminate in Night Vision mode */}
        {irOffsets.map((led, index) => (
          <mesh key={index} position={[led.x, led.y, 0.839]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial
              color={irLedColor}
              emissive={isNight ? "#ff2e3f" : "#182430"}
              emissiveIntensity={isNight ? 2.4 : 0.14}
              roughness={0.2}
              toneMapped={!isNight}
            />
          </mesh>
        ))}

        {/* Layered translucent field-of-view beam */}
        <mesh geometry={outerConeGeometry} position={[0, 0, 0.87]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial
            ref={coneMaterialRef}
            color={coneColor}
            transparent
            opacity={isNight ? 0.18 : 0.11}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh geometry={innerConeGeometry} position={[0, 0, 0.87]} rotation={[0, Math.PI, 0]}>
          <meshBasicMaterial
            ref={innerConeMaterialRef}
            color={coneColor}
            transparent
            opacity={isNight ? 0.12 : 0.07}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  );
}
