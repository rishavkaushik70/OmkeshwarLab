# 3D asset credits

This project keeps all model files local under `public/models/`. No production model is loaded from a third-party runtime URL.

| Asset | Local path | Source and license | Notes |
| --- | --- | --- | --- |
| Compound microscope | `public/models/microscope.glb` | [Innerscene Compound Microscope](https://www.innerscene.com/tools/library/3d-parts/compound-microscope-d5e4eabc) — CC0 1.0 / public domain; commercial use, modification and redistribution permitted; attribution not required. | Source GLB is retained at `public/models/additional-assets/innerscene-compound-microscope-source.glb`. The active copy has named stage and nosepiece pivots, omits its bundled slide and uses 1024 px JPEG textures optimized from the 2048 px source maps. |
| Blood collection tube rack | `public/models/additional-assets/blood-collection-tubes-rack.glb` | [Mint Blood Collection Tubes](https://mint.gg/free-3d-models/blood-collection-tubes) — CC0 1.0; commercial use permitted; attribution not required. | Kept as a static supporting prop. Its delivered scene is one mesh and one opaque material. |
| Static microscope reference | `public/models/additional-assets/mint-static-microscope-reference.glb` | [Mint Laboratory Microscope](https://mint.gg/free-3d-models/laboratory-microscope) — CC0 1.0; commercial use permitted; attribution not required. | Reference only; replaced as the active model because its delivered GLB is one static mesh. |
| Static glass tube reference | `public/models/additional-assets/mint-glass-test-tube-reference.glb` | [Mint Glass Test Tube](https://mint.gg/free-3d-models/glass-test-tube) — CC0 1.0; commercial use permitted; attribution not required. | Reference only; replaced because the delivered GLB uses one opaque mesh/material and does not expose the red contents separately. |
| Blood collection tube | `public/models/blood-tube.glb` | Custom geometry authored for this project; no third-party model or texture is used. | Four separate nodes: glass, blood, cap and stopper. |
| Glass microscope slide | `public/models/glass-slide.glb` | Custom geometry authored for this project; no third-party model or texture is used. | Three separate nodes: slide body, frosted label and coverslip. |

## License records

- The Innerscene source page describes the model as an original CC0 model and explicitly allows use, modification and redistribution, including commercial use: [source and license](https://www.innerscene.com/tools/library/3d-parts/compound-microscope-d5e4eabc).
- Mint marks the [microscope](https://mint.gg/free-3d-models/laboratory-microscope), [test tube](https://mint.gg/free-3d-models/glass-test-tube) and [tube rack](https://mint.gg/free-3d-models/blood-collection-tubes) CC0 1.0 and explicitly permits commercial use.
- The two custom models were created in this repository from procedural geometry. They contain no copied third-party meshes or textures.
