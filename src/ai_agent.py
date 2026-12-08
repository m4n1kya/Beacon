"""Local LLM reasoning module for HVAC cooling setpoint optimization."""

import os
import re
import requests
from data_extractor import get_metrics

OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
OLLAMA_URL = f"{OLLAMA_BASE_URL}/api/generate"
MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5:1.5b")


def parse_cooling_setpoint(
    answer: str,
    default: float = 25.0,
    min_temp: float = 23.0,
    max_temp: float = 27.0,
) -> float:
    """Extract and clamp the recommended cooling setpoint from an LLM response."""
    match = re.search(r"Cooling Setpoint:\s*([0-9]+(?:\.[0-9]+)?)", answer)
    if not match:
        return default
    parsed = float(match.group(1))
    return max(min_temp, min(max_temp, parsed))


def ask_ai(metrics: dict) -> tuple[str, float]:
    """Query local Ollama model for an HVAC cooling setpoint recommendation."""
    prompt = f"""
You are an EnergyPlus building energy optimization expert.

Simulation Results:
- Average Outdoor Temperature: {metrics['outdoor_temperature']:.2f} °C
- Building Electricity: {metrics['building_electricity']:.2f} J
- Facility Electricity: {metrics['facility_electricity']:.2f} J

Recommend an optimal weekday cooling setpoint.

Rules:
- Return ONE cooling temperature between 23 and 27 °C.
- Write it exactly like this:

Cooling Setpoint: 25.0

Then explain:
1. Why you chose this temperature.
2. HVAC improvements.
3. Lighting improvements.
4. Estimated energy savings (%).

Keep the answer concise.
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL,
            "prompt": prompt,
            "stream": False,
        },
        timeout=60,
    )

    response.raise_for_status()
    answer = response.json()["response"]
    temperature = parse_cooling_setpoint(answer)
    return answer, temperature


if __name__ == "__main__":
    metrics = get_metrics()
    answer, temp = ask_ai(metrics)
    print("\n===== AI RESPONSE =====\n")
    print(answer)
    print(f"\nAI Temperature = {temp} °C")
