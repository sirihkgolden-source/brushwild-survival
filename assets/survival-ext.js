/* 生存擴充模組：心神、季節體溫／過熱、生態群落與區域奇遇。
   只透過既有遊戲物件與簡單幾何標記運作，不改著色器與存檔結構。
   荒野巨獸、墨窟地牢與首領裝備由 survival-final.js 接續。 */
(function () {
  "use strict";
  var SEASONS = ["秋季", "冬季", "春季", "夏季"];
  var ZONES = {
    grass: { name: "晨光草原", tint: "rgba(244,190,62,0.05)" },
    fungus: { name: "迷霧真菌林", tint: "rgba(70,110,180,0.16)" },
    scorched: { name: "焦土黑岩區", tint: "rgba(40,36,34,0.20)" },
    swamp: { name: "幽暗沼澤", tint: "rgba(60,90,50,0.18)" }
  };

  function el(tag, id, cls, html) {
    var n = document.createElement(tag);
    if (id) n.id = id;
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  var tint = el("div", "sv-tint");
  var vignette = el("div", "sv-vignette");
  var rain = el("div", "sv-rain");
  var banner = el("div", "sv-zone-banner");
  var markers = el("div", "sv-markers");
  var trade = el("div", "sv-trade", "plate",
    '<div class="sv-trade-head"><strong>流浪商販</strong><span>友善地向你招手</span></div>' +
    '<button type="button" id="sv-trade-berry">以漿果 ×3 交換隨機基礎物資</button>' +
    '<button type="button" id="sv-trade-meat">以異變獸肉 ×1 交換隨機基礎物資</button>' +
    '<button type="button" id="sv-trade-close">離開</button>');
  function mount() {
    if (!document.body || document.getElementById("sv-tint")) return;
    [tint, vignette, rain, banner, markers, trade].forEach(function (n) { document.body.appendChild(n); });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  function seasonOf(days) {
    var idx = Math.floor((days - 1) / 5) % 4;
    return { idx: idx, name: SEASONS[idx], remain: 5 - ((days - 1) % 5) };
  }
  function zoneOf(x, z) {
    var d = Math.hypot(x, z);
    if (d < 80) return "grass";
    if (d < 150) return z > 0 ? "fungus" : "scorched";
    return "swamp";
  }
  function hash(a, b) {
    var h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return h - Math.floor(h);
  }

  var last = performance.now();
  var state = {
    zone: null, seasonIdx: null, illusion: null, illusionT: 8, crawlerT: 0,
    guardT: 0, swampT: 0, merchant: null, merchantT: 0, drainT: 0, warnT: 0, prevX: null, prevZ: null,
    nodes: [], nearExt: null, busBound: false
  };
  window.__svExt = state;

  function defaults(st) {
    st.sanity = st.sanity === undefined ? 100 : st.sanity;
    st.temp = st.temp === undefined ? 100 : st.temp;
    st.heat = st.heat || 0;
    ["nightmareFuel", "mushroom", "goldOre", "gear", "reed", "fish", "warmCoat", "coolCharm", "goldTool", "monsterDish", "feast", "mushroomSoup", "jam", "stew", "jerky", "charcoal", "spoiled"].forEach(function (k) {
      st[k] = st[k] || 0;
    });
    st.nodeCd = st.nodeCd || {};
    st.merchantDay = st.merchantDay || 0;
    st.portalOn = !!st.portalOn;
  }
  function landPoint(g, seed, dist) {
    for (var i = 0; i < 40; i++) {
      var a = hash(seed, i + 11) * Math.PI * 2;
      var d = dist + (hash(i + 3, seed) - 0.5) * 24;
      var x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (g.world.walkable(x, z) && g.world.waterDepth(x, z) <= 0.05) return { x: x, z: z };
    }
    return { x: dist, z: 0 };
  }
  function safeNear(g, x, z) {
    var candidates = [[x, z]];
    for (var r = 1.5; r <= 9; r += 1.5) {
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2;
        candidates.push([x + Math.cos(a) * r, z + Math.sin(a) * r]);
      }
    }
    for (var j = 0; j < candidates.length; j++) {
      var cx = candidates[j][0], cz = candidates[j][1];
      if (!g.world.walkable(cx, cz) || g.world.waterDepth(cx, cz) > 0.05) continue;
      var exits = 0;
      for (var k = 0; k < 8; k++) {
        var aa = k / 8 * Math.PI * 2;
        var ex = cx + Math.cos(aa) * 1.6, ez = cz + Math.sin(aa) * 1.6;
        if (g.world.walkable(ex, ez) && g.world.waterDepth(ex, ez) <= 0.05) exits++;
      }
      if (exits >= 6) return { x: cx, z: cz };
    }
    return { x: x, z: z };
  }
  function ensureWorld(g, st) {
    if (!st.suspChests) {
      st.suspChests = [0, 1].map(function (i) {
        var pt = landPoint(g, (g.seed || 1) + i * 17, 90 + hash(i + 3, g.seed || 1) * 65);
        return { x: pt.x, z: pt.z, opened: false };
      });
    } else {
      st.suspChests.forEach(function (c, i) {
        if (!c.opened && (!g.world.walkable(c.x, c.z) || g.world.waterDepth(c.x, c.z) > 0.05)) {
          var pt = landPoint(g, (g.seed || 1) + i * 17, Math.max(85, Math.hypot(c.x, c.z)));
          c.x = pt.x; c.z = pt.z;
        }
      });
    }
    if (!st.portal || !g.world.walkable(st.portal.x, st.portal.z) || g.world.waterDepth(st.portal.x, st.portal.z) > 0.05) {
      st.portal = landPoint(g, (g.seed || 1) + 99, 130);
    }
  }
  function alive(g) { return g.monsters.filter(function (m) { return !m.dead && !m.gone; }); }
  function spawnCustom(g, defId, name, kind, x, z, hpMul) {
    var sv = g.survival;
    if (alive(g).length >= 10) {
      var far = alive(g).filter(function (m) { return !m.boss && !m.svKind; })
        .sort(function (a, b) { return Math.hypot(b.x - g.player.x, b.z - g.player.z) - Math.hypot(a.x - g.player.x, a.z - g.player.z); })[0];
      if (!far || Math.hypot(far.x - g.player.x, far.z - g.player.z) < 35) return null;
      far.gone = true;
      g.monsters = g.monsters.filter(function (m) { return !m.gone; });
    }
    var m = g.spawner.spawnMonster(defId, x, z, Math.max(1, g.player.level), { name: name });
    if (!m) return null;
    m.svKind = kind;
    if (hpMul) { m.maxHp = Math.round(m.maxHp * hpMul); m.hp = m.maxHp; }
    m.ai.provoked = true; m.ai.state = "chase"; m.ai.target = g.player;
    m.ai.hx = m.x; m.ai.hz = m.z;
    return m;
  }
  function bindBus(g) {
    if (state.busBound) return;
    state.busBound = true;
    g.bus.on("monster:died", function (m) {
      var st = g.survival.state;
      if (m.svKind === "shadow") {
        st.nightmareFuel = (st.nightmareFuel || 0) + 1;
        g.survival.say("墨影遊魂消散，掉落濃墨結晶 ×1（現有 " + st.nightmareFuel + "）。");
        g.save();
      } else if (m.svKind === "guard") {
        st.gear = (st.gear || 0) + 1;
        g.survival.say("古銅機兵倒下，掉落精密機芯 ×1（現有 " + st.gear + "）。");
        g.save();
      } else if (m.svKind === "fishman") {
        st.fish = (st.fish || 0) + 1; st.reed = (st.reed || 0) + 1;
        g.survival.say("泥沼蜥人倒下，拾取鮮魚 ×1 與稀有蘆葦 ×1。");
        g.save();
      } else if (m.svKind === "tentacle") {
        st.reed = (st.reed || 0) + 2;
        g.survival.say("噬血藤蔓縮回泥沼，拾取稀有蘆葦 ×2（現有 " + st.reed + "）。");
        g.save();
      }
    });
  }

  /* 群落採集節點：以格座標決定性生成，冷卻寫入存檔 */
  function refreshNodes(g, st, zone) {
    if (zone === "grass") { state.nodes = []; state.nodeCacheKey = "grass"; return; }
    var p = g.player, cell = 26;
    var cx = Math.floor(p.x / cell), cz = Math.floor(p.z / cell);
    var cacheKey = zone + ":" + cx + "," + cz + ":" + Math.floor(p.char.played / 30);
    if (state.nodeCacheKey === cacheKey && state.nodes.length) return;
    state.nodeCacheKey = cacheKey;
    state.nodes = [];
    var kind = zone === "fungus" ? "mushroom" : zone === "scorched" ? "gold" : "reed";
    var label = { mushroom: "發光蘑菇", gold: "金礦脈", reed: "蘆葦叢" }[kind];
    for (var i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) {
      var gx = cx + i, gz = cz + j;
      if (hash(gx, gz) > 0.42) continue;
      var x = (gx + 0.25 + hash(gz, gx) * 0.5) * cell;
      var z = (gz + 0.25 + hash(gx * 3, gz) * 0.5) * cell;
      if (zoneOf(x, z) !== zone) continue;
      if (!g.world.walkable(x, z) || g.world.waterDepth(x, z) > 0.05) continue;
      var key = kind + ":" + gx + "," + gz;
      if (Math.hypot(x - p.x, z - p.z) > 70) continue;
      state.nodes.push({ kind: kind, label: label, x: x, z: z, key: key,
        depleted: (st.nodeCd[key] || 0) > p.char.played });
    }
    if (zone === "swamp") {
      var fx = Math.round(p.x / 34) * 34 + 9, fz = Math.round(p.z / 34) * 34 - 7;
      var fkey = "fish:" + Math.round(fx) + "," + Math.round(fz);
      if (zoneOf(fx, fz) === "swamp") {
        state.nodes.push({ kind: "fish", label: "鮮魚", x: fx, z: fz, key: fkey,
          depleted: (st.nodeCd[fkey] || 0) > p.char.played });
      }
    }
  }

  function gatherNode(g, st, node) {
    var sv = g.survival;
    st.nodeCd[node.key] = g.player.char.played + 720 * (sv.seasonFactor || 1);
    if (node.kind === "mushroom") {
      st.mushroom += 2;
      sv.say("採集到發光蘑菇 ×2（現有 " + st.mushroom + "），食用恢復心神與飽食。");
    } else if (node.kind === "gold") {
      var toolOk = st.goldTool > 0 && (st.goldToolDurability === undefined || st.goldToolDurability > 0);
      var n = toolOk ? 4 : 2;
      if (toolOk) { st.goldToolDurability = Math.max(0, (st.goldToolDurability === undefined ? 80 : st.goldToolDurability) - 4); if (st.goldToolDurability <= 0) sv.say("金工具耐久耗盡，已損壞；請在生存面板用金礦石修復。"); }
      st.goldOre += n;
      sv.say("採集到金礦石 ×" + n + "（現有 " + st.goldOre + "）。");
      if (Math.random() < 0.45 && state.guardT <= 0) {
        state.guardT = 60;
        var gp = safeNear(g, node.x + 3, node.z); var m = spawnCustom(g, "treant", "古銅機兵", "guard", gp.x, gp.z, 2.2);
        if (m) sv.say("金礦脈震動——古銅機兵被喚醒了！它防禦很高，擊敗可得精密機芯。");
      }
    } else if (node.kind === "reed") {
      st.reed += 2;
      sv.say("採集到稀有蘆葦 ×2（現有 " + st.reed + "）。");
    } else if (node.kind === "fish") {
      st.fish += 1;
      sv.say("拾取鮮魚 ×1（現有 " + st.fish + "），食用回復 25 飽食。");
    }
    node.depleted = true;
    if (g.fx) {
      var ny = g.world.surface(node.x, node.z);
      g.fx.sparkle(node.x, ny + 0.7, node.z,
        node.kind === "gold" ? 0x9a8a7a : node.kind === "mushroom" ? 0x7fd8c8 : 0x8fbf5a, 16);
      if (g.fx.spawn) for (var di = 0; di < 8; di++)
        g.fx.spawn("spark", node.x + (Math.random() - 0.5) * 0.8, ny + 0.5 + Math.random() * 0.5,
          node.z + (Math.random() - 0.5) * 0.8,
          { size: 0.16, life: 0.7, color: 0x8a6a4a, vy: 1.4, vx: (Math.random() - 0.5) * 2.4,
            vz: (Math.random() - 0.5) * 2.4, drag: 1.4 });
    }
    state.nearExt = null; window.__svNearExt = null;
    g.fx.sparkle(node.x, g.world.surface(node.x, node.z) + 0.8, node.z, 0xf4be3e, 8);
    g.save();
  }

  function doTrade(kind) {
    var g = window.__game;
    if (!g) return;
    var st = g.survival.state, sv = g.survival;
    if (kind === "berry") {
      if (st.berry < 3) { sv.deny("漿果不足：需要 3 粒（現有 " + st.berry + "），未有扣除任何物資。"); return; }
      st.berry -= 3;
    } else {
      if ((st.monsterMeat || 0) < 1) { sv.deny("異變獸肉不足：需要 1 塊（現有 " + (st.monsterMeat || 0) + "），未有扣除任何物資。"); return; }
      st.monsterMeat -= 1;
    }
    var pool = [["wood", "木頭", 4], ["stone", "石頭", 4], ["berry", "漿果", 3], ["torch", "火把", 1], ["cooked", "熟肉", 1]];
    var pick = pool[Math.floor(Math.random() * pool.length)];
    st[pick[0]] = (st[pick[0]] || 0) + pick[2];
    sv.say("商販笑著交換：你得到" + pick[1] + " ×" + pick[2] + "（現有 " + st[pick[0]] + "）。");
    g.save();
  }
  document.addEventListener("click", function (ev) {
    var id = ev.target && ev.target.id;
    if (id === "sv-trade-berry") doTrade("berry");
    else if (id === "sv-trade-meat") doTrade("meat");
    else if (id === "sv-trade-close") trade.classList.remove("show");
  });

  /* 一鍵採集／互動的擴充目標（由 survival-ui 快捷按鈕呼叫） */
  window.__svExtInteract = function () {
    var g = window.__game;
    if (!g || !state.nearExt) return false;
    var st = g.survival.state, sv = g.survival, t = state.nearExt;
    if (t.type === "node") gatherNode(g, st, t.node);
    else if (t.type === "merchant") trade.classList.add("show");
    else if (t.type === "susp") {
      t.chest.opened = true;
      st.goldOre += 2; st.cooked = (st.cooked || 0) + 2;
      sv.say("開啟可疑廢棄寶箱：得到金礦石 ×2 與烤肉 ×2。");
      if (Math.random() < 0.7) {
        var ap = safeNear(g, g.player.x + 9, g.player.z);
        var bp = safeNear(g, g.player.x - 9, g.player.z + 4);
        var a = sv.spawnSv("hound", ap.x, ap.z, g.player.level);
        var b = sv.spawnSv("hound", bp.x, bp.z, g.player.level);
        [a, b].forEach(function (h) { if (h) { h.ai.provoked = true; h.ai.state = "chase"; h.ai.target = g.player; } });
        sv.say("寶箱是陷阱！2 隻夜襲野狼伏擊撲來，留意地面預警圈。");
      }
      g.save();
    } else if (t.type === "portal") {
      if (!st.portalOn) {
        if (st.goldOre < 3) { sv.deny("金礦石不足：啟動遠古傳送石需要 3 塊（現有 " + st.goldOre + "），未有扣除任何物資。"); return true; }
        st.goldOre -= 3; st.portalOn = true;
        sv.say("遠古傳送石啟動！與起點傳送陣相連，再次互動可傳送回起點。");
        g.save();
        return true;
      }
      var home = safeNear(g, 2, 2); g.player.x = home.x; g.player.z = home.z; g.player.moveTo = null; g.player.target = null; g.player.pursue = false; g.player.queued = null; g.player.dash = null; g.player.cast = null;
      sv.say("傳送光芒閃過，你回到起點傳送陣。");
      g.save();
    } else if (t.type === "homePortal") {
      if (!st.portalOn) { sv.deny("起點傳送陣尚未啟動，先到遠方以金礦石 ×3 啟動遠古傳送石。"); return true; }
      var dest = safeNear(g, st.portal.x + 2, st.portal.z); g.player.x = dest.x; g.player.z = dest.z; g.player.moveTo = null; g.player.target = null; g.player.pursue = false; g.player.queued = null; g.player.dash = null; g.player.cast = null;
      sv.say("傳送光芒閃過，你抵達遠古傳送石。");
      g.save();
    }
    return true;
  };

  function markerHtml(g, list) {
    var cam = g.camera;
    var w = innerWidth, h = innerHeight;
    return list.map(function (m) {
      var y = g.world.surface(m.x, m.z) + 1.1;
      var pr = cam.project(m.x, y, m.z);
      if (!pr || pr.x < 0.02 || pr.x > 0.98 || pr.y < 0.04 || pr.y > 0.96) return "";
      return '<div class="sv-marker ' + (m.cls || "") + '" style="left:' + (pr.x * w).toFixed(0) + "px;top:" + (pr.y * h).toFixed(0) + 'px">' + m.label + "</div>";
    }).join("");
  }

  function tick() {
    var now = performance.now();
    var dt = Math.min(0.5, (now - last) / 1000);
    last = now;
    var g = window.__game;
    if (!g || !g.started || g.paused || !g.player || g.player.dead || g.world !== g.overworld) {
      if (markers.innerHTML) markers.innerHTML = "";
      state.nearExt = null; window.__svNearExt = null;
      trade.classList.remove("show");
      return;
    }
    bindBus(g);
    if (document.body.classList.contains("sv-drawer-open") || document.body.classList.contains("sv-board-open")) return;
    var sv = g.survival, st = sv.state, p = g.player;
    defaults(st);
    ensureWorld(g, st);
    var season = seasonOf(st.days || 1);
    var zone = zoneOf(p.x, p.z);
    window.__svZone = ZONES[zone].name;
    window.__svSeason = season;
    sv.seasonFactor = season.idx === 1 ? 1.4 : season.idx === 2 ? 0.6 : 1;
    sv.critterFactor = season.idx === 1 ? 2.2 : 1;

    if (zone !== state.zone) {
      if (state.zone !== null) {
        banner.textContent = ZONES[zone].name;
        banner.classList.remove("show"); void banner.offsetWidth; banner.classList.add("show");
        sv.say("進入" + ZONES[zone].name + "。");
      }
      state.zone = zone;
    }
    if (season.idx !== state.seasonIdx) {
      if (state.seasonIdx !== null) sv.say("季節更替：" + season.name + "來臨（剩餘 " + season.remain + " 天）。");
      state.seasonIdx = season.idx;
    }
    var seasonTint = ["rgba(220,150,60,0.05)", "rgba(180,210,240,0.14)", "rgba(120,200,120,0.07)", "rgba(255,170,60,0.10)"][season.idx];
    var tintBg = "linear-gradient(" + ZONES[zone].tint + "," + seasonTint + ")";
    if (tint._bg !== tintBg) { tint.style.background = tintBg; tint._bg = tintBg; }

    var night = g.hour >= 20.5 || g.hour < 4.5;
    var nearLighthouse = (st.buildings || []).some(function (b) { return b.type === "lighthouse" && Math.hypot(b.x - p.x, b.z - p.z) < 14; });
    var nearHeat = !!sv.nearFire || (st.torchLeft || 0) > 0 || nearLighthouse;
    var mushroomLight = zone === "fungus";
    var enemyNear = alive(g).some(function (m) { return Math.hypot(m.x - p.x, m.z - p.z) < 8; });
    var raining = season.idx === 2 && ((st.days * 7) % 3 === 0);
    rain.classList.toggle("show", raining);

    /* 心神 */
    var dSan = 0;
    if (night && !nearHeat && !mushroomLight) dSan -= 0.35;
    if (enemyNear) dSan -= 0.5;
    if (sv.nearFire) dSan += 0.8;
    if (nearLighthouse && night) dSan += 0.55;
    if (raining) dSan -= 0.2;
    if (mushroomLight && night) dSan += 0.25;
    st.sanity = Math.max(0, Math.min(100, st.sanity + dSan * dt));
    vignette.classList.toggle("show", st.sanity < 50);
    document.body.classList.toggle("sv-low-sanity", st.sanity < 50);
    state.warnT -= dt;
    if (st.sanity < 50 && state.warnT <= 0) {
      state.warnT = 30;
      sv.say("心神偏低（" + Math.floor(st.sanity) + "）：墨影在視野邊緣蠢動，靠近營火或食用烤漿果、野味肉丸恢復。");
    }
    /* 墨跡幻象：不可攻擊，靠近消散扣少量心神 */
    state.illusionT -= dt;
    if (st.sanity < 50 && !state.illusion && state.illusionT <= 0) {
      var ia = Math.random() * Math.PI * 2;
      state.illusion = { x: p.x + Math.cos(ia) * 20, z: p.z + Math.sin(ia) * 20 };
      state.illusionT = 22;
    }
    if (state.illusion && Math.hypot(state.illusion.x - p.x, state.illusion.z - p.z) < 3.5) {
      state.illusion = null;
      st.sanity = Math.max(0, st.sanity - 3);
      sv.say("墨跡幻象在你靠近時消散，心神 -3。");
    }
    if (st.sanity >= 60) state.illusion = null;
    /* 墨影遊魂 */
    state.crawlerT -= dt;
    if (st.sanity < 20 && state.crawlerT <= 0 && !alive(g).some(function (m) { return m.svKind === "shadow"; })) {
      state.crawlerT = 45;
      var ca = Math.random() * Math.PI * 2;
      var cp = safeNear(g, p.x + Math.cos(ca) * 14, p.z + Math.sin(ca) * 14); var cm = spawnCustom(g, "hound", "墨影遊魂", "shadow", cp.x, cp.z, 1.3);
      if (cm) sv.say("心神崩潰邊緣——墨影遊魂從黑暗中爬出，主動追擊你！");
    }

    /* 體溫（冬季）與過熱（夏季） */
    state.drainT -= dt;
    if (season.idx === 1) {
      if (nearHeat) st.temp = Math.min(100, st.temp + 2.2 * dt);
      else st.temp = Math.max(0, st.temp - 0.55 * (st.warmCoat > 0 ? 0.5 : 1) * dt);
      if (st.temp <= 0 && state.drainT <= 0) {
        state.drainT = 2;
        g.combat.damage(p, Math.max(1, Math.round(p.maxHp * 0.02)), null, false, "physical", false, true);
        sv.say("體溫歸零！嚴寒正在侵蝕生命，快靠近營火或點燃火把回溫。");
      }
    } else {
      st.temp = Math.min(100, st.temp + 1.5 * dt);
    }
    if (season.idx === 3) {
      var gain = nearHeat ? 1.2 : (g.hour >= 9 && g.hour < 17 ? 0.25 : -1);
      if (gain > 0 && st.coolCharm > 0) gain *= 0.5;
      st.heat = Math.max(0, Math.min(100, st.heat + gain * dt));
      if (st.heat >= 100 && state.drainT <= 0) {
        state.drainT = 2;
        g.combat.damage(p, Math.max(1, Math.round(p.maxHp * 0.02)), null, false, "physical", false, true);
        sv.say("過熱危險！遠離火源、到夜晚或使用降溫護符降溫。");
      }
    } else {
      st.heat = Math.max(0, st.heat - 1.5 * dt);
    }

    /* 沼澤泥濘減速 */
    if (state.prevX !== null && Math.hypot(p.x - state.prevX, p.z - state.prevZ) > 8) {
      state.prevX = p.x; state.prevZ = p.z;
    }
    if (state.prevX !== null && zone === "swamp" && !p.dash) {
      p.x = state.prevX + (p.x - state.prevX) * 0.62;
      p.z = state.prevZ + (p.z - state.prevZ) * 0.62;
    }
    state.prevX = p.x; state.prevZ = p.z;

    /* 群落異變獸 */
    state.guardT = Math.max(0, state.guardT - dt);
    state.swampT -= dt;
    if (zone === "swamp" && state.swampT <= 0) {
      state.swampT = 40;
      var hasFish = alive(g).some(function (m) { return m.svKind === "fishman"; });
      var hasTent = alive(g).some(function (m) { return m.svKind === "tentacle"; });
      if (!hasFish) { var fp = safeNear(g, p.x + 12, p.z + 6); spawnCustom(g, "sproutling", "泥沼蜥人", "fishman", fp.x, fp.z, 1.4); }
      if (!hasTent) { var tp = safeNear(g, p.x - 11, p.z + 8); spawnCustom(g, "bristlehog", "噬血藤蔓", "tentacle", tp.x, tp.z, 1.6); }
    }
    /* 沼澤異變獸優先互相攻擊 */
    var fish = alive(g).find(function (m) { return m.svKind === "fishman"; });
    var tent = alive(g).find(function (m) { return m.svKind === "tentacle"; });
    if (fish && tent) {
      [fish, tent].forEach(function (m) { m.ai.hx = m.x; m.ai.hz = m.z; });
      if (Math.hypot(fish.x - tent.x, fish.z - tent.z) < 3.2) {
        g.combat.damage(fish, 3 * dt, tent, false, "physical", false, true);
        g.combat.damage(tent, 3 * dt, fish, false, "physical", false, true);
      } else {
        fish.ai.state = "chase"; fish.ai.target = tent; fish.ai.provoked = true;
        tent.ai.state = "chase"; tent.ai.target = fish; tent.ai.provoked = true;
        /* AI 只會走向玩家，改以推力互相靠近 */
        var dx = tent.x - fish.x, dz = tent.z - fish.z, dd = Math.hypot(dx, dz) || 1;
        fish.x += dx / dd * 1.6 * dt; fish.z += dz / dd * 1.6 * dt;
        tent.x -= dx / dd * 1.2 * dt; tent.z -= dz / dd * 1.2 * dt;
      }
    }
    /* 遠離玩家群落異變獸回收 */
    alive(g).forEach(function (m) {
      if (m.svKind && Math.hypot(m.x - p.x, m.z - p.z) > 120) m.gone = true;
    });
    g.monsters = g.monsters.filter(function (m) { return !m.gone; });

    /* 商販：白天在草原停留一段時間後，每日穩定出現一次 */
    if (zone === "grass" && g.hour >= 7 && g.hour < 18 && st.merchantDay !== st.days && !state.merchant) {
      state.merchantT += dt;
      if (state.merchantT >= 12) {
        state.merchantT = 0;
        st.merchantDay = st.days;
        var ma = Math.random() * Math.PI * 2;
        state.merchant = safeNear(g, p.x + Math.cos(ma) * 10, p.z + Math.sin(ma) * 10);
        sv.say("一位友善的流浪商販在附近出現，走近可交換物資。");
        g.save();
      }
    } else if (zone !== "grass" || g.hour < 7 || g.hour >= 18) {
      state.merchantT = 0;
    }
    if (state.merchant && (night || Math.hypot(state.merchant.x - p.x, state.merchant.z - p.z) > 90)) {
      state.merchant = null;
      trade.classList.remove("show");
    }

    /* 節點與奇遇標記、最近擴充互動目標 */
    refreshNodes(g, st, zone);
    var marks = [];
    window.__svNodes = state.nodes;
    state.nodes.forEach(function (n) {
      if (!n.depleted && Math.hypot(n.x - p.x, n.z - p.z) < 14)
        marks.push({ x: n.x, z: n.z, label: n.label, cls: n.kind === "mushroom" ? "glow" : "" });
      if (n.kind === "mushroom" && !n.depleted) g.fx.light(n.x, g.world.surface(n.x, n.z) + 0.8, n.z, 5, 0.12);
    });
    if (state.illusion && Math.hypot(state.illusion.x - p.x, state.illusion.z - p.z) < 20)
      marks.push({ x: state.illusion.x, z: state.illusion.z, label: "墨跡幻象", cls: "illusion" });
    if (state.merchant && Math.hypot(state.merchant.x - p.x, state.merchant.z - p.z) < 20)
      marks.push({ x: state.merchant.x, z: state.merchant.z, label: "流浪商販", cls: "npc" });
    st.suspChests.forEach(function (c) {
      if (!c.opened && Math.hypot(c.x - p.x, c.z - p.z) < 20) marks.push({ x: c.x, z: c.z, label: "可疑廢棄寶箱", cls: "chest" });
    });
    if (Math.hypot(st.portal.x - p.x, st.portal.z - p.z) < 20) {
      marks.push({ x: st.portal.x, z: st.portal.z, label: st.portalOn ? "遠古傳送石（已啟動）" : "遠古傳送石", cls: "portal" });
    }
    if (Math.hypot(p.x, p.z) < 20) marks.push({ x: 0, z: 0, label: "起點傳送陣", cls: "portal" });
    var marksHtml = markerHtml(g, marks);
    if (markers._html !== marksHtml) { markers.innerHTML = marksHtml; markers._html = marksHtml; }

    state.nearExt = null;
    var best = 4.2;
    state.nodes.forEach(function (n) {
      if (n.depleted) return;
      var d = Math.hypot(n.x - p.x, n.z - p.z);
      if (d < best) { best = d; state.nearExt = { type: "node", label: "採集・" + n.label, node: n }; }
    });
    if (state.merchant && Math.hypot(state.merchant.x - p.x, state.merchant.z - p.z) < 4.2) {
      state.nearExt = { type: "merchant", label: "互動・流浪商販" };
    }
    st.suspChests.forEach(function (c) {
      if (!c.opened && Math.hypot(c.x - p.x, c.z - p.z) < 4.2) state.nearExt = { type: "susp", label: "開啟・可疑寶箱", chest: c };
    });
    if (Math.hypot(st.portal.x - p.x, st.portal.z - p.z) < 4.2) {
      state.nearExt = { type: "portal", label: st.portalOn ? "傳送" : "啟動傳送石" };
    }
    if (st.portalOn && Math.hypot(p.x, p.z) < 4.2) state.nearExt = { type: "homePortal", label: "傳送" };
    var finalTarget = window.__svNearExt;
    if (finalTarget && String(finalTarget.type || "").indexOf("final") === 0 &&
        Math.hypot((finalTarget.x || 0) - p.x, (finalTarget.z || 0) - p.z) < 4.2) {
      window.__svNearExt = finalTarget;
    } else {
      window.__svNearExt = state.nearExt;
    }
  }
  setInterval(tick, 250);
})();
