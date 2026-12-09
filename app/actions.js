"use server";
import { revalidatePath } from "next/cache";
import { readSession, writeSession, clearSession, COLUMNS } from "../lib/session";

// Server actions: called straight from buttons, run only on the server, then re-render the page.
export async function moveTask(id, dir) {
  const s = await readSession();
  s.board = s.board.map((t) => (t.id === id ? { ...t, col: Math.max(0, Math.min(COLUMNS.length - 1, t.col + dir)) } : t));
  s.moves += 1;
  await writeSession(s);
  revalidatePath("/");
}

export async function resetBoard() {
  await clearSession();
  revalidatePath("/");
}
