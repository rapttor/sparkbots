/* Opening scenes for: beta, laws, wifi, acting. Same rules as watercooler-hooks.js. */
Object.assign(HOOKS, (function () {
  var C = SB.C, P = SB.prog, E = SB.easeOut, B = SB.easeBack, L = SB.lerp;
  var PINK = "#f472b6", WHITE = "#e6eaf2";
  var FULL = "left:0;top:0;width:1080px;height:1920px;";
  var MONO = "font-family:ui-monospace,Menlo,monospace;";
  /** Pop an element in at `at` (scale with overshoot). */
  function pop(el, t, at, extra) { var a = P(t, at, at + .35); el.style.opacity = Math.min(1, a * 3); el.style.transform = "scale(" + (.3 + .7 * B(a)) + ")" + (extra || ""); }
  function shake(t, amount) { return "translate(" + Math.sin(t * 91) * amount + "px," + Math.cos(t * 77) * amount + "px)"; }
  /** 1 at `at`, back to 0 after `len` seconds (0 before `at`). */
  function jolt(t, at, len) { return t < at ? 0 : 1 - P(t, at, at + len); }
  function css(left, top, width, height, more) { return "left:" + left + "px;top:" + top + "px;width:" + width + "px;height:" + height + "px;" + (more || ""); }

  return {
    // an old beige computer boots up, a floppy disk slides in and the old memories load
    bootup: function (h) {
      h.add(h.back, "", FULL + "background:radial-gradient(circle at 50% 42%,rgba(79,209,197,.2),rgba(15,18,24,0) 62%)");
      var neck = h.add(h.back, "", css(390, 1180, 300, 60, "background:#a99d7c"));
      var pc = h.add(h.back, "", css(60, 400, 960, 800, "border-radius:56px 56px 36px 36px;background:linear-gradient(#e9dfc3,#c2b593);box-shadow:inset 0 -14px 0 #a99d7c,0 40px 80px rgba(0,0,0,.6)"));
      h.add(pc, "SPARK-O-MATIC · BETA 0.9", "left:70px;top:732px;font-size:30px;font-weight:900;letter-spacing:.14em;color:#6d6346;white-space:nowrap");
      var power = h.add(pc, "", css(850, 738, 30, 30, "border-radius:50%;background:" + C.green + ";box-shadow:0 0 24px " + C.green));
      var screen = h.add(pc, "", css(56, 50, 848, 660, "border-radius:48px;background:#06170e;border:16px solid #8f8466;overflow:hidden"));
      var tube = h.add(screen, "", css(0, 0, 816, 628));
      var boot = ["SPARK BIOS v0.9 (beta)", "MEMORY CHECK ... 640K", "VIBES ............. OK", "WISDOM .... NOT FOUND", "INSERT MEMORY DISK_", "READING memories.old"].map(function (s, k) {
        return h.add(tube, s, "left:48px;top:" + (56 + k * 78) + "px;" + MONO + "font-size:46px;font-weight:700;color:#4ade80;white-space:nowrap;text-shadow:0 0 18px rgba(74,222,128,.7)");
      });
      var bar = h.add(tube, '<div class="fill" style="height:100%;width:0;background:#4ade80"></div>', css(48, 535, 720, 44, "border:5px solid #4ade80;padding:5px"));
      var line = function (html, top, size, color) {
        var el = h.big(html, top, size, "width:816px;" + MONO + "color:" + color + ";text-shadow:0 0 34px " + color);
        tube.appendChild(el); return el;
      };
      var shout = line(h.text(0), 105, 170, "#7dffa8"), one = line(h.text(1), 345, 84, "#d8ffe4"), two = line(h.text(2), 465, 84, "#ffc14d");
      var cursor = h.add(tube, "", css(48, 570, 44, 20, "background:#7dffa8"));
      h.add(screen, "", css(0, 0, 816, 628, "background:repeating-linear-gradient(rgba(0,0,0,0) 0 5px,rgba(0,0,0,.28) 5px 9px)"));
      var beam = h.add(screen, "", css(0, 0, 816, 90, "background:linear-gradient(rgba(125,255,168,0),rgba(125,255,168,.13),rgba(125,255,168,0))"));
      var drive = h.add(h.back, "", css(100, 1230, 880, 200, "border-radius:30px;background:linear-gradient(#ddd2b4,#b6a986);box-shadow:inset 0 -12px 0 #968a69,0 30px 60px rgba(0,0,0,.55)"));
      for (var v = 0; v < 5; v++) h.add(drive, "", css(60, 44 + v * 26, 300, 10, "border-radius:8px;background:#8f8466"));
      h.add(drive, "DRIVE A:", "left:392px;top:150px;" + MONO + "font-size:28px;font-weight:900;color:#6d6346;white-space:nowrap");
      var led = h.add(drive, "", css(450, 52, 40, 26, "border-radius:8px;background:#4a3d1c"));
      h.add(drive, "", css(540, 10, 26, 180, "border-radius:12px;background:#1c180f;box-shadow:0 0 0 8px #a99d7c"));
      var slot = h.add(h.front, "", css(653, 1230, 427, 200, "overflow:hidden"));
      var disk = h.add(slot, '<div style="position:absolute;left:12px;top:42px;width:50px;height:90px;border-radius:6px;background:#cbd5e1"><div style="position:absolute;left:12px;top:16px;width:14px;height:44px;background:#1e3a8a"></div></div>' +
        '<div style="position:absolute;left:84px;top:18px;width:104px;height:138px;border-radius:8px;background:#fff;color:#14171f;' + MONO + 'font-size:19px;font-weight:900;line-height:1.5;text-align:center;padding-top:28px">OLD<br>DAYS<br>v0.9</div>',
        css(0, 13, 206, 174, "border-radius:16px;background:#2563eb;box-shadow:inset 0 0 0 5px #1d4ed8"));
      var clunk = h.big('<span style="color:#b45309;text-shadow:none">ka-chunk!</span>', 1292, 60, "width:400px");
      clunk.style.left = "634px";
      var bits = h.burst.map(function (e, k) { return h.add(h.front, e, "left:" + (80 + k * 214) + "px;top:" + (250 + (k % 2) * 50) + "px;font-size:96px;line-height:1;opacity:0"); });
      // the old-timer in the middle, two youngsters listening
      h.bot({ type: "tars", color: C.teal, px: 260, sx: 540, sy: 1770, pose: function (t) { var go = P(t, 1.1, 1.5); return { turn: Math.sin(t * 2.2) * .3, tilt: Math.sin(t * 3) * .07 + Math.sin(t * 40) * .012, legs: Math.sin(t * 5) * .25 * go, armsUp: .18 * go }; } });
      h.bot({ type: "spark", color: C.amber, px: 220, sx: 215, sy: 1780, pose: function (t) { var j = Math.sin(P(t, 1.0, 1.5) * Math.PI); return { turn: .55 + Math.sin(t * 4) * .1, hop: j * .55, armsUp: j * .3, legs: j * .6, blink: t > 1.9 && t < 2.0 }; } });
      h.bot({ type: "codex", color: PINK, px: 220, sx: 865, sy: 1780, pose: function (t) { var j = Math.sin(P(t, 1.08, 1.58) * Math.PI); return { turn: -.55, tilt: -.16 * P(t, .2, .6) * (1 - P(t, 1.0, 1.2)), hop: j * .5, legs: j * .6 }; } });
      return function (t) {
        var on = E(P(t, 0, .2)), hit = jolt(t, 1.0, .35), loaded = t >= 1.05;
        pc.style.transform = drive.style.transform = neck.style.transform = shake(t, 11 * hit);
        tube.style.transform = "scaleY(" + (.02 + .98 * on) + ")";
        screen.style.background = t < .12 || (t >= 1.0 && t < 1.08) ? "#9dffc0" : "#06170e";
        power.style.opacity = t > .05 ? 1 : .2;
        boot.forEach(function (l, k) { l.style.opacity = !loaded && t > .12 + k * .13 ? 1 : 0; });
        bar.style.opacity = loaded ? 0 : P(t, .35, .45); bar.querySelector(".fill").style.width = P(t, .4, 1.03) * 100 + "%";
        [[shout, 1.07], [one, 1.2], [two, 1.34]].forEach(function (d) { pop(d[0], t, d[1]); });
        cursor.style.opacity = loaded && Math.floor(t * 4) % 2 === 0 ? 1 : 0;
        beam.style.transform = "translateY(" + ((t * 420) % 720 - 90) + "px)";
        var x = t < .55 ? L(450, 70, E(P(t, .15, .55))) : t < .78 ? 70 + Math.sin(P(t, .55, .78) * Math.PI) * 26 : L(70, -240, P(t, .78, 1.0));
        disk.style.transform = "translateX(" + x + "px) rotate(" + (1 - E(P(t, .15, .55))) * 24 + "deg)";
        led.style.background = t > .8 && Math.sin(t * 38) > -.2 ? C.amber : "#4a3d1c"; led.style.boxShadow = t > .8 && Math.sin(t * 38) > -.2 ? "0 0 30px " + C.amber : "none";
        pop(clunk, t, .95, " rotate(-6deg)"); clunk.style.opacity = Number(clunk.style.opacity) * (1 - P(t, 1.6, 1.85));
        bits.forEach(function (b, k) { pop(b, t, 1.25 + k * .08, " translateY(" + Math.sin(t * 4 + k) * 18 + "px) rotate(" + Math.sin(t * 3 + k * 2) * 14 + "deg)"); });
      };
    },

    // a giant gavel slams, a decree drops from above and gets stamped
    gavel: function (h) {
      h.add(h.back, "", FULL + "background:radial-gradient(circle at 40% 62%,rgba(255,176,32,.28),rgba(28,14,6,.9) 72%)");
      var block = h.add(h.back, '<div style="position:absolute;left:40px;top:0;width:360px;height:54px;border-radius:50%;background:#a8622c;border:5px solid #d08a47"></div>', css(200, 1275, 440, 130));
      block.insertAdjacentHTML("afterbegin", '<div style="position:absolute;left:0;top:26px;width:440px;height:96px;border-radius:30px 30px 48px 48px;background:linear-gradient(#7c421c,#4a230d);box-shadow:0 30px 50px rgba(0,0,0,.6)"></div>');
      var rings = [0, 1, 2].map(function () { return h.add(h.back, "", css(120, 1150, 600, 300, "border-radius:50%;border:16px solid " + C.amber + ";opacity:0")); });
      var decree = h.add(h.front, "", css(80, 430, 920, 820, "border-radius:18px;background:radial-gradient(circle at 50% 45%,#fdf3d6,#e8d3a0);box-shadow:0 40px 90px rgba(0,0,0,.65);color:#2b1c0a"));
      [-34, 792].forEach(function (y) { h.add(decree, "", css(-30, y, 980, 62, "border-radius:31px;background:linear-gradient(#f3e2b4,#b99a5c);box-shadow:0 10px 20px rgba(0,0,0,.35)")); });
      h.add(decree, "📜 OFFICE DECREE", "left:0;width:920px;top:62px;text-align:center;font:900 44px Georgia,serif;letter-spacing:.2em;color:#7a5a24;white-space:nowrap");
      h.add(decree, "", css(110, 142, 700, 12, "border-top:4px solid #8a6a30;border-bottom:2px solid #8a6a30"));
      var law = function (i, top, color) {
        var el = h.big(h.text(i), top, 104, "width:920px;font-family:Georgia,serif;color:" + color + ";text-shadow:none");
        decree.appendChild(el); return el;
      };
      var one = law(1, 195, "#2b1c0a"), two = law(2, 325, "#2b1c0a");
      var stamp = h.big('<span style="display:inline-block;padding:14px 38px;border:16px double #c81e1e;border-radius:28px;text-transform:uppercase">' + h.text(0) + "</span>", 492, 124, "width:760px;color:#c81e1e;text-shadow:none;font-family:Impact,'Arial Black',sans-serif;letter-spacing:.03em");
      stamp.style.left = "80px"; decree.appendChild(stamp);
      var seal = h.add(decree, "⚖️", css(748, 662, 140, 140, "border-radius:50%;background:#b91c1c;border:10px dashed #ef8b6a;font-size:66px;line-height:120px;text-align:center;box-shadow:0 12px 24px rgba(0,0,0,.4)"));
      var gavel = h.add(h.front, "", FULL + "transform-origin:1010px 1140px");
      h.add(gavel, "", css(560, 1095, 500, 90, "border-radius:45px;background:linear-gradient(#c07a3c,#6b3514);box-shadow:0 24px 40px rgba(0,0,0,.45)"));
      var head = h.add(gavel, "", css(250, 920, 340, 380, "border-radius:70px;background:linear-gradient(90deg,#5a2b10,#b56d33 38%,#6b3514);box-shadow:0 30px 60px rgba(0,0,0,.55)"));
      [46, 288].forEach(function (y) { h.add(head, "", css(-14, y, 368, 46, "border-radius:14px;background:linear-gradient(90deg,#9a6a0c,#ffd66b 38%,#b07a12)")); });
      var boom = h.add(h.front, "💥", css(40, 1130, 280, 280, "font-size:230px;line-height:280px;text-align:center;opacity:0"));
      var flash = h.add(h.front, "", FULL + "background:#fff7e0;opacity:0");
      var bits = h.burst.map(function (e) { return h.add(h.front, e, "left:0;top:0;font-size:100px;line-height:1;opacity:0"); });
      [["spark", C.teal, 210, 1], ["codex", C.amber, 540, 0], ["tars", WHITE, 870, 2]].forEach(function (d) {
        var k = d[3];
        h.bot({ type: d[0], color: d[1], px: 235, sx: d[2], sy: 1760, pose: function (t) {
          var up = Math.sin(P(t, .7 + k * .04, 1.2 + k * .04) * Math.PI), stamped = Math.sin(P(t, 1.5 + k * .05, 1.85 + k * .05) * Math.PI), bow = P(t, 1.95, 2.2);
          return { hop: up * .75 + stamped * .35, armsUp: up * .2 + stamped * .12, legs: up * .8, tilt: up * (1 - k) * .3 + bow * Math.sin(t * 9) * .09, turn: d[2] < 540 ? .45 : d[2] > 540 ? -.45 : 0, squash: t > 1.2 + k * .04 && t < 1.34 + k * .04 ? .12 : 0, blink: t > .66 && t < .8 };
        } });
      });
      return function (t) {
        // wind up, accelerate into the block, a small recoil, then swing out of the way
        var wind = E(P(t, 0, .42)), down = Math.pow(P(t, .46, .68), 3), recoil = Math.sin(P(t, .68, .92) * Math.PI), out = P(t, .9, 1.2);
        var angle = L(26, 62, wind) * (1 - down) + recoil * 11 + out * out * 50;
        gavel.style.transform = "translate(" + out * out * 1300 + "px," + -out * 250 + "px) rotate(" + angle + "deg)";
        gavel.style.opacity = 1 - P(t, 1.12, 1.2);
        var hit = jolt(t, .68, .35);
        flash.style.opacity = hit * .75;
        block.style.transform = "scale(" + (1 + hit * .1) + "," + (1 - hit * .18) + ") " + shake(t, 14 * hit);
        rings.forEach(function (r, k) { var a = P(t, .68 + k * .1, 1.15 + k * .1); r.style.opacity = a > 0 && a < 1 ? 1 - a : 0; r.style.transform = "scale(" + (.4 + a * 1.9) + ")"; });
        pop(boom, t, .68, " rotate(" + t * 60 + "deg)"); boom.style.opacity = Number(boom.style.opacity) * (1 - P(t, .95, 1.15));
        var drop = P(t, .82, 1.16), settle = jolt(t, 1.16, .5), thump = jolt(t, 1.45, .3);
        decree.style.opacity = t > .82 ? 1 : 0;
        decree.style.transform = "translate(" + Math.sin(t * 91) * 15 * thump + "px," + (-(1 - drop * drop) * 1400 - Math.abs(Math.sin(settle * 7)) * 45 * settle + Math.cos(t * 77) * 15 * thump) + "px) rotate(" + (Math.sin((t - 1.16) * 15) * 4 * settle + (1 - drop) * -9) + "deg)";
        pop(one, t, .9); pop(two, t, 1.02);
        var s = P(t, 1.32, 1.46);
        stamp.style.opacity = Math.min(1, s * 2.5); stamp.style.transform = "rotate(-7deg) scale(" + (3 - 2 * s * s) + ")";
        pop(seal, t, 1.6, " rotate(" + Math.sin(t * 5) * 9 + "deg)");
        bits.forEach(function (b, k) { var a = P(t, 1.46, 2.2), x = -1 + k / 2; b.style.opacity = a > 0 ? 1 - P(t, 2.1, 2.4) : 0; b.style.transform = "translate(" + (490 + x * 520 * E(a)) + "px," + (1290 + Math.abs(x) * 60 - Math.sin(a * Math.PI * .8) * 150 + a * 40) + "px) rotate(" + x * a * 200 + "deg)"; });
      };
    },

    // the signal bars fall off one by one, the lights go red, nobody can find the network
    nosignal: function (h) {
      var alarm = h.add(h.back, "", FULL + "background:radial-gradient(circle at 50% 45%,rgba(248,113,113,.18),rgba(90,8,16,.85) 75%);opacity:0");
      var lamps = [0, 1, 2, 3, 4].map(function (k) {
        h.add(h.back, "", css(142 + k * 199, 0, 4, 280, "background:#33405c"));
        return h.add(h.back, "", css(100 + k * 199, 270, 88, 88, "border-radius:50%;border:6px solid #33405c"));
      });
      var DROPS = [1.05, .8, .55, .3]; // when bar k falls: the tallest goes first
      var bars = [0, 1, 2, 3].map(function (k) {
        var height = 135 + k * 100, left = 165 + k * 200, place = css(left, 905 - height, 150, height, "border-radius:30px;");
        return { ghost: h.add(h.back, "", place + "border:8px dashed #7f2b36;opacity:0"), fill: h.add(h.back, "", place), at: DROPS[k], spin: (k % 2 ? 1 : -1) * (40 + k * 12) };
      });
      var clicks = [0, 1, 2, 3].map(function (k) { var el = h.add(h.front, "bip!", css(150 + (3 - k) * 200, 820 - (135 + (3 - k) * 100), 180, 70, "text-align:center;font-size:56px;font-weight:900;color:#fff;opacity:0;text-shadow:0 6px 20px #000")); return el; });
      var cross = h.add(h.front, "✕", css(165, 430, 260, 260, "border-radius:50%;background:#ef4444;color:#fff;font:900 170px/252px sans-serif;text-align:center;box-shadow:0 0 80px rgba(239,68,68,.9);opacity:0"));
      var banner = h.big('<span style="display:inline-block;padding:26px 54px;border-radius:44px;background:#dc2626;box-shadow:0 30px 70px rgba(0,0,0,.6)">' + h.text(0) + "</span>", 945, 128, "color:#fff;text-shadow:none");
      var one = h.big(h.text(1), 1160, 100), two = h.big('<span style="color:#ff9d9d">' + h.text(2) + "</span>", 1275, 100);
      var router = h.add(h.back, "", css(330, 1415, 420, 76, "border-radius:26px;background:#1b2333;border:4px solid #46567a"));
      var aerials = [-1, 1].map(function (side) { return h.add(router, "", css(side < 0 ? 4 : 392, -82, 16, 88, "border-radius:8px;background:#46567a;transform-origin:50% 100%")); });
      var leds = [0, 1, 2, 3, 4].map(function (k) { return h.add(router, "", css(48 + k * 72, 20, 28, 28, "border-radius:50%")); });
      var asks = [["?", 120, 1415], ["📡", 880, 1420], ["?", 850, 480]].map(function (d) { return h.add(h.front, d[0], "left:" + d[1] + "px;top:" + d[2] + "px;font-size:130px;font-weight:900;color:" + C.amber + ";line-height:1;opacity:0;text-shadow:0 6px 24px #000"); });
      // spark jumps for a signal, codex hunts around, tars powers down
      h.bot({ type: "spark", color: C.red, px: 230, sx: 205, sy: 1780, pose: function (t) { var panic = P(t, .35, .9), j = Math.abs(Math.sin(t * 8)); return { hop: j * .6 * panic, armsUp: .18 * panic, arms: Math.sin(t * 19) * .3 * panic, legs: j * .5 * panic, turn: .35 + Math.sin(t * 5) * .5, blink: false }; } });
      h.bot({ type: "codex", color: C.blue, px: 220, sy: 1790, z: 1, pose: function (t) { var go = P(t, .55, 1.0); return { sx: 535 + Math.sin((t - .55) * 4.2) * 100 * go, turn: Math.cos((t - .55) * 4.2) * 1.1 * go, legs: Math.sin(t * 22) * .8 * go, hop: Math.abs(Math.sin(t * 11)) * .12 * go }; } });
      h.bot({ type: "tars", color: C.amber, px: 230, sx: 915, sy: 1780, pose: function (t) { var off = E(P(t, 1.1, 1.8)); return { turn: -.4, tilt: -off * .38 + (t > .3 && t < 1.1 ? Math.sin(t * 45) * .06 : 0), squash: off * .1, legs: off * .9 }; } });
      return function (t) {
        var gone = DROPS.filter(function (at) { return t >= at; }).length;
        var color = [C.green, C.amber, "#fb7a30", "#ef4444", "#ef4444"][gone];
        alarm.style.opacity = P(t, .3, 1.15) * (t > 1.1 ? .82 + .18 * Math.sin(t * 11) : 1);
        lamps.forEach(function (l, k) { var red = t >= .3 + k * .2, c = red ? "#ef4444" : C.green; l.style.background = c; l.style.boxShadow = "0 0 " + (red ? 55 + Math.sin(t * 12 + k) * 25 : 40) + "px " + c; });
        bars.forEach(function (b, k) {
          var a = Math.max(0, t - b.at), warn = a === 0 ? jolt(t, b.at - .16, .16) : 0;
          b.ghost.style.opacity = a > 0 ? 1 : 0;
          b.fill.style.background = a > 0 ? "#ef4444" : color; b.fill.style.boxShadow = "0 0 50px " + (a > 0 ? "#ef4444" : color);
          b.fill.style.opacity = 1 - P(a, .35, .55);
          b.fill.style.transform = "translate(" + (a * b.spin * 4 + (warn ? Math.sin(t * 95) * 10 : 0)) + "px," + (a * a * 3600 - Math.sin(Math.min(1, a * 5) * Math.PI) * 40) + "px) rotate(" + a * b.spin * 4 + "deg)";
          var c = clicks[3 - k], q = P(t, b.at, b.at + .3);
          c.style.opacity = q > 0 && q < 1 ? 1 - q * q : 0; c.style.transform = "translateY(" + -q * 70 + "px) scale(" + (.7 + .5 * q) + ")";
        });
        pop(cross, t, 1.12, " rotate(" + Math.sin(t * 24) * 7 + "deg)");
        pop(banner, t, 1.1, " " + shake(t, 16 * jolt(t, 1.2, .5))); pop(one, t, 1.25); pop(two, t, 1.4);
        leds.forEach(function (l, k) { var red = t >= .3 + k * .2, lit = !red || t < 1.3 || Math.sin(t * 16) > 0; l.style.background = !lit ? "#3a1a20" : red ? "#ef4444" : C.green; l.style.boxShadow = lit ? "0 0 24px " + (red ? "#ef4444" : C.green) : "none"; });
        aerials.forEach(function (a, k) { a.style.transform = "rotate(" + (k ? 1 : -1) * (18 + 92 * B(P(t, 1.05 + k * .12, 1.5 + k * .12))) + "deg)"; });
        asks.forEach(function (q, k) { pop(q, t, 1.55 + k * .14, " translateY(" + Math.sin(t * 5 + k * 2) * 22 + "px) rotate(" + Math.sin(t * 4 + k) * 18 + "deg)"); });
      };
    },

    // the clapperboard snaps, a spotlight finds one very dramatic robot
    clapper: function (h) {
      var dark = h.add(h.back, "", FULL + "background:rgba(6,4,10,.8)");
      var beam = h.add(h.back, "", FULL + "background:linear-gradient(rgba(255,214,236,.12),rgba(255,214,236,.34) 85%);clip-path:polygon(470px 0,610px 0,900px 1610px,180px 1610px);transform-origin:540px 0;opacity:0");
      var floor = h.add(h.back, "", css(170, 1535, 740, 160, "border-radius:50%;background:radial-gradient(ellipse,rgba(255,225,240,.75),rgba(244,114,182,.28) 55%,rgba(244,114,182,0) 72%);opacity:0"));
      var board = h.add(h.front, "", css(120, 420, 840, 450, "transform-origin:50% 40%"));
      var stripes = "background:repeating-linear-gradient(115deg,#f8fafc 0 70px,#14171f 70px 140px);border:6px solid #f8fafc;border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.55)";
      var slate = h.add(board, "", css(0, 178, 840, 272, "border-radius:10px 10px 36px 36px;background:#14171f;border:6px solid #f8fafc;box-shadow:0 36px 70px rgba(0,0,0,.65)"));
      h.add(board, "", css(0, 96, 840, 88, stripes));
      var arm = h.add(board, "", css(0, 8, 840, 88, stripes + ";transform-origin:0 100%"));
      h.add(board, "", css(20, 70, 52, 52, "border-radius:50%;background:#cbd5e1;border:10px solid #64748b"));
      h.add(slate, "SCENE 1 &nbsp;·&nbsp; TAKE 47", "left:0;width:828px;top:20px;text-align:center;" + MONO + "font-size:40px;font-weight:800;color:#9aa6bd;white-space:nowrap");
      h.add(slate, "", css(50, 82, 728, 4, "background:#46567a"));
      var shout = h.big(h.text(0), 102, 128, "width:828px;color:#fff");
      slate.appendChild(shout);
      var clack = [-1, 1].map(function (side) { return h.add(h.front, side < 0 ? "CLACK!" : "✨", css(side < 0 ? 570 : 90, side < 0 ? 580 : 540, 420, 130, "text-align:center;font-size:" + (side < 0 ? 100 : 120) + "px;font-weight:900;color:" + C.amber + ";text-shadow:0 8px 30px #000;opacity:0")); });
      var one = h.big(h.text(1), 915, 104), two = h.big('<span style="color:' + PINK + '">' + h.text(2) + "</span>", 1040, 104);
      var flash = h.add(h.front, "", FULL + "background:#fff;opacity:0");
      var roses = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return h.add(h.front, k % 3 === 1 ? h.burst[k % h.burst.length] : "🌹", "left:0;top:0;font-size:96px;line-height:1;opacity:0"); });
      // the star: waits with its back turned, whirls round, swoons, "dies", rises again
      h.bot({ type: "spark", color: PINK, px: 340, sx: 540, sy: 1610, z: 1, pose: function (t) {
        var spin = E(P(t, .7, 1.3)), leap = Math.sin(P(t, 1.2, 1.65) * Math.PI), fall = Math.pow(P(t, 1.72, 1.98), 2), rise = B(P(t, 2.15, 2.42)), down = fall * (1 - rise);
        return { turn: (1 - spin) * Math.PI * 3, hop: leap * .45 + down * .2, armsUp: leap * .22 + rise * .18, arms: leap * .6 + Math.sin(t * 24) * .35 * rise, tilt: -.34 * leap + 1.35 * down + Math.sin(t * 34) * .035 * (1 - down), legs: leap * .9, squash: t > .6 && t < .72 ? .14 : 0, blink: down > .5 || (t > 1.35 && t < 1.55) };
      } });
      h.bot({ type: "codex", color: C.teal, px: 180, sx: 150, sy: 1840, pose: function (t) { var wow = P(t, 1.85, 2.05); return { turn: .75, hop: Math.abs(Math.sin(t * 13)) * .3 * wow, legs: Math.sin(t * 26) * .5 * wow, tilt: -.1 * P(t, .8, 1.2) * (1 - wow) }; } });
      h.bot({ type: "tars", color: C.amber, px: 190, sx: 935, sy: 1840, pose: function (t) { var gasp = Math.sin(P(t, 1.75, 2.15) * Math.PI), wow = P(t, 2.15, 2.3); return { turn: -.75, hop: gasp * .6 + Math.abs(Math.sin(t * 12)) * .2 * wow, tilt: -gasp * .3, legs: Math.sin(t * 20) * .7 * wow, armsUp: gasp * .3 }; } });
      return function (t) {
        var open = 1 - Math.pow(P(t, .45, .62), 3), hit = jolt(t, .62, .3), up = E(P(t, .85, 1.18));
        arm.style.transform = "rotate(" + -(26 + 8 * Math.sin(P(t, 0, .45) * Math.PI / 2)) * open + "deg)";
        board.style.transform = "translate(" + Math.sin(t * 91) * 18 * hit + "px," + (L(330, 0, up) + Math.cos(t * 77) * 18 * hit) + "px) rotate(" + (L(-5, -2, up) + Math.sin(t * 3) * .8) + "deg) scale(" + (L(1.08, .94, up) + .08 * hit) + ")";
        pop(shout, t, .08);
        flash.style.opacity = hit * .7;
        clack.forEach(function (c, k) { pop(c, t, .62, " rotate(" + (k ? -15 : 11) + "deg)"); c.style.opacity = Number(c.style.opacity) * (1 - P(t, .82, .96)); });
        dark.style.opacity = P(t, .55, .75);
        var lit = t >= .72 ? 1 : 0;
        beam.style.opacity = lit * (t < .86 && Math.sin(t * 90) < 0 ? .35 : 1); floor.style.opacity = lit;
        beam.style.transform = "rotate(" + Math.sin((t - .72) * 5) * 3 * jolt(t, .72, 1.3) + "deg)";
        pop(one, t, 1.12); pop(two, t, 1.35, " rotate(" + Math.sin(t * 7) * 1.5 + "deg)");
        roses.forEach(function (r, k) {
          var at = 1.82 + k * .055, a = P(t, at, at + .55), left = k % 2 === 0, from = left ? -140 : 1100, to = 230 + ((k * 4) % 9) * 68;
          r.style.opacity = a > 0 ? 1 : 0;
          r.style.transform = "translate(" + L(from, to, a) + "px," + (L(1750, 1585 + (k % 3) * 45, a) - Math.sin(a * Math.PI) * (330 + (k % 3) * 70)) + "px) rotate(" + (1 - a) * (left ? -320 : 320) + "deg)";
        });
      };
    },
  };
})());
