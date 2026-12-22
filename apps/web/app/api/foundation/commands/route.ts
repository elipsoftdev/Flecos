import { executeFoundationCommand } from "../../../../../../packages/foundation/src/foundation/command-service.ts";
import { FoundationError } from "../../../../../../packages/foundation/src/foundation/domain.ts";
import { readLocalConfig } from "../../../../../../packages/foundation/src/config/local.ts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function readBody(request: Request): Promise<unknown> {
  if (!request.body) throw new FoundationError(400, "invalid_json");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        throw new FoundationError(413, "payload_too_large");
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    text += decoder.decode();
    try { return JSON.parse(text) as unknown; }
    catch { throw new FoundationError(400, "invalid_json"); }
  } finally { reader.releaseLock(); }
}

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  try {
    if (process.env.FLECOS_FOUNDATION_ENABLED !== "true") return new Response(null, { status: 404 });
    if (!readLocalConfig(process.env).enabled) return new Response(null, { status: 404 });
    const match = /^Bearer ([a-f0-9]{64})$/.exec(request.headers.get("authorization") || "");
    if (!match) throw new FoundationError(401, "unauthenticated");
    if (Number(request.headers.get("content-length") || "0") > 4096) throw new FoundationError(413, "payload_too_large");
    const body = await readBody(request);
    const result = await executeFoundationCommand(match[1], request.headers.get("idempotency-key"), body);
    return Response.json(result, { status: 200, headers });
  } catch (error) {
    const e = error instanceof FoundationError ? error : new FoundationError(503, "service_unavailable");
    return Response.json({ error: e.code }, { status: e.status, headers });
  }
}
