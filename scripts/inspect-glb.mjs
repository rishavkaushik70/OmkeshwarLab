import { readFile, readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve("public/models");
const requestedFile = process.argv.slice(2).find((argument) => !argument.startsWith("--"))?.toLowerCase();
const summaryOnly = process.argv.includes("--summary");
const noComponents = process.argv.includes("--no-components");

async function listGlbs(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listGlbs(path) : entry.name.endsWith(".glb") ? [path] : [];
  }));
  return paths.flat();
}

function inspectJson(bytes) {
  if (bytes.toString("ascii", 0, 4) !== "glTF") throw new Error("Not a GLB file");
  const version = bytes.readUInt32LE(4);
  const totalLength = bytes.readUInt32LE(8);
  let offset = 12;
  const jsonLength = bytes.readUInt32LE(offset);
  const jsonType = bytes.toString("ascii", offset + 4, offset + 8);
  if (jsonType !== "JSON") throw new Error("GLB JSON chunk is missing");
  offset += 8;
  const json = JSON.parse(bytes.toString("utf8", offset, offset + jsonLength).trim());
  const jsonChunkEnd = 20 + jsonLength;
  const binaryLength = bytes.readUInt32LE(jsonChunkEnd);
  const binaryType = bytes.toString("ascii", jsonChunkEnd + 4, jsonChunkEnd + 8);
  if (binaryType !== "BIN\0") throw new Error("GLB binary chunk is missing");
  return { version, totalLength, json, binaryOffset: jsonChunkEnd + 8, binaryLength };
}

function readAccessor(bytes, binaryOffset, json, accessorIndex) {
  const accessor = json.accessors[accessorIndex];
  const view = json.bufferViews[accessor.bufferView];
  const componentBytes = accessor.componentType === 5126 || accessor.componentType === 5125 ? 4 : accessor.componentType === 5123 ? 2 : 1;
  const itemWidth = accessor.type === "VEC3" ? 3 : accessor.type === "VEC2" ? 2 : 1;
  const stride = view.byteStride ?? componentBytes * itemWidth;
  const offset = binaryOffset + (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  const values = new Array(accessor.count * itemWidth);
  for (let item = 0; item < accessor.count; item += 1) {
    for (let component = 0; component < itemWidth; component += 1) {
      const address = offset + item * stride + component * componentBytes;
      const value = accessor.componentType === 5126 ? bytes.readFloatLE(address)
        : accessor.componentType === 5125 ? bytes.readUInt32LE(address)
        : accessor.componentType === 5123 ? bytes.readUInt16LE(address)
        : bytes.readUInt8(address);
      values[item * itemWidth + component] = value;
    }
  }
  return { values, itemWidth };
}

function findConnectedComponents(bytes, binaryOffset, json, mesh) {
  const components = [];
  for (const primitive of mesh.primitives) {
    const positions = readAccessor(bytes, binaryOffset, json, primitive.attributes.POSITION).values;
    const indexAccessor = primitive.indices;
    if (indexAccessor === undefined) continue;
    const indices = readAccessor(bytes, binaryOffset, json, indexAccessor).values;
    const parent = new Int32Array(positions.length / 3);
    for (let index = 0; index < parent.length; index += 1) parent[index] = index;
    const find = (vertex) => {
      let root = vertex;
      while (parent[root] !== root) root = parent[root];
      while (parent[vertex] !== vertex) {
        const next = parent[vertex];
        parent[vertex] = root;
        vertex = next;
      }
      return root;
    };
    const union = (a, b) => {
      const rootA = find(a);
      const rootB = find(b);
      if (rootA !== rootB) parent[rootB] = rootA;
    };
    for (let face = 0; face < indices.length; face += 3) {
      union(indices[face], indices[face + 1]);
      union(indices[face + 1], indices[face + 2]);
    }
    const faceCounts = new Map();
    for (let face = 0; face < indices.length; face += 3) {
      const root = find(indices[face]);
      faceCounts.set(root, (faceCounts.get(root) ?? 0) + 1);
    }
    const stats = new Map([...faceCounts].map(([root, triangles]) => [root, {
      triangles,
      vertices: 0,
      min: [Infinity, Infinity, Infinity],
      max: [-Infinity, -Infinity, -Infinity],
    }]));
    for (let vertex = 0; vertex < parent.length; vertex += 1) {
      const component = stats.get(find(vertex));
      if (!component) continue;
      component.vertices += 1;
      for (let axis = 0; axis < 3; axis += 1) {
        component.min[axis] = Math.min(component.min[axis], positions[vertex * 3 + axis]);
        component.max[axis] = Math.max(component.max[axis], positions[vertex * 3 + axis]);
      }
    }
    components.push(...stats.values());
  }
  return components.sort((a, b) => b.triangles - a.triangles);
}

for (const file of await listGlbs(root)) {
  if (requestedFile && !file.toLowerCase().includes(requestedFile)) continue;
  const bytes = await readFile(file);
  const size = (await stat(file)).size;
  const { version, totalLength, json, binaryOffset } = inspectJson(bytes);
  const meshTriangles = json.meshes.map((mesh) => ({
    name: mesh.name,
    primitives: mesh.primitives.map((primitive) => {
      const accessor = primitive.indices === undefined ? undefined : json.accessors[primitive.indices];
      const indexCount = accessor?.count ?? json.accessors[primitive.attributes.POSITION]?.count ?? 0;
      return {
        name: json.materials?.[primitive.material]?.name ?? "unassigned",
        triangles: primitive.mode === 1 ? 0 : Math.floor(indexCount / 3),
      };
    }),
  }));
  const meshBounds = json.meshes.map((mesh, meshIndex) => {
    const positionAccessors = mesh.primitives.map((primitive) => json.accessors[primitive.attributes.POSITION]);
    const bounds = positionAccessors.filter((accessor) => accessor?.min && accessor?.max);
    return {
      mesh: mesh.name ?? `mesh-${meshIndex}`,
      min: [0, 1, 2].map((axis) => Math.min(...bounds.map((bound) => bound.min[axis]))),
      max: [0, 1, 2].map((axis) => Math.max(...bounds.map((bound) => bound.max[axis]))),
      dimensions: [0, 1, 2].map((axis) =>
        Math.max(...bounds.map((bound) => bound.max[axis])) - Math.min(...bounds.map((bound) => bound.min[axis])),
      ),
    };
  });
  const tree = [];
  const sceneNodes = json.scenes?.[json.scene ?? 0]?.nodes ?? [];
  const walk = (nodeIndex, depth = 0) => {
    const node = json.nodes[nodeIndex];
    tree.push({
      depth,
      node: node.name ?? `node-${nodeIndex}`,
      mesh: node.mesh,
      translation: node.translation ?? [0, 0, 0],
      rotation: node.rotation ?? [0, 0, 0, 1],
      scale: node.scale ?? [1, 1, 1],
    });
    (node.children ?? []).forEach((child) => walk(child, depth + 1));
  };
  sceneNodes.forEach((index) => walk(index));
  const materials = (json.materials ?? []).map((material) => ({
    name: material.name,
    alphaMode: material.alphaMode ?? "OPAQUE",
    transmission: material.extensions?.KHR_materials_transmission?.transmissionFactor ?? 0,
    baseColor: material.pbrMetallicRoughness?.baseColorFactor,
    roughness: material.pbrMetallicRoughness?.roughnessFactor,
    textureSlots: {
      baseColor: material.pbrMetallicRoughness?.baseColorTexture?.index,
      metallicRoughness: material.pbrMetallicRoughness?.metallicRoughnessTexture?.index,
      normal: material.normalTexture?.index,
    },
  }));
  console.log(JSON.stringify({
    file: file.replace(`${root}\\`, ""),
    bytes: size,
    glbVersion: version,
    declaredLength: totalLength,
    triangleCount: meshTriangles.flatMap((mesh) => mesh.primitives).reduce((sum, primitive) => sum + primitive.triangles, 0),
    meshCount: json.meshes.length,
    materials,
    textures: json.textures?.length ?? 0,
    images: (json.images ?? []).map((image) => ({ mimeType: image.mimeType, bufferView: image.bufferView })),
    meshTriangles,
    meshBounds,
    connectedComponents: noComponents ? undefined : json.meshes.map((mesh) => {
      const components = findConnectedComponents(bytes, binaryOffset, json, mesh);
      const significantComponents = components.filter((component) => component.triangles >= 50);
      return {
        mesh: mesh.name,
        componentCount: components.length,
        componentsWithAtLeast50Triangles: summaryOnly ? significantComponents.slice(0, 10) : significantComponents,
      };
    }),
    sceneGraph: tree,
  }, null, 2));
}
