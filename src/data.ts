import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { services } from "./catalog";
import { Invite, first, available, resize, report } from "./rules";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim(),
  key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();
export const db =
  url && key
    ? createClient(url, key, {
        auth: { storage: AsyncStorage, detectSessionInUrl: false },
      })
    : null;
export type Board = {
  counts: Record<string, number>;
  mine: Invite[];
  received: { service: string; id: string; code: string; reported: boolean }[];
};
export const empty: Board = { counts: {}, mine: [], received: [] };
let seq = 0;
function make(service: string, code: string, capacity: number): Invite {
  return {
    id: String(++seq),
    service,
    code,
    capacity,
    assigned: 0,
    reports: 0,
    paused: false,
    created_at: new Date().toISOString(),
    seq,
  };
}
const samples = services.map(({ id, kind }, index) =>
  make(
    id,
    kind === "링크" ? "https://example.com/" + id : "TEST" + (index + 1),
    (index % 5) + 1,
  ),
);
const mine: Invite[] = [],
  received: Board["received"] = [],
  requests: string[] = [];
const reporters = new Map(samples.map((i) => [i.id, new Set<string>()]));
export async function connect() {
  if (!db) return;
  const { data, error } = await db.auth.getSession();
  if (error) throw error;
  if (!data.session) {
    const result = await db.auth.signInAnonymously();
    if (result.error) throw result.error;
  }
}
export async function read(): Promise<Board> {
  if (db) {
    const { data, error } = await db.rpc("dashboard");
    if (error) throw error;
    return data;
  }
  return {
    mine: [...mine],
    received: [...received],
    counts: Object.fromEntries(
      samples.map((i) => [
        i.service,
        received.some((r) => r.id === i.id) ? 0 : available(i),
      ]),
    ),
  };
}
export async function act(
  name: string,
  args: { s?: string; v?: string; k?: string; n?: number },
): Promise<string | undefined> {
  if (db) {
    const { data, error } = await db.rpc(name, args);
    if (error) throw error;
    return data;
  }
  const { s = "", v = "", n = 1, k } = args;
  if (name === "create_invite") {
    mine.unshift(make(s, v, n));
    return;
  }
  if (name === "submit_service_request") {
    requests.push(v);
    return;
  }
  if (name === "claim_invite") {
    const i = first(
      samples.filter((a) => !received.some((r) => r.id === a.id)),
      s,
    );
    if (!i) throw Error("받을 수 있는 초대장이 없어요");
    i.assigned++;
    received.unshift({ ...i, reported: false });
    return i.code;
  }
  if (name === "report_invite") {
    const r = received.find((a) => a.id === k)!;
    report(
      samples.find((a) => a.id === k)!,
      reporters.get(k!)!,
      "local",
    );
    r.reported = true;
    return;
  }
  const i = mine.find((a) => a.id === k)!;
  if (name === "set_invite_count") resize(i, n);
  if (name === "toggle_invite_pause") i.paused = !i.paused;
  if (name === "delete_invite") mine.splice(mine.indexOf(i), 1);
}
