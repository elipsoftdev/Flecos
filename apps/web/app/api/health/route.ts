export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json({ status: "alive", service: "flecos-web" }, { headers: { "Cache-Control": "no-store" } });
}
