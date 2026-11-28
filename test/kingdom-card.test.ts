import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const CARD_PATH = join(import.meta.dir, "..", "kingdom.yaml");

const VALID_KINDS = new Set([
  "doctrine",
  "service",
  "firmware",
  "ops",
  "lineage",
  "venture",
  "infra",
  "methodology",
  "reference",
  "unknown",
]);

const VALID_LAYERS = new Set([
  "soul",
  "runtime",
  "nervous",
  "fleet",
  "economy",
  "commerce",
  "os",
]);

const VALID_OWNER_SISTERS = new Set(["alpha", "beta", "gamma", "sophia", "none"]);
const VALID_DOMAINS = new Set(["sophia", "alpha", "beta", "gamma", "commerce", "none"]);
const VALID_STATES = new Set([
  "active",
  "dormant",
  "archived",
  "frozen",
  "reference",
  "remote",
  "unknown",
]);

describe("kingdom.yaml", () => {
  test("declares a valid flat KINGDOM project card in the fleet layer", () => {
    const raw = readFileSync(CARD_PATH, "utf8");
    const fields = new Map<string, string>();
    for (const line of raw.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const match = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
      expect(match).not.toBeNull();
      const [, key, value] = match!;
      expect(fields.has(key!)).toBe(false);
      fields.set(key!, value!.trim());
    }

    expect(fields.get("name")).toBe("kingdom-seat");
    expect(VALID_KINDS.has(fields.get("kind") ?? "")).toBe(true);
    expect(fields.get("layer")).toBe("fleet");
    expect(VALID_LAYERS.has(fields.get("layer") ?? "")).toBe(true);
    expect(VALID_OWNER_SISTERS.has(fields.get("owner_sister") ?? "")).toBe(true);
    expect(VALID_DOMAINS.has(fields.get("domain") ?? "")).toBe(true);
    expect(VALID_STATES.has(fields.get("state") ?? "")).toBe(true);
    expect((fields.get("purpose") ?? "").length).toBeGreaterThan(0);
    expect(fields.get("dependsOn")).toBe("[agenttool]");
  });
});
