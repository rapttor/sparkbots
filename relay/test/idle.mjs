// Idle test: the relay marks silent people away and removes them after too long away. Needs a SHORT clock, so start the relay like this:
//
//   pnpm exec wrangler dev --var AWAY_AFTER_MIN:0.05 --var AWAY_KICK_MIN:0.1      (away after 3 s of silence, removed after 6 s away)
//   node test/idle.mjs
//
// Not for the deployed relay (its clock is 4 and 30 minutes).
const base = process.argv[2] ?? "ws://127.0.0.1:8787";
const room = "IDLE" + Math.floor(Math.random() * 1e6);
const mk = () => crypto.randomUUID().replaceAll("-", "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (label, ok) => { console.log(`${ok ? "PASS" : "FAIL"}  ${label}`); if (!ok) process.exitCode = 1; };

function open(name, extra = {}) {
  return new Promise((resolve) => {
    const ws = new WebSocket(`${base}/room/${room}`);
    const c = { ws, inbox: [], closeCode: null, send: (m) => ws.send(JSON.stringify(m)) };
    ws.onmessage = (e) => c.inbox.push(JSON.parse(e.data));
    ws.onclose = (e) => (c.closeCode = e.code);
    ws.onopen = () => { ws.send(JSON.stringify({ t: "hello", key: mk(), name: name, color: "#44aa88", ...extra })); resolve(c); };
  });
}
const waitFor = async (c, pred, ms) => { const end = Date.now() + ms; while (Date.now() < end) { const i = c.inbox.findIndex(pred); if (i >= 0) return c.inbox.splice(i, 1)[0]; await sleep(100); } return null; };
const welcome = (c) => waitFor(c, (m) => m.t === "welcome", 3000);

// Bob stays active (heartbeats); Alice knows about `idle`; Olga is an older client (does not)
const bob = await open("Bob", { idle: true }); const wb = await welcome(bob);
const alice = await open("Alice", { idle: true, ghost: true }); const wa = await welcome(alice);
const olga = await open("Olga"); const wo = await welcome(olga);
const beat = setInterval(() => { try { bob.send({ t: "alive" }); } catch {} }, 1000);

const awayA = await waitFor(bob, (m) => m.t === "away" && m.id === wa.id && m.on, 8000);
check("silent Alice is marked away by the relay", !!awayA);
const awayO = await waitFor(bob, (m) => m.t === "away" && m.id === wo.id && m.on, 8000);
check("so is silent Olga", !!awayO);
check("Bob, who keeps sending alive, is not marked away", !bob.inbox.some((m) => m.t === "away" && m.id === wb.id));

const count = await (await fetch(`${base.replace(/^ws/, "http")}/room/${room}/count`)).json();
check("the head count says 3 here, 2 of them away", count.n === 3 && count.away === 2);

const idle = await waitFor(alice, (m) => m.t === "idle", 12000);
check("Alice is told she was removed for being away too long", !!idle);
await sleep(400);
check("and her socket is closed with 4006", alice.closeCode === 4006);
const leave = await waitFor(bob, (m) => m.t === "leave" && m.id === wa.id, 3000);
check("the room sees a plain ghost: no message, not broken", leave?.ghost?.kind === "plain" && leave.ghost.text === "");
check("an older client that does not know `idle` is closed with 4003 (it will not reconnect in a loop)", (await sleep(1500), olga.closeCode === 4003));

clearInterval(beat);
bob.ws.close();
console.log(process.exitCode ? "\nSome checks failed." : "\nAll checks passed.");
process.exit();
