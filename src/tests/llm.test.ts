import { describe, it, afterEach } from "node:test";
import assert from "node:assert";
import { config } from "../lib/llm.ts";

const KEYS = ["LLM_PROVIDER", "LLM_API_KEY", "LLM_MODEL", "LLM_BASE_URL"];

afterEach(() => {
  for (const k of KEYS) delete process.env[k];
});

describe("LLM config", () => {
  it("resolves orcarouter as a built-in provider", () => {
    process.env.LLM_PROVIDER = "orcarouter";
    process.env.LLM_API_KEY = "sk-orca-test";
    process.env.LLM_MODEL = "orcarouter/auto";
    delete process.env.LLM_BASE_URL;

    const cfg = config();
    assert.equal(cfg.provider, "orcarouter");
    assert.equal(cfg.baseUrl, "https://api.orcarouter.ai");
    assert.equal(cfg.format, "openai");
    assert.equal(cfg.model, "orcarouter/auto");
  });

  it("falls back to the known endpoint when LLM_BASE_URL is unset", () => {
    process.env.LLM_PROVIDER = "orcarouter";
    process.env.LLM_MODEL = "orcarouter/auto";
    delete process.env.LLM_BASE_URL;

    const cfg = config();
    assert.equal(cfg.baseUrl, "https://api.orcarouter.ai");
  });

  it("keeps OpenAI format for a custom LLM_BASE_URL", () => {
    process.env.LLM_PROVIDER = "custom";
    process.env.LLM_BASE_URL = "https://example.com/v1";
    process.env.LLM_MODEL = "some-model";
    delete process.env.LLM_API_KEY;

    const cfg = config();
    assert.equal(cfg.baseUrl, "https://example.com/v1");
    assert.equal(cfg.format, "openai");
  });
});
