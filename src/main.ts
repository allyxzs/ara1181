import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, type Summary } from "./core.ts";
import { grafico } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printSummary(s: Summary, lang: string, demoMode: boolean): void {
  const names: Record<string, string> = { en: "Grief Guide", pt: "Guia de Luto", es: "Guía de Duelo" };
  const tails: Record<string, string> = {
    en: `${s.done}/${s.total} done · progress ${s.progress}%`,
    pt: `${s.done}/${s.total} feitos · progresso ${s.progress}%`,
    es: `${s.done}/${s.total} hechos · progreso ${s.progress}%`,
  };
  console.log(`ARA 1181 — ${names[lang] ?? names.en}${demoMode ? " (demo, 2026-12-17)" : ""}`);
  for (const it of s.items) console.log(`- ${it.label.padEnd(38)} ${it.value}  ${it.detail}`);
  console.log(tails[lang] ?? tails.en);
}

const args = process.argv.slice(2);
let lang = "en";
const rest: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && i + 1 < args.length) lang = args[++i];
  else rest.push(args[i]);
}
const cmd = rest[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1181 1.0.0");
  else if (cmd === "demo") printSummary(demo(), lang, true);
  else if (cmd === "guide") {
    if (!rest[1]) throw new Error("usage: ara1181 guide <file.json>");
    printSummary(analyze(JSON.parse(readFileSync(rest[1], "utf-8"))), lang, false);
  } else if (cmd === "grafico") {
    const svg = grafico(demo());
    if (rest[1]) writeFileSync(rest[1], svg); else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else throw new Error("usage: ara1181 [demo|guide <file.json>|grafico [path]|serve|--version] [--lang en|pt|es]");
} catch (e) {
  console.error("error:", (e as Error).message);
  process.exit(1);
}
