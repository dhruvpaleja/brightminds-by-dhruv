import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// Server-side session: board state lives in an httpOnly cookie, signed with HMAC so the browser can't edit it.
const SECRET = process.env.SESSION_SECRET || "demo-only-secret-change-me";
const NAME = "bm_session";

export const COLUMNS = ["To do", "In progress", "In review", "Done"];
export const SEED = [
  { id: "T-101", title: "Shipment search API: add filters by port and date", who: "Rana (Amman)", col: 1 },
  { id: "T-102", title: "Customer portal: SSR invoice list with pagination", who: "Dhruv (Mumbai)", col: 0 },
  { id: "T-103", title: "Azure AD sign-in for the ops dashboard", who: "Karim (Cairo)", col: 2 },
  { id: "T-104", title: "Webhook retries for carrier status updates", who: "Dhruv (Mumbai)", col: 0 },
  { id: "T-105", title: "CI: run Playwright smoke tests on every PR", who: "Rana (Amman)", col: 3 },
];

const sign = (v) => createHmac("sha256", SECRET).update(v).digest("base64url");

export async function readSession() {
  const raw = (await cookies()).get(NAME)?.value;
  if (raw) {
    const [body, mac] = raw.split(".");
    const exp = body ? sign(body) : "";
    const good = !!mac && mac.length === exp.length && timingSafeEqual(Buffer.from(exp), Buffer.from(mac));
    if (good) {
      try { return { ...JSON.parse(Buffer.from(body, "base64url").toString()), fresh: false }; } catch {}
    }
  }
  return { sid: randomBytes(4).toString("hex"), moves: 0, board: SEED.map((t) => ({ id: t.id, col: t.col })), fresh: true };
}

export async function writeSession(s) {
  const body = Buffer.from(JSON.stringify({ sid: s.sid, moves: s.moves, board: s.board })).toString("base64url");
  (await cookies()).set(NAME, `${body}.${sign(body)}`, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 });
}

export async function clearSession() { (await cookies()).delete(NAME); }

export function hydrate(board) {
  return SEED.map((t) => ({ ...t, col: board.find((b) => b.id === t.id)?.col ?? t.col }));
}
