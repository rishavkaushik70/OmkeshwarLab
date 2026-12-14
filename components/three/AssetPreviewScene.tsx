"use client";

import { Canvas } from "@react-three/fiber";
import { Center, ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { Mesh, type Group } from "three";

function LocalModel({
  url,
  position,
  scale,
  topAligned = false,
}: {
  url: string;
  position: [number, number, number];
  scale: number;
  topAligned?: boolean;
}) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => {
    const instance = scene.clone(true) as Group;
    instance.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    return instance;
  }, [scene]);

  return (
    topAligned ? (
      <Center top position={position}>
        <primitive object={clone} scale={scale} />
      </Center>
    ) : (
      <primitive object={clone} position={position} scale={scale} />
    )
  );
}

function PreviewModels() {
  return (
    <>
      <hemisphereLight args={["#f7ffff", "#82918e", 1.2]} />
      <directionalLight
        position={[-0.65, 1.1, 0.8]}
        intensity={2.25}
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-camera-left={-0.55}
        shadow-camera-right={0.55}
        shadow-camera-top={0.65}
        shadow-camera-bottom={-0.4}
        shadow-camera-near={0.01}
        shadow-camera-far={3}
        shadow-bias={-0.00008}
      />
      <directionalLight position={[0.75, 0.65, -0.6]} intensity={0.9} color="#c4e5e1" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.8} position={[-0.7, 0.8, 0.65]} scale={[1.2, 0.7, 1]} />
        <Lightformer form="rect" intensity={2.1} position={[0.65, 0.55, -0.55]} scale={[0.65, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.3} position={[0, 1.4, 0]} scale={[0.9, 0.35, 1]} />
      </Environment>
      {/* The CC0 microscope is modeled at full scale; the slide rests on its 227 mm stage. */}
      <LocalModel url="/models/microscope.glb" position={[0, 0, 0]} scale={1} />
      <LocalModel url="/models/glass-slide.glb" position={[0, 0.2283, 0]} scale={1} />
      {/* The custom tube is 101 mm tall and stands on the same bench plane. */}
      <LocalModel url="/models/blood-tube.glb" position={[0.19, -0.0005, 0.015]} scale={1} />
      <LocalModel
        url="/models/additional-assets/blood-collection-tubes-rack.glb"
        position={[0.225, 0, -0.178]}
        scale={0.06}
        topAligned
      />
      <ContactShadows position={[0, 0.001, 0]} opacity={0.25} scale={0.9} blur={0.45} far={0.22} resolution={512} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[2, 2]} />
        <meshStandardMaterial color="#e6eeeb" roughness={0.76} metalness={0.02} />
      </mesh>
    </>
  );
}

export default function AssetPreviewScene() {
  return (
    <Canvas
      shadows="basic"
      dpr={[1, 1.5]}
      camera={{ position: [0.6, 0.55, 0.82], fov: 35, near: 0.01, far: 20 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#eef4f1"]} />
      <Suspense fallback={null}>
        <PreviewModels />
        <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={0.48} maxDistance={2.8} target={[0.085, 0.2, -0.01]} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload("/models/microscope.glb");
useGLTF.preload("/models/blood-tube.glb");
useGLTF.preload("/models/glass-slide.glb");
useGLTF.preload("/models/additional-assets/blood-collection-tubes-rack.glb");
