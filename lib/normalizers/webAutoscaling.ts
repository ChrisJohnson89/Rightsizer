import type { NormalizedWorkload } from "../../types/workload";

export function normalizeWebAutoscaling(input: NormalizedWorkload) {
  // TODO: Normalize autoscaling metrics (e.g., request rates, latency, headroom).
  return {
    workload: input,
    derivedSignals: {},
    notes: "Web autoscaling normalization not implemented."
  };
}
