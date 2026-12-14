# 3D asset audit

Audit date: 2026-12-12

## Active models

| Model | Measured geometry | Scene structure and material findings | Result |
| --- | --- | --- | --- |
| `public/models/microscope.glb` | 188.5 × 230 × 433.4 mm, Y-up, bench-level base origin; 9,680 triangles, 10 mesh objects, 13 materials, 16 embedded 1024 px JPEG images; 2.93 MB. | Realistic enamel, rubber, metal, and optical glass materials. The source scene separates arm, base, head, stage, condenser, focus knob pair and nosepiece/objective assembly. This prepared copy adds `Mechanical stage focus pivot` and `Nosepiece turret pivot`. The four objectives are one grouped assembly; the eyepieces are part of the binocular-head mesh; paired focus knobs share a mesh. | Active. Full-size in the preview. Stage and turret have explicit, meaningful pivots; no part is represented as independently addressable when it is not. |
| `public/models/blood-tube.glb` | 13 mm outside diameter × 101 mm overall height; Y-up; origin is centered under the tube. 3,852 triangles; 73 KB. | Four separately named meshes: transparent tube glass, contained blood, purple EDTA cap and stopper. Glass uses glTF transmission 0.98 / IOR 1.5; blood has its own opaque red material. | Active. At full scale. The contained blood is an independent mesh, not yet a pourable fluid simulation or stream. |
| `public/models/glass-slide.glb` | 75 × 25 × 1 mm slide body; Y-up; centered X/Z origin. 280 triangles; 10 KB. | Three separately named meshes: glass body, frosted label and 18 × 18 mm coverslip. The body/coverslip use optical transmission 0.88. | Active. Placed flat on the microscope stage, with its bottom aligned to the stage surface. |
| `public/models/additional-assets/blood-collection-tubes-rack.glb` | Delivered bounds 1.894 × 1.760 × 0.855 m. Preview scale 0.06 gives about 114 × 106 × 51 mm. 19,826 triangles; 1.63 MB. | One mesh, one opaque material, three embedded JPEG textures. | Active only as a secondary preview prop; its scale is normalized to a plausible benchtop rack size. |

## Reference models retained

- Mint's microscope reference is 19,668 triangles, one mesh, one material and three textures. Its delivered dimensions are 0.858 × 1.900 × 1.125 m, so it needs a scene scale adjustment; more importantly, the mesh does not expose named parts for purposeful staging.
- Mint's red-filled glass-tube reference is 18,782 triangles, one mesh, one opaque material and three textures. Its material is not a true transparent glass material and its red contents cannot be addressed separately.
- The original Innerscene microscope source is retained beside the active prepared copy. It has 10,004 triangles, 16 embedded 2048 px JPEG images and an 11.46 MB file size. Its textures were reduced to 1024 px in the active 2.93 MB copy. The source includes its own slide; that slide is omitted from the active scene so the standalone 75 mm slide is available for independent staging.

## Origins, bounds and orientation

All values below are in meters. Every source and active model is Y-up.

| File | Bounding box in local coordinates | Origin / orientation notes |
| --- | --- | --- |
| Active microscope | X: −0.090 to +0.0985; Y: 0 to 0.4334; Z: −0.125 to +0.105. | Source root is translated +0.0008 m on Y; the base bottom lands at Y=0. The active node pivots preserve the original world-space component positions. |
| Blood tube | X/Z: −0.00715 to +0.00715; Y: +0.0005 to +0.101. | Origin is centered below the tube; the preview offsets it −0.0005 m so its glass bottom touches the bench. Cap is purple EDTA style. |
| Glass slide | X: −0.0125 to +0.0125; Y: −0.0005 to +0.00066; Z: −0.0375 to +0.0375. | Origin is the center of the 75 × 25 × 1 mm body; long axis runs along Z. |
| Tube rack | X: −0.9458 to +0.9477; Y: −0.8817 to +0.8786; Z: −0.4288 to +0.4264. | Delivered origin is approximately the bounding-box center. Preview scale is 0.06 and `Center top` places it on the shared bench plane. |
| Mint microscope reference | X: −0.4293 to +0.4288; Y: −0.9499 to +0.9501; Z: −0.5618 to +0.5635. | Delivered around its center origin; one static mesh. |
| Mint glass-tube reference | X: −0.3280 to +0.3279; Y: −0.9526 to +0.9535; Z: −0.3257 to +0.3246. | Delivered around its center origin; one opaque mesh combining the pictured tube and liquid. |
| Innerscene source microscope | X: −0.090 to +0.0985; Y: about 0 to 0.4334 after its root translation; Z: −0.125 to +0.105. | Modeled at real-world meter scale. The source node graph exposes the physical assemblies before the local pivots are added. |

## Preview and motion readiness

The isolated preview route is `/asset-preview`; it loads these local paths only. Its microscope, slide and collection tube share real-world meter scale. The included rack is the only model scaled from its delivered unit cube-like dimensions.

The stage translation pivot and objective-turret rotation pivot are based on the corresponding physical assemblies. The contained blood mesh can be addressed independently. A later pour sequence still needs a deliberately authored fluid path/stream and continuity treatment; this inspection phase does not fake that effect with arbitrary object rotations.
