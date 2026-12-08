export interface SimulationMetrics {
  outdoor_temperature: number;
  building_electricity: number;
  facility_electricity: number;
}

export interface SimulationResults {
  project: string;
  baseline: SimulationMetrics;
  optimized: SimulationMetrics;
  savings_percent: number;
  recommended_temperature: number;
}

export interface TelemetryPoint {
  timeIndex: number;
  month: string;
  temperature: number;
  electricity: number;
}

export const BASELINE_SETPOINT_C = 23.9;

export const SIMULATION_RESULTS: SimulationResults = {
  project: "BEACON",
  baseline: {
    outdoor_temperature: 25.578812785388127,
    building_electricity: 257872140000.0,
    facility_electricity: 377653423039.6244,
  },
  optimized: {
    outdoor_temperature: 25.578812785388127,
    building_electricity: 257872140000.0,
    facility_electricity: 364161184778.8737,
  },
  savings_percent: 3.57265085859821,
  recommended_temperature: 25.0,
};

/**
 * Monthly telemetry data extracted from EnergyPlus SQLite simulation.
 * TimeIndex = hour of year, Temperature in °C, Electricity in Watts.
 */
export const MONTHLY_TELEMETRY: TelemetryPoint[] = [
  { timeIndex: 744,  month: "Jan", temperature: 15.175,  electricity: 13184787015.267 },
  { timeIndex: 1416, month: "Feb", temperature: 15.9625, electricity: 12143124337.441 },
  { timeIndex: 2160, month: "Mar", temperature: 24.575,  electricity: 13848189331.712 },
  { timeIndex: 2880, month: "Apr", temperature: 31.325,  electricity: 14746939125.350 },
  { timeIndex: 3624, month: "May", temperature: 27.5625, electricity: 16712089150.751 },
  { timeIndex: 4344, month: "Jun", temperature: 31.3125, electricity: 16562598806.235 },
  { timeIndex: 5088, month: "Jul", temperature: 26.025,  electricity: 18895444962.868 },
  { timeIndex: 5832, month: "Aug", temperature: 28.875,  electricity: 17531361710.505 },
  { timeIndex: 6552, month: "Sep", temperature: 29.1875, electricity: 15921209033.170 },
  { timeIndex: 7296, month: "Oct", temperature: 21.3,    electricity: 16294085118.700 },
  { timeIndex: 8016, month: "Nov", temperature: 17.3125, electricity: 13320278032.147 },
  { timeIndex: 8760, month: "Dec", temperature: 12.875,  electricity: 12920485765.294 },
];

export const DASHBOARD_TELEMETRY = MONTHLY_TELEMETRY.map((point) => ({
  month: point.month,
  temperature: Number(point.temperature.toFixed(2)),
  electricity: Number((point.electricity / 1e9).toFixed(2)),
}));

export const BUILDING_INFO: [string, string][] = [
  ["Simulation Engine", "EnergyPlus 26.1"],
  ["Weather File", "weather.epw"],
  ["Outdoor Temperature", "25.58 °C"],
  ["Cooling Setpoint (Baseline)", "23.9 °C"],
  ["Cooling Setpoint (Optimized)", "25.0 °C"],
  ["HVAC Status", "Operational"],
  ["Optimization Mode", "Closed Loop"],
];

export function formatEnergy(joules: number): string {
  if (joules > 1e9) return (joules / 1e9).toFixed(2) + " GJ";
  if (joules > 1e6) return (joules / 1e6).toFixed(2) + " MJ";
  return joules.toFixed(2) + " J";
}
