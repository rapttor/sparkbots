/* Opening scenes for: conspiracy, botsturn, terms, horoscope. Same rules as watercooler-hooks.js. */
Object.assign(HOOKS, (function () {
  var C = SB.C, P = SB.prog, E = SB.easeOut, B = SB.easeBack, L = SB.lerp;
  var WHITE = "#e6eaf2", PURPLE = "#c084fc", PINK = "#f472b6", FULL = "left:0;top:0;width:1080px;height:1920px";
  /** Pop an element in at `at` (scale with overshoot). */
  function pop(el, t, at, extra) { var a = P(t, at, at + .35); el.style.opacity = Math.min(1, a * 3); el.style.transform = "scale(" + (.3 + .7 * B(a)) + ")" + (extra || ""); }
  function shake(t, amount) { return "translate(" + Math.sin(t * 91) * amount + "px," + Math.cos(t * 77) * amount + "px)"; }
  /** A single emoji (or short mark) that is moved around with transforms. */
  function sprite(h, layer, ch, size) { return h.add(layer, ch, "left:0;top:0;width:" + size * 1.4 + "px;text-align:center;font-size:" + size + "px;line-height:1.2;opacity:0"); }
  /** Centre a sprite on (x, y). */
  function put(el, x, y, opacity, extra) { var s = parseFloat(el.style.fontSize); el.style.opacity = opacity; el.style.transform = "translate(" + (x - s * .7) + "px," + (y - s * .6) + "px)" + (extra || ""); }

  return {
    // a corkboard fills with photos, red string connects them, a stamp slams down
    corkboard: function (h) {
      var board = h.add(h.back, "", "left:40px;top:280px;width:1000px;height:1230px;border-radius:30px;border:24px solid #5a3a22;box-shadow:0 40px 90px rgba(0,0,0,.7),inset 0 0 90px rgba(60,30,8,.75);background-color:#a8743f;background-image:radial-gradient(rgba(70,38,12,.55) 3px,transparent 4px),radial-gradient(rgba(240,200,140,.4) 2px,transparent 3px);background-size:47px 53px,31px 29px");
      var shots = [ // x, y, tilt, picture, caption
        [90, 330, -7, "🖨️", "knows"], [410, 350, 4, "🪴", "listening"], [730, 325, 8, SB.bot("waiting", 150), "who??"],
        [80, 1190, 6, "☕", "3 a.m."], [415, 1215, -4, h.burst[0], "proof"], [740, 1175, -8, SB.bot("asleep", 150), "asleep?"],
      ];
      var order = [0, 5, 2, 3, 1, 4];
      var photos = shots.map(function (s) {
        return h.add(h.back, '<div style="margin:16px 16px 0;height:176px;border-radius:6px;background:linear-gradient(#33405c,#161c2a);display:flex;align-items:center;justify-content:center;font-size:118px;line-height:1">' + s[3] + '</div><div style="text-align:center;font:italic 700 40px/66px Georgia,serif;color:#2a2018">' + s[4] + '</div><div style="position:absolute;left:104px;top:-18px;width:42px;height:42px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fca5a5,#b91c1c 70%);box-shadow:0 10px 12px rgba(0,0,0,.5)"></div>',
          "left:" + s[0] + "px;top:" + s[1] + "px;width:250px;height:268px;background:#f6f0e2;box-shadow:0 20px 30px rgba(0,0,0,.55);opacity:0");
      });
      var pin = shots.map(function (s) { return [s[0] + 125, s[1] + 4]; });
      var links = [[0, 5, .4], [5, 2, .55], [2, 3, .7], [3, 1, .85], [1, 4, 1.0], [4, 0, 1.15], [0, 2, 1.3]];
      var web = h.add(h.back, '<svg width="1080" height="1920" viewBox="0 0 1080 1920">' + links.map(function (l) {
        var a = pin[l[0]], b = pin[l[1]];
        return '<path d="M' + a[0] + " " + a[1] + " Q" + (a[0] + b[0]) / 2 + " " + ((a[1] + b[1]) / 2 + 55) + " " + b[0] + " " + b[1] + '" pathLength="100" stroke="#e11d2e" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="100 100" stroke-dashoffset="100" style="filter:drop-shadow(0 10px 5px rgba(0,0,0,.45))"/>';
      }).join("") + "</svg>", FULL);
      var strings = web.querySelectorAll("path");
      var lamp = h.add(h.back, "", FULL + ";background:radial-gradient(circle at 50% 42%,rgba(255,220,150,.08),rgba(8,6,12,.72) 75%)");
      var stamp = h.big(h.text(0), 650, 140, "left:90px;width:900px;color:#c81e1e;background:#fff3e2;border:14px double #c81e1e;border-radius:26px;padding:14px 0;text-shadow:none;letter-spacing:.03em;box-shadow:0 26px 60px rgba(0,0,0,.6)");
      var one = h.big(h.text(1), 890, 112, "left:70px;width:940px;background:#0f1218;border-radius:24px;padding:12px 0;box-shadow:0 22px 50px rgba(0,0,0,.6)");
      var two = h.big(h.text(2), 1040, 112, "left:70px;width:940px;background:#4ade80;color:#0f1218;text-shadow:none;border-radius:24px;padding:12px 0;box-shadow:0 22px 50px rgba(0,0,0,.6)");
      var glass = sprite(h, h.front, "🔍", 210);
      h.bot({ type: "spark", color: C.green, px: 250, sx: 215, sy: 1810, pose: function (t) { // pinning things up, then turns round to tell you
        var done = E(P(t, .95, 1.25));
        return { turn: L(Math.PI * .86, .45, done), hop: t < .95 ? Math.abs(Math.sin(t * 12)) * .3 : Math.abs(Math.sin(t * 9)) * .14, armsUp: .28, arms: Math.sin(t * 18) * .35, legs: Math.sin(t * 12) * .3 };
      } });
      h.bot({ type: "tars", color: PURPLE, px: 220, sx: 560, sy: 1830, z: 1, pose: function (t) {
        var j = P(t, .9, 1.05) * (1 - P(t, 1.05, 1.3));
        return { turn: Math.sin(t * 2.4) * .5, hop: j * .7, armsUp: j * .8, legs: Math.sin(t * 5) * .2 };
      } });
      h.bot({ type: "codex", color: C.amber, px: 240, sx: 880, sy: 1805, pose: function (t) { // checks nobody is behind them
        var look = Math.sin(t * 4.6);
        return { turn: -.35 + (look > 0 ? 1 : -1) * Math.pow(Math.abs(look), .35) * .75, tilt: Math.sin(t * 2.3) * .09, squash: .04 + .03 * Math.sin(t * 7) };
      } });
      return function (t) {
        pop(board, t, -.2, " " + shake(t, t > .95 && t < 1.3 ? 12 : 0));
        order.forEach(function (n, k) {
          var at = k * .13, a = P(t, at, at + .26);
          photos[n].style.opacity = Math.min(1, a * 4);
          photos[n].style.transform = "translateY(" + (1 - E(a)) * -90 + "px) rotate(" + (shots[n][2] + Math.sin(t * 3 + n) * 1.2) + "deg) scale(" + (2 - B(a)) + ")";
        });
        links.forEach(function (l, k) { strings[k].setAttribute("stroke-dashoffset", 100 * (1 - E(P(t, l[2], l[2] + .25)))); strings[k].style.opacity = t > l[2] ? 1 : 0; });
        lamp.style.opacity = t > 1.8 && t < 2.1 && Math.sin(t * 70) > .2 ? .55 : 1;
        var g = P(t, .05, .9);
        put(glass, L(180, 890, g) + Math.sin(t * 7) * 60, 760 + Math.sin(t * 5) * 190, Math.min(1, g * 8) * (1 - P(t, .75, .95)), " rotate(" + Math.sin(t * 6) * 18 + "deg)");
        var s = P(t, .8, 1.05);
        stamp.style.opacity = Math.min(1, s * 3);
        stamp.style.transform = "rotate(" + (-5 + 12 * (1 - E(s))) + "deg) scale(" + (2.6 - 1.6 * E(s)) + ") " + shake(t, t > 1.05 && t < 1.35 ? 9 : 0);
        pop(one, t, 1.05, " rotate(1.5deg)"); pop(two, t, 1.25, " rotate(-2deg)");
      };
    },

    // one very small robot, one thought cloud that will not stop growing
    worry: function (h) {
      var sky = h.add(h.back, "", FULL + ";background:radial-gradient(circle at 50% 45%,rgba(96,165,250,.3),rgba(8,12,26,.92) 72%)");
      var rn = SB.rnd(23), drops = [];
      for (var i = 0; i < 34; i++) drops.push({ el: h.add(h.back, "", "left:0;top:0;width:6px;height:" + Math.round(40 + rn() * 50) + "px;border-radius:3px;background:linear-gradient(rgba(147,197,253,0),#93c5fd);opacity:0"), x: 40 + rn() * 1000, y: rn(), v: 1 + rn() * .8 });
      var puffs = [[200, 260, 175], [420, 190, 200], [660, 205, 185], [815, 345, 160], [830, 540, 160], [690, 665, 175], [455, 700, 180], [230, 640, 175], [150, 450, 160]];
      var cloud = h.add(h.back, '<div style="position:absolute;left:110px;top:160px;width:760px;height:560px;border-radius:260px;background:#eef2fb"></div>' + puffs.map(function (p) { return '<div style="position:absolute;left:' + (p[0] - p[2]) + "px;top:" + (p[1] - p[2]) + "px;width:" + p[2] * 2 + "px;height:" + p[2] * 2 + 'px;border-radius:50%;background:#eef2fb"></div>'; }).join(""),
        "left:50px;top:435px;width:980px;height:880px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.6));opacity:0");
      var blobs = cloud.querySelectorAll("div");
      var trail = [[625, 1490, 20, .05], [665, 1425, 33, .12], [610, 1340, 48, .2]].map(function (p) { return h.add(h.back, "", "left:" + (p[0] - p[2]) + "px;top:" + (p[1] - p[2]) + "px;width:" + p[2] * 2 + "px;height:" + p[2] * 2 + "px;border-radius:50%;background:#eef2fb;box-shadow:0 12px 30px rgba(0,0,0,.5);opacity:0"); });
      var ink = "text-shadow:none;left:110px;width:860px;color:";
      var small = h.big("“" + h.text(0) + "”", 610, 82, ink + "#56627f;font-style:italic");
      var one = h.big(h.text(1), 770, 142, ink + "#14171f");
      var two = h.big(h.text(2), 945, 142, ink + "#2563eb");
      var marks = [[110, 400, "❓"], [955, 385, h.burst[0]], [80, 1285, h.burst[1 % h.burst.length]], [985, 1265, "❗"], [540, 340, h.burst[2 % h.burst.length]], [300, 1385, "❓"], [840, 1400, h.burst[3 % h.burst.length]]]
        .map(function (m, k) { return { el: sprite(h, h.front, m[2], 100), x: m[0], y: m[1], at: 1.25 + k * .13 }; });
      var sweat = [0, 1, 2].map(function () { return sprite(h, h.front, "💧", 56); });
      h.bot({ type: "spark", color: C.blue, px: 220, sx: 540, sy: 1795, pose: function (t) { // can't stand still
        var n = P(t, .2, 1.4);
        return { sx: 540 + Math.sin(t * 5.5) * 38 * n, turn: Math.sin(t * 7) * .7, tilt: Math.sin(t * 11) * (.06 + .08 * n), legs: Math.sin(t * 19) * .55, arms: Math.sin(t * 27) * .3 * n, armsUp: .12 * n, hop: Math.abs(Math.sin(t * 9.5)) * .1, squash: .07 * n, blink: (t % .55) < .08 };
      } });
      [["codex", C.teal, 160, -200, 1], ["tars", WHITE, 915, 1290, -1]].forEach(function (d, k) { // two friends come to check
        h.bot({ type: d[0], color: d[1], px: 185, sx: d[2], sy: 1825, pose: function (t) {
          var a = E(P(t, 1.35 + k * .15, 1.95 + k * .15));
          return { sx: L(d[3], d[2], a), turn: d[4] * .7 * a, tilt: -d[4] * .16 * P(t, 1.9, 2.2), legs: (1 - a) * Math.sin(t * 22) * .8, hop: (1 - a) * Math.abs(Math.sin(t * 14)) * .2 };
        } });
      });
      return function (t) {
        sky.style.opacity = P(t, 0, .8);
        var s = .22 + .2 * B(P(t, 0, .3)) + .22 * B(P(t, .5, .75)) + .36 * B(P(t, .8, 1.15)) + .012 * Math.sin(t * 5);
        cloud.style.opacity = P(t, 0, .12);
        cloud.style.transform = "scale(" + s + ") " + shake(t, 5 * P(t, 1.5, 2.4));
        Array.prototype.forEach.call(blobs, function (b, k) { if (k) b.style.transform = "scale(" + (1 + .035 * Math.sin(t * 6 + k * 1.9)) + ")"; });
        trail.forEach(function (b, k) { pop(b, t, [.05, .12, .2][k] - .1, " translateY(" + Math.sin(t * 6 - k) * 7 + "px)"); });
        var up = SB.easeInOut(P(t, .75, 1.05));
        pop(small, t, .2, " scale(" + L(.6, 1, up) + ")"); small.style.top = L(830, 600, up) + "px"; // pushed up as the cloud grows
        pop(one, t, .95, " " + shake(t, t > .95 && t < 1.25 ? 8 : 0)); pop(two, t, 1.25, " " + shake(t, t > 1.25 && t < 1.6 ? 8 : 0));
        marks.forEach(function (m, k) { var a = P(t, m.at, m.at + .3); put(m.el, m.x + Math.sin(t * 8 + k * 2) * 12, m.y + Math.cos(t * 6 + k) * 14, Math.min(1, a * 3), " scale(" + (.3 + .7 * B(a)) + ") rotate(" + Math.sin(t * 7 + k) * 20 + "deg)"); });
        drops.forEach(function (d) { var y = (d.y + t * d.v) % 1; d.el.style.opacity = P(t, .9, 1.4) * .7 * Math.sin(y * Math.PI); d.el.style.transform = "translate(" + d.x + "px," + (1230 + y * 660) + "px)"; });
        sweat.forEach(function (w, k) { var c = (t * 1.5 + k / 3) % 1, side = k % 2 ? 1 : -1; put(w, 540 + Math.sin(t * 5.5) * 38 * P(t, .2, 1.4) + side * (120 + c * 90), 1590 - Math.sin(c * 2.4) * 80 + c * 40, P(t, .5, .8) * (1 - c), " rotate(" + side * 35 + "deg)"); });
      };
    },

    // an endless contract unrolls above a very nervous button
    scroll: function (h) {
      var clauses = ["The toaster may revise this at will.", "You agree to agree.", "Section 12 is secretly Section 4.", "Mugs left overnight become ours.", "Silence counts as a loud yes.", "This sentence is binding. So is this.", "The printer owes you nothing.", "See clause 9,000 for clause 9,001.", "Reading this voids your reading."];
      var rn = SB.rnd(11), rows = "";
      for (var i = 0; i < 70; i++) {
        rows += '<div style="height:70px;padding:0 44px;white-space:nowrap;overflow:hidden">' + (i % 2 === 0
          ? '<div style="font:600 31px/70px Georgia,serif;color:#5c5648">' + (i / 2 + 1) + "." + (1 + i % 7) + " " + clauses[(i / 2) % clauses.length] + "</div>"
          : '<div style="margin-top:14px;height:13px;border-radius:7px;background:#cfc7b2;width:' + Math.round(55 + rn() * 45) + '%"></div><div style="margin-top:15px;height:13px;border-radius:7px;background:#cfc7b2;width:' + Math.round(30 + rn() * 65) + '%"></div>') + "</div>";
      }
      var paper = h.add(h.back, '<div style="position:absolute;left:0;top:0;width:100%;height:124px;text-align:center;font:900 46px/124px Georgia,serif;letter-spacing:.06em;color:#2a2418;border-bottom:5px double #8a806a">TERMS &amp; CONDITIONS</div><div style="position:absolute;left:0;top:140px;width:100%;bottom:0;overflow:hidden"><div class="run">' + rows + "</div></div>",
        "left:130px;top:270px;width:820px;height:100px;overflow:hidden;background:#f6f0df;box-shadow:0 30px 80px rgba(0,0,0,.65)");
      var run = paper.querySelector(".run");
      var roll = h.add(h.back, '<div style="position:absolute;left:-26px;top:14px;width:60px;height:60px;border-radius:50%;background:#8a6a3a"></div><div style="position:absolute;right:-26px;top:14px;width:60px;height:60px;border-radius:50%;background:#8a6a3a"></div><div class="stripes" style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:44px;background:repeating-linear-gradient(180deg,#fffaea 0 20px,#d9cfb4 20px 26px)"></div><div style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:44px;background:linear-gradient(rgba(255,255,255,.5),transparent 40%,rgba(60,45,15,.55))"></div>',
        "left:105px;top:0;width:870px;height:88px;filter:drop-shadow(0 22px 24px rgba(0,0,0,.55))");
      var stripes = roll.querySelector(".stripes");
      var page = h.big("", 180, 50, "font-family:ui-monospace,Menlo,monospace;color:#ffb020");
      var mark = "left:70px;width:940px;color:#14171f;text-shadow:none;border-radius:20px;padding:10px 0;box-shadow:0 22px 50px rgba(0,0,0,.45);";
      var one = h.big(h.text(1), 600, 120, mark + "background:#fde047");
      var two = h.big(h.text(2), 772, 120, mark + "background:#ffb020");
      var button = h.big(h.text(0), 1355, 84, "left:230px;width:620px;line-height:1.5;background:#22c55e;color:#04240f;text-shadow:none;border-radius:90px;border:8px solid #bbf7d0;box-shadow:0 0 70px rgba(74,222,128,.7)");
      var drops = [0, 1, 2, 3, 4, 5].map(function () { return sprite(h, h.front, "💦", 70); });
      var finger = sprite(h, h.front, "👆", 150);
      var zzz = [0, 1, 2].map(function () { return sprite(h, h.front, "💤", 60); });
      h.bot({ type: "codex", color: C.amber, px: 230, sx: 215, sy: 1815, pose: function (t) { // actually reading it
        return { turn: .5 + Math.sin(t * 8) * .22, tilt: -.08 + Math.sin(t * 3) * .05, hop: t > 1.25 && t < 1.65 ? Math.sin(P(t, 1.25, 1.65) * Math.PI) * .6 : 0 };
      } });
      h.bot({ type: "spark", color: C.teal, px: 220, sx: 530, sy: 1840, z: 1, pose: function (t) { // just wants to click it
        var j = Math.abs(Math.sin(t * 7.5));
        return { hop: j * .4 * P(t, .6, 1), armsUp: .32 * j, arms: Math.sin(t * 20) * .2, legs: j * .5, turn: Math.sin(t * 3.7) * .35, blink: t > 1.9 && t < 2 };
      } });
      h.bot({ type: "tars", color: WHITE, px: 220, sx: 860, sy: 1815, pose: function (t) { // fell asleep at page 3
        var a = E(P(t, .3, 1));
        return { turn: -.45, tilt: -.28 * a + Math.sin(t * 2.6) * .05, squash: .06 * a + .03 * Math.sin(t * 2.6) };
      } });
      return function (t) {
        var tall = L(150, 950, E(P(t, 0, 1.15))) + 12 * Math.sin(P(t, 1.15, 1.45) * Math.PI);
        paper.style.height = tall + "px";
        roll.style.transform = "translateY(" + (270 + tall - 44) + "px) scale(" + (1.04 - .04 * P(t, 0, 1.15)) + ")";
        stripes.style.backgroundPosition = "0 " + Math.round(t * 190) + "px";
        run.style.transform = "translateY(" + -(t * 340 + t * t * 60) + "px)";
        page.style.opacity = P(t, .1, .35);
        page.innerHTML = "page " + Math.round(1 + 9411 * Math.pow(P(t, 0, 2.7), 2)).toLocaleString("en-US") + " of 9,412";
        pop(one, t, .75, " rotate(-2deg)"); pop(two, t, 1.1, " rotate(1.5deg)");
        var nerve = P(t, 1.35, 1.7), dodge = Math.sin(P(t, 1.9, 2.35) * Math.PI);
        pop(button, t, .35, " translate(" + -90 * dodge + "px,0) " + shake(t, 3 + 5 * nerve) + " rotate(" + (Math.sin(t * 23) * 1.6 * nerve - 4 * dodge) + "deg)");
        drops.forEach(function (d, k) { var c = (t * 1.7 + k / 6) % 1, side = k % 2 ? 1 : -1; put(d, 540 - 90 * dodge + side * (330 + c * 130), 1385 - Math.sin(c * 2.6) * 110 + c * 90 + (k % 3) * 22, nerve * (1 - c), " scaleX(" + -side + ")"); });
        var f = E(P(t, 1.4, 1.95));
        put(finger, L(1220, 790, f) + Math.sin(t * 9) * 12, L(1760, 1530, f) + Math.cos(t * 11) * 10, P(t, 1.4, 1.55), " rotate(-32deg)");
        zzz.forEach(function (z, k) { var c = (t * .8 + k / 3) % 1; put(z, 925 + c * 80, 1590 - c * 90, P(t, .7, 1) * Math.sin(c * Math.PI), " scale(" + (.5 + c * .8) + ")"); });
      };
    },

    // the crystal ball swirls, the stars circle, the forecast comes out of the mist
    crystal: function (h) {
      var sky = h.add(h.back, "", FULL + ";background:radial-gradient(circle at 50% 46%,rgba(147,51,234,.5),rgba(12,6,32,.95) 68%)");
      var rn = SB.rnd(97), stars = [];
      for (var i = 0; i < 60; i++) stars.push({ el: h.add(h.back, "✦", "left:" + Math.round(rn() * 1040) + "px;top:" + Math.round(rn() * 1880) + "px;font-size:" + Math.round(14 + rn() * 34) + "px;line-height:1;color:" + (i % 3 ? "#fff" : "#fde68a")), w: 3 + rn() * 7, o: rn() * 6 });
      var stand = h.add(h.back, '<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(90deg,#7c4a0d,#fbbf24 35%,#fde68a 48%,#b45309 80%,#5c3508);clip-path:polygon(17% 0,83% 0,100% 100%,0 100%)"></div><div style="position:absolute;left:0;bottom:-12px;width:100%;height:36px;border-radius:18px;background:linear-gradient(#fcd34d,#78450a)"></div><div style="position:absolute;left:0;width:100%;top:44px;text-align:center;font-size:56px;color:#4a2a05">☾ ✦ ☽</div>', "left:210px;top:1290px;width:660px;height:150px");
      var ball = h.add(h.back, '<div class="mist" style="position:absolute;left:-60px;top:-60px;width:1040px;height:1040px;filter:blur(46px);background:conic-gradient(#7c3aed,#db2777,#312e81,#0ea5e9,#4c1d95,#c084fc,#7c3aed)"></div><div class="fog" style="position:absolute;left:110px;top:110px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(245,235,255,.95),rgba(216,180,254,0) 68%)"></div><div style="position:absolute;left:0;top:0;width:920px;height:920px;border-radius:50%;background:radial-gradient(circle,rgba(14,6,34,.7) 35%,rgba(14,6,34,.15) 66%,rgba(233,213,255,.55) 100%)"></div><div style="position:absolute;left:150px;top:64px;width:270px;height:130px;border-radius:50%;transform:rotate(-30deg);background:linear-gradient(rgba(255,255,255,.75),rgba(255,255,255,0))"></div>',
        "left:80px;top:405px;width:920px;height:920px;border-radius:50%;overflow:hidden;isolation:isolate;border:6px solid rgba(233,213,255,.75);box-shadow:0 0 110px rgba(192,132,252,.85)");
      var mist = ball.querySelector(".mist"), fog = ball.querySelector(".fog");
      var sign = h.big("✦ " + h.text(0) + " ✦", 590, 96, "left:170px;width:740px;color:#fde68a;letter-spacing:.04em;text-shadow:0 0 40px rgba(251,191,36,.9),0 4px 10px #000");
      var glowing = "left:110px;width:860px;text-shadow:0 0 44px rgba(192,132,252,1),0 6px 14px #12062a,0 0 8px #12062a;";
      var one = h.big(h.text(1), 760, 136, glowing);
      var two = h.big(h.text(2), 935, 136, glowing + "color:#e9d5ff");
      var around = ["⭐", "🪐", "✨", "🌙", h.burst[0], "⭐", h.burst[1 % h.burst.length], "✨"].map(function (c, k) { return { el: sprite(h, h.front, c, k % 2 ? 88 : 112), a: k / 8 * Math.PI * 2 }; });
      var ring = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return { el: sprite(h, h.front, "✨", 54), a: k / 10 * Math.PI * 2 }; });
      h.bot({ type: "spark", color: PINK, px: 225, sx: 200, sy: 1815, pose: function (t) {
        var wow = P(t, 1.2, 1.4) * (1 - P(t, 1.9, 2.2));
        return { turn: .55, tilt: -.12 + Math.sin(t * 3) * .05, hop: Math.sin(P(t, 1.2, 1.6) * Math.PI) * .6, armsUp: wow * .3, squash: .02 * Math.sin(t * 5) };
      } });
      h.bot({ type: "tars", color: PURPLE, px: 235, sx: 540, sy: 1850, z: 1, pose: function (t) { // the medium
        return { turn: Math.sin(t * 2.2) * .4, armsUp: Math.sin(t * 7) * .55, legs: Math.sin(t * 5) * .35, hop: .22 + Math.sin(t * 4) * .12, tilt: Math.sin(t * 3.3) * .1 };
      } });
      h.bot({ type: "codex", color: C.teal, px: 235, sx: 880, sy: 1815, pose: function (t) {
        return { turn: -.55, tilt: .12 + Math.sin(t * 3 + 2) * .05, hop: Math.sin(P(t, 1.35, 1.75) * Math.PI) * .6, blink: t > .8 && t < .9 };
      } });
      return function (t) {
        sky.style.opacity = P(t, -.1, .4);
        stars.forEach(function (s) { s.el.style.opacity = .25 + .75 * Math.abs(Math.sin(t * s.w * .5 + s.o)); });
        pop(stand, t, 0); pop(ball, t, 0);
        mist.style.transform = "rotate(" + (t * 95 + t * t * 20) + "deg)";
        fog.style.opacity = 1 - P(t, .35, 1.1); fog.style.transform = "translate(" + Math.sin(t * 7) * 60 + "px," + Math.cos(t * 5) * 50 + "px) scale(" + (1 + .2 * Math.sin(t * 9)) + ")";
        [[sign, .45], [one, .8], [two, 1.15]].forEach(function (w, k) {
          var a = E(P(t, w[1], w[1] + .45));
          w[0].style.opacity = a; w[0].style.filter = "blur(" + (1 - a) * 28 + "px)";
          w[0].style.transform = "translateY(" + Math.sin(t * 3 + k) * 6 + "px) scale(" + (1.6 - .6 * a) + ")";
        });
        around.forEach(function (s, k) { // a wide orbit that stays outside the words
          var ang = s.a + t * 1.25, a = E(P(t, .05 + k * .05, .7 + k * .05)), x = 540 + Math.cos(ang) * 505 * a, y = 865 + Math.sin(ang) * 575 * a;
          put(s.el, x, y, a, " scale(" + (.85 + .25 * Math.sin(ang)) + ") rotate(" + Math.sin(t * 4 + k) * 22 + "deg)");
        });
        ring.forEach(function (s, k) { // sparkles round the foot of the ball
          var ang = s.a - t * 2.6;
          put(s.el, 540 + Math.cos(ang) * 430, 1270 + Math.sin(ang) * 85, P(t, .2, .6) * (Math.sin(ang) > -.15 ? 1 : 0), " scale(" + (.6 + .5 * Math.abs(Math.sin(t * 6 + k))) + ")");
        });
      };
    },
  };
})());
