import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const sourcePath = resolve("public/models/additional-assets/innerscene-compound-microscope-source.glb");
const outputPath = resolve("public/models/microscope.glb");
const bytes = await readFile(sourcePath);

if (bytes.toString("ascii", 0, 4) !== "glTF" || bytes.readUInt32LE(4) !== 2) {
  throw new Error("Expected a binary glTF 2.0 microscope source file.");
}

const jsonChunkLength = bytes.readUInt32LE(12);
const jsonStart = 20;
const document = JSON.parse(bytes.toString("utf8", jsonStart, jsonStart + jsonChunkLength).trim());
const binaryHeaderOffset = jsonStart + jsonChunkLength;
const binaryChunkLength = bytes.readUInt32LE(binaryHeaderOffset);
if (bytes.toString("ascii", binaryHeaderOffset + 4, binaryHeaderOffset + 8) !== "BIN\0") {
  throw new Error("The source GLB is missing its binary buffer.");
}
const binary = bytes.subarray(binaryHeaderOffset + 8, binaryHeaderOffset + 8 + binaryChunkLength);

const root = document.nodes.find((node) => node.name === "Compound microscope");
if (!root?.children) throw new Error("Could not find the compound microscope root node.");

const getNodeIndex = (name) => {
  const index = document.nodes.findIndex((node) => node.name === name);
  if (index < 0) throw new Error(`Missing source node: ${name}`);
  return index;
};

const slideIndex = getNodeIndex("Glass slide");
const slideMeshIndex = document.nodes[slideIndex].mesh;
const stageIndex = getNodeIndex("Mechanical stage");
const stageKnobsIndex = getNodeIndex("Stage knobs");
const nosepieceIndex = getNodeIndex("Nosepiece and objectives");

// Keep the source slide mesh in the downloaded source file; the active scene uses
// the separately addressable glass-slide.glb asset instead.
delete document.nodes[slideIndex].mesh;
document.nodes[slideIndex].name = "Embedded slide omitted; use glass-slide.glb";
document.nodes[slideIndex].extras = { omittedFromActiveScene: true };
document.meshes.splice(slideMeshIndex, 1);
for (const node of document.nodes) {
  if (node.mesh === slideMeshIndex) delete node.mesh;
  else if (node.mesh > slideMeshIndex) node.mesh -= 1;
}

const rootChildren = root.children.filter((index) => ![slideIndex, stageIndex, stageKnobsIndex, nosepieceIndex].includes(index));

const stagePivotY = 0.2005;
for (const index of [stageIndex, stageKnobsIndex]) {
  document.nodes[index].translation = [0, -stagePivotY, 0];
}
const stagePivotIndex = document.nodes.length;
document.nodes.push({
  name: "Mechanical stage focus pivot",
  translation: [0, stagePivotY, 0],
  children: [stageIndex, stageKnobsIndex],
  extras: { motion: "vertical focus travel; keep translation within the stage guides" },
});

const nosepiecePivot = [0, 0.318, -0.023];
document.nodes[nosepieceIndex].name = "Nosepiece and objective assembly";
document.nodes[nosepieceIndex].translation = nosepiecePivot.map((value) => -value);
const nosepiecePivotIndex = document.nodes.length;
document.nodes.push({
  name: "Nosepiece turret pivot",
  translation: nosepiecePivot,
  children: [nosepieceIndex],
  extras: { motion: "rotate around the optical axis to select an objective" },
});

root.children = [...rootChildren, stagePivotIndex, nosepiecePivotIndex];
document.asset.generator = "Omkareshwar Lab · CC0 source scene hierarchy preparation";
document.asset.extras = {
  ...(document.asset.extras ?? {}),
  localModifications: [
    "Added a vertical translation pivot for the mechanical stage and paired stage knobs.",
    "Added a nosepiece pivot centered on the turret axis.",
    "Omitted the embedded slide so glass-slide.glb can be positioned independently.",
  ],
};

const json = Buffer.from(JSON.stringify(document));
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

await writeFile(outputPath, Buffer.concat([header, jsonHeader, paddedJson, binaryHeader, paddedBinary]));
console.log(`Prepared ${outputPath} (${totalLength} bytes).`);
