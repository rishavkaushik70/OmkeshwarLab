import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const output = resolve("public/models/blood-tube.glb");

function lathe(profile, segments = 64) {
  const positions = [];
  const normals = [];
  const indices = [];

  profile.forEach(([radius, y], ring) => {
    const previous = profile[(ring - 1 + profile.length) % profile.length];
    const next = profile[(ring + 1) % profile.length];
    const tangentRadius = next[0] - previous[0];
    const tangentY = next[1] - previous[1];
    const magnitude = Math.hypot(tangentRadius, tangentY) || 1;
    const radialNormal = -tangentY / magnitude;
    const verticalNormal = tangentRadius / magnitude;

    for (let segment = 0; segment < segments; segment += 1) {
      const angle = (segment / segments) * Math.PI * 2;
      const cosine = Math.cos(angle);
      const sine = Math.sin(angle);
      positions.push(radius * cosine, y, radius * sine);
      normals.push(radialNormal * cosine, verticalNormal, radialNormal * sine);
    }
  });

  for (let ring = 0; ring < profile.length; ring += 1) {
    const nextRing = (ring + 1) % profile.length;
    for (let segment = 0; segment < segments; segment += 1) {
      const nextSegment = (segment + 1) % segments;
      const a = ring * segments + segment;
      const b = ring * segments + nextSegment;
      const c = nextRing * segments + nextSegment;
      const d = nextRing * segments + segment;
      indices.push(a, b, d, b, c, d);
    }
  }

  return { positions, normals, indices };
}

function box(width, height, depth, center) {
  const [cx, cy, cz] = center;
  const x = width / 2;
  const y = height / 2;
  const z = depth / 2;
  const faces = [
    { normal: [1, 0, 0], points: [[x, -y, -z], [x, -y, z], [x, y, z], [x, y, -z]] },
    { normal: [-1, 0, 0], points: [[-x, -y, z], [-x, -y, -z], [-x, y, -z], [-x, y, z]] },
    { normal: [0, 1, 0], points: [[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]] },
    { normal: [0, -1, 0], points: [[-x, -y, z], [x, -y, z], [x, -y, -z], [-x, -y, -z]] },
    { normal: [0, 0, 1], points: [[x, -y, z], [-x, -y, z], [-x, y, z], [x, y, z]] },
    { normal: [0, 0, -1], points: [[-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z]] },
  ];
  const positions = [];
  const normals = [];
  const indices = [];

  faces.forEach(({ normal, points }) => {
    const base = positions.length / 3;
    points.forEach(([px, py, pz]) => {
      positions.push(px + cx, py + cy, pz + cz);
      normals.push(...normal);
    });
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  });

  return { positions, normals, indices };
}

const bufferViews = [];
const accessors = [];
const meshes = [];
const nodes = [];
const binaryParts = [];
let binaryLength = 0;

function addBufferView(data, target) {
  const padding = (4 - (binaryLength % 4)) % 4;
  if (padding) {
    binaryParts.push(Buffer.alloc(padding));
    binaryLength += padding;
  }
  const byteOffset = binaryLength;
  const buffer = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  binaryParts.push(buffer);
  binaryLength += buffer.length;
  const view = { buffer: 0, byteOffset, byteLength: buffer.length };
  if (target) view.target = target;
  bufferViews.push(view);
  return bufferViews.length - 1;
}

function vectorBounds(values) {
  return [0, 1, 2].map((axis) => {
    let min = Infinity;
    let max = -Infinity;
    for (let index = axis; index < values.length; index += 3) {
      min = Math.min(min, values[index]);
      max = Math.max(max, values[index]);
    }
    return { min, max };
  });
}

function addMesh(name, geometry, material) {
  const positionValues = new Float32Array(geometry.positions);
  const normalValues = new Float32Array(geometry.normals);
  const indexValues = new Uint16Array(geometry.indices);
  const positionView = addBufferView(positionValues, 34962);
  const positionBounds = vectorBounds(geometry.positions);
  const positionAccessor = accessors.length;
  accessors.push({
    bufferView: positionView,
    componentType: 5126,
    count: positionValues.length / 3,
    type: "VEC3",
    min: positionBounds.map((bound) => bound.min),
    max: positionBounds.map((bound) => bound.max),
  });
  const normalView = addBufferView(normalValues, 34962);
  const normalAccessor = accessors.length;
  accessors.push({ bufferView: normalView, componentType: 5126, count: normalValues.length / 3, type: "VEC3" });
  const indexView = addBufferView(indexValues, 34963);
  const indexAccessor = accessors.length;
  accessors.push({
    bufferView: indexView,
    componentType: 5123,
    count: indexValues.length,
    type: "SCALAR",
    min: [Math.min(...geometry.indices)],
    max: [Math.max(...geometry.indices)],
  });

  meshes.push({
    name,
    primitives: [{ attributes: { POSITION: positionAccessor, NORMAL: normalAccessor }, indices: indexAccessor, material, mode: 4 }],
  });
  nodes.push({ name, mesh: meshes.length - 1 });
}

addMesh(
  "Clear glass collection tube",
  lathe([
    [0.0065, 0.084],
    [0.0065, 0.010],
    [0.00635, 0.007],
    [0.0057, 0.003],
    [0.0045, 0.001],
    [0.0024, 0.0005],
    [0.0002, 0.0005],
    [0.0002, 0.0013],
    [0.0024, 0.0013],
    [0.0044, 0.002],
    [0.0053, 0.0045],
    [0.00565, 0.007],
    [0.00565, 0.084],
  ]),
  0,
);

addMesh(
  "Separated dark-red blood sample",
  lathe([
    [0.00015, 0.062],
    [0.0022, 0.062],
    [0.0045, 0.0617],
    [0.0053, 0.061],
    [0.0053, 0.010],
    [0.0050, 0.006],
    [0.0040, 0.003],
    [0.0020, 0.002],
    [0.00015, 0.002],
  ]),
  1,
);

addMesh(
  "Purple EDTA cap",
  lathe([
    [0.00715, 0.101],
    [0.00715, 0.085],
    [0.00685, 0.082],
    [0.00582, 0.082],
    [0.00582, 0.096],
    [0.0055, 0.098],
    [0.0002, 0.098],
    [0.0002, 0.101],
  ]),
  2,
);

addMesh("Rubber stopper", box(0.0108, 0.0023, 0.0108, [0, 0.0834, 0]), 3);

const binary = Buffer.concat(binaryParts);
const materials = [
  {
    name: "Transparent optical glass",
    pbrMetallicRoughness: { baseColorFactor: [0.97, 0.99, 1, 0.22], metallicFactor: 0, roughnessFactor: 0.06 },
    alphaMode: "BLEND",
    doubleSided: true,
    extensions: {
      KHR_materials_transmission: { transmissionFactor: 0.98 },
      KHR_materials_ior: { ior: 1.5 },
    },
  },
  {
    name: "Blood",
    pbrMetallicRoughness: { baseColorFactor: [0.34, 0.012, 0.026, 1], metallicFactor: 0.02, roughnessFactor: 0.25 },
  },
  {
    name: "EDTA purple cap",
    pbrMetallicRoughness: { baseColorFactor: [0.28, 0.105, 0.32, 1], metallicFactor: 0.02, roughnessFactor: 0.34 },
  },
  {
    name: "Rubber stopper",
    pbrMetallicRoughness: { baseColorFactor: [0.16, 0.18, 0.19, 1], metallicFactor: 0, roughnessFactor: 0.55 },
  },
];
const gltf = {
  asset: { version: "2.0", generator: "Omkareshwar Lab asset preparation script" },
  scene: 0,
  scenes: [{ name: "Blood collection tube", nodes: nodes.map((_, index) => index) }],
  nodes,
  meshes,
  materials,
  buffers: [{ byteLength: binary.length }],
  bufferViews,
  accessors,
  extensionsUsed: ["KHR_materials_transmission", "KHR_materials_ior"],
};

const json = Buffer.from(JSON.stringify(gltf));
const jsonPadding = (4 - (json.length % 4)) % 4;
const paddedJson = Buffer.concat([json, Buffer.alloc(jsonPadding, 0x20)]);
const binaryPadding = (4 - (binary.length % 4)) % 4;
const paddedBinary = Buffer.concat([binary, Buffer.alloc(binaryPadding)]);
const totalLength = 12 + 8 + paddedJson.length + 8 + paddedBinary.length;
const header = Buffer.alloc(12);
header.write("glTF", 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(totalLength, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(paddedJson.length, 0);
jsonHeader.write("JSON", 4);
const binaryHeader = Buffer.alloc(8);
binaryHeader.writeUInt32LE(paddedBinary.length, 0);
binaryHeader.write("BIN\0", 4);

await mkdir(dirname(output), { recursive: true });
await writeFile(output, Buffer.concat([header, jsonHeader, paddedJson, binaryHeader, paddedBinary]));
console.log(`Wrote ${output} (${totalLength} bytes)`);
