/* Shared helpers for the social artwork pages (stills.html and the video-*.html pages). Classic script, defines globals.
   The mascot is the original SparkBots "spark bot" (same shape as presskit/artwork/logo-mark.svg). */
var SB = (function () {
  var FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
  var C = { bg: "#0f1218", panel: "#161b24", teal: "#4fd1c5", amber: "#ffb020", green: "#4ade80", red: "#f87171", blue: "#60a5fa", text: "#e3e8f0", dim: "#8591a5" };
  var DEFS = '<svg width="0" height="0" style="position:absolute"><defs>' +
    '<linearGradient id="sbBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a475c"/><stop offset="1" stop-color="#1e2531"/></linearGradient>' +
    '</defs></svg>';
  var VISOR = { working: C.teal, waiting: C.amber, asleep: "#2d4a6b", done: C.green, error: C.red, idle: "#3aa79d" };
  /** One spark bot. state: working|waiting|asleep|done|error|idle. Returns an inline <svg> string. */
  function bot(state, px, extra) {
    var v = VISOR[state] || C.teal, eyes = "";
    var asleep = state === "asleep", done = state === "done";
    if (asleep) eyes = '<path d="M38 68 q8 6 16 0 M66 68 q8 6 16 0" stroke="#0b0e13" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    else if (done) eyes = '<path d="M38 70 q8 -9 16 0 M66 70 q8 -9 16 0" stroke="#0b0e13" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    else eyes = '<ellipse cx="46" cy="66" rx="5" ry="7" fill="#0b0e13"/><ellipse cx="74" cy="66" rx="5" ry="7" fill="#0b0e13"/><circle cx="48" cy="63" r="1.8" fill="#fff" opacity=".85"/><circle cx="76" cy="63" r="1.8" fill="#fff" opacity=".85"/>';
    var beacon = state === "waiting" ? C.amber : (asleep ? "#3a475c" : v);
    return '<svg class="bot" width="' + px + '" height="' + (px * 124 / 120) + '" viewBox="0 0 120 124" ' + (extra || "") + '>' +
      '<line x1="60" y1="14" x2="60" y2="26" stroke="#8a96a8" stroke-width="5" stroke-linecap="round"/>' +
      '<circle class="beaconDot" cx="60" cy="10" r="8" fill="' + beacon + '"/>' +
      '<rect x="10" y="26" width="100" height="84" rx="30" fill="url(#sbBody)" stroke="#44516a" stroke-width="3"/>' +
      '<rect x="24" y="46" width="72" height="42" rx="21" fill="#0b0e13"/>' +
      '<rect x="28" y="50" width="64" height="34" rx="17" fill="' + v + '"/>' + eyes + '</svg>';
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function prog(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
  function easeInOut(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function easeBack(x) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function rnd(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  var CSS = 'html,body{margin:0;padding:0;background:' + C.bg + ';overflow:hidden}*{box-sizing:border-box}' +
    'body{font-family:' + FONT + ';color:' + C.text + '}' +
    '.stage{position:relative;overflow:hidden;background:' + C.bg + ';background-image:linear-gradient(rgba(227,232,240,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(227,232,240,.045) 1px,transparent 1px);background-size:40px 40px}' +
    '.glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(79,209,197,.34),rgba(79,209,197,0) 68%);pointer-events:none}' +
    '.abs{position:absolute}.teal{color:' + C.teal + '}.amber{color:' + C.amber + '}.dim{color:' + C.dim + '}';
  return { FONT: FONT, C: C, DEFS: DEFS, bot: bot, clamp: clamp, lerp: lerp, prog: prog, easeOut: easeOut, easeInOut: easeInOut, easeBack: easeBack, rnd: rnd, CSS: CSS };
})();
