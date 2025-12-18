import type { NormalizedWorkload } from "../../types/workload";

export function normalizeJumpHost(input: NormalizedWorkload) {
  // TODO: Normalize jump host metrics (e.g., SSH session counts, CPU patterns).
  return {
    workload: input,
    derivedSignals: {},
    notes: "Jump host normalization not implemented."
  };
}
