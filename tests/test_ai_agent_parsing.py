"""Tests for BEACON AI agent response extraction, bounds clamping, and config."""

import importlib
import ai_agent
import config


def test_parse_exact_format():
    text = "Simulation complete.\nCooling Setpoint: 25.5\nEstimated savings: 4.2%"
    assert ai_agent.parse_cooling_setpoint(text) == 25.5


def test_parse_integer_format():
    text = "Analysis shows:\nCooling Setpoint: 26\nOccupant comfort maintained."
    assert ai_agent.parse_cooling_setpoint(text) == 26.0


def test_parse_fallback():
    text = "Optimal setpoint recommended at moderate range without exact prefix."
    assert ai_agent.parse_cooling_setpoint(text) == 25.0


def test_parse_clamps_out_of_bounds_setpoint():
    assert ai_agent.parse_cooling_setpoint("Cooling Setpoint: 18.0") == 23.0
    assert ai_agent.parse_cooling_setpoint("Cooling Setpoint: 31.5") == 27.0


def test_env_configuration_overrides(monkeypatch):
    monkeypatch.setenv("ENERGYPLUS_EXE", "/usr/local/bin/energyplus")
    monkeypatch.setenv("OLLAMA_BASE_URL", "http://127.0.0.1:11435/")
    monkeypatch.setenv("OLLAMA_MODEL", "qwen2.5:3b")

    importlib.reload(config)
    importlib.reload(ai_agent)

    try:
        assert config.ENERGYPLUS_EXE == "/usr/local/bin/energyplus"
        assert ai_agent.OLLAMA_URL == "http://127.0.0.1:11435/api/generate"
        assert ai_agent.MODEL == "qwen2.5:3b"
    finally:
        monkeypatch.delenv("ENERGYPLUS_EXE", raising=False)
        monkeypatch.delenv("OLLAMA_BASE_URL", raising=False)
        monkeypatch.delenv("OLLAMA_MODEL", raising=False)
        importlib.reload(config)
        importlib.reload(ai_agent)
