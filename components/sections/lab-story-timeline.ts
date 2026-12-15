export const labStoryPhases = [
  {
    eyebrow: "Stage 01 · Blood collection",
    title: "Every Sample Has a Story.",
    description: "Careful collection is the first step towards accurate diagnostics.",
  },
  {
    eyebrow: "Stage 02 · Sample preparation",
    title: "Precision Begins with Preparation.",
    description: "Every sample is handled with care before examination.",
  },
  {
    eyebrow: "Stage 03 · Microscopic examination",
    title: "Technology Meets Precision.",
    description: "Advanced diagnostic equipment supports careful laboratory examination.",
  },
  {
    eyebrow: "Stage 04 · Microscopic reveal",
    title: "From Sample to Insight.",
    description: "Better diagnostics. Better understanding.",
  },
] as const;

export const labStoryCompletion = {
  eyebrow: "Sample journey complete",
  title: "PRECISION IN EVERY SAMPLE.",
  description: "A clearer understanding begins with accurate diagnostics.",
} as const;

const phaseThresholds = [0.24, 0.46, 0.73] as const;

export function getLabStoryPhase(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  return phaseThresholds.findIndex((threshold) => clamped < threshold) < 0
    ? 3
    : phaseThresholds.findIndex((threshold) => clamped < threshold);
}

export function getLabStoryCopyIndex(progress: number) {
  return progress >= 0.984 ? 4 : getLabStoryPhase(progress);
}
