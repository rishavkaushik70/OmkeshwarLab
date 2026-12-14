"use client";

import dynamic from "next/dynamic";

const AssetPreviewScene = dynamic(() => import("./AssetPreviewScene"), {
  ssr: false,
  loading: () => <div className="asset-preview-loading">Loading local GLB assets…</div>,
});

export default function AssetPreviewClient() {
  return (
    <main className="asset-preview-page">
      <header className="asset-preview-header">
        <p className="asset-preview-eyebrow">Omkareshwar Lab · Asset inspection</p>
        <h1>Local 3D asset preview</h1>
        <p>Drag to orbit. Models load from the project’s local <code>public/models</code> files.</p>
      </header>
      <section className="asset-preview-canvas" aria-label="Combined local laboratory asset preview">
        <AssetPreviewScene />
      </section>
      <ul className="asset-preview-key" aria-label="Models in preview">
        <li><span className="asset-preview-dot microscope" />Compound microscope · full-size CC0 geometry</li>
        <li><span className="asset-preview-dot tube" />Blood collection tube · 4 separately addressable parts</li>
        <li><span className="asset-preview-dot slide" />Microscope slide · 75 × 25 × 1 mm</li>
        <li><span className="asset-preview-dot rack" />Three-position tube rack · shown at 6% source scale</li>
      </ul>
      <p className="asset-preview-note">The microscope exposes a stage travel pivot and a nosepiece turret pivot. Objective barrels, paired eyepieces and paired focus knobs remain grouped source meshes; the tube glass, blood, cap and stopper are separate. The slide is aligned on the microscope stage. Drag to orbit and inspect the assembly.</p>
      <style jsx>{`
        .asset-preview-page { min-height: 100vh; padding: clamp(24px, 5vw, 72px); background: #f4f7f5; color: #172f39; font-family: Arial, sans-serif; }
        .asset-preview-header { max-width: 860px; margin: 0 auto 24px; }
        .asset-preview-eyebrow { margin: 0 0 10px; color: #168d85; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        h1 { margin: 0; font-size: clamp(30px, 4vw, 52px); letter-spacing: -.04em; }
        .asset-preview-header > p:last-child { margin: 10px 0 0; color: #52636a; }
        .asset-preview-canvas { width: 100%; max-width: 1000px; height: min(62vh, 560px); min-height: 380px; margin: 0 auto; overflow: hidden; border: 1px solid #d8e2df; border-radius: 24px; background: radial-gradient(ellipse at 52% 15%, #fff 0, #e8efec 72%, #dce6e2 100%); }
        .asset-preview-loading { display: grid; height: min(62vh, 560px); min-height: 380px; place-items: center; color: #52636a; }
        .asset-preview-key { display: grid; max-width: 1000px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px 24px; margin: 22px auto 0; padding: 0; list-style: none; color: #344950; font-size: 14px; }
        .asset-preview-key li { display: flex; align-items: center; gap: 9px; }
        .asset-preview-dot { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 99px; background: #11766f; }
        .asset-preview-dot.tube { background: #a33c43; }
        .asset-preview-dot.slide { background: #70aaa5; }
        .asset-preview-dot.rack { background: #637d83; }
        .asset-preview-note { max-width: 1000px; margin: 18px auto 0; color: #65777d; font-size: 13px; }
        @media (max-width: 600px) { .asset-preview-canvas { min-height: 340px; height: 48vh; border-radius: 16px; } }
      `}</style>
    </main>
  );
}
