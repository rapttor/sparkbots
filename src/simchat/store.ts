import { create } from "zustand";
import { AREAS, DESTRUCTIVE, SOURCES, isDestructive, type NodeDo, type SimNode, type SimThread } from "./schema";
import { earn } from "./earned";
import { allowedThreads, freshComposed, threadById } from "./data";
import { RECENT, chainTarget, follow, pickThread } from "./engine";
import { getSettings } from "./settings";
import { rateLimitedAt } from "../world/rateLimit";
import { useStore } from "../state/store";
import { revealFrom } from "./pacing";

export interface ChatLine { id: number; who: "bot" | "me"; text: string; at: number; tag?: string; do?: NodeDo[]; mood?: "overload" | "laugh" }
interface AgentChat {
  lines: ChatLine[];
  threadId: string | null;     // the thread in progress
  nodeId: string | null;       // the node whose options are showing (null once the thread ended)
  seen: string[];              // thread ids already told, in order
  unread: number;              // bot lines the user has not seen (chat closed)
  lastStartedAt: number;       // for the idle-initiation cooldown
  chain?: string;              // the finished thread's chain request ("random" or a thread id)
}
interface SimChatState {
  chats: Record<string, AgentChat>;
  openFor: string | null;      // agent whose chat is active (3D bubbles)
  from: number;                // index of the first line to reveal when the chat opened
  open: (agentId: string) => void;
  close: () => void;
  start: (agentId: string, threadId?: string) => void;
  /** Begin a thread about the chosen topic (undefined = any) right now, whatever was going on. */
  startTopic: (agentId: string, topic?: string) => void;
  choose: (agentId: string, optionId: string) => void;
  next: (agentId: string) => void;          // after an ended thread: chain or pick another
  initiate: (agentId: string) => boolean;   // idle start: a greeting with an unread dot; false if disabled
}

const KEY = "ao.simchat.history";
const MAX_LINES = 200;
let n = 0;
const empty = (): AgentChat => ({ lines: [], threadId: null, nodeId: null, seen: [], unread: 0, lastStartedAt: 0 });
function load(): Record<string, AgentChat> {
  try { const j = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, AgentChat>; for (const c of Object.values(j)) for (const l of c.lines) n = Math.max(n, l.id); return j; } catch { return {}; }
}
function save(c: Record<string, AgentChat>) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* private mode */ } }

// the latest chats you had, with any agent: they are not told again while there is something else to say
const RECENT_KEY = "ao.simchat.recent";
let recent: string[] = (() => { try { const j = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as unknown; return Array.isArray(j) ? j.filter((x): x is string => typeof x === "string") : []; } catch { return []; } })();
const remember = (id: string) => { recent = [...recent.filter((x) => x !== id), id].slice(-RECENT); try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch { /* private mode */ } };
// the bundled chats plus one freshly composed "Everything" chat (`carrying` on: it opens without a greeting)
const pool = (carrying = false): SimThread[] => [...allowedThreads(getSettings().filter), freshComposed(carrying, recent)];
const add = (c: AgentChat, who: "bot" | "me", text: string): ChatLine => { const l = { id: ++n, who, text, at: Date.now() }; c.lines = [...c.lines, l].slice(-MAX_LINES); return l; };

/** Rate-limit mode: the model service is limiting us, so simulated chat is what is left to do. */
export const isRateLimited = (): boolean => rateLimitedAt(useStore.getState().snapshot?.rateLimitedUntil);

export const useSimChat = create<SimChatState>((set, get) => {
  const update = (agentId: string, fn: (c: AgentChat) => void, extra?: Partial<SimChatState>) => {
    const chats = { ...get().chats }; const c = { ...(chats[agentId] ?? empty()) }; fn(c); chats[agentId] = c; save(chats); set({ chats, ...extra });
  };
  /** The bot says a node's lines. The first carries what the robot does; steaming or laughing also colours the bubbles. */
  const speak = (c: AgentChat, node: SimNode): ChatLine[] => node.say.map((s, i) => {
    const l = add(c, "bot", s);
    if (i === 0 && node.do) l.do = node.do;
    if (i === 0) { const first = node.do?.filter(isDestructive).filter((a) => earn(a)); if (first?.length) l.tag = `🏆 Earned: ${first.map((a) => DESTRUCTIVE[a]).join(", ")}`; }
    if (node.do?.includes("overload")) l.mood = "overload";
    else if (i === 0 && node.do?.includes("laugh")) l.mood = "laugh";
    return l;
  });
  /** Begin `t` for an agent: its opening lines, then the start node's options. */
  const begin = (agentId: string, t: SimThread, c: AgentChat) => {
    const node = t.nodes[t.start];
    const first = speak(c, node)[0]!;
    if (t.source) first.tag = `${SOURCES[t.source].icon} Heard from ${SOURCES[t.source].label}`;
    if (t.area) first.tag = `${AREAS[t.area].icon} Does not compute: ${AREAS[t.area].label}`;
    remember(t.id);
    c.threadId = t.id; c.seen = [...c.seen.filter((x) => x !== t.id), t.id].slice(-600);
    c.nodeId = node.end ? null : t.start; c.chain = node.end ? node.chain : undefined; c.lastStartedAt = Date.now();
    if (get().openFor !== agentId) c.unread += node.say.length;
  };
  return {
    chats: load(), openFor: null, from: 0,
    open: (agentId) => {
      const c0 = get().chats[agentId]; const total = c0?.lines.length ?? 0;
      const fresh = !c0 || total === 0 || !c0.nodeId; // nothing to continue: begin a new thread
      update(agentId, (c) => { c.unread = 0; }, { openFor: agentId, from: fresh ? total : revealFrom(total, c0?.unread ?? 0) });
      if (fresh) get().start(agentId);
    },
    close: () => set({ openFor: null }),
    start: (agentId, threadId) => update(agentId, (c) => {
      const t = (threadId ? threadById(threadId) : undefined) ?? pickThread(pool(), c.seen, Math.random, undefined, recent);
      if (t) begin(agentId, t, c);
    }),
    startTopic: (agentId, topic) => update(agentId, (c) => {
      const t = pickThread(pool(), c.seen, Math.random, topic, recent);
      if (t) begin(agentId, t, c);
    }),
    choose: (agentId, optionId) => update(agentId, (c) => {
      const t = c.threadId ? threadById(c.threadId) : undefined; if (!t || !c.nodeId) return;
      const opt = t.nodes[c.nodeId]?.options?.find((o) => o.id === optionId); const step = follow(t, c.nodeId, optionId);
      if (!opt || !step) return;
      add(c, "me", opt.label);
      speak(c, step.node);
      c.nodeId = step.node.end ? null : step.id; c.chain = step.node.end ? step.node.chain : undefined;
      if (get().openFor !== agentId) c.unread += step.node.say.length;
    }),
    next: (agentId) => update(agentId, (c) => {
      const t = c.threadId ? threadById(c.threadId) : undefined;
      const target = t && c.chain ? chainTarget({ say: [], end: true, chain: c.chain }, t, pool(true), c.seen, Math.random, recent) : null;
      const nt = target ?? pickThread(pool(true), c.seen, Math.random, t?.topic, recent);
      if (nt) begin(agentId, nt, c);
    }),
    initiate: (agentId) => {
      if (!getSettings().enabled) return false;
      const c = get().chats[agentId];
      if (c?.nodeId) return false; // a conversation is already waiting for the user
      get().start(agentId); return true;
    },
  };
});
