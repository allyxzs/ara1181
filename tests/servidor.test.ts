import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handle } from "../src/servidor.ts";
import { DEMO_INPUT } from "../src/core.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = createServer(handle);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  try { await fn(`http://127.0.0.1:${addr.port}`); } finally { server.close(); }
}

test("health, demo and analyze endpoints", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(base + "/api/health")).json() as { porta: number };
    assert.equal(health.porta, 11810);
    const demo = await (await fetch(base + "/api/demo")).json() as { kpis: string[] };
    assert.deepEqual(demo.kpis, ["9", "4", "44%", "5"]);
    const ok = await fetch(base + "/api/guide", { method: "POST", body: JSON.stringify(DEMO_INPUT) });
    assert.equal(ok.status, 200);
    const bad = await fetch(base + "/api/guide", { method: "POST", body: "{bad" });
    assert.equal(bad.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="es"'));
  });
});
