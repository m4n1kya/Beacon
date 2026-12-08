import { NextResponse } from "next/server";
import { SIMULATION_RESULTS } from "@/lib/beaconData";

export async function GET() {
  return NextResponse.json(SIMULATION_RESULTS, {
    headers: {
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
