import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demo } from "../src/core.ts";
import { grafico } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";

test("demo kpis", () => {
  const s = demo();
  assert.deepEqual(s.kpis, ["9", "4", "44%", "5"]);
  assert.equal(s.note_key, "note_pace");
  assert.equal(s.items[0].label, "Choose a support person");
  assert.equal(s.by_category.practical.total, 2);
});
test("next steps sorted by effort", () => {
  const s = demo();
  const efforts = s.items.map((i) => Number(i.value.replace("effort ", "")));
  assert.deepEqual(efforts, [...efforts].sort((a, b) => a - b));
});
test("all done / none done notes", () => {
  const done = analyze({ items: [{ title: "A", category: "care", done: true, effort: 1 }] });
  assert.equal(done.note_key, "note_done");
  assert.equal(done.kpis[2], "100%");
  const none = analyze({ items: [{ title: "A", category: "care", done: false, effort: 1 }] });
  assert.equal(none.note_key, "note_start");
});
test("validation", () => {
  assert.throws(() => analyze({}));
  assert.throws(() => analyze({ items: [] }));
  assert.throws(() => analyze({ items: [{ title: "A", category: "mars", done: true, effort: 1 }] }));
  assert.throws(() => analyze({ items: [{ title: "A", category: "care", done: true, effort: 9 }] }));
  assert.throws(() => analyze({ items: [{ title: "", category: "care", done: true, effort: 1 }] }));
});
test("grafico deterministic", () => {
  assert.equal(grafico(demo()), grafico(demo()));
  assert.ok(grafico(demo()).includes("ARA 1181"));
});
function i18nKeys(lang: string): string[] {
  const start = PAGE.indexOf(lang + ":{") + lang.length + 2;
  let seg = PAGE.slice(start);
  const end = seg.indexOf("},");
  if (end >= 0) seg = seg.slice(0, end);
  const keys = new Set<string>();
  for (const m of seg.matchAll(/(?:^|,)([a-zA-Z0-9_]+):"/g)) keys.add(m[1]);
  return [...keys].sort();
}
test("trilingual page: same keys en/pt/es, selector, saved preference, EN default", () => {
  const en = i18nKeys("en");
  assert.ok(en.length >= 15, en.join(","));
  assert.deepEqual(en, i18nKeys("pt"));
  assert.deepEqual(en, i18nKeys("es"));
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"',
    'localStorage.getItem("ara1181-lang")||"en"', 'localStorage.setItem("ara1181-lang"'])
    assert.ok(PAGE.includes(needle), needle);
});
test("trilingual READMEs exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(en.includes("does not replace") && en.includes("assets/demo.gif"));
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf-8");
  assert.ok(pt.includes("Não substitui") && pt.includes("README.md"));
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf-8");
  assert.ok(es.includes("No sustituye") && es.includes("README.md"));
});
