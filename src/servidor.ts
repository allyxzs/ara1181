import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 11810;

function send(res: ServerResponse, code: number, type: string, body: string): void {
  res.writeHead(code, { "Content-Type": type });
  res.end(body);
}

export function handle(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url ?? "/";
  if (req.method === "GET" && url === "/") return send(res, 200, "text/html; charset=utf-8", PAGE);
  if (req.method === "GET" && url === "/api/health")
    return send(res, 200, "application/json", `{"ok":true,"agente":"ara1181","porta":${PORT}}`);
  if (req.method === "GET" && url === "/api/demo")
    return send(res, 200, "application/json", JSON.stringify(demo()));
  if (req.method === "POST" && url === "/api/guide") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
    req.on("end", () => {
      try {
        send(res, 200, "application/json", JSON.stringify(analyze(JSON.parse(body))));
      } catch (e) {
        send(res, 400, "application/json", JSON.stringify({ error: String((e as Error).message ?? e) }));
      }
    });
    return;
  }
  send(res, 404, "application/json", `{"error":"not found"}`);
}

export function serve(): void {
  createServer(handle).listen(PORT, "127.0.0.1", () =>
    console.log(`ARA 1181 at http://127.0.0.1:${PORT}`));
}
