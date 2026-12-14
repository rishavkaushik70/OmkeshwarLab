"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

type LabStoryCanvasProps = {
  progress: MotionValue<number>;
  dark: boolean;
};

const smooth = (from: number, to: number, value: number) => {
  const t = THREE.MathUtils.clamp((value - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};

function SpecimenTube() {
  const tubeProfile = useMemo(() => [
    new THREE.Vector2(0.02, -1.13),
    new THREE.Vector2(0.16, -1.12),
    new THREE.Vector2(0.25, -1.03),
    new THREE.Vector2(0.27, -0.9),
    new THREE.Vector2(0.27, 0.65),
    new THREE.Vector2(0.3, 0.69),
    new THREE.Vector2(0.3, 0.74),
    new THREE.Vector2(0.24, 0.74),
    new THREE.Vector2(0.23, -0.88),
    new THREE.Vector2(0.17, -0.98),
    new THREE.Vector2(0.02, -0.98),
  ], []);

  return (
    <group>
      <mesh>
        <latheGeometry args={[tubeProfile, 40]} />
        <meshPhysicalMaterial color="#d7f1ed" transparent opacity={0.32} transmission={0.58} roughness={0.12} thickness={0.45} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.225, 0.235, 0.94, 32, 1]} />
        <meshPhysicalMaterial color="#a43d4d" roughness={0.24} metalness={0.03} />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[0.22, 0.035, 0.22]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#bd6671" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.3, 32]} />
        <meshStandardMaterial color="#244c5d" roughness={0.35} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.31, 0.31, 0.055, 32]} />
        <meshStandardMaterial color="#6a9995" roughness={0.3} metalness={0.12} />
      </mesh>
      <mesh position={[0.13, -0.2, 0.25]}>
        <boxGeometry args={[0.018, 0.34, 0.012]} />
        <meshBasicMaterial color="#8fc1b6" />
      </mesh>
    </group>
  );
}

function SampleSlide() {
  const slide = useRef<THREE.Group>(null);
  return (
    <group ref={slide} position={[0.48, -1.03, 0.25]} rotation={[0.02, -0.08, 0.04]}>
      <mesh>
        <boxGeometry args={[1.45, 0.07, 0.58]} />
        <meshPhysicalMaterial color="#d9eeeb" transparent opacity={0.73} transmission={0.25} roughness={0.16} />
      </mesh>
      <mesh position={[0.05, 0.045, 0]}>
        <boxGeometry args={[0.36, 0.018, 0.2]} />
        <meshStandardMaterial color="#9b4b58" roughness={0.32} />
      </mesh>
      <mesh position={[0.06, 0.063, 0]} scale={[0.17, 0.025, 0.085]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#c2747b" roughness={0.28} />
      </mesh>
      <mesh position={[-0.49, 0.04, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.055, 0.009, 8, 24]} />
        <meshStandardMaterial color="#78a7a1" metalness={0.2} roughness={0.25} />
      </mesh>
    </group>
  );
}

function MicroscopeModel() {
  const armPath = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.45, -0.75, -0.16),
      new THREE.Vector3(0.46, -0.3, -0.16),
      new THREE.Vector3(0.42, 0.25, -0.16),
      new THREE.Vector3(0.22, 0.67, -0.16),
      new THREE.Vector3(-0.1, 0.79, -0.16),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.14, 12, false);
  }, []);

  return (
    <group position={[0, -0.1, -0.42]} scale={0.94}>
      <mesh position={[0, -0.98, 0]}>
        <boxGeometry args={[1.68, 0.22, 0.86]} />
        <meshStandardMaterial color="#173c50" metalness={0.54} roughness={0.28} />
      </mesh>
      <mesh position={[-0.53, -0.91, 0.01]} rotation={[0, 0, -0.28]}>
        <boxGeometry args={[0.72, 0.16, 0.84]} />
        <meshStandardMaterial color="#285c69" metalness={0.4} roughness={0.3} />
      </mesh>
      <mesh geometry={armPath}>
        <meshStandardMaterial color="#246f6a" metalness={0.46} roughness={0.25} />
      </mesh>
      <mesh position={[-0.4, 1.04, -0.16]} rotation={[0, 0, 0.42]}>
        <cylinderGeometry args={[0.15, 0.18, 0.76, 32]} />
        <meshStandardMaterial color="#183d50" metalness={0.56} roughness={0.22} />
      </mesh>
      <mesh position={[-0.56, 1.38, -0.16]} rotation={[0, 0, 0.42]}>
        <cylinderGeometry args={[0.2, 0.18, 0.12, 32]} />
        <meshStandardMaterial color="#6e9f96" metalness={0.3} roughness={0.24} />
      </mesh>
      <mesh position={[0.17, 0.22, 0.02]} rotation={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.29, 0.34, 0.2, 32]} />
        <meshStandardMaterial color="#92bcb3" metalness={0.38} roughness={0.22} />
      </mesh>
      <mesh position={[0.17, -0.13, 0.02]}>
        <cylinderGeometry args={[0.08, 0.11, 0.58, 24]} />
        <meshStandardMaterial color="#294a5a" metalness={0.6} roughness={0.22} />
      </mesh>
      <mesh position={[0.17, -0.46, 0.02]}>
        <cylinderGeometry args={[0.07, 0.045, 0.18, 24]} />
        <meshStandardMaterial color="#79aaa2" metalness={0.45} roughness={0.2} />
      </mesh>
      <mesh position={[0.05, -0.23, 0.06]}>
        <cylinderGeometry args={[0.06, 0.04, 0.31, 24]} />
        <meshStandardMaterial color="#aac6c0" metalness={0.42} roughness={0.2} />
      </mesh>
      <mesh position={[-0.11, -0.47, 0.03]} rotation={[0, 0, 0.18]}>
        <cylinderGeometry args={[0.075, 0.05, 0.2, 24]} />
        <meshStandardMaterial color="#79aaa2" metalness={0.4} roughness={0.22} />
      </mesh>
      <mesh position={[0.12, -0.7, 0.18]}>
        <boxGeometry args={[1.05, 0.11, 0.72]} />
        <meshStandardMaterial color="#628f88" metalness={0.34} roughness={0.28} />
      </mesh>
      <mesh position={[0.7, -0.28, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.27, 0.27, 0.14, 32]} />
        <meshStandardMaterial color="#6f9d95" metalness={0.38} roughness={0.25} />
      </mesh>
      <mesh position={[0.7, -0.28, -0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.11, 24]} />
        <meshStandardMaterial color="#193c4d" metalness={0.5} roughness={0.26} />
      </mesh>
      <mesh position={[0.4, -0.8, 0.27]}>
        <boxGeometry args={[0.55, 0.035, 0.025]} />
        <meshBasicMaterial color="#f0f0dc" />
      </mesh>
    </group>
  );
}

function CellField({ dark }: { dark: boolean }) {
  const geometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.015, 0.15),
      new THREE.Vector2(0.2, 0.12),
      new THREE.Vector2(0.4, 0.055),
      new THREE.Vector2(0.68, 0.105),
      new THREE.Vector2(0.78, 0.17),
      new THREE.Vector2(0.68, 0.215),
      new THREE.Vector2(0.4, 0.15),
      new THREE.Vector2(0.2, 0.09),
      new THREE.Vector2(0.015, 0.085),
    ];
    return new THREE.LatheGeometry(profile, 40).rotateX(Math.PI / 2);
  }, []);

  const positions = useMemo(() => [
    [-0.65, 0.24, 1.0, 0.76],
    [0.48, 0.76, 0.1, 0.57],
    [0.88, -0.54, -0.2, 0.72],
    [-1.0, -0.63, -0.15, 0.62],
    [0.0, -0.95, 0.9, 0.43],
    [-0.26, 1.1, -0.5, 0.4],
  ] as const, []);

  return (
    <group>
      {positions.map(([x, y, z, size], index) => (
        <mesh key={index} geometry={geometry} position={[x, y, z]} rotation={[0, 0, index % 2 ? -0.22 : 0.18]} scale={size} dispose={null}>
          <meshStandardMaterial
            color={dark ? (index % 2 ? "#b65463" : "#813946") : (index % 2 ? "#be6570" : "#a54150")}
            roughness={0.42}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}

function Droplet({ progress }: { progress: MotionValue<number> }) {
  const drop = useRef<THREE.Group>(null);
  const visible = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const p = progress.get();
    const travel = smooth(0.39, 0.51, p);
    if (!drop.current || !visible.current) return;
    drop.current.position.set(-0.15 + travel * 0.75, 0.75 - travel * 1.45, 0.27 + travel * 0.03);
    const inPhase = p >= 0.37 && p <= 0.54;
    const appear = Math.min(smooth(0.37, 0.4, p), 1 - smooth(0.5, 0.54, p));
    visible.current.scale.setScalar(Math.max(0.001, appear) * (inPhase ? 1 : 0.001));
  });
  return (
    <group ref={drop}>
      <mesh ref={visible}>
        <sphereGeometry args={[0.12, 24, 20]} />
        <meshPhysicalMaterial color="#a43d4d" roughness={0.18} clearcoat={0.8} />
      </mesh>
    </group>
  );
}

function ScrollInvalidator({ progress }: { progress: MotionValue<number> }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => progress.on("change", () => invalidate()), [invalidate, progress]);

  return null;
}

function StoryScene({ progress, dark }: LabStoryCanvasProps) {
  const tube = useRef<THREE.Group>(null);
  const slide = useRef<THREE.Group>(null);
  const microscope = useRef<THREE.Group>(null);
  const cells = useRef<THREE.Group>(null);
  const sceneBackground = dark ? "#1d2d33" : "#efede7";

  useFrame(({ camera, invalidate }, delta) => {
    const p = progress.get();
    const transfer = smooth(0.2, 0.44, p);
    const microscopeIn = smooth(0.43, 0.64, p);
    const macro = smooth(0.73, 0.92, p);

    if (tube.current) {
      tube.current.position.x = THREE.MathUtils.lerp(-1.35, -0.72, transfer);
      tube.current.position.y = THREE.MathUtils.lerp(0.1, 0.38, transfer);
      tube.current.rotation.z = THREE.MathUtils.lerp(0, -1.08, transfer);
      tube.current.scale.setScalar(THREE.MathUtils.lerp(1, 0.88, microscopeIn));
    }
    if (slide.current) {
      slide.current.position.x = THREE.MathUtils.lerp(0.72, 0.45, transfer);
      slide.current.scale.setScalar(THREE.MathUtils.lerp(0.68, 1, transfer));
    }
    if (microscope.current) {
      const scale = THREE.MathUtils.lerp(0.001, 0.92, microscopeIn);
      microscope.current.scale.setScalar(scale);
      microscope.current.position.x = THREE.MathUtils.lerp(1.2, 0.86, microscopeIn);
      microscope.current.position.z = THREE.MathUtils.lerp(-0.55, -0.22, microscopeIn);
    }
    if (cells.current) {
      const scale = THREE.MathUtils.lerp(0.001, 1, macro);
      cells.current.scale.setScalar(scale);
      cells.current.position.z = THREE.MathUtils.lerp(-1.2, 0.2, macro);
    }

    const cameraX = THREE.MathUtils.lerp(-0.12, 0.12, smooth(0.3, 0.65, p));
    const cameraZ = THREE.MathUtils.lerp(7.1, 4.45, macro);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraX, 1.35, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.05, 1.35, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraZ, 1.35, delta);
    camera.lookAt(0.05, -0.05, 0);
    if (Math.abs(camera.position.x - cameraX) > 0.002 || Math.abs(camera.position.y - 0.05) > 0.002 || Math.abs(camera.position.z - cameraZ) > 0.002) {
      invalidate();
    }
  });

  return (
    <>
      <color attach="background" args={[sceneBackground]} />
      <ScrollInvalidator progress={progress} />
      <ambientLight intensity={dark ? 1.15 : 1.4} />
      <directionalLight position={[-3, 4, 5]} intensity={dark ? 2.5 : 2.1} color="#fff5e7" />
      <directionalLight position={[3, 2, -3]} intensity={dark ? 2.1 : 1.3} color="#80c6b8" />
      <pointLight position={[0, -1, 3]} intensity={dark ? 28 : 14} color="#dfaa91" distance={8} />
      <Environment resolution={64} frames={1} environmentIntensity={0.45}>
        <Lightformer form="rect" intensity={2.1} color="#fff6e8" position={[-3, 2, 3]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#87c4b8" position={[3, 1, -2]} scale={[3, 3, 1]} />
      </Environment>
      <group ref={tube} position={[-1.35, 0.1, 0.15]}><SpecimenTube /></group>
      <group ref={slide}><SampleSlide /></group>
      <group ref={microscope}><MicroscopeModel /></group>
      <group ref={cells}><CellField dark={dark} /></group>
      <Droplet progress={progress} />
    </>
  );
}

export default function LabStoryCanvas({ progress, dark }: LabStoryCanvasProps) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 7.1], fov: 38, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
        fallback={<div className="absolute inset-0 grid place-items-center bg-[var(--surface-muted)]"><div className="flex size-48 items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent)]"><MicroscopeFallbackIcon /></div></div>}
        aria-hidden="true"
      >
        <StoryScene progress={progress} dark={dark} />
      </Canvas>
    </div>
  );
}

function MicroscopeFallbackIcon() {
  return (
    <svg viewBox="0 0 48 48" width="74" height="74" fill="none" aria-hidden="true">
      <path d="m20 7 8 5-8 12-8-5L20 7Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="m24 17 8 5-6 9m-12-7 8 5m-2-1c-7 0-11 5-11 10h25c0-6-4-10-10-10m-3 0v-5m10 1 5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

