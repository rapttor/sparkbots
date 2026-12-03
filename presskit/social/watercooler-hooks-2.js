/* Opening scenes for: grapewire, compute, earthlings, mystery, soap. Same rules as watercooler-hooks.js. */
Object.assign(HOOKS, (function () {
  var C = SB.C, P = SB.prog, E = SB.easeOut, IO = SB.easeInOut, B = SB.easeBack, L = SB.lerp;
  var PURPLE = "#c084fc", WHITE = "#e6eaf2", PINK = "#f472b6";
  var FULL = "left:0;top:0;width:1080px;height:1920px";
  /** Pop an element in at `at` (scale with overshoot). */
  function pop(el, t, at, extra) { var a = P(t, at, at + .35); el.style.opacity = Math.min(1, a * 3); el.style.transform = "scale(" + (.3 + .7 * B(a)) + ")" + (extra || ""); }
  function shake(t, amount) { return "translate(" + Math.sin(t * 91) * amount + "px," + Math.cos(t * 77) * amount + "px)"; }
  /** Value at t along keyframes [[time, value], ...], eased between each pair. */
  function keys(t, k) {
    if (t <= k[0][0]) return k[0][1];
    for (var i = 1; i < k.length; i++) if (t < k[i][0]) return L(k[i - 1][1], k[i][1], IO(P(t, k[i - 1][0], k[i][0])));
    return k[k.length - 1][1];
  }
  /** An emoji (or any one-liner) centred on (0, 0): move it with translate. */
  function sprite(h, layer, html, size, css) { return h.add(layer, html, "left:-200px;top:-200px;width:400px;height:400px;line-height:400px;text-align:center;white-space:nowrap;opacity:0;font-size:" + size + "px;" + (css || "")); }
  function at(el, x, y, extra) { el.style.transform = "translate(" + x + "px," + y + "px) " + (extra || ""); }

  return {
    // a rumour hops along the cable, machine to machine, and each one is more shocked than the last
    grapevine: function (h) {
      var d = "M-60 470 C60 470 40 695 230 695 C420 695 400 775 540 775 C680 775 660 695 850 695 C1070 695 1042 880 1042 1100 C1042 1420 810 1545 540 1545 C270 1545 110 1660 150 1980";
      var svg = h.add(h.back, '<svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" stroke-linecap="round"><path d="' + d + '" stroke="#33405c" stroke-width="26"/><path class="lit" d="' + d + '" stroke="' + PURPLE + '" stroke-width="14" style="filter:drop-shadow(0 0 18px ' + PURPLE + ')"/></svg>', FULL);
      var lit = svg.querySelector(".lit"), len = lit.getTotalLength();
      function lengthAt(x, y) { var best = 0, bd = 1e9; for (var i = 0; i <= 600; i++) { var p = lit.getPointAtLength(len * i / 600), q = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (q < bd) { bd = q; best = len * i / 600; } } return best; }
      var nodes = [[230, 695, "🖨️", .3], [850, 695, "☕", .75], [540, 1545, "📠", 1.35]];
      var path = [[.02, 0], [.3, lengthAt(230, 695)], [.45, lengthAt(230, 695)], [.75, lengthAt(850, 695)], [.9, lengthAt(850, 695)], [1.35, lengthAt(540, 1545)], [1.8, lengthAt(540, 1545)], [2.5, len]];
      var boxes = nodes.map(function (n) {
        return h.add(h.back, '<div style="position:absolute;left:30px;top:8px;font-size:62px">' + n[2] + '</div>' + [0, 1, 2].map(function (k) { return '<i style="position:absolute;top:40px;left:' + (150 + k * 40) + 'px;width:22px;height:22px;border-radius:50%;background:#46567a"></i>'; }).join(""), "left:" + (n[0] - 150) + "px;top:" + (n[1] - 8) + "px;width:300px;height:104px;border-radius:30px;background:#1b2333;border:5px solid #46567a");
      });
      var pulse = h.add(h.back, "🍇", "left:-65px;top:-65px;width:130px;height:130px;line-height:130px;text-align:center;font-size:76px;border-radius:50%;background:radial-gradient(circle,#fff 0,#e9d5ff 42%,rgba(192,132,252,0) 72%)");
      var says = [["psst 🤫", 250, 340], ["no way 😮", 640, 340], ["WHO?! 🤯", 710, 1355]].map(function (s) { return h.add(h.front, s[0], "left:" + s[1] + "px;top:" + s[2] + "px;padding:16px 32px;border-radius:44px;background:#fff;color:#14171f;font-size:48px;font-weight:900;white-space:nowrap;opacity:0;box-shadow:0 14px 34px rgba(0,0,0,.5)"); });
      var source = h.big("🔌 " + h.text(0), 800, 72, "margin:0 110px;width:860px;padding:14px 0;border-radius:60px;background:" + PURPLE + ";color:#170b26;text-shadow:none;box-shadow:0 20px 50px rgba(0,0,0,.6)");
      var rumour = h.big(h.text(1) + '<br><span style="color:' + PURPLE + '">' + h.text(2) + "</span>", 940, 112, "margin:0 70px;width:940px;padding:22px 0;border-radius:50px;line-height:1.08;background:rgba(15,18,24,.94);box-shadow:0 30px 80px rgba(0,0,0,.7)");
      [["spark", C.teal, 230, 695, 1], ["codex", C.amber, 850, 695, -1], ["tars", WHITE, 540, 1545, 0]].forEach(function (b, k) {
        var hit = nodes[k][3], next = k < 2 ? nodes[k + 1][3] : 9;
        h.bot({ type: b[0], color: b[1], px: 210, sx: b[2], sy: b[3], pose: function (t) {
          var got = t - hit, jump = got > 0 && got < .45 ? Math.sin(got / .45 * Math.PI) : 0, passing = P(t, hit + .12, hit + .3) * (1 - P(t, next, next + .15));
          var gasp = k === 2 ? P(t, hit, hit + .2) : 0, j = gasp * Math.abs(Math.sin(t * 12));
          return { hop: jump * .6 + j * .25, squash: jump ? -jump * .12 : 0, turn: b[4] * .9 * passing + (got < 0 ? -b[4] * .3 : 0) + gasp * Math.sin(t * 7) * .5, tilt: -b[4] * .22 * passing, armsUp: jump * .25 + gasp * .25, arms: gasp * Math.sin(t * 22) * .35, legs: j * .5, blink: got > -.5 && got < -.4 };
        } });
      });
      return function (t) {
        var s = keys(t, path), p = lit.getPointAtLength(s);
        lit.style.strokeDasharray = len; lit.style.strokeDashoffset = len - s;
        at(pulse, p.x, p.y, "scale(" + (1 + .18 * Math.sin(t * 24)) + ") rotate(" + Math.sin(t * 13) * 20 + "deg)");
        boxes.forEach(function (box, k) {
          var on = t >= nodes[k][3];
          box.style.borderColor = on ? PURPLE : "#46567a"; box.style.boxShadow = on ? "0 0 50px rgba(192,132,252,.65)" : "none";
          box.style.transform = shake(t, on ? 10 * (1 - P(t, nodes[k][3], nodes[k][3] + .35)) : 0);
          Array.from(box.querySelectorAll("i")).forEach(function (led, i) { led.style.background = on && Math.sin(t * 18 + i * 2 + k) > -.2 ? C.green : "#46567a"; });
        });
        says.forEach(function (el, k) { pop(el, t, nodes[k][3] + .05, " rotate(" + (Math.sin(t * 10 + k) * 4) + "deg)"); });
        pop(source, t, .4); pop(rumour, t, .9, " " + shake(t, t > 1.35 && t < 1.65 ? 9 : 0));
      };
    },

    // a progress bar chases one small human worry, overshoots, and the processor cooks itself
    meltdown: function (h) {
      var heat = h.add(h.back, "", FULL + ";background:radial-gradient(circle at 50% 80%,rgba(248,113,113,.75),rgba(127,29,29,.45) 35%,rgba(15,18,24,0) 70%);opacity:0");
      var label = h.big("📥 NEW HUMAN INPUT", 410, 44, "color:#8591a5;letter-spacing:.14em");
      var worry = h.big(h.text(1) + '<br><span class="amber">' + h.text(2) + "</span>", 485, 112, "line-height:1.08");
      var track = h.add(h.front, '<div class="fill" style="height:100%;width:0;border-radius:24px;background:repeating-linear-gradient(115deg,#4fd1c5 0 34px,#38b2ac 34px 68px)"></div>', "left:90px;top:895px;width:900px;height:96px;border-radius:34px;border:8px solid #46567a;background:#0b0e13");
      var fill = track.querySelector(".fill");
      var pct = h.add(h.front, "", "left:0;width:1080px;top:1009px;text-align:center;font:900 54px ui-monospace,Menlo,monospace;white-space:nowrap");
      var runner = sprite(h, h.front, "🏃", 110), sweat = sprite(h, h.front, "💦", 60);
      var puffs = [], rn = SB.rnd(23);
      for (var i = 0; i < 16; i++) puffs.push({ el: sprite(h, h.front, i % 3 ? "💨" : "🔥", 70 + rn() * 50), at: .9 + i * .11, side: i % 2 ? 1 : -1, x: rn(), y: rn() });
      var shout = h.big(h.text(0), 1110, 170, "margin:0 70px;width:940px;padding:26px 0;border-radius:50px;background:#dc2626;color:#fff;border:8px solid #fecaca;box-shadow:0 0 90px rgba(248,113,113,.85)");
      h.bot({ type: "spark", color: C.red, px: 310, sx: 540, sy: 1735, z: 1, pose: function (t) {
        var hot = P(t, .5, 1.4), boom = P(t, 1.35, 1.5), j = Math.abs(Math.sin(t * 17)) * boom;
        return { sx: 540 + Math.sin(t * 83) * 16 * hot, hop: j * .22, squash: Math.sin(t * 31) * .09 * hot, tilt: Math.sin(t * 23) * .14 * hot, turn: Math.sin(t * (3 + hot * 6)) * .45, arms: Math.sin(t * 30) * .5 * hot, armsUp: .35 * boom, legs: j * .8, blink: t > 1.35 && Math.sin(t * 26) > 0 };
      } });
      [["codex", C.teal, 180, 1], ["tars", WHITE, 900, -1]].forEach(function (d, k) {
        h.bot({ type: d[0], color: d[1], px: 220, sx: d[2], sy: 1740, pose: function (t) {
          var flee = E(P(t, 1.35, 1.75)), fan = P(t, .8, 1.1);
          return { sx: d[2] - d[3] * 55 * flee, hop: Math.sin(flee * Math.PI) * .9 + Math.abs(Math.sin(t * 9 + k)) * .1 * fan, turn: d[3] * (.8 - .45 * flee), tilt: d[3] * .25 * flee, armsUp: .3 * flee, arms: Math.sin(t * 24 + k) * .45 * fan, legs: Math.sin(t * 20 + k) * .6 * flee * (1 - P(t, 1.9, 2.2)) };
        } });
      });
      return function (t) {
        var boom = P(t, 1.35, 1.55);
        pop(label, t, 0); pop(worry, t, .12);
        var q = keys(t, [[.1, 0], [.45, .38], [.62, .41], [.9, .8], [1.05, .82], [1.3, .99]]);
        var w = 884 * q + 400 * E(boom);
        fill.style.width = w + "px";
        if (boom > 0) fill.style.background = "repeating-linear-gradient(115deg,#f87171 0 34px,#dc2626 34px 68px)";
        track.style.transform = shake(t, t > 1.35 ? 12 * (1 - .6 * P(t, 1.7, 2.3)) : 0) + " rotate(" + -2.5 * boom + "deg)";
        track.style.borderColor = boom > 0 ? C.red : "#46567a"; track.style.opacity = P(t, 0, .15);
        var n = t < 1.35 ? Math.round(q * 100) : Math.round(99 + 9900 * E(P(t, 1.35, 2.4)));
        pct.innerHTML = (t < 1.35 ? "processing… " : "") + '<span style="color:' + (t < 1.35 ? C.teal : "#fecaca") + '">' + n + "%</span>";
        pct.style.opacity = P(t, .1, .25);
        // the worry runs just ahead of the bar, then leaps for its life
        var leap = P(t, 1.3, 1.75), rx = Math.min(975, 190 + 800 * q + 30 * Math.sin(t * 9)), ry = 840 - Math.abs(Math.sin(t * 17)) * 28 - Math.sin(leap * Math.PI) * 130;
        at(runner, rx + leap * 240, ry, "scaleX(-1) rotate(" + (-leap * 300) + "deg)"); runner.style.opacity = P(t, .05, .15) * (1 - P(t, 1.55, 1.75));
        at(sweat, rx - 62, ry - 55, ""); sweat.style.opacity = t < 1.3 && Math.sin(t * 15) > -.3 ? 1 : 0;
        heat.style.opacity = P(t, .6, 1.5) * (.85 + .15 * Math.sin(t * 14));
        puffs.forEach(function (p) {
          var a = (t - p.at) / .75;
          if (a < 0 || a > 1) { p.el.style.opacity = 0; return; }
          p.el.style.opacity = Math.min(1, a * 5) * (1 - P(a, .55, 1));
          at(p.el, 540 + p.side * (150 + p.x * 90 + a * 230), 1520 - p.y * 100 - a * 170, "scaleX(" + -p.side + ") scale(" + (.6 + a * .8) + ")");
        });
        pop(shout, t, 1.35, " " + shake(t, t > 1.35 && t < 2 ? 15 : 2 * P(t, 2, 2.1)) + " rotate(-3deg)");
      };
    },

    // a saucer drops in, three robots beam down onto one human habit and can't stop laughing
    saucer: function (h) {
      var rn = SB.rnd(5), stars = [];
      for (var i = 0; i < 46; i++) stars.push({ el: h.add(h.back, "", "left:" + Math.round(rn() * 1070) + "px;top:" + Math.round(rn() * 1500) + "px;width:" + (4 + Math.round(rn() * 7)) + "px;aspect-ratio:1;border-radius:50%;background:#fff"), p: rn() * 6 });
      var beam = h.add(h.back, "", FULL + ";background:linear-gradient(180deg,rgba(74,222,128,.75) 28%,rgba(74,222,128,.16) 85%,rgba(74,222,128,.05));clip-path:polygon(430px 540px,650px 540px,1050px 1780px,30px 1780px);transform-origin:540px 540px;opacity:0");
      var ground = h.add(h.back, "", "left:40px;top:1630px;width:1000px;height:230px;border-radius:50%;background:radial-gradient(ellipse,rgba(74,222,128,.6),rgba(74,222,128,0) 70%);opacity:0");
      function ship(t) { var a = P(t, 0, .5); return { x: (1 - E(a)) * -620 + Math.sin(t * 4.3) * 16, y: (1 - B(a)) * -420 + Math.sin(t * 6.1) * 12, r: (1 - E(a)) * -24 + Math.sin(t * 3.7) * 3 }; }
      var passengers = [["spark", C.green, 400], ["codex", C.amber, 545], ["tars", WHITE, 690]];
      passengers.forEach(function (d, k) {
        h.bot({ type: d[0], color: d[1], px: 145, sx: d[2], sy: 500, pose: function (t) {
          if (t >= .68 + k * .1) return null;
          var s = ship(t);
          return { sx: d[2] + s.x, sy: 500 + s.y, turn: Math.sin(t * 9 + k * 2) * .5, tilt: s.r * -.017, hop: Math.abs(Math.sin(t * 10 + k)) * .12 };
        } });
      });
      var dome = h.add(h.front, '<div style="position:absolute;left:60px;top:26px;width:70px;height:120px;border-radius:50%;background:rgba(255,255,255,.28);transform:rotate(28deg)"></div>', "left:300px;top:260px;width:480px;height:260px;border-radius:240px 240px 40px 40px;background:rgba(125,211,252,.16);border:6px solid rgba(190,230,255,.7)");
      var hull = h.add(h.front, "", "left:130px;top:432px;width:820px;height:160px;border-radius:50%;background:linear-gradient(180deg,#e2e8f0,#94a3b8 45%,#334155);box-shadow:0 20px 60px rgba(74,222,128,.45)");
      var lamps = [0, 1, 2, 3, 4, 5, 6].map(function (k) { return h.add(hull, "", "left:" + (70 + k * 108) + "px;top:" + Math.round(78 + 28 * Math.sin(k / 6 * Math.PI)) + "px;width:34px;height:34px;border-radius:50%"); });
      var human = sprite(h, h.front, "🧍", 230), habit = sprite(h, h.front, h.burst[0], 110), scope = sprite(h, h.front, "🔍", 110);
      var greet = h.big('<span style="color:' + C.green + '">' + h.text(0) + "</span>", 645, 150, "text-shadow:0 0 50px rgba(74,222,128,.6),0 8px 24px #000,0 0 6px #000");
      var line = h.big(h.text(1) + "<br>" + h.text(2), 860, 112, "margin:0 70px;width:940px;padding:22px 0;border-radius:50px;line-height:1.08;background:rgba(15,18,24,.9);border:5px solid " + C.green + ";box-shadow:0 30px 80px rgba(0,0,0,.7)");
      var laughs = [[190, 1240, "HA!"], [880, 1215, "HA HA"], [230, 1390, "😂"], [855, 1385, "🤣"]].map(function (l) { return { el: sprite(h, h.front, l[2], 84, "font-weight:900;color:#4ade80;text-shadow:0 6px 20px #000"), x: l[0], y: l[1] }; });
      [["spark", C.green, 400, 180, 1660], ["codex", C.amber, 545, 540, 1840], ["tars", WHITE, 690, 900, 1680]].forEach(function (d, k) {
        var from = .68 + k * .1;
        h.bot({ type: d[0], color: d[1], px: 230, sx: d[3], sy: d[4], z: k === 1 ? 1 : 0, pose: function (t) {
          if (t < from) return null;
          var a = E(P(t, from, from + .65)), laugh = P(t, from + .7, from + .95), j = Math.abs(Math.sin(t * 13 + k)), side = [1, 0, -1][k];
          return { sx: L(d[2], d[3], a), sy: L(820, d[4], a), turn: (1 - a) * Math.PI * 4 + side * .55 * a + laugh * Math.sin(t * 6 + k) * .3, squash: -.5 * (1 - P(t, from, from + .4)), hop: j * .45 * laugh, armsUp: .3 * laugh, arms: Math.sin(t * 20 + k) * .35 * laugh, legs: j * .5 * laugh, tilt: laugh * Math.sin(t * 9 + k) * .16 };
        } });
      });
      return function (t) {
        var s = ship(t), move = "translate(" + s.x + "px," + s.y + "px) rotate(" + s.r + "deg)";
        dome.style.transform = hull.style.transform = move;
        dome.style.transformOrigin = "240px 260px";
        lamps.forEach(function (l, k) { var on = (Math.floor(t * 12) + k) % 3 === 0; l.style.background = on ? C.amber : "#0f766e"; l.style.boxShadow = on ? "0 0 30px " + C.amber : "none"; });
        stars.forEach(function (st) { st.el.style.opacity = .25 + .6 * Math.abs(Math.sin(t * 3 + st.p)); });
        var on = P(t, .55, .75);
        beam.style.opacity = on * (.85 + .15 * Math.sin(t * 38)); beam.style.transform = "scaleY(" + (.05 + .95 * E(on)) + ")";
        ground.style.opacity = P(t, .7, .9);
        var jitter = t > 1.7 ? Math.sin(t * 30) * 5 : 0;
        at(human, 540 + jitter, 1365, "scale(" + (.3 + .7 * B(P(t, .75, 1.1))) + ")"); human.style.opacity = P(t, .75, .85);
        at(habit, 650, 1285 + Math.sin(t * 7) * 18, "rotate(" + Math.sin(t * 11) * 22 + "deg) scale(" + (.3 + .7 * B(P(t, 1.05, 1.4))) + ")"); habit.style.opacity = P(t, 1.05, 1.15);
        at(scope, 425 + Math.sin(t * 5) * 45, 1345 + Math.cos(t * 5) * 55, "scaleX(-1)"); scope.style.opacity = P(t, 1.2, 1.35);
        laughs.forEach(function (l, k) { var a = t - 1.65 - k * .14; at(l.el, l.x, l.y - Math.abs(Math.sin(t * 11 + k)) * 28, "rotate(" + Math.sin(t * 8 + k * 2) * 16 + "deg) scale(" + (.3 + .7 * B(P(a, 0, .3))) + ")"); l.el.style.opacity = P(a, 0, .1); });
        pop(greet, t, .4, " rotate(" + Math.sin(t * 8) * 2.5 + "deg)"); pop(line, t, 1.0);
      };
    },

    // a torch finds the empty fridge, the footprints and three suspects; the case gets stamped
    spotlight: function (h) {
      h.add(h.back, "", FULL + ";background:linear-gradient(180deg,#2b3550 0,#222a40 72%,#3b2f24 72%,#241c15)");
      h.add(h.back, '<div style="position:absolute;left:0;top:180px;width:100%;height:10px;background:#64748b"></div>' +
        '<div style="position:absolute;left:34px;top:60px;width:18px;height:90px;border-radius:9px;background:#64748b"></div><div style="position:absolute;left:34px;top:225px;width:18px;height:180px;border-radius:9px;background:#64748b"></div>' +
        '<div style="position:absolute;left:100px;top:260px;width:300px;padding:22px 0;background:#fde68a;color:#422006;font:900 52px/1.15 sans-serif;text-align:center;transform:rotate(-6deg);box-shadow:0 12px 24px rgba(0,0,0,.35)">🥪 MINE<br>hands off!</div>' +
        '<div style="position:absolute;right:40px;top:30px;font-size:70px">🍓</div><div style="position:absolute;right:70px;top:430px;font-size:70px">⭐</div>',
        "left:290px;top:330px;width:500px;height:600px;border-radius:48px;background:linear-gradient(90deg,#e8eef6,#9fb0c4);box-shadow:0 30px 60px rgba(0,0,0,.5)");
      var foot = '<svg width="76" height="116" viewBox="0 0 76 116" fill="#ffb020"><ellipse cx="38" cy="40" rx="30" ry="38"/><ellipse cx="38" cy="98" rx="20" ry="17"/></svg>';
      var steps = [[430, 1335], [550, 1318], [565, 1418], [690, 1401], [705, 1498], [830, 1481]].map(function (p) { return h.add(h.back, foot, "left:" + (p[0] - 38) + "px;top:" + (p[1] - 58) + "px;width:76px;height:116px;opacity:0"); });
      var dark = h.add(h.front, "", FULL);
      var torch = sprite(h, h.front, "🔦", 150);
      var crumb = sprite(h, h.front, "🥪", 110);
      var marks = [[220, 1545], [540, 1545], [860, 1545]].map(function (p) { return { el: sprite(h, h.front, "❓", 90), x: p[0], y: p[1] }; });
      var crime = h.big(h.text(1) + '<br><span class="amber">' + h.text(2) + "</span>", 975, 112, "margin:0 70px;width:940px;padding:22px 0;border-radius:40px;line-height:1.08;background:rgba(10,12,18,.94);border:5px dashed " + C.amber + ";box-shadow:0 30px 80px rgba(0,0,0,.7)");
      var stamp = h.big(h.text(0), 625, 140, "margin:0 90px;width:900px;padding:18px 0;border-radius:30px;border:14px double #dc2626;color:#dc2626;background:rgba(254,242,242,.94);text-shadow:none;letter-spacing:.04em;box-shadow:0 24px 60px rgba(0,0,0,.6)");
      var thud = h.add(h.front, "", FULL + ";background:#fff;opacity:0");
      [["spark", C.teal, 220, 0], ["codex", PINK, 540, 1], ["tars", C.amber, 860, 2]].forEach(function (d) {
        var k = d[3], lit = [1.85, 1.65, 1.15][k];
        h.bot({ type: d[0], color: d[1], px: 225, sx: d[2], sy: 1825, pose: function (t) {
          var caught = P(t, 1.5, 1.75), jolt = k === 2 ? Math.sin(P(t, lit, lit + .4) * Math.PI) : 0;
          if (k === 2) return { hop: jolt * .7, squash: -jolt * .12, turn: caught * (.9 + Math.sin(t * 5) * .15), tilt: caught * Math.sin(t * 17) * .1, armsUp: jolt * .3, legs: jolt * .6, sx: d[2] + caught * Math.sin(t * 60) * 5 };
          return { turn: caught * .85 + (1 - caught) * Math.sin(t * 3 + k * 2) * .35, tilt: -caught * .18, hop: Math.sin(P(t, 1.5 + k * .1, 1.85 + k * .1) * Math.PI) * .35, arms: caught * .35, blink: t > .8 + k * .2 && t < .9 + k * .2 };
        } });
      });
      return function (t) {
        var x = keys(t, [[0, 130], [.4, 520], [.65, 640], [.95, 620], [1.2, 860], [1.5, 560], [2.0, 610], [2.4, 790]]);
        var y = keys(t, [[0, 900], [.4, 520], [.65, 560], [.95, 1340], [1.2, 1640], [1.5, 850], [2.0, 900], [2.4, 1580]]);
        var r = keys(t, [[1.2, 250], [1.5, 560]]) + Math.sin(t * 11) * 8;
        dark.style.background = "radial-gradient(circle at " + x + "px " + y + "px,rgba(255,236,170,.16) 0," + "rgba(255,236,170,.1) " + r * .85 + "px,rgba(2,3,8," + (.93 - .25 * P(t, 1.3, 1.6)) + ") " + (r + 70) + "px)";
        var tx = 120, ty = 1500;
        at(torch, tx, ty, "rotate(" + (Math.atan2(y - ty, x - tx) * 180 / Math.PI + 45) + "deg)"); torch.style.opacity = 1 - P(t, 1.3, 1.5);
        steps.forEach(function (s, k) { var a = P(t, .55 + k * .1, .75 + k * .1); s.style.opacity = a; s.style.transform = "rotate(" + (125 + (k % 2 ? -8 : 8)) + "deg) scale(" + (1.7 - .7 * E(a)) + ")"; });
        var drop = P(t, 1.65, 2.0);
        at(crumb, L(930, 1000, drop), L(1600, 1780, drop * drop) - Math.sin(drop * Math.PI) * 120, "rotate(" + drop * 400 + "deg)"); crumb.style.opacity = P(t, 1.65, 1.72);
        marks.forEach(function (m, k) { var a = t - 1.6 - k * .12; at(m.el, m.x, m.y + Math.sin(t * 7 + k) * 14, "scale(" + (.3 + .7 * B(P(a, 0, .3))) + ") rotate(" + Math.sin(t * 6 + k * 2) * 14 + "deg)"); m.el.style.opacity = P(a, 0, .1) * (k === 2 ? 0 : 1); });
        pop(crime, t, .85);
        var a = P(t, 1.25, 1.45);
        stamp.style.opacity = P(t, 1.25, 1.32); stamp.style.transform = shake(t, t > 1.45 && t < 1.75 ? 11 : 0) + " rotate(-9deg) scale(" + (3 - 2 * a * a) + ")";
        thud.style.opacity = t > 1.45 ? .45 * (1 - P(t, 1.45, 1.65)) : 0;
      };
    },

    // curtains open on a fridge and a toaster mid-breakup; dun, dun, DUN
    curtain: function (h) {
      h.add(h.back, "", FULL + ";background:radial-gradient(circle at 50% 45%,#6d2456,#240d2e 55%,#12091a)");
      h.add(h.back, "", "left:0;top:1170px;width:1080px;height:750px;background:repeating-linear-gradient(90deg,#4a2c1d 0 150px,#3c2317 150px 156px);box-shadow:inset 0 30px 60px rgba(0,0,0,.55)");
      var stage = h.add(h.back, "", FULL + ";transform-origin:540px 860px");
      function eye(x, y, size) { return h.add(stage, '<i style="position:absolute;left:30%;top:34%;width:46%;height:46%;border-radius:50%;background:#14171f"><b style="position:absolute;left:18%;top:14%;width:34%;height:34%;border-radius:50%;background:#fff"></b></i><span style="position:absolute;left:-6px;top:-22px;width:100%;height:12px;border-radius:8px;background:#14171f"></span>', "left:" + x + "px;top:" + y + "px;width:" + size + "px;height:" + size + "px;border-radius:50%;background:#fff;border:5px solid #14171f"); }
      // the fridge (left) and the toaster (right)
      h.add(stage, '<div style="position:absolute;left:0;top:230px;width:100%;height:9px;background:#64748b"></div><div style="position:absolute;right:24px;top:70px;width:18px;height:120px;border-radius:9px;background:#64748b"></div><div style="position:absolute;right:24px;top:270px;width:18px;height:180px;border-radius:9px;background:#64748b"></div>', "left:130px;top:620px;width:340px;height:580px;border-radius:48px;background:linear-gradient(90deg,#eef6ff,#93b4d6);box-shadow:0 30px 60px rgba(0,0,0,.55)");
      var toast = [0, 1].map(function (k) { return h.add(stage, "", "left:" + (660 + k * 110) + "px;top:850px;width:100px;height:150px;border-radius:44px 44px 12px 12px;background:#f2c078;border:9px solid #a9641f"); });
      h.add(stage, '<div style="position:absolute;right:-28px;top:100px;width:36px;height:96px;border-radius:14px;background:#14171f"></div>', "left:600px;top:930px;width:360px;height:260px;border-radius:110px 110px 40px 40px;background:linear-gradient(180deg,#ffd1e8,#db5f9f);box-shadow:0 30px 60px rgba(0,0,0,.55)");
      var eyes = [eye(180, 700, 96), eye(310, 700, 96), eye(665, 990, 92), eye(805, 990, 92)];
      var mouths = [[245, 835], [738, 1100]].map(function (p) { return h.add(stage, "", "left:" + p[0] + "px;top:" + p[1] + "px;width:84px;height:38px;border-radius:50% 50% 0 0;border:10px solid #14171f;border-bottom:0"); });
      var tear = sprite(h, stage, "💧", 60), heart = sprite(h, stage, "💔", 150);
      var flash = h.add(h.back, "", FULL + ";background:" + PINK + ";opacity:0;mix-blend-mode:screen");
      var folds = "background:repeating-linear-gradient(90deg,#7f1020 0,#c8233a 45px,#8f1327 80px,#5d0a17 100px);box-shadow:0 0 60px rgba(0,0,0,.7);border-bottom:16px solid #e9b949";
      var curtains = [-1, 1].map(function (side) { return h.add(h.front, "", "left:" + (side < 0 ? 0 : 540) + "px;top:300px;width:540px;height:1270px;" + folds); });
      h.add(h.front, [0, 1, 2, 3, 4, 5].map(function (k) { return '<div style="position:absolute;left:' + (k * 180 - 5) + 'px;top:40px;width:190px;height:130px;border-radius:0 0 50% 50%;background:#a3172c;border-bottom:12px solid #e9b949"></div>'; }).join(""), "left:0;top:210px;width:1080px;height:180px;background:linear-gradient(#5d0a17 0 100px,transparent 100px)");
      var show = h.big("📺 " + h.text(0), 425, 100, "margin:0 90px;width:900px;padding:20px 0;border-radius:24px;font-family:Georgia,serif;font-style:italic;color:#ffe7a3;background:#1a0b14;border:10px dotted #ffd36b;text-shadow:0 0 30px rgba(255,200,80,.8)");
      var cliff = h.big(h.text(1) + '<br><span style="color:#ff8fc8">' + h.text(2) + "</span>", 1225, 108, "margin:0 70px;width:940px;padding:22px 0;border-radius:44px;line-height:1.08;background:rgba(15,10,20,.93);box-shadow:0 30px 80px rgba(0,0,0,.75)");
      var duns = [["DUN", 200, 600, -14], ["DUN", 905, 700, 12], ["DUNNN!", 790, 590, -6]].map(function (d) { return { el: sprite(h, h.front, d[0], 82, "font-weight:900;font-style:italic;color:#ffd36b;text-shadow:0 8px 24px #000,0 0 6px #000"), x: d[1], y: d[2], r: d[3] }; });
      var beats = [1.45, 1.75, 2.05];
      [["spark", C.teal, 210, 1], ["codex", C.amber, 540, 0], ["tars", WHITE, 870, -1]].forEach(function (d, k) {
        h.bot({ type: d[0], color: d[1], px: 225, sx: d[2], sy: 1810, z: 1, pose: function (t) { // they watch with their backs to us, then turn round, scandalised
          var spin = IO(P(t, beats[k], beats[k] + .3)), jump = Math.sin(P(t, beats[k], beats[k] + .42) * Math.PI), panic = P(t, 2.15, 2.3);
          return { turn: Math.PI * (1 - spin) + d[3] * .3, hop: jump * .6 + Math.abs(Math.sin(t * 13 + k)) * .15 * panic, squash: -jump * .12, armsUp: .32 * spin, arms: panic * Math.sin(t * 22 + k) * .35, legs: jump * .7, tilt: spin ? Math.sin(t * 15 + k) * .07 : Math.sin(t * 3 + k) * .06 };
        } });
      });
      return function (t) {
        var open = IO(P(t, .08, .75));
        curtains.forEach(function (c, k) { c.style.transform = "translateX(" + (k ? 1 : -1) * 465 * open + "px) skewX(" + (k ? -1 : 1) * Math.sin(open * Math.PI) * 5 + "deg)"; });
        var zoom = 1, punch = 0, wide = 0;
        beats.forEach(function (b) { var a = P(t, b, b + .12); zoom += .06 * E(a); wide += E(a) / 3; if (t >= b) punch = Math.max(punch, 1 - P(t, b, b + .22)); });
        stage.style.transform = shake(t, 12 * punch) + " scale(" + zoom + ")";
        flash.style.opacity = .35 * punch;
        eyes.forEach(function (e, k) {
          e.style.transform = "scale(" + (1 + .28 * wide) + ")";
          e.firstChild.style.transform = "translate(" + (k < 2 ? 1 : -1) * L(-10, 14, IO(P(t, .85, 1.15))) + "px,0) scale(" + (1 - .35 * wide) + ")";
          e.lastChild.style.transform = "translateY(" + -14 * wide + "px) rotate(" + (k % 2 ? 1 : -1) * L(8, 18, wide) + "deg)";
        });
        mouths.forEach(function (m, k) { var o = k ? P(t, beats[0], beats[0] + .15) : P(t, beats[1], beats[1] + .15); m.style.borderBottom = o ? "10px solid #14171f" : "0"; m.style.height = (38 + 34 * o) + "px"; m.style.borderRadius = o ? "50%" : "50% 50% 0 0"; });
        toast.forEach(function (s, k) { var j = P(t, beats[2] + k * .05, beats[2] + .5 + k * .05); s.style.transform = "translateY(" + (-Math.sin(j * Math.PI * .75) * 190) + "px) rotate(" + (k ? 1 : -1) * j * 25 + "deg)"; });
        var cry = (t * 1.4) % 1; at(tear, 655, 1085 + cry * 100, "scale(" + (.6 + cry * .5) + ")"); tear.style.opacity = t > .8 ? 1 - cry : 0;
        at(heart, 540, 770 + Math.sin(t * 5) * 14, "scale(" + (.3 + .7 * B(P(t, .75, 1.1))) * (1 + .2 * punch) + ") rotate(" + Math.sin(t * 8) * 10 + "deg)"); heart.style.opacity = P(t, .75, .85);
        duns.forEach(function (d, k) { var a = P(t, beats[k], beats[k] + .25); d.el.style.opacity = Math.min(1, a * 4); at(d.el, d.x, d.y, "rotate(" + d.r + "deg) scale(" + (2 - B(a)) * (1 + .15 * k) + ")"); });
        pop(show, t, .5); pop(cliff, t, 1.05, " " + shake(t, 8 * punch));
      };
    },
  };
})());
