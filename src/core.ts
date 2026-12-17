// ARA 1181 core: grief guide progress (pure, testable, zero dependencies).
export const CATEGORIES = ["practical", "people", "care", "memory", "future"] as const;

export interface GuideItem { title: string; category: string; done: boolean; effort: number }
export interface Row { label: string; detail: string; value: string }
export interface Summary {
  kpis: [string, string, string, string]; items: Row[]; note_key: string;
  total: number; done: number; progress: number;
  by_category: Record<string, { done: number; total: number }>;
  bars: { label: string; value: number }[];
}

export function analyze(input: unknown): Summary {
  const items = (input as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty array");
  const parsed: GuideItem[] = items.map((raw, i) => {
    const it = raw as Partial<GuideItem>;
    if (typeof it.title !== "string" || it.title.trim() === "") throw new Error(`items[${i}].title required`);
    if (typeof it.category !== "string" || !(CATEGORIES as readonly string[]).includes(it.category))
      throw new Error(`items[${i}].category must be one of ${CATEGORIES.join("/")}`);
    if (typeof it.done !== "boolean") throw new Error(`items[${i}].done must be boolean`);
    if (typeof it.effort !== "number" || it.effort < 1 || it.effort > 3)
      throw new Error(`items[${i}].effort must be 1..3`);
    return { title: it.title, category: it.category, done: it.done, effort: it.effort };
  });
  const by_category: Summary["by_category"] = {};
  for (const c of CATEGORIES) by_category[c] = { done: 0, total: 0 };
  for (const it of parsed) {
    by_category[it.category].total++;
    if (it.done) by_category[it.category].done++;
  }
  const categories = CATEGORIES.filter((c) => by_category[c].total > 0).length;
  const done = parsed.filter((i) => i.done).length;
  const progress = Math.round((100 * done) / parsed.length);
  const next = parsed.filter((i) => !i.done)
    .sort((a, b) => a.effort - b.effort || a.title.localeCompare(b.title))
    .slice(0, 5);
  const rows: Row[] = next.map((i) => ({
    label: i.title, detail: i.category, value: "effort " + i.effort,
  }));
  const bars = CATEGORIES.filter((c) => by_category[c].total > 0).map((c) => ({
    label: c, value: Math.round((100 * by_category[c].done) / by_category[c].total),
  }));
  const note_key = done === parsed.length ? "note_done" : done === 0 ? "note_start" : "note_pace";
  return {
    kpis: [String(parsed.length), String(done), progress + "%", String(categories)],
    items: rows, note_key, total: parsed.length, done, progress, by_category, bars,
  };
}

export const DEMO_INPUT: unknown = {"items": [{"title": "Request death certificates", "category": "practical", "done": true, "effort": 2}, {"title": "Notify bank and subscriptions", "category": "practical", "done": false, "effort": 3}, {"title": "Tell close friends", "category": "people", "done": true, "effort": 1}, {"title": "Choose a support person", "category": "people", "done": false, "effort": 1}, {"title": "Regular meals and water", "category": "care", "done": false, "effort": 1}, {"title": "Short daily walk", "category": "care", "done": true, "effort": 1}, {"title": "Keep one photo nearby", "category": "memory", "done": true, "effort": 1}, {"title": "Write a letter, unsent", "category": "memory", "done": false, "effort": 2}, {"title": "Plan the next month loosely", "category": "future", "done": false, "effort": 2}]};
export function demo(): Summary { return analyze(DEMO_INPUT); }
