export type WorkloadType = "jump_host" | "web_autoscaling" | "varnish_cache";

export type WorkloadInput = {
  workloadType: WorkloadType;
  region: string;
  currentInstance: string;
  metrics?: unknown;
};

export type NormalizedWorkload = {
  workloadType: WorkloadType;
  region: string;
  currentInstance: string;
  normalizedMetrics: unknown;
};
