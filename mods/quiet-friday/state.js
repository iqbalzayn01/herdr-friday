const priority = {blocked:5, error:5, working:4, done:3, unknown:2, idle:1};
const actions = [
  ["delegating", /delegat|dispatch|spawn|sub.?agent|membagi tugas|menugaskan/],
  ["reviewing", /review|verif|inspect|test|audit|memeriksa|menguji|validat/],
  ["reporting", /report|summar|recap|laporan|merangkum|finaliz/],
  ["planning", /plan|think|reason|analy|rencana|merancang|berpikir/]
];
export function selectPose(list, terms) {
  let best = null, score = 0;
  for (const a of list) {
    const rank = (priority[a.status] || 2)*10 + (a.focused ? 2 : 0) + (a.pinned ? 1 : 0);
    if (rank > score || (rank === score && a.seq > best.seq)) {
      best = a;
      score = rank;
    }
  }
  if (!best) return "idle";
  const t = terms.find(item => item.address === best.address);
  const report = t?.report || {};
  const state = report.state || best.status;

  const message = [report.msg,report.activity,report.reason,t?.labels?.activity].filter(Boolean).join(" ").toLowerCase();
  if (state === "error") return "blocked";
  if (state === "blocked") return /input|approv|confirm|question|permission|waiting|answer|persetujuan|menunggu/.test(message) ? "waiting" : "blocked";
  if (state === "done" || state === "idle") return state;
  if (state !== "working" || /^(unknown|unrecognized|tidak diketahui)$/.test(message)) return "unknown";
  if (terms.some(child => child.parent === best.address && child.status === "working")) return "delegating";
  for (const text of [message, (best.title || "").toLowerCase()]) {
    for (const [id, pattern] of actions) if (pattern.test(text)) return id;
  }
  return "running";
}
