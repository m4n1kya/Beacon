import { NextResponse } from "next/server";
import { MONTHLY_TELEMETRY, SIMULATION_RESULTS } from "@/lib/beaconData";

export async function GET() {
  return NextResponse.json(
    {
      status: "healthy",
      service: "beacon-edge-api",
      version: "2.0.0",
      dataset_points: MONTHLY_TELEMETRY.length,
      recommended_setpoint_c: SIMULATION_RESULTS.recommended_temperature,
      endpoints: ["/api/health", "/api/results", "/api/telemetry"],
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
