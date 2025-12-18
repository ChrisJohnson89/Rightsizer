import { NextResponse } from "next/server";

type AnalyzeRequestBody = {
  workload_type?: string;
  region?: string;
  current_instance?: string;
  metrics_upload?: unknown;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as AnalyzeRequestBody;
  const { workload_type, region, current_instance, metrics_upload } = body;

  // Stateless placeholder: log inputs for visibility only.
  console.log("Analyze request received", {
    workload_type,
    region,
    current_instance,
    metrics_upload
  });

  return NextResponse.json({
    status: "stub",
    message: "Analysis pipeline not implemented yet.",
    received: {
      workload_type,
      region,
      current_instance,
      metrics_upload
    }
  });
}
