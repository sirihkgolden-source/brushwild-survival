/* 筆繪荒野 Canvas 2D 超低負荷後備渲染器。
   用途：偵測到 CPU 軟件繪圖（WARP／SwiftShader／llvmpipe 等）時，
   完全不建立 WebGL context、不編譯 raymarch 著色器，改以低內部
   解析度、15 FPS 上限（由啟動器封頂）繪製簡化紙片世界。
   玩法、存檔、介面、移動與戰鬥邏輯全部沿用原核心，只換畫面。 */
(function () {
  "use strict";

  var CHUNK = 32;
  var ARCH_HEIGHT = {
    humanoid: 1.75, cyborg: 1.9, sproutling: 0.85, puffcap: 0.95,
    bristlehog: 0.8, shellsnap: 0.75, cragling: 1.5, wisp: 0.65,
    drop: 0.4, arrow: 0.25
  };
  var LEAF = ["#74a85a", "#8fbf6d", "#5d9450", "#a8c686", "#6fae7a", "#c2a15a"];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function css(rgb, shade, alpha) {
    var r = clamp(Math.round(rgb[0] * 255 * shade), 0, 255);
    var g = clamp(Math.round(rgb[1] * 255 * shade), 0, 255);
    var b = clamp(Math.round(rgb[2] * 255 * shade), 0, 255);
    return alpha == null
      ? "rgb(" + r + "," + g + "," + b + ")"
      : "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }
  function mixRgb(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t];
  }

  function createSoftwareRenderer(canvas, world, caps) {
    caps = caps || {};
    var ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Canvas 2D 不可用，無法啟用超低負荷模式。");

    var renderer = {
      canvas: canvas,
      gl: null,
      software: true,
      softwareCanvas: true,
      shaderVariant: "canvas2d",
      quality: "low",
      steady: true,
      scale: 0.25,
      world: world,
      size: { cssW: 1, cssH: 1, dpr: 1, width: 1, height: 1 },
      perf: { ema: 66.7, gpu: 0, timer: 0 },
      degradeLevel: 0,
      frameCount: 0,
      firstFrameAt: null,
      lastFrameMs: 0,
      terrainRadius: 40,
      terrainStep: 2.0
    };

    renderer.worldTex = {
      world: world,
      maxY: 40,
      setWorld: function (w) { this.world = w; },
      update: function () { return 0; },
      refresh: function () {},
      bind: function () {}
    };
    renderer.minimap = {
      blips: new Float32Array(32 * 4),
      scaled: new Float32Array(32 * 4),
      count: 0,
      rect: [0, 0, 0, 0.6],
      player: [0, 0, 0],
      clear: function () { this.count = 0; },
      add: function (x, z, kind, size) {
        if (this.count >= 32) return;
        this.blips.set([x, z, kind, size || 2.4], this.count++ * 4);
      },
      bind: function () {}
    };

    renderer.setWorld = function (w) {
      renderer.world = w;
      renderer.worldTex.setWorld(w);
    };

    function pixelBudget() {
      var base = caps.canvasPixels || 82944; /* 384×216 等效像素量 */
      if (renderer.degradeLevel >= 2) return Math.round(base * 0.36);
      if (renderer.degradeLevel >= 1) return Math.round(base * 0.58);
      return base;
    }

    renderer.resize = function (cssW, cssH) {
      var s = renderer.size;
      s.cssW = Math.max(1, Math.round(cssW));
      s.cssH = Math.max(1, Math.round(cssH));
      var k = Math.sqrt(pixelBudget() / (s.cssW * s.cssH));
      k = clamp(k, 0.08, 1);
      s.dpr = k;
      s.width = Math.max(96, Math.round(s.cssW * k));
      s.height = Math.max(64, Math.round(s.cssH * k));
      renderer.scale = k;
      if (canvas.width !== s.width || canvas.height !== s.height) {
        canvas.width = s.width;
        canvas.height = s.height;
      }
    };

    /* 首幀逾時時由啟動器呼叫：再降內部解析度與地形範圍，不重載頁面。 */
    renderer.degrade = function () {
      renderer.degradeLevel = Math.min(2, renderer.degradeLevel + 1);
      renderer.terrainRadius = renderer.degradeLevel >= 2 ? 30 : 36;
      renderer.terrainStep = renderer.degradeLevel >= 2 ? 3.0 : 2.4;
      renderer.resize(renderer.size.cssW, renderer.size.cssH);
      return renderer.degradeLevel;
    };

    renderer.adapt = function () {};
    renderer.warm = function () { return true; };
    renderer.warmStage = function () { return true; };
    renderer.prepareStage = function () { return Promise.resolve(true); };
    renderer.prepareVariant = function () { return Promise.resolve(true); };
    renderer.setShaderVariant = function () {
      return Promise.resolve("canvas2d");
    };
    renderer.stats = function () {
      return {
        mode: "canvas2d",
        internalW: renderer.size.width,
        internalH: renderer.size.height,
        cssW: renderer.size.cssW,
        cssH: renderer.size.cssH,
        degradeLevel: renderer.degradeLevel,
        frameCount: renderer.frameCount,
        firstFrameAt: renderer.firstFrameAt,
        lastFrameMs: Math.round(renderer.lastFrameMs * 10) / 10
      };
    };

    function sampleGround(x, z) {
      var w = renderer.world;
      var h = 0, col = [0.55, 0.68, 0.42];
      try {
        var cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
        var chunk = w.chunk(cx, cz);
        var lx = clamp(Math.floor(x) - cx * CHUNK, 0, CHUNK - 1);
        var lz = clamp(Math.floor(z) - cz * CHUNK, 0, CHUNK - 1);
        var idx = (lz * CHUNK + lx) * 4;
        if (chunk && chunk.height && chunk.color) {
          h = chunk.height[idx];
          col = [chunk.color[idx] / 255, chunk.color[idx + 1] / 255,
            chunk.color[idx + 2] / 255];
          return { h: h, col: col };
        }
      } catch (e) { /* 地牢等世界結構不同時用通用取樣 */ }
      try { h = w.height(x, z); } catch (e2) { h = 0; }
      try {
        var biome = w.biome(x, z);
        if (biome && biome.ground) col = biome.ground;
      } catch (e3) {}
      return { h: h, col: col };
    }

    function project(camera, x, y, z) {
      var p = camera.project(x, y, z);
      if (!p) return null;
      return {
        x: p.x * renderer.size.width,
        y: p.y * renderer.size.height,
        w: p.w
      };
    }

    function drawSky(frame) {
      var W = renderer.size.width, H = renderer.size.height;
      var night = frame.env ? frame.env.night || 0 : 0;
      var gold = frame.env ? frame.env.gold || 0 : 0;
      var top = mixRgb([0.62, 0.78, 0.88], [0.10, 0.13, 0.30], night);
      var mid = mixRgb([0.91, 0.89, 0.78], [0.24, 0.27, 0.45], night);
      top = mixRgb(top, [0.96, 0.72, 0.42], gold * 0.45);
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, css(top, 1));
      grad.addColorStop(0.55, css(mid, 1));
      grad.addColorStop(1, css(mixRgb(mid, [0.72, 0.78, 0.58], 0.5), 1));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      /* 太陽／月亮：固定紙片圓，不做光暈特效 */
      var sx = W * 0.8, sy = H * 0.16, sr = Math.max(7, H * 0.055);
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = night > 0.5 ? "#e8e4d2" : "#f4d98c";
      ctx.fill();
      ctx.strokeStyle = "rgba(98,60,30,.55)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function terrainItems(frame, items) {
      var camera = frame.camera;
      var fx = frame.focus[0], fz = frame.focus[2];
      var R = renderer.terrainRadius, step = renderer.terrainStep;
      var x0 = Math.floor((fx - R) / step) * step;
      var z0 = Math.floor((fz - R) / step) * step;
      var n = Math.ceil((R * 2) / step) + 1;
      var night = frame.env ? frame.env.night || 0 : 0;
      var shadeBase = 1 - night * 0.42;
      var pts = new Array(n * n);
      for (var j = 0; j < n; j++) {
        for (var i = 0; i < n; i++) {
          var x = x0 + i * step, z = z0 + j * step;
          var g = sampleGround(x, z);
          var y = Math.max(g.h, 0.02);
          var p = project(camera, x, y, z);
          pts[j * n + i] = p
            ? { x: p.x, y: p.y, w: p.w, h: g.h, col: g.col, wx: x, wz: z }
            : null;
        }
      }
      for (var qj = 0; qj < n - 1; qj++) {
        for (var qi = 0; qi < n - 1; qi++) {
          var a = pts[qj * n + qi], b = pts[qj * n + qi + 1];
          var c = pts[(qj + 1) * n + qi + 1], d = pts[(qj + 1) * n + qi];
          if (!a || !b || !c || !d) continue;
          var depth = (a.w + b.w + c.w + d.w) / 4;
          if (depth > 95 || Math.min(a.w, b.w, c.w, d.w) < 3) continue;
          var maxX = Math.max(a.x, b.x, c.x, d.x);
          var minX = Math.min(a.x, b.x, c.x, d.x);
          var maxY = Math.max(a.y, b.y, c.y, d.y);
          var minY = Math.min(a.y, b.y, c.y, d.y);
          if (maxX < -8 || minX > renderer.size.width + 8 ||
              maxY < -8 || minY > renderer.size.height + 8) continue;
          if (minX < -renderer.size.width * 0.6 ||
              maxX > renderer.size.width * 1.6 ||
              minY < -renderer.size.height * 0.6 ||
              maxY > renderer.size.height * 1.6) continue;
          var cx = (a.wx + c.wx) / 2, cz = (a.wz + c.wz) / 2;
          var avgH = (a.h + b.h + c.h + d.h) / 4;
          var col = [
            (a.col[0] + b.col[0] + c.col[0] + d.col[0]) / 4,
            (a.col[1] + b.col[1] + c.col[1] + d.col[1]) / 4,
            (a.col[2] + b.col[2] + c.col[2] + d.col[2]) / 4];
          var shade = shadeBase * (((qi + qj) & 1) ? 0.992 : 1.008);
          var slope = Math.abs(a.h - c.h) + Math.abs(b.h - d.h);
          shade *= clamp(1 - slope * 0.05, 0.72, 1.05);
          if (avgH < 0.05) {
            col = mixRgb([0.36, 0.58, 0.78], [0.55, 0.74, 0.88],
              0.5 + 0.5 * Math.sin(frame.time * 1.4 + cx * 0.35 + cz * 0.22));
            shade = shadeBase;
          } else if (avgH < 0.55) {
            col = mixRgb(col, [0.87, 0.78, 0.56], 0.45);
          }
          /* 遠處淡入紙色，避免地形邊界硬切 */
          var fog = clamp((depth - 46) / 46, 0, 0.72);
          if (fog > 0) col = mixRgb(col, [0.89, 0.87, 0.76], fog);
          (function (a2, b2, c2, d2, fill) {
            items.push({
              depth: depth,
              draw: function () {
                ctx.beginPath();
                ctx.moveTo(a2.x, a2.y);
                ctx.lineTo(b2.x, b2.y);
                ctx.lineTo(c2.x, c2.y);
                ctx.lineTo(d2.x, d2.y);
                ctx.closePath();
                ctx.fillStyle = fill;
                ctx.fill();
              }
            });
          })(a, b, c, d, css(col, shade));
        }
      }
    }

    function propItems(frame, items) {
      var w = renderer.world;
      if (!w || !w.forEachProp) return;
      var fx = frame.focus[0], fz = frame.focus[2];
      var night = frame.env ? frame.env.night || 0 : 0;
      var list = [];
      try {
        w.forEachProp(fx, fz, 46, function (prop) { list.push(prop); });
      } catch (e) { return; }
      for (var i = 0; i < list.length; i++) {
        var prop = list[i];
        var def = prop.def || {};
        var id = def.id || "";
        var scale = prop.scale || 1;
        var height = (def.height || 1.2) * scale;
        var base = project(frame.camera, prop.x, prop.y || 0, prop.z);
        var top = project(frame.camera, prop.x,
          (prop.y || 0) + height, prop.z);
        if (!base || !top) continue;
        if (base.x < -40 || base.x > renderer.size.width + 40 ||
            base.y < -60 || base.y > renderer.size.height + 30) continue;
        var pxH = clamp(base.y - top.y, 1.5, renderer.size.height * 0.9);
        var reach = def.reach || 0.7;
        var pxW = clamp(pxH * reach / Math.max(height, 0.4) * 1.35,
          1.5, renderer.size.width * 0.55);
        (function (prop2, id2, base2, pxH2, pxW2, def2) {
          items.push({
            depth: base2.w,
            draw: function () {
              drawProp(prop2, id2, base2, pxH2, pxW2, def2, night, frame.time);
            }
          });
        })(prop, id, base, pxH, pxW, def);
      }
    }

    function drawProp(prop, id, base, pxH, pxW, def, night, time) {
      var x = base.x, y = base.y;
      var shade = 1 - night * 0.38;
      var seed = prop.seed || 0.5;
      /* 接地影 */
      ctx.beginPath();
      ctx.ellipse(x, y, pxW * 0.42, Math.max(1, pxW * 0.11), 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(58,44,28,.24)";
      ctx.fill();

      if (id === "tree" || id === "birch" || id === "pine" ||
          id === "willow" || id === "palm" || id === "deadtree" ||
          id === "bigcap" || id === "mushroom") {
        ctx.strokeStyle = css([0.42, 0.29, 0.17], shade);
        ctx.lineWidth = Math.max(1, pxW * 0.07);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (seed - 0.5) * pxW * 0.16, y - pxH * 0.52);
        ctx.stroke();
        if (id !== "deadtree") {
          var leaf = LEAF[Math.floor(seed * LEAF.length) % LEAF.length];
          if (id === "bigcap" || id === "mushroom") leaf = "#c96a5a";
          if (id === "pine") leaf = "#4f7d5a";
          ctx.fillStyle = leaf;
          ctx.globalAlpha = 0.92 - night * 0.25;
          var cy = y - pxH * 0.72, r = pxW * 0.52;
          ctx.beginPath(); ctx.arc(x, cy, r, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath();
          ctx.arc(x - r * 0.55, cy + r * 0.28, r * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x + r * 0.55, cy + r * 0.24, r * 0.66, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = "rgba(62,44,26,.45)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(x, cy, r, 0, Math.PI * 2); ctx.stroke();
        }
        return;
      }
      if (id === "house" || id === "stall" || id === "tent" ||
          id === "windmill" || id === "delve") {
        var bw = pxW, bh = pxH * 0.58;
        ctx.fillStyle = css([0.93, 0.86, 0.70], shade);
        ctx.fillRect(x - bw / 2, y - bh, bw, bh);
        ctx.strokeStyle = "rgba(80,52,28,.7)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x - bw / 2, y - bh, bw, bh);
        ctx.beginPath();
        ctx.moveTo(x - bw * 0.58, y - bh);
        ctx.lineTo(x, y - pxH);
        ctx.lineTo(x + bw * 0.58, y - bh);
        ctx.closePath();
        ctx.fillStyle = css([0.72, 0.36, 0.24], shade);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = night > 0.35 ? "#ffd98a" : "#6b4a2e";
        ctx.fillRect(x - bw * 0.10, y - bh * 0.62, bw * 0.2, bh * 0.62);
        return;
      }
      if (id === "lamp" || id === "torch" || id === "beacon" ||
          id === "campfire") {
        ctx.strokeStyle = css([0.32, 0.24, 0.18], shade);
        ctx.lineWidth = Math.max(1, pxW * 0.08);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - pxH * 0.82); ctx.stroke();
        var flicker = 0.85 + 0.15 * Math.sin(time * 7 + seed * 20);
        ctx.beginPath();
        ctx.arc(x, y - pxH * 0.9, Math.max(2, pxW * 0.2 * flicker),
          0, Math.PI * 2);
        ctx.fillStyle = "#ffcf7a";
        ctx.fill();
        if (night > 0.25) {
          ctx.beginPath();
          ctx.arc(x, y - pxH * 0.9, Math.max(5, pxW * 0.55), 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,190,90,.18)";
          ctx.fill();
        }
        return;
      }
      if (id === "rock" || id === "stone" || id === "cairn" ||
          id === "pillar" || id === "waystone" || id === "signpost" ||
          id === "well" || id === "stump" || id === "fence" ||
          id === "scarecrow" || id === "haystack" || id === "reeds" ||
          id === "bush" || id === "chest" || id === "crystal") {
        var col = def.map || [0.58, 0.56, 0.52];
        if (id === "bush" || id === "reeds") col = [0.42, 0.64, 0.36];
        if (id === "crystal") col = [0.55, 0.78, 0.88];
        if (id === "chest") col = [0.62, 0.42, 0.24];
        ctx.beginPath();
        if (id === "crystal" || id === "waystone") {
          var cw = id === "waystone" ? pxW * 0.20 : pxW * 0.34;
          ctx.moveTo(x, y - pxH);
          ctx.lineTo(x + cw, y - pxH * 0.25);
          ctx.lineTo(x + cw * 0.7, y);
          ctx.lineTo(x - cw * 0.7, y);
          ctx.lineTo(x - cw, y - pxH * 0.25);
        } else if (id === "bush" || id === "haystack") {
          ctx.arc(x, y - pxH * 0.42, pxW * 0.5, Math.PI, 0);
          ctx.lineTo(x + pxW * 0.5, y);
          ctx.lineTo(x - pxW * 0.5, y);
        } else {
          ctx.moveTo(x - pxW / 2, y);
          ctx.lineTo(x - pxW * 0.34, y - pxH * 0.78);
          ctx.lineTo(x + pxW * 0.08, y - pxH);
          ctx.lineTo(x + pxW / 2, y - pxH * 0.62);
          ctx.lineTo(x + pxW * 0.42, y);
        }
        ctx.closePath();
        ctx.fillStyle = css(col, shade);
        ctx.fill();
        ctx.strokeStyle = "rgba(62,44,26,.5)";
        ctx.lineWidth = 1;
        ctx.stroke();
        return;
      }
      /* 未知 prop：以 def.map 顏色畫簡化紙片 */
      ctx.beginPath();
      ctx.ellipse(x, y - pxH * 0.45, pxW * 0.42, pxH * 0.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = css(def.map || [0.6, 0.62, 0.5], shade);
      ctx.fill();
      ctx.strokeStyle = "rgba(62,44,26,.45)";
      ctx.stroke();
    }

    function entityItems(frame, items) {
      if (!frame.batches) return;
      var night = frame.env ? frame.env.night || 0 : 0;
      frame.batches.forEach(function (batch, archetype) {
        var data = batch.data, count = batch.count || 0;
        var baseH = ARCH_HEIGHT[archetype] || 1.15;
        if (archetype.indexOf("sv_") === 0) baseH = 1.15;
        for (var i = 0; i < count; i++) {
          var o = i * 24;
          var x = data[o], y = data[o + 1], z = data[o + 2];
          var scale = data[o + 3] || 1;
          var base = project(frame.camera, x, y, z);
          var top = project(frame.camera, x, y + baseH * scale, z);
          if (!base || !top) continue;
          if (base.x < -30 || base.x > renderer.size.width + 30 ||
              base.y < -50 || base.y > renderer.size.height + 24) continue;
          var pxH = clamp(base.y - top.y, 2, renderer.size.height * 0.8);
          var inst = {
            archetype: archetype,
            base: base, pxH: pxH,
            yaw: data[o + 4], walk: data[o + 5],
            action: data[o + 6], flash: data[o + 9],
            colA: [data[o + 12], data[o + 13], data[o + 14]],
            colB: [data[o + 16], data[o + 17], data[o + 18]],
            colC: [data[o + 20], data[o + 21], data[o + 22]],
            extra: data[o + 19] || 0,
            night: night, time: frame.time
          };
          (function (inst2) {
            items.push({
              depth: inst2.base.w - 0.01,
              draw: function () { drawEntity(inst2); }
            });
          })(inst);
        }
      });
    }

    function drawEntity(inst) {
      var x = inst.base.x, y = inst.base.y, h = inst.pxH;
      var shade = 1 - inst.night * 0.32;
      var bob = Math.abs(Math.sin(inst.walk || 0)) * h * 0.045;
      var w = clamp(h * 0.30, 2.5, renderer.size.width * 0.3);
      /* 接地影 */
      ctx.beginPath();
      ctx.ellipse(x, y, w * 0.55, Math.max(1, w * 0.16), 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(58,44,28,.28)";
      ctx.fill();
      if (inst.archetype === "drop") {
        ctx.beginPath();
        ctx.arc(x, y - h * 0.45 - bob, Math.max(2, w * 0.34), 0, Math.PI * 2);
        ctx.fillStyle = css(inst.colA, shade);
        ctx.fill();
        ctx.strokeStyle = "rgba(80,52,28,.65)";
        ctx.stroke();
        return;
      }
      if (inst.archetype === "wisp") {
        ctx.beginPath();
        ctx.arc(x, y - h * 0.62 + Math.sin(inst.time * 3 + x) * 2,
          Math.max(2.5, w * 0.42), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,224,150,.92)";
        ctx.fill();
        ctx.strokeStyle = "rgba(160,110,40,.6)";
        ctx.stroke();
        return;
      }
      var bodyCol = inst.flash > 0.25
        ? mixRgb(inst.colA, [1, 1, 1], clamp(inst.flash, 0, 0.8))
        : inst.colA;
      /* 雙腿（步行時交替擺動） */
      var swing = Math.sin(inst.walk || 0) * w * 0.34;
      ctx.strokeStyle = css(mixRgb(bodyCol, [0.25, 0.2, 0.16], 0.55), shade);
      ctx.lineWidth = Math.max(1.2, w * 0.17);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - w * 0.16, y - h * 0.24 - bob);
      ctx.lineTo(x - w * 0.2 + swing, y);
      ctx.moveTo(x + w * 0.16, y - h * 0.24 - bob);
      ctx.lineTo(x + w * 0.2 - swing, y);
      ctx.stroke();
      /* 軀幹：圓角紙片 */
      var torsoTop = y - h * 0.74 - bob, torsoH = h * 0.52;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x - w / 2, torsoTop, w, torsoH, w * 0.34);
      else ctx.rect(x - w / 2, torsoTop, w, torsoH);
      ctx.fillStyle = css(bodyCol, shade);
      ctx.fill();
      ctx.strokeStyle = "rgba(62,44,26,.62)";
      ctx.lineWidth = 1;
      ctx.stroke();
      /* 腰帶／飾物點綴，令玩家與怪物可分辨 */
      ctx.fillStyle = css(inst.colC, shade);
      ctx.fillRect(x - w * 0.36, y - h * 0.34 - bob, w * 0.72,
        Math.max(1.2, h * 0.055));
      /* 頭：膚色圓 + 頭髮色弧 */
      var headR = Math.max(2, h * 0.098), headY = y - h * 0.86 - bob;
      ctx.beginPath();
      ctx.arc(x, headY, headR, 0, Math.PI * 2);
      ctx.fillStyle = css([0.93, 0.78, 0.62], shade);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, headY - headR * 0.18, headR, Math.PI * 1.02, Math.PI * 1.98);
      ctx.closePath();
      ctx.fillStyle = css(inst.colB, shade);
      ctx.fill();
      /* 四個可選角色輪廓：同 WebGL 精簡人物一致，唔只換色 */
      if (inst.archetype === "humanoid" || inst.archetype === "cyborg") {
        var kit = Math.round(inst.extra || 0);
        var accCol = css(inst.colB, shade), hairCol = css(inst.colC, shade);
        ctx.lineCap = "round";
        if (kit === 0) { /* 守望者：馬尾、圍巾、劍盾 */
          ctx.strokeStyle = hairCol; ctx.lineWidth = Math.max(1.4, w * 0.16);
          ctx.beginPath();
          ctx.moveTo(x + headR * 0.5, headY - headR * 0.4);
          ctx.lineTo(x + w * 0.52, headY + h * 0.16); ctx.stroke();
          ctx.strokeStyle = accCol; ctx.lineWidth = Math.max(1.6, h * 0.045);
          ctx.beginPath();
          ctx.moveTo(x - w * 0.3, torsoTop + h * 0.03);
          ctx.lineTo(x + w * 0.3, torsoTop + h * 0.03); ctx.stroke();
          ctx.beginPath();
          ctx.arc(x - w * 0.58, y - h * 0.42 - bob, w * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = accCol; ctx.fill(); ctx.strokeStyle =
            "rgba(62,44,26,.62)"; ctx.lineWidth = 1; ctx.stroke();
          ctx.strokeStyle = "#c3c9d4"; ctx.lineWidth = Math.max(1.4, w * 0.11);
          ctx.beginPath();
          ctx.moveTo(x + w * 0.5, y - h * 0.44 - bob);
          ctx.lineTo(x + w * 0.86, y - h * 0.78 - bob); ctx.stroke();
        } else if (kit === 2) { /* 燼火術士：兜帽、長袍、法杖寶珠 */
          ctx.beginPath();
          ctx.moveTo(x - w * 0.34, torsoTop);
          ctx.lineTo(x + w * 0.34, torsoTop);
          ctx.lineTo(x + w * 0.62, y - bob * 0.4);
          ctx.lineTo(x - w * 0.62, y - bob * 0.4);
          ctx.closePath(); ctx.fillStyle = css(bodyCol, shade); ctx.fill();
          ctx.strokeStyle = "rgba(62,44,26,.62)"; ctx.lineWidth = 1;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, headY - headR * 0.15, headR * 1.28, Math.PI, 0);
          ctx.lineTo(x + headR * 1.28, headY + headR * 0.9);
          ctx.lineTo(x - headR * 1.28, headY + headR * 0.9);
          ctx.closePath(); ctx.fillStyle = accCol; ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "#a97c50"; ctx.lineWidth = Math.max(1.3, w * 0.09);
          ctx.beginPath();
          ctx.moveTo(x + w * 0.66, y - h * 0.04);
          ctx.lineTo(x + w * 0.66, y - h * 0.88 - bob); ctx.stroke();
          ctx.beginPath();
          ctx.arc(x + w * 0.66, y - h * 0.92 - bob,
            Math.max(2, w * 0.17), 0, Math.PI * 2);
          ctx.fillStyle = "#ff9a3c"; ctx.fill();
        } else if (kit === 3) { /* 疾行者：兜帽斗篷、弓、箭袋 */
          ctx.beginPath();
          ctx.arc(x, headY - headR * 0.15, headR * 1.24, Math.PI, 0);
          ctx.lineTo(x + headR * 1.24, headY + headR * 0.8);
          ctx.lineTo(x - headR * 1.24, headY + headR * 0.8);
          ctx.closePath(); ctx.fillStyle = accCol; ctx.fill();
          ctx.strokeStyle = "rgba(62,44,26,.62)"; ctx.lineWidth = 1;
          ctx.stroke();
          ctx.strokeStyle = "#a97c50"; ctx.lineWidth = Math.max(1.4, w * 0.1);
          ctx.beginPath();
          ctx.arc(x - w * 0.72, y - h * 0.48 - bob, h * 0.2, -1.15, 1.15);
          ctx.stroke();
          ctx.lineWidth = Math.max(1.6, w * 0.2);
          ctx.beginPath();
          ctx.moveTo(x - w * 0.2, torsoTop + h * 0.04);
          ctx.lineTo(x + w * 0.34, y - h * 0.34 - bob); ctx.stroke();
        } else if (kit === 4) { /* 生化人：金屬頭、發光面甲、臂炮、核心 */
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x - headR * 1.15,
            headY - headR * 1.25, headR * 2.3, headR * 2.4, headR * 0.5);
          else ctx.rect(x - headR * 1.15, headY - headR * 1.25,
            headR * 2.3, headR * 2.4);
          ctx.fillStyle = "#c3c9d4"; ctx.fill();
          ctx.strokeStyle = "rgba(62,44,26,.62)"; ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = "#59e6f2";
          ctx.fillRect(x - headR * 0.85, headY - headR * 0.35,
            headR * 1.7, Math.max(1.6, headR * 0.42));
          ctx.beginPath();
          ctx.arc(x, torsoTop + h * 0.16, Math.max(1.8, w * 0.14),
            0, Math.PI * 2);
          ctx.fillStyle = "#59e6f2"; ctx.fill();
          ctx.fillStyle = "#9aa4b4";
          ctx.fillRect(x + w * 0.42, y - h * 0.52 - bob, w * 0.52,
            Math.max(2.4, h * 0.11));
          ctx.beginPath();
          ctx.arc(x + w * 0.98, y - h * 0.465 - bob,
            Math.max(1.8, w * 0.13), 0, Math.PI * 2);
          ctx.fillStyle = "#59e6f2"; ctx.fill();
          ctx.strokeStyle = "#9aa4b4"; ctx.lineWidth = Math.max(1.1, w * 0.07);
          ctx.beginPath();
          ctx.moveTo(x + headR * 0.8, headY - headR * 1.2);
          ctx.lineTo(x + headR * 1.35, headY - headR * 2.1); ctx.stroke();
        } else if (kit === 1) { /* 鎮民：寬邊帽 */
          ctx.beginPath();
          ctx.ellipse(x, headY - headR * 0.72, headR * 1.9,
            headR * 0.42, 0, 0, Math.PI * 2);
          ctx.fillStyle = accCol; ctx.fill();
          ctx.strokeStyle = "rgba(62,44,26,.62)"; ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      /* 朝向小三角 */
      var dirX = Math.sin(inst.yaw || 0), dirZ = Math.cos(inst.yaw || 0);
      ctx.beginPath();
      ctx.moveTo(x + dirX * w * 0.62, y - h * 0.08 + dirZ * w * 0.12);
      ctx.lineTo(x + dirX * w * 0.3 - w * 0.14, y - h * 0.02);
      ctx.lineTo(x + dirX * w * 0.3 + w * 0.14, y - h * 0.02);
      ctx.closePath();
      ctx.fillStyle = "rgba(74,46,24,.55)";
      ctx.fill();
    }

    function drawFx(frame) {
      var fx = frame.fx;
      if (!fx || !fx.data || !fx.count) return;
      var n = Math.min(fx.count, 90);
      for (var i = 0; i < n; i++) {
        var o = i * 16;
        var p = project(frame.camera, fx.data[o], fx.data[o + 1], fx.data[o + 2]);
        if (!p) continue;
        var size = clamp((fx.data[o + 3] || 0.3) * 26 / Math.max(p.w, 1), 1, 14);
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = css(
          [fx.data[o + 8], fx.data[o + 9], fx.data[o + 10]], 1,
          clamp(fx.data[o + 11] == null ? 0.7 : fx.data[o + 11], 0, 0.85));
        ctx.fill();
      }
    }

    function drawMinimap(frame) {
      var mm = renderer.minimap;
      var rect = mm.rect;
      if (!rect || rect[2] < 4) return;
      var k = renderer.size.width / Math.max(renderer.size.cssW, 1);
      var cx = rect[0] * k, cy = rect[1] * k, r = rect[2] * k;
      if (r < 5) return;
      var px = mm.player[0], pz = mm.player[1], yaw = mm.player[2] || 0;
      var cam = frame.camera;
      var right = cam.right, fwd = cam.fwd;
      var rl = Math.hypot(right[0], right[2]) || 1;
      var fl = Math.hypot(fwd[0], fwd[2]) || 1;
      var rx = right[0] / rl, rz = right[2] / rl;
      var fx = fwd[0] / fl, fz = fwd[2] / fl;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#e9e2cc";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      var stepPx = Math.max(3, r / 9);
      for (var sy = -r; sy <= r; sy += stepPx) {
        for (var sx = -r; sx <= r; sx += stepPx) {
          if (sx * sx + sy * sy > r * r) continue;
          var wx = px + (rx * sx + fx * sy) * rect[3];
          var wz = pz + (rz * sx + fz * sy) * rect[3];
          var g = sampleGround(wx, wz);
          ctx.fillStyle = g.h < 0.05 ? "#8fb8d8" : css(g.col, 1.02);
          ctx.fillRect(cx + sx - stepPx / 2, cy + sy - stepPx / 2,
            stepPx + 0.5, stepPx + 0.5);
        }
      }
      var kindCol = ["#d64634", "#54648c", "#3d8a8a", "#f4d98c", "#d64634", "#f4c95c"];
      for (var i = 0; i < mm.count; i++) {
        var o = i * 4;
        var dx = mm.blips[o] - px, dz = mm.blips[o + 1] - pz;
        var mx = (dx * rx + dz * rz) / rect[3];
        var my = (dx * fx + dz * fz) / rect[3];
        var md = Math.hypot(mx, my);
        if (md > r - 2) { mx *= (r - 2) / md; my *= (r - 2) / md; }
        ctx.beginPath();
        ctx.arc(cx + mx, cy + my,
          clamp(mm.blips[o + 3] * k * 0.55, 1.4, 4), 0, Math.PI * 2);
        ctx.fillStyle = kindCol[Math.floor(mm.blips[o + 2]) % kindCol.length];
        ctx.fill();
        ctx.strokeStyle = "rgba(62,44,26,.7)";
        ctx.stroke();
      }
      /* 玩家箭頭 */
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.22);
      ctx.lineTo(cx - r * 0.13, cy + r * 0.16);
      ctx.lineTo(cx + r * 0.13, cy + r * 0.16);
      ctx.closePath();
      ctx.fillStyle = "#d64634";
      ctx.fill();
      ctx.strokeStyle = "rgba(62,44,26,.8)";
      ctx.stroke();
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(98,60,30,.75)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      void yaw;
    }

    renderer.render = function (frame) {
      var started = performance.now();
      if (!frame || !frame.camera) return;
      drawSky(frame);
      var items = [];
      terrainItems(frame, items);
      propItems(frame, items);
      entityItems(frame, items);
      items.sort(function (a, b) { return b.depth - a.depth; });
      for (var i = 0; i < items.length; i++) items[i].draw();
      drawFx(frame);
      drawMinimap(frame);
      var night = frame.env ? frame.env.night || 0 : 0;
      if (night > 0.05) {
        ctx.fillStyle = "rgba(24,30,66," + (night * 0.20) + ")";
        ctx.fillRect(0, 0, renderer.size.width, renderer.size.height);
      }
      if (frame.look && frame.look.hurt > 0.02) {
        ctx.fillStyle = "rgba(180,40,30," +
          clamp(frame.look.hurt * 0.28, 0, 0.3) + ")";
        ctx.fillRect(0, 0, renderer.size.width, renderer.size.height);
      }
      if (frame.look && frame.look.fade < 0.98) {
        ctx.fillStyle = "rgba(16,19,31," +
          clamp(1 - frame.look.fade, 0, 1) + ")";
        ctx.fillRect(0, 0, renderer.size.width, renderer.size.height);
      }
      renderer.frameCount++;
      if (!renderer.firstFrameAt)
        renderer.firstFrameAt = Math.round(performance.now());
      renderer.lastFrameMs = performance.now() - started;
      window.__svSoftwareStats = renderer.stats();
    };

    return renderer;
  }

  window.__svCreateSoftwareRenderer = createSoftwareRenderer;
})();
