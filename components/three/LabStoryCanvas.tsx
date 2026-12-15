"use client";

import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import type { MutableRefObject } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  Material,
  MeshPhysicalMaterial,
  Object3D,
  PerspectiveCamera,
  Vector2,
  Vector3,
} from "three";
import type { GLTF } from "three-stdlib";

const BASE_Y = -0.16;
const TUBE_CENTER_Y = 0.05075;
const STAGE_CENTER_Y = BASE_Y + 0.2283;
const TUBE_URL = "/models/blood-tube.glb";
const SLIDE_URL = "/models/glass-slide.glb";
const MICROSCOPE_URL = "/models/microscope.glb";
const RACK_URL = "/models/additional-assets/blood-collection-tubes-rack.glb";

type ProgressRef = MutableRefObject<number>;
type InvalidateRef = MutableRefObject<(() => void) | null>;

interface LabStoryCanvasProps {
  progressRef: ProgressRef;
  invalidateRef: InvalidateRef;
  dark: boolean;
}

interface StoryAssets {
  microscope: Group;
  tube: Group;
  slide: Group;
  rack: Group;
}

interface FadingMaterial {
  material: Material;
  opacity: number;
  transparent: boolean;
  depthWrite: boolean;
}

function clonedScene(gltf: GLTF) {
  const clone = gltf.scene.clone(true);
  clone.traverse((node) => {
    if (node instanceof Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  return clone;
}

function cloneFadingMaterials(root: Group) {
  const fadingMaterials: FadingMaterial[] = [];
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    const source = Array.isArray(node.material) ? node.material : [node.material];
    const clones = source.map((material) => {
      const clone = material.clone();
      const fadingMaterial = {
        material: clone,
        opacity: clone.opacity,
        transparent: clone.transparent,
        depthWrite: clone.depthWrite,
      };
      fadingMaterials.push(fadingMaterial);
      return clone;
    });
    node.material = Array.isArray(node.material) ? clones : clones[0];
  });
  return fadingMaterials;
}

function setFadingMaterialsOpacity(materials: FadingMaterial[], opacity: number) {
  const amount = Math.max(0, Math.min(1, opacity));
  materials.forEach(({ material, opacity: baseOpacity, transparent, depthWrite }) => {
    material.opacity = baseOpacity * amount;
    const nextTransparent = transparent || amount < 0.999;
    if (material.transparent !== nextTransparent) {
      material.transparent = nextTransparent;
      material.needsUpdate = true;
    }
    material.depthWrite = amount < 0.999 ? false : depthWrite;
  });
}

function smooth(from: number, to: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function findPart(root: Object3D | null, names: string[]) {
  if (!root) return null;
  const wanted = new Set(names.map((name) => name.toLowerCase().replace(/[^a-z0-9]/g, "")));
  let result: Object3D | null = null;
  root.traverse((node) => {
    if (!result && wanted.has(node.name.toLowerCase().replace(/[^a-z0-9]/g, ""))) result = node;
  });
  return result as Object3D | null;
}

function SampleStream({ streamRef }: { streamRef: MutableRefObject<Mesh | null> }) {
  const geometry = useMemo(() => {
    const rings = 38;
    const radialSegments = 9;
    const positions = new Float32Array((rings + 1) * radialSegments * 3);
    const indices: number[] = [];
    for (let ring = 0; ring < rings; ring += 1) {
      for (let radial = 0; radial < radialSegments; radial += 1) {
        const a = ring * radialSegments + radial;
        const b = ring * radialSegments + ((radial + 1) % radialSegments);
        const c = (ring + 1) * radialSegments + radial;
        const d = (ring + 1) * radialSegments + ((radial + 1) % radialSegments);
        indices.push(a, c, b, b, c, d);
      }
    }
    const buffer = new BufferGeometry();
    buffer.setAttribute("position", new BufferAttribute(positions, 3));
    buffer.setIndex(indices);
    buffer.setDrawRange(0, 0);
    return buffer;
  }, []);

  const material = useMemo(() => new MeshPhysicalMaterial({
    color: "#8d1826",
    roughness: 0.22,
    metalness: 0,
    transmission: 0.12,
    thickness: 0.006,
    ior: 1.34,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  }), []);

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  return <mesh ref={streamRef} geometry={geometry} material={material} frustumCulled={false} renderOrder={2} />;
}

function RedCellField({
  groupRef,
  meshRef,
  backdropRef,
}: {
  groupRef: MutableRefObject<Group | null>;
  meshRef: MutableRefObject<InstancedMesh | null>;
  backdropRef: MutableRefObject<Mesh | null>;
}) {
  const geometry = useMemo(() => {
    const profile = [
      new Vector2(0.0001, -0.0012), new Vector2(0.005, -0.0016), new Vector2(0.01, -0.0021),
      new Vector2(0.015, -0.0025), new Vector2(0.02, -0.0024), new Vector2(0.021, -0.0021),
      new Vector2(0.021, 0.0021), new Vector2(0.02, 0.0024), new Vector2(0.015, 0.0025),
      new Vector2(0.01, 0.0021), new Vector2(0.005, 0.0016), new Vector2(0.0001, 0.0012),
    ];
    return new LatheGeometry(profile, 32);
  }, []);
  const material = useMemo(() => new MeshPhysicalMaterial({
    color: "#9a3442",
    roughness: 0.37,
    metalness: 0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
    side: DoubleSide,
  }), []);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  return (
    <group ref={groupRef} visible={false}>
      <instancedMesh ref={meshRef} args={[geometry, material, 26]} frustumCulled={false} />
      <mesh ref={backdropRef} position={[0, 0, -0.055]}>
        <circleGeometry args={[0.47, 64]} />
        <meshBasicMaterial color="#090e13" transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function StoryScene({ progressRef, invalidateRef, dark }: LabStoryCanvasProps) {
  const { camera, invalidate, size } = useThree();
  const cameraRef = useRef(camera as PerspectiveCamera);
  const microscopeRef = useRef<Group>(null);
  const tubeRootRef = useRef<Group>(null);
  const tubeModelRef = useRef<Group>(null);
  const slideRef = useRef<Group>(null);
  const rackRef = useRef<Group>(null);
  const streamRef = useRef<Mesh>(null);
  const cellFieldRef = useRef<Group>(null);
  const cellMeshRef = useRef<InstancedMesh>(null);
  const cellBackdropRef = useRef<Mesh>(null);
  const targetRef = useRef(new Vector3());
  const wideCameraPositionRef = useRef(new Vector3());
  const wideCameraTargetRef = useRef(new Vector3());
  const macroCameraPositionRef = useRef(new Vector3(0, 0, 1.25));
  const macroCameraTargetRef = useRef(new Vector3());
  const eyepiecePointRef = useRef(new Vector3());
  const eyepieceApproachRef = useRef(new Vector3());
  const tempA = useRef(new Vector3());
  const tempB = useRef(new Vector3());
  const controlRef = useRef(new Vector3());
  const centerRef = useRef(new Vector3());
  const axisRef = useRef(new Vector3());
  const rightRef = useRef(new Vector3());
  const upRef = useRef(new Vector3());
  const worldUpRef = useRef(new Vector3(0, 0, 1));
  const capOffsetRef = useRef(new Vector3());
  const stopperOffsetRef = useRef(new Vector3());
  const cellDummy = useMemo(() => new Object3D(), []);
  const partsRef = useRef<{
    blood: Object3D | null;
    cap: Object3D | null;
    stopper: Object3D | null;
    turret: Object3D | null;
    stage: Object3D | null;
    binocular: Object3D | null;
  }>({ blood: null, cap: null, stopper: null, turret: null, stage: null, binocular: null });
  const microscopeMaterialsRef = useRef<FadingMaterial[]>([]);
  const slideMaterialsRef = useRef<FadingMaterial[]>([]);
  const rackMaterialsRef = useRef<FadingMaterial[]>([]);
  const tubeMaterialsRef = useRef<FadingMaterial[]>([]);
  const microscopeGltf = useGLTF(MICROSCOPE_URL);
  const tubeGltf = useGLTF(TUBE_URL);
  const slideGltf = useGLTF(SLIDE_URL);
  const rackGltf = useGLTF(RACK_URL);
  const assets = useMemo<StoryAssets>(() => ({
    microscope: clonedScene(microscopeGltf),
    tube: clonedScene(tubeGltf),
    slide: clonedScene(slideGltf),
    rack: clonedScene(rackGltf),
  }), [microscopeGltf, tubeGltf, slideGltf, rackGltf]);
  const initialParts = useRef<{
    blood: { position: Vector3; scale: Vector3 } | null;
    cap: { position: Vector3; scale: Vector3 } | null;
    stopper: { position: Vector3; scale: Vector3 } | null;
  }>({ blood: null, cap: null, stopper: null });
  const clearColor = dark ? "#07191d" : "#e9efeb";
  const compact = size.width < 1150;
  const portrait = size.width < 640;

  useEffect(() => {
    const blood = findPart(tubeModelRef.current, ["Separated dark-red blood sample", "blood sample"]);
    const cap = findPart(tubeModelRef.current, ["Purple EDTA cap", "EDTA cap"]);
    const stopper = findPart(tubeModelRef.current, ["Rubber stopper"]);
    partsRef.current = {
      blood,
      cap,
      stopper,
      turret: findPart(microscopeRef.current, ["Nosepiece turret pivot"]),
      stage: findPart(microscopeRef.current, ["Mechanical stage focus pivot"]),
      binocular: findPart(microscopeRef.current, ["Binocular head"]),
    };
    const microscopeMaterials = cloneFadingMaterials(assets.microscope);
    const slideMaterials = cloneFadingMaterials(assets.slide);
    const rackMaterials = cloneFadingMaterials(assets.rack);
    const tubeMaterials = cloneFadingMaterials(assets.tube);
    microscopeMaterialsRef.current = microscopeMaterials;
    slideMaterialsRef.current = slideMaterials;
    rackMaterialsRef.current = rackMaterials;
    tubeMaterialsRef.current = tubeMaterials;
    initialParts.current = {
      blood: blood ? { position: blood.position.clone(), scale: blood.scale.clone() } : null,
      cap: cap ? { position: cap.position.clone(), scale: cap.scale.clone() } : null,
      stopper: stopper ? { position: stopper.position.clone(), scale: stopper.scale.clone() } : null,
    };
    return () => {
      [...microscopeMaterials, ...slideMaterials, ...rackMaterials, ...tubeMaterials]
        .forEach(({ material }) => material.dispose());
    };
  }, [assets]);

  useEffect(() => {
    invalidateRef.current = invalidate;
    invalidate();
    return () => {
      if (invalidateRef.current === invalidate) invalidateRef.current = null;
    };
  }, [invalidate, invalidateRef]);

  useFrame(() => {
    const progress = Math.max(0, Math.min(1, progressRef.current));
    const microscope = microscopeRef.current;
    const tube = tubeRootRef.current;
    const tubeModel = tubeModelRef.current;
    const slide = slideRef.current;
    const rack = rackRef.current;
    const stream = streamRef.current;
    const cells = cellFieldRef.current;
    const cellMesh = cellMeshRef.current;
    const backdrop = cellBackdropRef.current;
    const cameraObject = cameraRef.current;
    if (!microscope || !tube || !tubeModel || !slide || !rack || !stream || !cells || !cellMesh || !backdrop) return;

    const microscopeArrival = smooth(0.245, 0.455, progress);
    const horizontalShift = size.width < 768 ? 0.11 : size.width < 1150 ? 0.19 : 0.30;
    const stageTwoShift = -horizontalShift * 1.35 * smooth(0.24, 0.31, progress) * (1 - smooth(0.40, 0.48, progress));
    const stageThreeShift = horizontalShift * 0.46 * smooth(0.48, 0.56, progress) * (1 - smooth(0.90, 0.98, progress));
    const endingShift = (portrait ? 0 : 0.17) * smooth(0.90, 0.975, progress);
    const microscopeSide = portrait
      ? 0.07 + 0.07 * smooth(0.36, 0.48, progress) - 0.14 * smooth(0.68, 0.74, progress) + endingShift
      : stageTwoShift + stageThreeShift + endingShift;
    const labExit = 1 - smooth(0.80, 0.84, progress);
    const labReturn = smooth(0.90, 0.975, progress);
    const labAlpha = Math.max(labExit, labReturn);
    const tubeReturn = smooth(0.92, 0.975, progress);

    const mobileEndingScale = portrait ? 1 - 0.35 * smooth(0.90, 0.975, progress) : 1;
    microscope.scale.setScalar(mobileEndingScale);
    microscope.position.set(microscopeSide, BASE_Y - (portrait ? 0.17 * smooth(0.90, 0.975, progress) : 0), mix(compact ? -0.78 : -0.3, 0, microscopeArrival));
    const microscopeAlpha = microscopeArrival * labAlpha;
    microscope.visible = microscopeAlpha > 0.005;
    setFadingMaterialsOpacity(microscopeMaterialsRef.current, microscopeAlpha);

    const pour = smooth(0.095, 0.225, progress);
    const tubeMotion = smooth(0.025, 0.19, progress);
    const tubeRestX = portrait ? -0.10 : -0.32;
    const tubeEndingX = tubeRestX - (portrait ? 0 : 0.08) * tubeReturn;
    const tubePourX = portrait ? -0.045 : -0.085;
    tube.position.set(mix(mix(tubeRestX, tubePourX, tubeMotion), tubeEndingX, tubeReturn), BASE_Y + TUBE_CENTER_Y - (portrait ? 0.04 : 0.08) * tubeReturn, 0.18);
    tube.rotation.set(0, 0, -1.92 * pour * (1 - tubeReturn));

    const { cap, stopper, blood } = partsRef.current;
    const capRelease = smooth(0.075, 0.16, progress);
    const releasedCap = capRelease * (1 - tubeReturn);
    const capVisibility = 1 - smooth(0.18, 0.22, progress) * (1 - tubeReturn);
    const original = initialParts.current;
    if (cap && original.cap) {
      const capOffset = capOffsetRef.current.set(0.11 * releasedCap, 0.13 * releasedCap, 0);
      cap.position.copy(original.cap.position).add(capOffset);
      cap.scale.copy(original.cap.scale).multiplyScalar(capVisibility);
    }
    if (stopper && original.stopper) {
      const stopperOffset = stopperOffsetRef.current.set(-0.02 * releasedCap, 0.07 * releasedCap, 0);
      stopper.position.copy(original.stopper.position).add(stopperOffset);
      stopper.scale.copy(original.stopper.scale).multiplyScalar(capVisibility);
    }
    if (blood && original.blood) {
      const fill = 1 - 0.34 * smooth(0.22, 0.34, progress) * (1 - tubeReturn);
      blood.scale.copy(original.blood.scale);
      blood.scale.y *= fill;
      blood.position.copy(original.blood.position);
      blood.position.y -= (1 - fill) * 0.012;
    }

    // The glass slide lifts clear of the bench before being carried onto the microscope stage.
    const lift = smooth(0.33, 0.41, progress);
    const travel = smooth(0.405, 0.51, progress);
    const lower = smooth(0.50, 0.555, progress);
    const focus = smooth(0.565, 0.635, progress);
    const opticalAxisZ = mix(0.00265, -0.00044, smooth(0.55, 0.65, progress));
    const slideTargetZ = opticalAxisZ;
    slide.position.set(mix(-0.003, microscopeSide - 0.003, travel), mix(BASE_Y + 0.0005, mix(BASE_Y + 0.3005, STAGE_CENTER_Y, lower), lift), mix(0.18, slideTargetZ, travel));
    slide.rotation.y = Math.PI / 2;
    slide.position.y += Math.sin(focus * Math.PI) * 0.0014;
    slide.visible = labAlpha > 0.005;
    setFadingMaterialsOpacity(slideMaterialsRef.current, labAlpha);

    const rackVisibility = Math.max(1 - smooth(0.18, 0.29, progress), tubeReturn);
    const tubeVisibility = Math.max(1 - smooth(0.39, 0.51, progress), tubeReturn);
    const rackAlpha = rackVisibility * labAlpha;
    const tubeAlpha = tubeVisibility * labAlpha;
    rack.position.set(portrait ? -0.26 : -0.42 - 0.15 * tubeReturn, BASE_Y + 0.05285 - (portrait ? 0 : 0.11) * tubeReturn, 0.18);
    rack.scale.setScalar(0.06);
    rack.visible = !portrait && rackAlpha > 0.005;
    tube.visible = tubeAlpha > 0.005;
    setFadingMaterialsOpacity(rackMaterialsRef.current, rackAlpha);
    setFadingMaterialsOpacity(tubeMaterialsRef.current, tubeAlpha);

    const turret = partsRef.current.turret;
    if (turret) turret.rotation.y = -1.363 * smooth(0.555, 0.68, progress);
    const stage = partsRef.current.stage;
    if (stage) stage.position.y = 0.2005 + mix(0, 0.0014, Math.sin(focus * Math.PI));

    // Draw a continuous, tapered stream between the actual tube mouth and the sample spot.
    const mouth = tube.localToWorld(tempA.current.set(0, 0.084 - TUBE_CENTER_Y, 0));
    const sample = slide.localToWorld(tempB.current.set(0, 0.0011, 0.003));
    const pourStart = smooth(0.195, 0.25, progress);
    const pourEnd = 1 - smooth(0.315, 0.36, progress);
    const streamAlpha = pourStart * pourEnd * (1 - tubeReturn);
    const positionAttribute = stream.geometry.getAttribute("position") as BufferAttribute;
    const array = positionAttribute.array as Float32Array;
    const rings = 38;
    const radialSegments = 9;
    const start = mouth;
    const end = sample;
    const control = controlRef.current.copy(start).lerp(end, 0.5);
    control.y += 0.014;
    const basis = axisRef.current.subVectors(end, start).normalize();
    const right = rightRef.current.crossVectors(basis, worldUpRef.current).normalize();
    if (right.lengthSq() < 1e-7) right.set(1, 0, 0);
    const up = upRef.current.crossVectors(basis, right).normalize();
    for (let ring = 0; ring <= rings; ring += 1) {
      const t = ring / rings;
      const oneMinus = 1 - t;
      const center = centerRef.current.copy(start).multiplyScalar(oneMinus * oneMinus)
        .addScaledVector(control, 2 * oneMinus * t)
        .addScaledVector(end, t * t);
      const radius = 0.0014 * (1 - 0.24 * t) * (0.94 + 0.06 * Math.sin(t * Math.PI * 7 + progress * 5));
      for (let radial = 0; radial < radialSegments; radial += 1) {
        const theta = radial / radialSegments * Math.PI * 2;
        const offset = (ring * radialSegments + radial) * 3;
        array[offset] = center.x + radius * (right.x * Math.cos(theta) + up.x * Math.sin(theta));
        array[offset + 1] = center.y + radius * (right.y * Math.cos(theta) + up.y * Math.sin(theta));
        array[offset + 2] = center.z + radius * (right.z * Math.cos(theta) + up.z * Math.sin(theta));
      }
    }
    positionAttribute.needsUpdate = true;
    stream.geometry.computeVertexNormals();
    stream.geometry.setDrawRange(0, Math.round(rings * radialSegments * 6 * pourStart * (1 - tubeReturn)));
    (stream.material as MeshPhysicalMaterial).opacity = 0.86 * streamAlpha;
    stream.visible = streamAlpha > 0.01;

    const macro = smooth(0.81, 0.845, progress) * (1 - smooth(0.90, 0.932, progress));
    cells.visible = macro > 0.005;
    cells.scale.setScalar(mix(0.86, 1.1, smooth(0.81, 0.865, progress)));
    cells.rotation.z = (progress - 0.81) * 0.12;
    cells.position.set(0, 0, 0);
    const cellMaterial = Array.isArray(cellMesh.material) ? cellMesh.material[0] : cellMesh.material;
    cellMaterial.transparent = true;
    cellMaterial.depthWrite = false;
    cellMaterial.opacity = macro;
    (backdrop.material as MeshBasicMaterial).opacity = 0.94 * macro;
    const count = cellMesh.count;
    const phase = smooth(0.82, 0.9, progress);
    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.399963229728653;
      const radius = 0.055 + (index % 5) * 0.024;
      const drift = phase * 0.008;
      const x = Math.cos(angle) * radius + Math.sin(phase * 5 + index) * drift;
      const y = Math.sin(angle) * radius * 0.58 + Math.cos(phase * 4 + index * 0.6) * drift;
      tempA.current.set(x, y, ((index % 4) - 1.5) * 0.018);
      cellDummy.position.copy(tempA.current);
      cellDummy.rotation.set(Math.PI / 2, 0, (index % 7) * 0.43 + phase * 0.08);
      cellDummy.scale.setScalar(0.78 + (index % 5) * 0.09);
      cellDummy.updateMatrix();
      cellMesh.setMatrixAt(index, cellDummy.matrix);
    }
    cellMesh.instanceMatrix.needsUpdate = true;

    const cameraProgress = smooth(0.18, 0.44, progress);
    const ending = smooth(0.908, 0.96, progress);
    const finalX = portrait ? 0 : 0.24;
    const finalZ = portrait ? 1.42 : 0.92;
    wideCameraPositionRef.current.set(
      mix(mix(portrait ? -0.06 : -0.16, finalX, cameraProgress), finalX, ending),
      mix(mix(portrait ? 0.38 : 0.20, 0.23, smooth(0.3, 0.58, progress)), 0.23, ending),
      mix(mix(compact ? 1.60 : 0.92, compact ? 1.68 : 0.86, smooth(0.3, 0.58, progress)), finalZ, ending),
    );
    wideCameraTargetRef.current.set(
      portrait ? 0 : (
        0.13 * smooth(0.22, 0.3, progress) * (1 - smooth(0.4, 0.48, progress))
        - 0.2 * smooth(0.43, 0.51, progress)
      ),
      mix(portrait ? 0.21 : 0.005, -0.015, smooth(0.36, 0.6, progress)),
      mix(0.14, -0.01, smooth(0.4, 0.6, progress)),
    );

    const eyepiece = partsRef.current.binocular;
    const eyepiecePoint = eyepiecePointRef.current.set(0.02, 0.431, 0.052);
    if (eyepiece) eyepiece.localToWorld(eyepiecePoint);
    else eyepiecePoint.set(0, 0.43, 0.05);
    eyepieceApproachRef.current.copy(eyepiecePoint);
    eyepieceApproachRef.current.x += 0.02;
    eyepieceApproachRef.current.y += 0.09;

    if (progress < 0.78) {
      const close = smooth(0.675, 0.78, progress);
      cameraObject.position.lerpVectors(wideCameraPositionRef.current, eyepieceApproachRef.current, close);
      targetRef.current.lerpVectors(wideCameraTargetRef.current, eyepiecePoint, close);
    } else if (progress < 0.84) {
      const macroEntry = smooth(0.78, 0.84, progress);
      cameraObject.position.lerpVectors(eyepieceApproachRef.current, macroCameraPositionRef.current, macroEntry);
      targetRef.current.lerpVectors(eyepiecePoint, macroCameraTargetRef.current, macroEntry);
    } else if (progress < 0.90) {
      cameraObject.position.copy(macroCameraPositionRef.current);
      targetRef.current.copy(macroCameraTargetRef.current);
    } else {
      const macroExit = smooth(0.90, 0.975, progress);
      cameraObject.position.lerpVectors(macroCameraPositionRef.current, wideCameraPositionRef.current, macroExit);
      targetRef.current.lerpVectors(macroCameraTargetRef.current, wideCameraTargetRef.current, macroExit);
    }
    cameraObject.lookAt(targetRef.current);
  });

  return (
    <>
      <color attach="background" args={[new Color(clearColor)]} />
      <ambientLight intensity={dark ? 0.42 : 0.55} />
      <hemisphereLight args={[dark ? "#d9e9e2" : "#ffffff", dark ? "#16292c" : "#82928b", 0.78]} />
      <directionalLight position={[-0.7, 0.9, 0.45]} intensity={dark ? 1.8 : 1.55} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-near={0.1} shadow-camera-far={3} shadow-camera-left={-0.8} shadow-camera-right={0.8} shadow-camera-top={0.8} shadow-camera-bottom={-0.8} shadow-bias={-0.00015} shadow-radius={2} />
      <directionalLight position={[0.55, 0.55, -0.35]} intensity={dark ? 1.0 : 0.78} color="#b5d7d0" />
      <pointLight position={[-0.12, 0.16, 0.36]} intensity={dark ? 0.7 : 0.48} color="#f4dfce" distance={1.2} />

      <group ref={microscopeRef} position={[0, BASE_Y, -0.52]}>
        <primitive object={assets.microscope} dispose={null} />
      </group>
      <group ref={tubeRootRef} position={[-0.32, BASE_Y + TUBE_CENTER_Y, 0.18]}>
        <group ref={tubeModelRef} position={[0, -TUBE_CENTER_Y, 0]}>
          <primitive object={assets.tube} dispose={null} />
        </group>
      </group>
      <group ref={slideRef} position={[0, BASE_Y + 0.0005, 0.18]}>
        <primitive object={assets.slide} dispose={null} />
      </group>
      <group ref={rackRef} position={[-0.42, BASE_Y + 0.05285, 0.18]} scale={0.06}>
        <primitive object={assets.rack} dispose={null} />
      </group>
      <SampleStream streamRef={streamRef} />
      <RedCellField groupRef={cellFieldRef} meshRef={cellMeshRef} backdropRef={cellBackdropRef} />

    </>
  );
}

export default function LabStoryCanvas({ progressRef, invalidateRef, dark }: LabStoryCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.35]}
      shadows="variance"
      camera={{ position: [-0.06, 0.38, 1.48], fov: 37, near: 0.01, far: 40 }}
      gl={{ alpha: false, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ invalidate }) => {
        invalidateRef.current = invalidate;
        invalidate();
      }}
      aria-label="Interactive illustrative 3D laboratory story"
    >
      <Suspense fallback={null}>
        <StoryScene progressRef={progressRef} invalidateRef={invalidateRef} dark={dark} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MICROSCOPE_URL);
useGLTF.preload(TUBE_URL);
useGLTF.preload(SLIDE_URL);
useGLTF.preload(RACK_URL);
