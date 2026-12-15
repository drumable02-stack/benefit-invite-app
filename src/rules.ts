export type Invite = {
  id: string;
  service: string;
  code: string;
  capacity: number;
  assigned: number;
  paused: boolean;
  seq: number;
  created_at: string;
  reports: number;
};
export function available(i: Invite) {
  return i.paused ? 0 : i.capacity - i.assigned;
}
export function first(list: Invite[], service: string) {
  return list
    .filter((i) => i.service === service && available(i) > 0)
    .sort(
      (a, b) => a.created_at.localeCompare(b.created_at) || a.seq - b.seq,
    )[0];
}
export function resize(i: Invite, n: number) {
  if (!Number.isInteger(n) || n < Math.max(1, i.assigned) || n > 50)
    throw Error("배정 수 이상 1~50명으로 설정해 주세요");
  i.capacity = n;
}
export function report(i: Invite, users: Set<string>, user: string) {
  if (users.has(user)) throw Error("이미 신고했어요");
  users.add(user);
  i.reports = users.size;
  if (i.reports >= 3) i.paused = true;
}
