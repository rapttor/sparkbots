// The ten "live footage" scenes: real app, portrait phone layout, demo data only. Each scene: query, steps(x) driving the UI, and captions [from s, to s, html, size] timed from the start of the recording.
const S = (ms) => new Promise((r) => setTimeout(r, ms));
const newGame = async (x, game) => { await x.text("🎮 Games"); await S(900); await x.text("🎮 New game"); await S(700); if (game) { await x.select(game); await S(500); } };
const flyToFirstProject = async (x) => { await x.menu("Teams"); await S(1200); await x.title("Fly the 3D camera to this project"); await S(600); await x.hideDock(); await S(6500); };

export const SCENES = {
  race: { file: "07-real-footage-follow-the-race", query: "&fixture=40",
    steps: async (x) => { await S(900); await newGame(x, "Race"); await x.text("Watch (agents only)"); await S(5000); await x.key("c"); await S(1500); await x.wheel(200, 2); await S(7500); },
    caps: [[0.3, 4.0, "Idle agents <em>race.</em>", 96], [4.4, 9.0, "Live standings.<br>Lap by lap.", 92], [9.4, 14.5, "All in <i>3D.</i><br>On your laptop.", 92]] },
  holodeck: { file: "08-real-footage-holodeck-beam-to-the-agent", query: "&fixture=40",
    steps: async (x) => { await S(1200); await x.key("c"); await S(900); await x.wheel(250, 2); await S(1800); await x.key(" "); await S(2200); await x.click(149, 304); await S(4200); },
    caps: [[0.3, 3.4, "An agent<br>needs <i>you.</i>", 100], [3.8, 6.4, "Press <em>Space.</em>", 100], [6.8, 11.5, "Click. <em>Beam.</em><br>No walking.", 96]] },
  meeting: { file: "09-real-footage-agents-follow-you-to-the-meeting", query: "&fixture=40",
    steps: async (x) => { await S(1200); await x.key("r"); await S(5000); await x.goRoom("Conference room"); await S(6500); await x.key("q"); await S(4500); },
    caps: [[0.3, 5.0, "Press <em>R.</em><br>Waiting agents come.", 90], [5.4, 11.0, "They <i>follow</i> you.", 96], [11.4, 15.0, "Into the<br><em>meeting room.</em>", 96], [15.4, 18.2, "One message.<br>All of them.", 92]] },
  carma: { file: "10-real-footage-carmageddon-monster-truck", query: "&fixture=40",
    steps: async (x) => { await S(900); await newGame(x, "Race");
      await x.run(`(()=>{const s=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.text.includes('Monster')));const o=[...s.options].find(o=>o.text.includes('Monster'));Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,o.value);s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
      await x.run(`(()=>{const l=[...document.querySelectorAll('label')].find(l=>l.textContent.includes('Carmageddon'));l&&l.querySelector('input')?.click()})()`); await S(400);
      await x.text("Start carmageddon"); await S(3500); await x.down("w"); await S(4500); await x.hold("a", 600); await S(3000); await x.hold("d", 700); await S(3500); await x.up("w"); },
    caps: [[0.3, 4.0, "<i>Carmageddon</i><br>mode.", 100], [4.4, 9.5, "Monster truck.<br><em>Nitro.</em> Smoke.", 92], [10, 16.5, "Idle agents.<br>Very bad idea.", 92]] },
  unity: { file: "11-real-footage-unity-lobby", query: "&unitycrowd=10",
    steps: async (x) => { await S(2500); await x.hold("w", 2200); await S(500); await x.hold("d", 1200); await S(800); await x.click(200, 854); await S(300); for (const ch of "hello from the office!") { await x.key(ch); await S(60); } await x.key("Enter"); await S(5000); },
    caps: [[0.3, 4.0, "<em>Unity.</em><br>The public lobby.", 96], [4.4, 9.0, "Meet people who run<br>their own offices.", 80], [9.4, 14.0, "Opt-in. Off by default.", 80]], note: "demo crowd" },
  cooler: { file: "12-real-footage-watercooler-chat-with-an-opencode-agent", query: "&fixture=40", note: "scripted chat, cosmetic", trim: [36, 67.8],
    steps: async (x) => { await flyToFirstProject(x); await x.wheel(250, 2); await S(2200);
      const pts = []; for (let y = 280; y <= 560; y += 30) for (let px = 40; px <= 500; px += 30) pts.push([px, y]);
      const idle = `(()=>{const a=document.querySelector('.am-item');if(!a)return false;const t=(a.closest('div')?.parentElement?.innerText||'').slice(0,160);return !/working|waiting|error/.test(t)})()`;
      await x.scan(idle, pts); await S(2000); await x.has("Water cooler chat"); await S(7500);
      await x.has("Change the topic"); await S(1200); await x.has("Gossip"); await S(9000); await x.key("1"); await S(8000); },
    caps: [[0.3, 3.6, "Click an agent.", 100], [3.9, 9.0, "Water cooler <em>chat.</em>", 92], [9.4, 17.0, "Pick a topic:<br><i>gossip.</i>", 92], [17.4, 29, "Your agents have<br>opinions.", 92]] },
  sushi: { file: "13-real-footage-ordering-sushi", query: "&fixture=40", note: "cosmetic order",
    steps: async (x) => { await x.key("c"); await S(1000); await x.wheel(280, 3); await S(1800); await x.title("\u{1F37D}"); await S(900); await x.has("Go there"); await S(8000); await x.key("c"); await S(2000);
      await x.hold("]", 900); await S(600); await x.hold("[", 1800); await S(1000);
      const pts = []; for (const dy of [0, -20, 20, -40, 40]) for (const dx of [0, -25, 25, -50, 50]) pts.push([175 + dx, 350 + dy]);
      await x.scan(`[...document.querySelectorAll('button')].some(b=>b.textContent.includes('Sushi'))`, pts); await S(2500); await x.has("Sushi"); await S(11000); },
    caps: [[0.3, 8.0, "Lunch break.", 100], [8.5, 16.0, "Walk to the<br><em>restaurant.</em>", 92], [16.5, 22.0, "Order <em>sushi.</em>", 100], [22.5, 31, "Agents keep working.<br>You eat.", 88]] },
  pong: { file: "14-real-footage-ping-pong-against-an-agent", query: "&fixture=40",
    steps: async (x) => { await S(900); await newGame(x, "Table tennis"); await x.text("🎮 Play vs agent"); await S(3500); await x.wheel(200, 3); await S(1500);
      for (let i = 0; i < 6; i++) { await x.hold(i % 2 ? "ArrowUp" : "ArrowDown", 700); await S(500); } await S(2000); },
    caps: [[0.3, 4.0, "Play <em>ping-pong</em><br>against an agent.", 88], [4.4, 9.0, "Arrow keys.<br>Real rally.", 92], [9.4, 14.0, "Scores. <i>Rankings.</i>", 92]] },
  board: { file: "15-real-footage-checking-the-task-list", query: "&fixture=40",
    steps: async (x) => { await S(1200); await x.menu("Board"); await S(3500); await x.select("api-gateway"); await S(3000); await x.select("All teams"); await S(3000); },
    caps: [[0.3, 4.0, "Your <em>task list.</em>", 100], [4.4, 8.5, "Backlog to Done.", 96], [8.9, 12.5, "Hand a card<br>to an <em>agent.</em>", 92]] },
  data: { file: "16-real-footage-searching-the-data-room", query: "&fixture=40",
    steps: async (x) => { await S(1200); await x.menu("Data room"); await S(2200); await x.click(240, 143); await S(300);
      for (const ch of "memory leak") { await x.key(ch); await S(110); } await S(3500);
      await x.run(`(()=>{const i=document.querySelector("input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(i,"");i.dispatchEvent(new Event("input",{bubbles:true}));i.focus()})()`); await S(700); for (const ch of "rate limit") { await x.key(ch); await S(110); } await S(3500); },
    caps: [[0.3, 4.5, "Search everything<br>your agents <em>said.</em>", 88], [4.9, 9.0, "Every project.<br>Every session.", 92], [9.4, 14.0, "Find that one<br><i>conversation.</i>", 92]] },
};
