import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const output = resolve("public/models/glass-slide.glb");

function roundedRectangle(width, depth, radius, segments = 8) {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const corners = [
    [halfWidth - radius, halfDepth - radius, 0, Math.PI / 2],
    [-halfWidth + radius, halfDepth - radius, Math.PI / 2, Math.PI],
    [-halfWidth + radius, -halfDepth + radius, Math.PI, Math.PI * 1.5],
    [halfWidth - radius, -halfDepth + radius, Math.PI * 1.5, Math.PI * 2],
  ];

  return corners.flatMap(([centerX, centerZ, from, to]) =>
    Array.from({ length: segments }, (_, index) => {
      const angle = from + ((to - from) * index) / (segments - 1);
      return [centerX + radius * Math.cos(angle), centerZ + radius * Math.sin(angle)];
    }),
  );
}

function addTriangle(indices, a, b, c) {
  indices.push(a, b, c);
}

function makeSlideBody() {
  const positions = [];
  const normals = [];
  const indices = [];
  const width = 0.025;
  const depth = 0.075;
  const thickness = 0.001;
  const cornerRadius = 0.0016;
  const bevel = 0.00018;
  const rings = [
    { y: -thickness / 2, inset: bevel, radius: cornerRadius - bevel },
    { y: -thickness / 2 + bevel, inset: 0, radius: cornerRadius },
    { y: thickness / 2 - bevel, inset: 0, radius: cornerRadius },
    { y: thickness / 2, inset: bevel, radius: cornerRadius - bevel },
  ];
  const count = 8 * 4;
  const sideBase = 0;

  rings.forEach(({ y, inset, radius }) => {
    const outline = roundedRectangle(width - 2 * inset, depth - 2 * inset, radius);
    outline.forEach(([x, z]) => {
      positions.push(x, y, z);
      const edgeX = Math.max(Math.abs(x) - (width / 2 - cornerRadius), 0);
      const edgeZ = Math.max(Math.abs(z) - (depth / 2 - cornerRadius), 0);
      const cornerLength = Math.hypot(edgeX, edgeZ);
      if (cornerLength > 1e-8) {
        normals.push((Math.sign(x) * edgeX) / cornerLength, 0, (Math.sign(z) * edgeZ) / cornerLength);
      } else if (Math.abs(x) / width > Math.abs(z) / depth) {
        normals.push(Math.sign(x), 0, 0);
      } else {
        normals.push(0, 0, Math.sign(z));
      }
    });
  });

  for (let ring = 0; ring < rings.length - 1; ring += 1) {
    for (let point = 0; point < count; point += 1) {
      const next = (point + 1) % count;
      const a = sideBase + ring * count + point;
      const b = sideBase + ring * count + next;
      const c = sideBase + (ring + 1) * count + next;
      const d = sideBase + (ring + 1) * count + point;
      addTriangle(indices, a, b, d);
      addTriangle(indices, b, c, d);
    }
  }

  const bottomCapStart = positions.length / 3;
  const bottomOutline = roundedRectangle(width - 2 * bevel, depth - 2 * bevel, cornerRadius - bevel);
  bottomOutline.forEach(([x, z]) => {
    positions.push(x, rings[0].y, z);
    normals.push(0, -1, 0);
  });
  const bottomCenter = positions.length / 3;
  positions.push(0, rings[0].y, 0);
  normals.push(0, -1, 0);

  const topCapStart = positions.length / 3;
  const topOutline = roundedRectangle(width - 2 * bevel, depth - 2 * bevel, cornerRadius - bevel);
  topOutline.forEach(([x, z]) => {
    positions.push(x, rings.at(-1).y, z);
    normals.push(0, 1, 0);
  });
  const topCenter = positions.length / 3;
  positions.push(0, rings.at(-1).y, 0);
  normals.push(0, 1, 0);

  for (let point = 0; point < count; point += 1) {
    const next = (point + 1) % count;
    addTriangle(indices, bottomCenter, bottomCapStart + next, bottomCapStart + point);
    addTriangle(indices, topCenter, topCapStart + point, topCapStart + next);
  }

  return { positions, normals, indices };
}

function makeBox(width, height, depth, center, materialFaces = false) {
  const [cx, cy, cz] = center;
  const x = width / 2;
  const y = height / 2;
  const z = depth / 2;
  const faces = [
    { normal: [1, 0, 0], corners: [[x, -y, -z], [x, -y, z], [x, y, z], [x, y, -z]] },
    { normal: [-1, 0, 0], corners: [[-x, -y, z], [-x, -y, -z], [-x, y, -z], [-x, y, z]] },
    { normal: [0, 1, 0], corners: [[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z]] },
    { normal: [0, -1, 0], corners: [[-x, -y, z], [x, -y, z], [x, -y, -z], [-x, -y, -z]] },
    { normal: [0, 0, 1], corners: [[x, -y, z], [-x, -y, z], [-x, y, z], [x, y, z]] },
    { normal: [0, 0, -1], corners: [[-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z]] },
  ];
  const positions = [];
  const normals = [];
  const indices = [];

  faces.forEach(({ normal, corners }) => {
    const base = positions.length / 3;
    corners.forEach(([px, py, pz]) => {
      positions.push(px + cx, py + cy, pz + cz);
      normals.push(...normal);
    });
    addTriangle(indices, base, base + 1, base + 2);
    addTriangle(indices, base, base + 2, base + 3);
  });

  return { positions, normals, indices, materialFaces };
}

const buffers = [];
const bufferViews = [];
const accessors = [];
const meshes = [];
const nodes = [];

function addMesh(name, geometry, material) {
  const meshIndex = meshes.length;
  const positionBuffer = Buffer.from(new Float32Array(geometry.positions).buffer);
  const normalBuffer = Buffer.from(new Float32Array(geometry.normals).buffer);
  const indexBuffer = Buffer.from(new Uint16Array(geometry.indices).buffer);

  while (buffers.reduce((sum, buffer) => sum + buffer.length, 0) % 4 !== 0) buffers.push(Buffer.alloc(1));
  const positionOffset = buffers.reduce((sum, buffer) => sum + buffer.length, 0);
  buffers.push(positionBuffer);
  const positionView = bufferViews.length;
  bufferViews.push({ buffer: 0, byteOffset: positionOffset, byteLength: positionBuffer.length, target: 34962 });
  const positions = geometry.positions;
  const positionAccessor = accessors.length;
  accessors.push({
    bufferView: positionView,
    componentType: 5126,
    count: positions.length / 3,
    type: "VEC3",
    min: [0, 1, 2].map((axis) => Math.min(...positions.filter((_, index) => index % 3 === axis))),
    max: [0, 1, 2].map((axis) => Math.max(...positions.filter((_, index) => index % 3 === axis))),
  });

  while (buffers.reduce((sum, buffer) => sum + buffer.length, 0) % 4 !== 0) buffers.push(Buffer.alloc(1));
  const normalOffset = buffers.reduce((sum, buffer) => sum + buffer.length, 0);
  buffers.push(normalBuffer);
  const normalView = bufferViews.length;
  bufferViews.push({ buffer: 0, byteOffset: normalOffset, byteLength: normalBuffer.length, target: 34962 });
  const normalAccessor = accessors.length;
  accessors.push({ bufferView: normalView, componentType: 5126, count: geometry.normals.length / 3, type: "VEC3" });

  while (buffers.reduce((sum, buffer) => sum + buffer.length, 0) % 4 !== 0) buffers.push(Buffer.alloc(1));
  const indexOffset = buffers.reduce((sum, buffer) => sum + buffer.length, 0);
  buffers.push(indexBuffer);
  const indexView = bufferViews.length;
  bufferViews.push({ buffer: 0, byteOffset: indexOffset, byteLength: indexBuffer.length, target: 34963 });
  const indexAccessor = accessors.length;
  accessors.push({
    bufferView: indexView,
    componentType: 5123,
    count: geometry.indices.length,
    type: "SCALAR",
    min: [Math.min(...geometry.indices)],
    max: [Math.max(...geometry.indices)],
  });

  meshes.push({
    name,
    primitives: [{ attributes: { POSITION: positionAccessor, NORMAL: normalAccessor }, indices: indexAccessor, material, mode: 4 }],
  });
  nodes.push({ name, mesh: meshIndex });
}

addMesh("Glass slide body", makeSlideBody(), 0);
addMesh("Frosted identification panel", makeBox(0.021, 0.00012, 0.012, [0, 0.00053, 0.030]), 1);
addMesh("Glass coverslip", makeBox(0.018, 0.00016, 0.018, [0, 0.00058, 0.003]), 0);

const binary = Buffer.concat(buffers);
const document = {
  asset: { version: "2.0", generator: "Omkareshwar Lab asset preparation script" },
  scene: 0,
  scenes: [{ name: "Microscope Slide", nodes: [0, 1, 2] }],
  nodes,
  meshes,
  materials: [
    {
      name: "Optical glass",
      pbrMetallicRoughness: {
        baseColorFactor: [0.97, 0.99, 0.99, 0.24],
        metallicFactor: 0,
        roughnessFactor: 0.12,
      },
      alphaMode: "BLEND",
      doubleSided: true,
      extensions: { KHR_materials_transmission: { transmissionFactor: 0.88 } },
    },
    {
      name: "Frosted label",
      pbrMetallicRoughness: {
        baseColorFactor: [0.77, 0.86, 0.84, 1],
        metallicFactor: 0,
        roughnessFactor: 0.65,
      },
      alphaMode: "OPAQUE",
      doubleSided: true,
    },
  ],
  buffers: [{ byteLength: binary.length }],
  bufferViews,
  accessors,
  extensionsUsed: ["KHR_materials_transmission"],
};

const jsonChunk = Buffer.from(JSON.stringify(document));
const jsonPadding = (4 - (jsonChunk.length % 4)) % 4;
const paddedJson = Buffer.concat([jsonChunk, Buffer.alloc(jsonPadding, 0x20)]);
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
