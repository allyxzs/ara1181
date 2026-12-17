import type { Summary } from "./core.ts";

function xml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function grafico(s: Summary): string {
  const max = Math.max(1, ...s.bars.map((b) => b.value));
  const h = 90 + s.bars.length * 44;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}">\n`;
  out += `<rect width="760" height="${h}" rx="24" fill="#06141f"/>\n`;
  out += `<text x="32" y="48" font-family="sans-serif" font-size="24" font-weight="bold" fill="#eaf7ff">ARA 1181 — Grief Guide</text>\n`;
  s.bars.forEach((bar, i) => {
    const y = 76 + i * 44;
    const w = Math.round((420 * bar.value) / max);
    out += `<text x="32" y="${y + 17}" font-family="sans-serif" font-size="15" fill="#eaf7ff">${xml(bar.label.slice(0, 30))}</text>\n`;
    out += `<rect x="300" y="${y}" width="${w}" height="22" rx="11" fill="#7dd3fc"/>\n`;
    out += `<text x="${312 + w}" y="${y + 17}" font-family="sans-serif" font-size="15" fill="#eaf7ff">${bar.value}%</text>\n`;
  });
  return out + "</svg>\n";
}
