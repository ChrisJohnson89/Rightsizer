import type { NormalizedWorkload } from "../../types/workload";

export function normalizeVarnishCache(input: NormalizedWorkload) {
  // TODO: Normalize cache metrics (e.g., hit ratios, backend saturation).
  return {
    workload: input,
    derivedSignals: {},
    notes: "Varnish cache normalization not implemented."
  };
}
