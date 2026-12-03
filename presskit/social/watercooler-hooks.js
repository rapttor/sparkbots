/* The first seconds of each water cooler video, one scene per topic. A hook gets `h`:
   h.back / h.front  layers behind and above the 3D canvas (both fade out when the chat comes in)
   h.add(layer, html, css)   an absolutely placed element
   h.big(html, top, size, extraCss)   a centred headline on the front layer (shrinks to fit)
   h.text(i)   line i of the script's hookText (already escaped) · h.burst   the script's emoji
   h.bot(options)    a 3D bot that lives only during the hook (options.pose(t) -> pose)
   and returns draw(t). Everything is a function of t: no clocks, no randomness. */
var HOOKS = (function () {
  var C = SB.C, P = SB.prog, E = SB.easeOut, B = SB.easeBack;
  var PURPLE = "#c084fc", WHITE = "#e6eaf2", PINK = "#f472b6";
  /** Pop an element in at `at` (scale with overshoot). */
  function pop(el, t, at, extra) { var a = P(t, at, at + .35); el.style.opacity = Math.min(1, a * 3); el.style.transform = "scale(" + (.3 + .7 * B(a)) + ")" + (extra || ""); }
  function shake(t, amount) { return "translate(" + Math.sin(t * 91) * amount + "px," + Math.cos(t * 77) * amount + "px)"; }

  return {
    // three of them lean in from the edges to hear it
    psst: function (h) {
      var icon = h.big("🫢", 430, 300), title = h.big(h.text(0), 780, 190), sub = h.big(h.text(1) + '<br><span class="teal">' + h.text(2) + "</span>", 1030, 76);
      [["spark", C.teal, -180, 190, 1600, 1, .1], ["codex", C.amber, 1260, 890, 1600, -1, .35], ["tars", WHITE, 540, 540, 1780, 0, .7]].forEach(function (d) {
        h.bot({ type: d[0], color: d[1], px: 260, sx: d[3], sy: d[4], pose: function (t) {
          var a = E(P(t, d[6], d[6] + .6));
          return { sx: SB.lerp(d[2], d[3], a), sy: d[5] ? d[4] : SB.lerp(2300, d[4], a), tilt: d[5] * .28 * a + Math.sin(t * 6 + d[3]) * .05, turn: d[5] * .5, legs: (1 - a) * Math.sin(t * 20), blink: t > 1.5 && t < 1.6 };
        } });
      });
      return function (t) { pop(icon, t, 0, " rotate(" + Math.sin(t * 9) * 8 + "deg)"); pop(title, t, .25); pop(sub, t, .55); };
    },

    // start lights, then three karts tear across the screen
    race: function (h) {
      var gantry = h.add(h.front, "", "left:240px;top:360px;width:600px;height:200px;border-radius:50px;background:#1b2333;border:5px solid #3b4a6c");
      var lamps = [0, 1, 2].map(function (k) { return h.add(gantry, "", "left:" + (55 + k * 180) + "px;top:35px;width:120px;height:120px;border-radius:50%;background:#37202a"); });
      var vroom = h.big('<span class="amber">' + h.text(0) + "</span>", 620, 200, "font-style:italic");
      var sub = h.big('<span class="teal">' + h.text(1) + "</span><br>" + h.text(2), 880, 96);
      var smoke = [];
      [["spark", C.red, 1400, 0, 260], ["codex", C.blue, 1630, .12, 540], ["tars", C.amber, 1860, .24, 820]].forEach(function (d, k) {
        var x = function (t) { var go = Math.max(0, t - 1.1 - d[3]); return d[4] + go * go * 1500; };
        h.bot({ type: d[0], color: d[1], px: 230, kart: true, sy: d[2], pose: function (t) {
          var rev = t < 1.1 + d[3];
          return { sx: x(t) + (rev ? Math.sin(t * 60 + k) * 6 : 0), turn: 1.15, hop: rev ? Math.abs(Math.sin(t * 38 + k)) * .05 : 0, tilt: rev ? 0 : .08, blink: false };
        } });
        for (var i = 0; i < 4; i++) smoke.push({ el: h.add(h.front, "💨", "left:0;top:0;font-size:90px;line-height:1;opacity:0"), x: x, y: d[2] - 120, at: 1.1 + d[3] + i * .16 });
      });
      return function (t) {
        pop(gantry, t, 0);
        lamps.forEach(function (l, k) { var green = t >= 1.1, on = t >= .15 + k * .3; l.style.background = green ? C.green : on ? C.red : "#37202a"; l.style.boxShadow = on ? "0 0 60px " + (green ? C.green : C.red) : "none"; });
        pop(vroom, t, 1.1, " " + shake(t, t > 1.1 && t < 1.8 ? 10 : 0)); pop(sub, t, 1.45);
        smoke.forEach(function (s) { var a = t - s.at; s.el.style.opacity = a > 0 && a < .6 ? 1 - a / .6 : 0; s.el.style.transform = "translate(" + (s.x(s.at) - 150) + "px," + (s.y - a * 60) + "px) scaleX(-1) scale(" + (.6 + a) + ")"; });
      };
    },

    // a boss, a very small hero, YOU DIED, attempt 95
    boss: function (h) {
      var red = h.add(h.back, "", "left:0;top:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 60%,rgba(248,113,113,.35),rgba(20,4,8,.9) 70%)");
      var bar = h.add(h.front, '<div style="font-size:44px;font-weight:800;letter-spacing:.12em;text-align:center;white-space:nowrap">' + h.text(0) + '</div><div style="margin-top:14px;height:34px;border:4px solid #8a5560;border-radius:8px;background:#240d12"><div class="hp" style="height:100%;width:97%;background:#dc2626"></div></div>', "left:140px;width:800px;top:300px");
      var died = h.big(h.text(1), 500, 180, "color:#ef4444;font-family:Georgia,serif;letter-spacing:.04em");
      var attempt = h.big("", 740, 110);
      var sub = h.big(h.text(3), 900, 70, "color:#c3cbdb");
      var tries = Number(h.text(2)) || 95;
      h.bot({ type: "tars", color: "#b91c1c", px: 470, sy: 1500, z: -1.5, pose: function (t) { var stomp = P(t, .35, .6) * (1 - P(t, .6, .75)); return { hop: stomp * .7, legs: Math.sin(t * 3) * .25, turn: Math.sin(t * 2) * .15, squash: t > .75 && t < .95 ? .08 : 0 }; } });
      h.bot({ type: "spark", color: C.teal, px: 220, sy: 1730, z: 2, pose: function (t) {
        var dead = t >= .75 && t < 1.75, up = P(t, 1.75, 2.15);
        return { turn: dead ? 0 : Math.PI * (t < .75 ? .85 : 0), tilt: dead ? 1.5 * E(P(t, .75, .95)) : 0, hop: dead ? .25 : Math.sin(up * Math.PI) * 1.1, armsUp: up * .25, blink: dead };
      } });
      return function (t) {
        red.style.opacity = P(t, .6, .9); pop(bar, t, 0);
        bar.querySelector(".hp").style.width = (97 - 2 * P(t, 1.9, 2.1)) + "%";
        var d = P(t, .8, 1.25); died.style.opacity = d * (1 - P(t, 1.6, 1.75)); died.style.transform = "scale(" + (1.35 - .35 * E(d)) + ")";
        pop(attempt, t, 1.7); attempt.innerHTML = 'Attempt <span class="amber">#' + Math.round(1 + (tries - 1) * E(P(t, 1.7, 2.3))) + "</span>"; pop(sub, t, 2.05);
      };
    },

    // microwave countdown, DING, dinner
    microwave: function (h) {
      var oven = h.add(h.front, '<div class="digits" style="position:absolute;left:0;width:760px;top:70px;text-align:center;font:900 230px ui-monospace,Menlo,monospace;color:#4ade80;text-shadow:0 0 50px rgba(74,222,128,.7)"></div>', "left:160px;top:420px;width:760px;height:420px;border-radius:50px;background:#0b0e13;border:14px solid #3b4a6c");
      var ding = h.big('<span class="amber">' + h.text(0) + "</span> 🔔", 230, 140);
      var sub = h.big(h.text(1) + '<br><span class="teal">' + h.text(2) + "</span>", 890, 140, "line-height:1.05");
      var food = [0, 1, 2, 3, 4, 5].map(function (i) { var f = h.burst[i % h.burst.length]; return h.add(h.front, f, "left:0;top:0;font-size:130px;line-height:1;opacity:0"); });
      [["codex", C.green, 250], ["spark", C.amber, 540], ["tars", PINK, 840]].forEach(function (d, k) {
        h.bot({ type: d[0], color: d[1], px: 240, sx: d[2], sy: 1700, pose: function (t) {
          var j = Math.max(0, t - 1.2 - k * .08), s = j ? Math.abs(Math.sin(j * 6)) : 0;
          return { hop: s * .8, armsUp: s * .3, turn: (1 - k) * (t < 1.2 ? .5 : .15), tilt: t < 1.2 ? Math.sin(t * 5 + k) * .08 : 0, legs: s * .6, blink: t > .6 && t < .7 };
        } });
      });
      return function (t) {
        var n = 3 - Math.floor(P(t, 0, 1.2) * 3);
        pop(oven, t, 0, " " + shake(t, t > 1.2 && t < 1.5 ? 14 : 0));
        var d = oven.querySelector(".digits"); d.textContent = n > 0 ? "0:0" + n : "0:00"; d.style.color = n > 0 ? "#4ade80" : C.amber;
        pop(ding, t, 1.2, " rotate(" + Math.sin(t * 30) * 6 * (1 - P(t, 1.2, 1.8)) + "deg)"); pop(sub, t, 1.45);
        food.forEach(function (f, k) { var a = E(P(t, 1.2, 1.9)), ang = k / 6 * Math.PI * 2 + t * 1.4; f.style.opacity = a; f.style.transform = "translate(" + (475 + Math.cos(ang) * 470 * a) + "px," + (1050 + Math.sin(ang) * 520 * a) + "px) rotate(" + Math.sin(t * 5 + k) * 20 + "deg)"; });
      };
    },

    // meeting invites rain down until somebody gives up
    invites: function (h) {
      var names = ["Sync", "Re: Sync", "Sync about the sync", "Quick question (60 min)", "Pre-meeting", "Post-meeting", "Meeting about meetings", "Follow-up", "Follow-up to follow-up", "Stand-up (sit down)", "Touch base", "FWD: Sync"];
      var rn = SB.rnd(7), cards = names.map(function (n, k) {
        return { el: h.add(h.front, '<div style="font-size:30px;color:#8591a5;font-weight:700">📅 New invite</div><div style="font-size:46px;font-weight:800;color:#14171f;white-space:nowrap">' + n + "</div>", "left:0;top:0;width:720px;padding:22px 36px;border-radius:34px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.5);opacity:0"),
          at: .05 + 1.5 * (1 - Math.pow(1 - k / names.length, 1.7)), x: 60 + rn() * 240, y: 1330 - k * 90, r: rn() * 16 - 8 };
      });
      var badge = h.add(h.front, "99+", "left:770px;top:230px;width:210px;height:210px;border-radius:50%;background:#ef4444;font:900 92px/210px sans-serif;text-align:center;color:#fff;box-shadow:0 0 60px rgba(239,68,68,.8);opacity:0");
      var help = h.big(h.text(0) + '<br><span class="amber">' + h.text(1) + "</span>", 650, 108, "line-height:1.1;background:#0f1218;margin:0 70px;width:940px;padding:40px 0;border-radius:50px;box-shadow:0 30px 80px rgba(0,0,0,.7)");
      [["spark", C.blue, 220, 0], ["codex", PINK, 860, 1]].forEach(function (d) {
        h.bot({ type: d[0], color: d[1], px: 260, sx: d[2], sy: 1780, pose: function (t) { var panic = P(t, .5, 1.2); return { hop: Math.abs(Math.sin(t * 11 + d[3])) * .35 * panic, turn: Math.sin(t * 8 + d[3] * 2) * .8 * panic, armsUp: .3 * panic, arms: Math.sin(t * 22) * .4 * panic, legs: Math.sin(t * 20) * .7 * panic }; } });
      });
      return function (t) {
        cards.forEach(function (c) { var a = P(t, c.at, c.at + .28); c.el.style.opacity = Math.min(1, a * 4); c.el.style.transform = "translate(" + c.x + "px," + (c.y - (1 - E(a)) * 900) + "px) rotate(" + c.r + "deg) scale(" + (1 + .08 * Math.sin(P(a, .8, 1) * Math.PI)) + ")"; });
        pop(badge, t, .9, " rotate(" + Math.sin(t * 25) * 8 + "deg)"); pop(help, t, 1.75, " rotate(-2deg)");
      };
    },

    // a video call, four bots talking, one of them very muted
    call: function (h) {
      var tiles = [[90, 420], [550, 420], [90, 880], [550, 880]];
      var els = tiles.map(function (p, k) { return h.add(h.back, '<div style="position:absolute;left:20px;bottom:14px;font-size:30px;font-weight:800">' + ["Chair", "Slide deck", "You", "Camera off?"][k] + '</div><div style="position:absolute;right:18px;bottom:12px;font-size:40px">' + (k === 2 ? "🔇" : "🎙️") + "</div>", "left:" + p[0] + "px;top:" + p[1] + "px;width:440px;height:440px;border-radius:36px;background:#1b2333;border:5px solid #33405c"); });
      var rec = h.big("", 280, 74, "font-family:ui-monospace,Menlo,monospace");
      var mute = h.big(h.text(0) + " 🔇", 1345, 80, "background:#ef4444;margin:0 70px;width:940px;padding:36px 0;border-radius:40px;color:#fff");
      var sub = h.big(h.text(1), 1530, 64);
      [["spark", C.green], ["codex", C.amber], ["tars", PURPLE], ["spark", C.teal]].forEach(function (d, k) {
        h.bot({ type: d[0], color: d[1], px: k === 2 ? 200 : 210, sx: tiles[k][0] + 220, sy: tiles[k][1] + 350, pose: function (t) {
          if (k === 2) { var f = P(t, .3, .7); return { hop: Math.abs(Math.sin(t * 13)) * .3 * f, arms: Math.sin(t * 26) * .5 * f, legs: Math.sin(t * 24) * .9 * f, turn: Math.sin(t * 7) * .25 }; }
          var talking = k === 0 ? 1 : 0;
          return { hop: talking * Math.abs(Math.sin(t * 15)) * .1, turn: Math.sin(t * 1.5 + k * 2) * .35, tilt: k === 1 ? .22 * P(t, .8, 1.6) : 0, blink: k === 3 && t % 1 < .5 };
        } });
      });
      return function (t) {
        els.forEach(function (e, k) { pop(e, t, k * .12); if (k === 2) { e.style.borderColor = t > 1.2 && Math.sin(t * 20) > 0 ? C.red : "#33405c"; } });
        rec.style.opacity = 1; var sec = Math.floor(SB.lerp(44 * 60 + 51, 45 * 60 + 9, P(t, 0, 2.4))); rec.innerHTML = '<span style="color:#ef4444">● REC</span> ' + Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
        pop(mute, t, 1.2, " " + shake(t, t > 1.2 && t < 1.7 ? 14 : 0) + " rotate(-2deg)"); pop(sub, t, 1.55);
      };
    },

    // someone asks a chat window to do something; it only explains how, and the bots find that hilarious
    howto: function (h) {
      var win = h.add(h.back, '<div style="height:110px;background:#1b2333;border-bottom:3px solid #33405c;font-size:40px;font-weight:800;line-height:110px;padding-left:40px">🪟 Chatsworth <span style="color:#8591a5;font-size:30px">chat only</span></div>', "left:80px;top:290px;width:920px;height:900px;border-radius:44px;background:#121826;border:3px solid #33405c;overflow:hidden");
      var ask = h.add(win, h.text(0), "right:36px;top:150px;max-width:800px;padding:24px 36px;border-radius:40px 40px 10px 40px;background:#3b82f6;color:#fff;font-size:54px;font-weight:800;white-space:nowrap;opacity:0;transform-origin:100% 100%");
      var steps = ["Great question! Here’s how:", "1. First, locate the thing.", "2. Carefully consider it.", "3. Please be careful.", "4. Would you like a list?"].map(function (s, k) {
        return h.add(win, s, "left:36px;top:" + (300 + k * 108) + "px;padding:18px 30px;border-radius:34px;background:#fff;color:#14171f;font-size:40px;font-weight:700;white-space:nowrap;opacity:0;transform-origin:0 100%");
      });
      var done = h.big(h.text(1) + "<br>" + h.text(2), 620, 150, "line-height:1.05;background:" + C.amber + ";color:#0f1218;text-shadow:none;margin:0 80px;width:920px;padding:44px 0;border-radius:50px;box-shadow:0 30px 80px rgba(0,0,0,.7)");
      [["spark", C.teal, 220, 0], ["codex", PINK, 540, 1], ["tars", WHITE, 860, 2]].forEach(function (d) {
        var k = d[3];
        h.bot({ type: d[0], color: d[1], px: 240, sx: d[2], sy: 1730, pose: function (t) {
          var laugh = P(t, 1.5 + k * .08, 1.9 + k * .08), j = Math.abs(Math.sin(t * 13 + k));
          return { hop: j * .45 * laugh, armsUp: .3 * laugh, arms: Math.sin(t * 20 + k) * .35 * laugh, legs: j * .5 * laugh, turn: (1 - k) * .45 * (1 - laugh) + Math.sin(t * 6 + k) * .3 * laugh, tilt: laugh ? Math.sin(t * 9 + k) * .14 : (1 - k) * .1 };
        } });
      });
      return function (t) {
        pop(win, t, 0); pop(ask, t, .15);
        steps.forEach(function (s, k) { pop(s, t, .5 + k * .19); });
        win.style.filter = "brightness(" + (1 - .55 * P(t, 1.55, 1.75)) + ")";
        pop(done, t, 1.6, " " + shake(t, t > 1.6 && t < 2.1 ? 12 : 0) + " rotate(-3deg)");
      };
    },

    // a deploy goes red, the bots run in circles
    crash: function (h) {
      var log = [["$ git push origin main", "#e3e8f0"], ["✓ all tests passed (on my laptop)", C.green], ["$ deploy --prod", "#e3e8f0"], ["building... done", C.green], ["✗ TypeError: undefined is not a function", C.red], ["✗ 502 Bad Gateway", C.red], ["✗ ECONNREFUSED 127.0.0.1:5432", C.red], ["✗ out of memory", C.red], ["✗ DNS lookup failed", C.red], ["✗ who deleted .env?", C.amber]];
      var term = h.add(h.back, "", "left:60px;top:300px;width:960px;height:900px;border-radius:36px;background:#0b0e13;border:4px solid #33405c");
      var lines = log.map(function (l, k) { return h.add(term, l[0], "left:44px;top:" + (50 + k * 80) + "px;font:700 37px ui-monospace,Menlo,monospace;white-space:nowrap;color:" + l[1]); });
      var flash = h.add(h.back, "", "left:0;top:0;width:1080px;height:1920px;background:#ef4444;opacity:0");
      var down = h.big(h.text(0) + "<br>" + h.text(1), 620, 170, "line-height:1.02;background:#ef4444;margin:0 80px;width:920px;padding:40px 0;border-radius:50px;color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.7)");
      [["codex", C.teal, 1500, 0], ["spark", C.amber, 1660, 1], ["tars", WHITE, 1810, 2]].forEach(function (d) {
        var k = d[3], dir = k % 2 ? -1 : 1;
        h.bot({ type: d[0], color: d[1], px: 210, sy: d[2], z: k - 1, pose: function (t) {
          if (t < 1.05) return null;
          var run = t - 1.05, x = ((run * (650 + k * 90) + k * 300) % 1500) - 210;
          return { sx: dir > 0 ? x : 1080 - x, turn: dir * 1.3, legs: Math.sin(t * 28 + k) * .9, hop: Math.abs(Math.sin(t * 14 + k)) * .25, armsUp: .3, tilt: -dir * .12 };
        } });
      });
      return function (t) {
        pop(term, t, 0, " " + shake(t, t > 1.1 ? 8 * (1 - P(t, 1.8, 2.4)) : 0));
        lines.forEach(function (l, k) { l.style.opacity = t > .1 + k * .13 ? 1 : 0; });
        flash.style.opacity = t > 1.1 ? .22 * Math.max(0, Math.sin(t * 16)) : 0;
        pop(down, t, 1.25, " " + shake(t, t > 1.25 && t < 1.9 ? 12 : 0) + " rotate(-3deg)");
      };
    },
  };
})();
