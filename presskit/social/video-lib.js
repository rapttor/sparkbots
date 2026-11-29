/* Shared timeline helpers for the TikTok videos (1080x1920). Each page defines window.setT(seconds) and window.DURATION; render by seeking, never by real time. */
var V = (function () {
  var C = SB.C;
  document.head.insertAdjacentHTML("beforeend", "<style>" + SB.CSS +
    ".cap{position:absolute;left:50px;right:50px;text-align:center;font-weight:900;letter-spacing:-.025em;line-height:1.05;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.65),0 0 2px rgba(0,0,0,.8);opacity:0;will-change:transform,opacity}" +
    ".cap em{font-style:normal;color:" + C.teal + "}.cap i{font-style:normal;color:" + C.amber + "}" +
    ".bot{display:block;overflow:visible}" +
    ".mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}</style>");
  var stage = document.createElement("div"); stage.className = "stage"; stage.style.cssText = "width:1080px;height:1920px;position:relative";
  stage.innerHTML = SB.DEFS; document.body.appendChild(stage);
  function add(parent, html, css, cls) { var d = document.createElement("div"); d.className = "abs " + (cls || ""); d.style.cssText = css || ""; d.innerHTML = html || ""; (parent || stage).appendChild(d); return d; }
  /** Caption that pops in at t0 and fades out at t1. y in px from top (TikTok-safe: keep between 250 and 1450). */
  function caption(html, y, size, t0, t1) { var d = add(stage, html, "top:" + y + "px;font-size:" + size + "px", "cap"); d._t0 = t0; d._t1 = t1; caps.push(d); return d; }
  var caps = [];
  function updateCaps(t) {
    caps.forEach(function (d) {
      var a = SB.prog(t, d._t0, d._t0 + .28), b = 1 - SB.prog(t, d._t1 - .22, d._t1);
      var o = Math.min(a, b); d.style.opacity = o;
      d.style.transform = "translateY(" + ((1 - SB.easeOut(a)) * 40) + "px) scale(" + (.92 + .08 * SB.easeBack(a)) + ")";
    });
  }
  function wordmark(y, size) { return add(stage, 'Spark<span class="teal">Bots</span>', "left:0;right:0;text-align:center;top:" + y + "px;font-size:" + size + "px;font-weight:800;letter-spacing:-.02em"); }
  return { C: C, stage: stage, add: add, caption: caption, updateCaps: updateCaps, wordmark: wordmark };
})();
