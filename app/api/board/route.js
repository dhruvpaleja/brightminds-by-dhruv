import { readSession, hydrate, COLUMNS } from "../../../lib/session";

// Route handler: the same session board as JSON, for any separate client or API consumer.
export const dynamic = "force-dynamic";

export async function GET() {
  const s = await readSession();
  const tasks = hydrate(s.board).map((t) => ({ id: t.id, title: t.title, owner: t.who, status: COLUMNS[t.col] }));
  return Response.json({ session: s.fresh ? null : s.sid, moves: s.moves, tasks, servedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
