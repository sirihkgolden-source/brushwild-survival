/* 生存完成模組：荒野巨獸、墨窟地牢、進階裝備與全建築修復。
   只透過既有遊戲物件運作；新狀態寫入既有 survival 存檔，舊存檔自動補預設。 */
(function () {
  "use strict";

  var ITEM_NAMES = {
    wood: "木頭", stone: "石頭", berry: "漿果", reed: "蘆葦", goldOre: "金礦石",
    gear: "精密機芯", nightmareFuel: "濃墨結晶", beastCore: "荒野巨獸墨核",
    beastHide: "荒野巨獸墨皮", cooked: "烤肉", meat: "生肉", fruit: "生命果實"
  };
  var BUILDING_HP = {
    campfire: 50, chest: 80, workbench: 100, pot: 80, tent: 80, wall: 150,
    alchemy: 120, dryingRack: 80, charcoalKiln: 100, spikeTrap: 90,
    lighthouse: 160, pantry: 120, signpost: 60
  };
  var ARMORS = {
    wood: { name: "木片護甲", factor: 0.6, max: 100, desc: "減傷 40%" },
    stone: { name: "石片護甲", factor: 0.45, max: 140, desc: "減傷 55%" },
    boss: { name: "巨獸墨甲", factor: 0.3, max: 220, desc: "減傷 70%" }
  };
  var FINAL_RECIPES = [
    { id: "spear", name: "墨骨長矛", tier: 2, lock: 2,
      cost: { wood: 4, stone: 3, reed: 2 },
      desc: "精煉工坊解鎖：長距離、傷害 ×1.35、擊退 ×1.5，耐久 180" },
    { id: "stoneArmor", name: "石片護甲", tier: 2, lock: 2,
      cost: { stone: 8, reed: 3 },
      desc: "精煉工坊解鎖：減傷 55%，耐久 140，可修復" },
    { id: "bossWeapon", name: "巨獸墨核長槍", tier: 2, lock: 2,
      cost: { beastCore: 1, gear: 1, goldOre: 3, wood: 4 },
      desc: "首領裝備：長距離、傷害 ×2、擊退 ×2.2，耐久 240" },
    { id: "bossArmor", name: "巨獸墨甲", tier: 2, lock: 2,
      cost: { beastHide: 2, reed: 4, goldOre: 2 },
      desc: "首領裝備：減傷 70%，耐久 220，可修復" }
  ];

  function make(tag, id, cls, html) {
    var n = document.createElement(tag);
    if (id) n.id = id;
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  var bossBar = make("section", "sv-bossbar", "plate",
    '<div class="sv-boss-head"><strong>荒野巨獸</strong><span id="sv-boss-phase">第一階段</span></div>' +
    '<div class="sv-boss-track"><i id="sv-boss-fill"></i></div>' +
    '<div class="sv-boss-note" id="sv-boss-note"></div>');
  bossBar.setAttribute("aria-label", "荒野巨獸生命");
  bossBar.hidden = true;
  var markers = make("div", "sv-final-markers");
  function mount() {
    if (!document.body) return;
    if (!document.getElementById("sv-bossbar")) document.body.appendChild(bossBar);
    if (!document.getElementById("sv-final-markers")) document.body.appendChild(markers);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  var patched = false;
  var boss = null;
  var telegraph = null;
  var last = performance.now();
  var lastPanel = 0;
  var lastFinalNear = null;
  var wasInside = false;
  var exitPending = false;
  var enterPendingUntil = 0;
  var surfaceSince = 0;
  var dungeonBoostedFor = -1;
  var stateRef = null;

  function hash(a, b) {
    var h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return h - Math.floor(h);
  }
  function defaults(st) {
    if (!st || typeof st !== "object") return st;
    st.days = Math.max(1, Math.floor(st.days || 1));
    st.beastCore = st.beastCore || 0;
    st.beastHide = st.beastHide || 0;
    if (!st.nextBossDay) st.nextBossDay = Math.max(10, Math.ceil(st.days / 10) * 10);
    st.bossWarnedDay = st.bossWarnedDay || 0;
    st.bossActiveDay = st.bossActiveDay || 0;
    st.bossDefeated = st.bossDefeated || 0;
    st.bossEscapes = st.bossEscapes || 0;
    if (!st.armorType) st.armorType = st.armorOn ? "wood" : "none";
    st.armorOwned = st.armorOwned || {};
    if (st.armorOwned.wood === undefined) st.armorOwned.wood = st.armor || 0;
    if (st.armorOwned.stone === undefined) st.armorOwned.stone = 0;
    if (st.armorOwned.boss === undefined) st.armorOwned.boss = 0;
    st.armorDurability = st.armorDurability || {};
    if (st.armorDurability.wood === undefined) st.armorDurability.wood = st.armorDur || 0;
    if (st.armorDurability.stone === undefined) st.armorDurability.stone = 0;
    if (st.armorDurability.boss === undefined) st.armorDurability.boss = 0;
    st.armorKnown = st.armorKnown || {};
    ["wood", "stone", "boss"].forEach(function (type) {
      if (st.armorKnown[type] === undefined) {
        st.armorKnown[type] = !!((st.armorOwned[type] || 0) > 0 ||
          (st.armorDurability[type] || 0) > 0 || st.armorType === type);
      }
    });
    st.armorDur = st.armorDurability.wood || 0;
    st.armor = st.armorOwned.wood || 0;
    if (st.armorType !== "wood") st.armorOn = false;
    if (!st.dungeon || typeof st.dungeon !== "object") st.dungeon = {};
    var d = st.dungeon;
    d.visits = d.visits || 0;
    d.clearedVisits = d.clearedVisits || 0;
    d.chestDay = d.chestDay || 0;
    d.mineralCd = d.mineralCd || {};
    d.inside = !!d.inside;
    d.lastExitDay = d.lastExitDay || 0;
    return st;
  }
  function syncWoodArmor(st) {
    st.armorDurability.wood = st.armorDur || 0;
    st.armorOwned.wood = st.armor || 0;
  }
  function safePoint(g, x, z, radius) {
    var world = g.world;
    var candidates = [[x, z]];
    for (var r = 1.5; r <= (radius || 7); r += 1.5) {
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2;
        candidates.push([x + Math.cos(a) * r, z + Math.sin(a) * r]);
      }
    }
    for (var j = 0; j < candidates.length; j++) {
      var cx = candidates[j][0], cz = candidates[j][1];
      if (!world.walkable(cx, cz) || world.waterDepth(cx, cz) > 0.05) continue;
      var exits = 0;
      for (var k = 0; k < 8; k++) {
        var aa = k / 8 * Math.PI * 2;
        var ex = cx + Math.cos(aa) * 1.6, ez = cz + Math.sin(aa) * 1.6;
        if (world.walkable(ex, ez) && world.waterDepth(ex, ez) <= 0.05) exits++;
      }
      if (exits >= 6) return { x: cx, z: cz, exits: exits };
    }
    return null;
  }
  function clearMovement(g) {
    var p = g.player;
    p.moveTo = null; p.target = null; p.pursue = false; p.queued = null;
    p.dash = null; p.cast = null;
    if (p.intent) { p.intent.moveX = 0; p.intent.moveZ = 0; }
  }
  function ensureEntrance(g, st) {
    var e = st.dungeonEntrance;
    if (e && Number.isFinite(e.x) && Number.isFinite(e.z) &&
        g.overworld.walkable(e.x, e.z) && g.overworld.waterDepth(e.x, e.z) <= 0.05) {
      var ret = safePoint({ world: g.overworld }, e.x + 1.5, e.z + 4.2, 6);
      if (ret) {
        st.dungeon.returnX = ret.x; st.dungeon.returnZ = ret.z;
        return e;
      }
    }
    for (var i = 0; i < 160; i++) {
      var a = hash((g.seed || 1) + 777, i + 3) * Math.PI * 2;
      var dist = 46 + hash(i + 9, (g.seed || 1) + 31) * 18;
      var x = Math.cos(a) * dist, z = Math.sin(a) * dist;
      if (!g.overworld.walkable(x, z) || g.overworld.waterDepth(x, z) > 0.05) continue;
      var around = safePoint({ world: g.overworld }, x, z, 3);
      var back = safePoint({ world: g.overworld }, x + 1.5, z + 4.2, 5);
      if (!around || !back) continue;
      st.dungeonEntrance = { x: x, z: z };
      st.dungeon.returnX = back.x;
      st.dungeon.returnZ = back.z;
      return st.dungeonEntrance;
    }
    st.dungeonEntrance = { x: 48, z: 0 };
    st.dungeon.returnX = 49.5;
    st.dungeon.returnZ = 4.2;
    return st.dungeonEntrance;
  }

  function addBalance() {
    var b = window.__svBalance;
    if (!b) return false;
    if (!b.weapons.spear) b.weapons.spear = {
      name: "墨骨長矛", speed: 0.9, range: 1.65, damage: 1.35,
      knock: 1.5, hitstop: 0.055, maxDurability: 180
    };
    if (!b.weapons.bossWeapon) b.weapons.bossWeapon = {
      name: "巨獸墨核長槍", speed: 1.05, range: 1.8, damage: 2,
      knock: 2.2, hitstop: 0.075, maxDurability: 240
    };
    FINAL_RECIPES.forEach(function (r) {
      if (!b.recipes.some(function (x) { return x.id === r.id; })) b.recipes.push(r);
    });
    return true;
  }

  function lackText(st, cost) {
    return Object.entries(cost).filter(function (kv) {
      return (st[kv[0]] || 0) < kv[1];
    }).map(function (kv) {
      return ITEM_NAMES[kv[0]] + "還差 " + (kv[1] - (st[kv[0]] || 0)) +
        "（現有 " + (st[kv[0]] || 0) + "／" + kv[1] + "）";
    }).join("、");
  }
  function equipArmor(g, type, force) {
    var sv = g.survival, st = defaults(sv.state);
    syncWoodArmor(st);
    if (type === "wood") {
      if (!force && st.armorType === "wood" && st.armorOn) {
        st.armorOn = false; st.armorType = "none";
        sv.say("已卸下木片護甲（耐久 " + Math.ceil(st.armorDur) + "／100）。");
        g.save(); return true;
      }
      if ((st.armorDur || 0) <= 0) {
        if ((st.armor || 0) <= 0) return sv.deny("沒有木片護甲，先在合成清單製作。未有扣除材料。");
        st.armor--; st.armorDur = 100; syncWoodArmor(st);
      }
      st.armorType = "wood"; st.armorOn = true;
      sv.say("已裝備木片護甲，減傷 40%（耐久 " + Math.ceil(st.armorDur) + "／100）。");
      g.save(); return true;
    }
    var def = ARMORS[type];
    if (!def) return false;
    if (!force && st.armorType === type) {
      st.armorType = "none"; st.armorOn = false;
      sv.say("已卸下" + def.name + "（耐久 " + Math.ceil(st.armorDurability[type]) + "／" + def.max + "）。");
      g.save(); return true;
    }
    if ((st.armorDurability[type] || 0) <= 0) {
      if ((st.armorOwned[type] || 0) <= 0) {
        return sv.deny("尚未合成" + def.name + "，先靠近精煉工坊在合成清單製作。未有扣除材料。");
      }
      st.armorOwned[type]--;
      st.armorDurability[type] = def.max;
    }
    st.armorType = type; st.armorOn = false;
    sv.say("已裝備" + def.name + "，" + def.desc + "（耐久 " +
      Math.ceil(st.armorDurability[type]) + "／" + def.max + "）。");
    g.save(); return true;
  }
  function repairArmor(g, type) {
    var sv = g.survival, st = defaults(sv.state);
    var def = ARMORS[type];
    if (!def || type === "wood") return false;
    var owned = (st.armorOwned[type] || 0) + ((st.armorDurability[type] || 0) > 0 ? 1 : 0);
    if (!owned && !st.armorKnown[type]) return sv.deny("尚未合成" + def.name + "，未有扣除材料。");
    if ((st.armorDurability[type] || 0) >= def.max) {
      return sv.deny(def.name + "耐久已滿，不用修復。未有扣除材料。");
    }
    var cost = type === "stone" ? { stone: 2, reed: 1 } : { beastHide: 1, goldOre: 1 };
    var lack = lackText(st, cost);
    if (lack) return sv.deny("材料不足，未有扣除任何材料：" + lack + "。");
    Object.entries(cost).forEach(function (kv) { st[kv[0]] -= kv[1]; });
    st.armorDurability[type] = def.max;
    sv.say("修復" + def.name + "完成：耐久 " + def.max + "／" + def.max + "。");
    g.save(); return true;
  }
  function craftFinal(g, id) {
    var sv = g.survival, st = defaults(sv.state);
    var r = FINAL_RECIPES.find(function (x) { return x.id === id; });
    if (!r) return null;
    if (sv.placing) return sv.deny("正在放置建築，先確認或取消放置，未有扣除材料。");
    if (!sv.nearAlchemy) {
      return sv.deny("「" + r.name + "」尚未解鎖：需靠近精煉工坊（15 單位內）解鎖。未有扣除材料。");
    }
    var lack = lackText(st, r.cost);
    if (lack) return sv.deny("材料不足，未有扣除任何材料：" + lack + "。");
    Object.entries(r.cost).forEach(function (kv) { st[kv[0]] -= kv[1]; });
    if (id === "spear" || id === "bossWeapon") {
      var w = window.__svBalance.weapons[id];
      st.weaponOwned = st.weaponOwned || { basic: true };
      st.weaponDurability = st.weaponDurability || {};
      st.weaponOwned[id] = true;
      st.weaponDurability[id] = w.maxDurability;
      st.weaponType = id;
      sv.say("合成並裝備" + r.name + "：距離 ×" + w.range + "、傷害 ×" + w.damage +
        "、擊退 ×" + w.knock + "，耐久 " + w.maxDurability + "／" + w.maxDurability + "。");
    } else {
      var type = id === "stoneArmor" ? "stone" : "boss";
      st.armorKnown[type] = true;
      st.armorOwned[type]++;
      sv.say("合成" + r.name + " ×1（備用 " + st.armorOwned[type] + "），" +
        ARMORS[type].desc + "，可在生存背包裝備。");
      equipArmor(g, type, true);
    }
    g.save();
    return true;
  }

  function alive(g) {
    return g.monsters.filter(function (m) { return !m.dead && !m.gone; });
  }
  function makeRoom(g, exceptBoss) {
    var list = alive(g).filter(function (m) {
      return m !== exceptBoss && !m.boss && m.svKind !== "wildBoss";
    }).sort(function (a, b) {
      return Math.hypot(b.x - g.player.x, b.z - g.player.z) -
        Math.hypot(a.x - g.player.x, a.z - g.player.z);
    });
    for (var i = 0; i < list.length && alive(g).length >= 10; i++) {
      if (Math.hypot(list[i].x - g.player.x, list[i].z - g.player.z) < 32) break;
      list[i].gone = true;
    }
    g.monsters = g.monsters.filter(function (m) { return !m.gone; });
    return alive(g).length < 10;
  }
  function spawnBoss(g) {
    var sv = g.survival, st = defaults(sv.state), p = g.player;
    if (boss && !boss.dead && !boss.gone) return boss;
    if (!makeRoom(g, null)) return null;
    var spot = null;
    for (var i = 0; i < 48 && !spot; i++) {
      var a = Math.random() * Math.PI * 2;
      var d = 18 + Math.random() * 7;
      var x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
      if (g.world.walkable(x, z) && g.world.waterDepth(x, z) <= 0.05 &&
          (!g.spawner.clear || g.spawner.clear(x, z))) spot = { x: x, z: z };
    }
    if (!spot) spot = safePoint(g, p.x + 18, p.z, 10) || { x: p.x + 18, z: p.z };
    var level = Math.max((p.level || 1) + 2, 3 + Math.floor(st.days / 10) * 2);
    boss = g.spawner.spawnMonster("treant", spot.x, spot.z, level, {
      name: "荒野巨獸", rank: "boss"
    });
    if (!boss) return null;
    boss.svKind = "wildBoss";
    boss.boss = true;
    boss.maxHp = Math.round(boss.maxHp * (2.2 + (st.bossDefeated || 0) * 0.25));
    boss.hp = boss.maxHp;
    boss.atk *= 0.78;
    boss.scale *= 1.35;
    boss.radius *= 1.25;
    boss.height *= 1.25;
    boss.def = Object.assign({}, boss.def, {
      speed: 1.25, cooldown: 3.2, range: 2.5,
      special: { kind: "slam", every: 6, min: 0, max: 4.2, windup: 1.25, r: 3.8, mult: 1.6, recover: 1.1 }
    });
    boss.ai.provoked = true;
    boss.ai.state = "chase";
    boss.ai.target = p;
    boss.ai.hx = boss.x; boss.ai.hz = boss.z;
    boss._svPhase = 1;
    boss._svAttackT = 4;
    boss._svSummonT = 14;
    boss._svEscapeT = 0;
    telegraph = null;
    st.bossActiveDay = st.days;
    sv.warnMsg = "荒野巨獸在夜色中現身！留意地面紅色預警圈，離開範圍再反擊。";
    sv.warnUntil = g.time + 9;
    sv.say(sv.warnMsg);
    if (g.fx) {
      g.fx.sparkle(boss.x, g.world.surface(boss.x, boss.z) + 1.2, boss.z, 0xd64634, 22);
      g.fx.light(boss.x, g.world.surface(boss.x, boss.z) + 2, boss.z, 16, 0.45);
    }
    g.save();
    return boss;
  }
  function endBoss(g, reason) {
    var sv = g.survival, st = defaults(sv.state);
    if (boss) boss.gone = true;
    g.monsters = g.monsters.filter(function (m) { return !m.gone; });
    boss = null;
    telegraph = null;
    bossBar.hidden = true;
    sv.warnMsg = "";
    sv.warnUntil = 0;
    st.bossActiveDay = 0;
    if (reason === "defeated") {
      st.bossDefeated++;
      st.nextBossDay = st.days + 10;
      st.beastCore += 1;
      st.beastHide += 2;
      st.cooked = (st.cooked || 0) + 4;
      st.meat = (st.meat || 0) + 4;
      st.fruit = (st.fruit || 0) + 2;
      st.goldOre = (st.goldOre || 0) + 2;
      st.nightmareFuel = (st.nightmareFuel || 0) + 2;
      sv.say("荒野巨獸倒下！得到荒野巨獸墨核 ×1、墨皮 ×2、烤肉 ×4、生肉 ×4、生命果實 ×2、金礦石 ×2、濃墨結晶 ×2。下次首領在第 " +
        st.nextBossDay + " 天夜晚，已擊敗 " + st.bossDefeated + " 次。");
    } else {
      st.bossEscapes++;
      st.nextBossDay = st.days + 3;
      sv.say(reason === "death"
        ? "你戰敗後在安全處醒來，荒野巨獸已退回夜色。下次首領在第 " + st.nextBossDay + " 天夜晚。"
        : "荒野巨獸失去你的蹤影，退回夜色。下次首領在第 " + st.nextBossDay + " 天夜晚。");
    }
    clearMovement(g);
    g.save();
  }
  function summonAdds(g, count) {
    var made = 0;
    for (var i = 0; i < count; i++) {
      if (alive(g).length >= 10 && !makeRoom(g, boss)) break;
      if (alive(g).length >= 10) break;
      var a = Math.random() * Math.PI * 2;
      var x = boss.x + Math.cos(a) * 4, z = boss.z + Math.sin(a) * 4;
      if (!g.world.walkable(x, z) || g.world.waterDepth(x, z) > 0.05) continue;
      var m = g.spawner.spawnMonster("hound", x, z, Math.max(1, boss.level - 1), { name: "夜襲野狼" });
      if (!m) continue;
      m.svKind = "hound";
      m.ai.provoked = true; m.ai.state = "chase"; m.ai.target = g.player;
      m.ai.hx = m.x; m.ai.hz = m.z;
      made++;
    }
    return made;
  }
  function updateBoss(g, dt) {
    var sv = g.survival, st = defaults(sv.state), p = g.player;
    var night = g.hour >= 20.5 || g.hour < 4.5;
    var dusk = g.hour >= 18.5 && g.hour < 20.5;
    if (!boss && g.world === g.overworld && dusk &&
        (st.days === st.nextBossDay - 1 || st.days === st.nextBossDay) &&
        st.bossWarnedDay !== st.days) {
      st.bossWarnedDay = st.days;
      sv.warnMsg = st.days === st.nextBossDay
        ? "地面傳來沉重震動……荒野巨獸今晚將會現身，先準備食物、護甲與營火。"
        : "遠方傳來低沉咆哮：荒野巨獸將在第 " + st.nextBossDay + " 天夜晚現身。";
      sv.warnUntil = g.time + 9;
      sv.say(sv.warnMsg);
      g.save();
    }
    if (!boss && g.world === g.overworld && night && st.days >= st.nextBossDay && !p.dead) {
      spawnBoss(g);
    }
    if (!boss) { bossBar.hidden = true; return; }
    if (boss.dead) { endBoss(g, "defeated"); return; }
    if (boss.gone || g.world !== g.overworld) { endBoss(g, "escape"); return; }
    if (p.dead) { endBoss(g, "death"); return; }
    if (g.hour >= 6.5 && g.hour < 18) { endBoss(g, "escape"); return; }

    var phase = boss.hp <= boss.maxHp * 0.5 ? 2 : 1;
    if (phase === 2 && boss._svPhase !== 2) {
      boss._svPhase = 2;
      boss.def = Object.assign({}, boss.def, {
        speed: 1.75, cooldown: 2.2, range: 2.8,
        special: { kind: "slam", every: 4, min: 0, max: 5.2, windup: 0.95, r: 5.2, mult: 1.9, recover: 0.8 }
      });
      boss.atk *= 1.15;
      var adds = summonAdds(g, 2);
      sv.warnMsg = "荒野巨獸進入狂暴階段！攻擊加快、預警圈擴大" +
        (adds ? "，並召喚了 " + adds + " 隻夜襲野狼。" : "。");
      sv.warnUntil = g.time + 8;
      sv.say(sv.warnMsg);
      if (g.fx) g.fx.sparkle(boss.x, g.world.surface(boss.x, boss.z) + 1.4, boss.z, 0xd64634, 24);
      g.save();
    }
    boss.ai.provoked = true;
    boss.ai.target = p;
    boss.ai.hx = boss.x; boss.ai.hz = boss.z;
    if (boss.ai.state === "idle" || boss.ai.state === "home") boss.ai.state = "chase";

    var dist = Math.hypot(boss.x - p.x, boss.z - p.z);
    if (dist > 95) boss._svEscapeT += dt;
    else boss._svEscapeT = Math.max(0, boss._svEscapeT - dt * 2);
    if (boss._svEscapeT > 15) { endBoss(g, "escape"); return; }

    if (phase === 2) {
      boss._svSummonT -= dt;
      if (boss._svSummonT <= 0) {
        boss._svSummonT = 14;
        var summoned = summonAdds(g, 2);
        if (summoned) sv.say("荒野巨獸咆哮召喚 " + summoned + " 隻夜襲野狼（同屏敵人上限 10）。");
      }
    }

    if (telegraph) {
      telegraph.left -= dt;
      if (g.fx) {
        g.fx.spawn("ring", telegraph.x, g.world.surface(telegraph.x, telegraph.z) + 0.08, telegraph.z,
          { size: telegraph.r, life: 0.28, color: 0xd64634, ground: true, alpha: 0.95 });
      }
      if (telegraph.left <= 0) {
        var hitDist = Math.hypot(p.x - telegraph.x, p.z - telegraph.z);
        if (hitDist <= telegraph.r && !p.dash) {
          var amount = Math.max(8, Math.round(p.maxHp * (phase === 2 ? 0.3 : 0.22)));
          g.combat.damage(p, amount, boss, false, "physical", false, false);
          sv.say("荒野巨獸重擊命中！下次在預警圈完成前離開範圍或閃避。");
          if (g.hold) g.hold(0.09);
        } else {
          sv.say("你離開了荒野巨獸的重擊範圍，地面被砸出裂痕。");
        }
        if (g.fx) g.fx.sparkle(telegraph.x, g.world.surface(telegraph.x, telegraph.z) + 0.7, telegraph.z, 0xd64634, 18);
        telegraph = null;
        boss._svAttackT = phase === 2 ? 4 : 6;
      }
    } else {
      boss._svAttackT -= dt;
      if (boss._svAttackT <= 0 && dist < 17) {
        telegraph = {
          x: p.x, z: p.z,
          r: phase === 2 ? 5.2 : 3.8,
          left: phase === 2 ? 0.95 : 1.25
        };
        sv.say("荒野巨獸舉起巨臂，地面出現紅色預警圈——立即離開範圍！");
      } else if (boss._svAttackT <= 0) {
        boss._svAttackT = 1;
      }
    }

    bossBar.hidden = false;
    var fill = document.getElementById("sv-boss-fill");
    var phaseEl = document.getElementById("sv-boss-phase");
    var note = document.getElementById("sv-boss-note");
    var pct = Math.max(0, Math.min(100, boss.hp / boss.maxHp * 100));
    if (fill) fill.style.transform = "scaleX(" + (pct / 100).toFixed(3) + ")";
    var phaseText = phase === 2 ? "狂暴階段" : "第一階段";
    if (phaseEl && phaseEl.textContent !== phaseText) phaseEl.textContent = phaseText;
    var noteText = telegraph ? "重擊預警中：離開紅色範圍" :
      "生命 " + Math.ceil(boss.hp) + "／" + boss.maxHp + "・下次首領第 " + st.nextBossDay + " 天";
    if (note && note.textContent !== noteText) note.textContent = noteText;
  }

  function dungeonPoints(g) {
    var d = g.zones && g.zones.d;
    if (!d || !d.gen) return null;
    var gen = d.gen;
    function openNear(x, z) {
      if (gen.open && gen.open(x, z)) return { x: x, z: z };
      for (var r = 1; r <= 4; r += 1) {
        for (var i = 0; i < 12; i++) {
          var a = i / 12 * Math.PI * 2;
          var cx = x + Math.cos(a) * r, cz = z + Math.sin(a) * r;
          if (!gen.open || gen.open(cx, cz)) return { x: cx, z: cz };
        }
      }
      return { x: x, z: z };
    }
    var chestBase = gen.hoard || gen.boss || gen.rooms[gen.rooms.length - 1];
    var mineralBase = (gen.rooms || []).find(function (r) {
      return r.kind !== "entrance" && r.kind !== "boss";
    }) || chestBase;
    return {
      exit: gen.entrance ? { x: gen.entrance.x, z: gen.entrance.z } : null,
      chest: chestBase ? openNear(chestBase.x + 1.6, chestBase.z + 1.2) : null,
      mineral: mineralBase ? openNear(mineralBase.x - 1.6, mineralBase.z + 1.4) : null
    };
  }
  function enterDungeon(g) {
    var sv = g.survival, st = defaults(sv.state), p = g.player;
    if (boss && !boss.dead && !boss.gone) {
      return sv.deny("荒野巨獸正在追擊，先擊敗或逃離它再進入墨窟。未有扣除任何物資。");
    }
    if (p.calm < 1.5 && g.monsters.some(function (m) {
      return !m.dead && !m.gone && m.ai && m.ai.state === "chase";
    })) {
      return sv.deny("生物緊追在後時不能進入墨窟，先拉開距離。未有扣除任何物資。");
    }
    var e = ensureEntrance(g, st);
    st.dungeon.inside = true;
    enterPendingUntil = performance.now() + 2500;
    surfaceSince = 0;
    st.dungeon.visits++;
    dungeonBoostedFor = -1;
    clearMovement(g);
    sv.say("你推開墨色石門，進入墨窟。地下怪物更強，留意出口、高價值寶箱與稀有礦點。");
    g.save();
    g.zones.enter({
      key: "survival-ink-cave",
      name: "墨窟",
      x: e.x, z: e.z,
      delve: "cave",
      biome: g.overworld.biome(e.x, e.z).id
    });
    return true;
  }
  function leaveDungeon(g) {
    var sv = g.survival, st = defaults(sv.state);
    st.dungeon.inside = false;
    st.dungeon.lastExitDay = st.days;
    exitPending = true;
    clearMovement(g);
    sv.say("你沿著墨窟出口返回地表。");
    g.save();
    if (g.zones && g.zones.d) g.zones.leaveWithFade();
    else exitPending = false;
    return true;
  }
  function interactFinal(g, target) {
    var sv = g.survival, st = defaults(sv.state), p = g.player;
    if (!target) return false;
    if (target.type === "finalDungeon") return enterDungeon(g);
    if (target.type === "finalExit") return leaveDungeon(g);
    if (target.type === "finalChest") {
      if (st.dungeon.chestDay === st.days) {
        return sv.deny("墨窟高價值寶箱今日已開啟，明日會重新封存。未有扣除任何物資。");
      }
      st.dungeon.chestDay = st.days;
      st.goldOre = (st.goldOre || 0) + 3;
      st.gear = (st.gear || 0) + 1;
      st.cooked = (st.cooked || 0) + 3;
      st.fruit = (st.fruit || 0) + 1;
      st.nightmareFuel = (st.nightmareFuel || 0) + 2;
      sv.say("開啟墨窟高價值寶箱：金礦石 ×3、精密機芯 ×1、烤肉 ×3、生命果實 ×1、濃墨結晶 ×2。");
      if (g.fx) g.fx.sparkle(target.x, g.world.surface(target.x, target.z) + 0.9, target.z, 0xf4be3e, 18);
      g.save();
      return true;
    }
    if (target.type === "finalMineral") {
      var key = "ink-cave";
      if ((st.dungeon.mineralCd[key] || 0) > p.char.played) {
        return sv.deny("稀有礦點尚未再生，還需等待一段時間。未有扣除任何物資。");
      }
      st.dungeon.mineralCd[key] = p.char.played + 720;
      st.goldOre = (st.goldOre || 0) + 2;
      st.nightmareFuel = (st.nightmareFuel || 0) + 1;
      sv.say("採集墨窟稀有礦點：金礦石 ×2、濃墨結晶 ×1（現有金礦石 " + st.goldOre + "）。");
      if (g.fx) g.fx.sparkle(target.x, g.world.surface(target.x, target.z) + 0.8, target.z, 0x9a7ab8, 14);
      g.save();
      return true;
    }
    return false;
  }

  function patch(g) {
    if (patched || !g || !g.survival || !addBalance()) return;
    patched = true;
    var sv = g.survival;
    defaults(sv.state);

    var origCraft = sv.craft.bind(sv);
    sv.craft = function (id) {
      var done = craftFinal(g, id);
      return done === null ? origCraft(id) : done;
    };
    var origCostText = sv.costText.bind(sv);
    sv.costText = function (r) {
      return String(origCostText(r))
        .replace(/beastCore/g, ITEM_NAMES.beastCore)
        .replace(/beastHide/g, ITEM_NAMES.beastHide);
    };
    var origInteractBuilding = sv.interactBuilding.bind(sv);
    sv.interactBuilding = function () {
      var b = sv.nearBuilding;
      var st = defaults(sv.state);
      if (b && BUILDING_HP[b.type]) {
        b.state = b.state || {};
        var maxHp = BUILDING_HP[b.type];
        var busy = b.state.ready || b.state.left > 0 || b.state.cooldown > 0 ||
          (b.type === "pot" && (b.state.cookLeft > 0 || b.state.ready));
        if (b.hp < maxHp * 0.5 && !busy) {
          var cost = b.type === "wall" ? { wood: 2 } : { wood: 1, stone: 1 };
          var lack = lackText(st, cost);
          if (lack) {
            return sv.deny(sv.bName(b.type) + "需要修復（生命 " + Math.ceil(b.hp) + "／" + maxHp +
              "）：材料不足，未有扣除任何材料：" + lack + "。");
          }
          Object.entries(cost).forEach(function (kv) { st[kv[0]] -= kv[1]; });
          b.hp = Math.min(maxHp, b.hp + 60);
          b.state.status = "idle";
          sv.say("修復" + sv.bName(b.type) + "完成：生命回復至 " + Math.ceil(b.hp) + "／" + maxHp + "。");
          g.save();
          return true;
        }
      }
      return origInteractBuilding();
    };
    var origToggleArmor = sv.toggleArmor.bind(sv);
    sv.toggleArmor = function () {
      var st = defaults(sv.state);
      if (st.armorType === "stone" || st.armorType === "boss") return equipArmor(g, "wood");
      var ok = origToggleArmor();
      st.armorType = st.armorOn ? "wood" : "none";
      syncWoodArmor(st);
      g.save();
      return ok;
    };
    if (g.combat && g.combat.damage) {
      var origDamage = g.combat.damage.bind(g.combat);
      g.combat.damage = function (target, amount, source, crit, element, blocked, dot) {
        var st = defaults(sv.state);
        if (target === g.player && amount > 0 && !dot &&
            (st.armorType === "stone" || st.armorType === "boss")) {
          var type = st.armorType, def = ARMORS[type];
          if ((st.armorDurability[type] || 0) > 0) {
            st.armorOn = false;
            amount = Math.max(1, Math.round(amount * def.factor));
            st.armorDurability[type] = Math.max(0,
              st.armorDurability[type] - Math.max(1, Math.round(amount * 0.06)));
            if (st.armorDurability[type] <= 0) {
              st.armorType = "none";
              sv.say(def.name + "耐久耗盡，已損壞；請在生存背包修復或改穿其他護甲。");
              g.save();
            }
          } else {
            st.armorType = "none";
          }
        }
        return origDamage(target, amount, source, crit, element, blocked, dot);
      };
    }
    if (g.bus && g.bus.on) {
      g.bus.on("monster:died", function (m) {
        if (m && m.svKind === "wildBoss" && boss === m) endBoss(g, "defeated");
      });
      g.bus.on("player:respawn", function () {
        var st = defaults(sv.state);
        if (boss) endBoss(g, "death");
        if (st.dungeon.inside) {
          st.dungeon.inside = false;
          st.dungeon.lastExitDay = st.days;
        }
        clearMovement(g);
        g.save();
      });
      g.bus.on("dungeon:cleared", function () {
        var st = defaults(sv.state);
        if (st.dungeon.inside) {
          st.dungeon.clearedVisits++;
          sv.say("墨窟首領已被擊敗，地下寶藏與出口仍可使用；離開後進度會保存。");
          g.save();
        }
      });
    }
  }

  function wrapExtInteract() {
    var current = window.__svExtInteract;
    if (!current || current._svFinalWrapped) return;
    var wrapped = function () {
      var g = window.__game;
      var target = window.__svNearExt;
      if (g && target && String(target.type || "").indexOf("final") === 0) {
        return interactFinal(g, target);
      }
      return current();
    };
    wrapped._svFinalWrapped = true;
    window.__svExtInteract = wrapped;
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("[data-final]") : null;
    if (!t) return;
    var g = window.__game;
    if (!g) return;
    var action = t.dataset.final;
    if (action.indexOf("armor:") === 0) equipArmor(g, action.slice(6));
    else if (action.indexOf("repairArmor:") === 0) repairArmor(g, action.slice(12));
  });
  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("[data-depth]") : null;
    var g = window.__game;
    if (!t || !g || t.dataset.depth !== "repairWeapon") return;
    var st = defaults(g.survival.state);
    if (st.weaponType !== "bossWeapon") return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    var w = window.__svBalance.weapons.bossWeapon;
    if ((st.weaponDurability.bossWeapon || 0) >= w.maxDurability) {
      g.survival.deny("巨獸墨核長槍耐久已滿，不用修復。未有扣除材料。");
      return;
    }
    var cost = { beastHide: 1, goldOre: 1 };
    var lack = lackText(st, cost);
    if (lack) {
      g.survival.deny("材料不足，未有扣除任何材料：" + lack + "。");
      return;
    }
    st.beastHide--; st.goldOre--;
    st.weaponDurability.bossWeapon = w.maxDurability;
    g.survival.say("修復巨獸墨核長槍完成：耐久 " + w.maxDurability + "／" + w.maxDurability + "。");
    g.save();
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "e" && ev.key !== "E") return;
    var tag = ev.target && ev.target.tagName;
    if (/INPUT|TEXTAREA|SELECT/.test(tag || "")) return;
    var g = window.__game;
    var target = window.__svNearExt;
    if (!g || !target || String(target.type || "").indexOf("final") !== 0) return;
    if (g.survival.placing) return;
    ev.preventDefault();
    ev.stopPropagation();
    interactFinal(g, target);
  }, true);

  function markerHtml(g, list) {
    if (!g.camera) return "";
    return list.map(function (m) {
      var y = g.world.surface(m.x, m.z) + 1.25;
      var pr = g.camera.project(m.x, y, m.z);
      if (!pr || pr.x < 0.02 || pr.x > 0.98 || pr.y < 0.04 || pr.y > 0.96) return "";
      return '<div class="sv-marker ' + (m.cls || "") + '" style="left:' +
        (pr.x * innerWidth).toFixed(0) + "px;top:" + (pr.y * innerHeight).toFixed(0) +
        'px">' + m.label + "</div>";
    }).join("");
  }
  function injectPanel(g) {
    var now = performance.now();
    if (now - lastPanel < 700) return;
    var panel = document.getElementById("survival");
    if (!panel || getComputedStyle(panel).display === "none") return;
    lastPanel = now;
    var st = defaults(g.survival.state);
    syncWoodArmor(st);
    var e = ensureEntrance(g, st);
    var armorButtons = Object.keys(ARMORS).map(function (type) {
      var def = ARMORS[type];
      var dur = type === "wood" ? (st.armorDur || 0) : (st.armorDurability[type] || 0);
      var spare = type === "wood" ? (st.armor || 0) : (st.armorOwned[type] || 0);
      var equipped = st.armorType === type && (type !== "wood" || st.armorOn);
      return '<button type="button" class="sv-btn' + (equipped ? " ready" : "") +
        '" data-final="armor:' + type + '">' + def.name + " " + Math.ceil(dur) + "／" + def.max +
        (spare ? "・備用 " + spare : "") + (equipped ? "・已裝備" : "") + "</button>";
    }).join("");
    var html =
      '<div class="sv-head"><strong>首領・墨窟・進階裝備</strong><span class="dim">墨核 ' +
      st.beastCore + "・墨皮 " + st.beastHide + "</span></div>" +
      '<p class="sv-depth-note">荒野巨獸：下次第 ' + st.nextBossDay + " 天夜晚現身，已擊敗 " +
      st.bossDefeated + " 次。墨窟入口座標（" + Math.round(e.x) + "，" + Math.round(e.z) +
      "），已探索 " + st.dungeon.visits + " 次、清除 " + st.dungeon.clearedVisits + " 次。</p>" +
      '<p class="sv-depth-note">護甲：木片減傷 40%、石片減傷 55%、巨獸墨甲減傷 70%。墨骨長矛與巨獸墨核長槍在合成清單以精煉工坊解鎖。</p>' +
      '<div class="sv-actions sv-depth-actions">' + armorButtons +
      '<button type="button" class="sv-btn" data-final="repairArmor:stone">修復石片護甲</button>' +
      '<button type="button" class="sv-btn" data-final="repairArmor:boss">修復巨獸墨甲</button></div>';
    var old = document.getElementById("sv-final");
    if (!old) {
      old = document.createElement("section");
      old.id = "sv-final";
      old.className = "sv-depth";
    }
    if (old.parentNode !== panel) panel.appendChild(old);
    if (old._html !== html) { old.innerHTML = html; old._html = html; }
  }

  function tick() {
    var now = performance.now();
    var dt = Math.min(0.5, (now - last) / 1000);
    last = now;
    wrapExtInteract();
    var g = window.__game;
    if (!g || !g.survival || !g.player) return;
    patch(g);
    if (!patched) return;
    var sv = g.survival, st = defaults(sv.state), p = g.player;
    stateRef = st;
    if (!g.started || g.paused || p.dead) {
      if (p.dead && boss) endBoss(g, "death");
      return;
    }
    var inside = g.world !== g.overworld;
    if (inside) {
      surfaceSince = 0;
      if (!st.dungeon.inside) st.dungeon.inside = true;
    } else if (st.dungeon.inside && !exitPending &&
        performance.now() > enterPendingUntil) {
      if (!surfaceSince) surfaceSince = performance.now();
      else if (performance.now() - surfaceSince > 2000) {
        st.dungeon.inside = false;
        st.dungeon.lastExitDay = st.days;
        surfaceSince = 0;
        clearMovement(g);
        g.save();
      }
    } else {
      surfaceSince = 0;
    }
    var modal = document.body.classList.contains("sv-drawer-open") ||
      document.body.classList.contains("sv-board-open") ||
      document.body.classList.contains("sv-modal-open");
    if (modal) {
      injectPanel(g);
      return;
    }

    if (inside && !wasInside) {
      st.dungeon.inside = true;
      clearMovement(g);
      var spawnSafe = safePoint(g, p.x, p.z, 4);
      if (!spawnSafe) {
        var pts0 = dungeonPoints(g);
        if (pts0 && pts0.exit) {
          var exitSafe = safePoint(g, pts0.exit.x + 2.2, pts0.exit.z + 2.2, 6);
          if (exitSafe) { p.x = exitSafe.x; p.z = exitSafe.z; }
        }
      }
      p.y = g.world.surface(p.x, p.z);
      g.save();
    }
    if (!inside && wasInside) {
      st.dungeon.inside = false;
      st.dungeon.lastExitDay = st.days;
      exitPending = false;
      clearMovement(g);
      var back = safePoint(g, st.dungeon.returnX || p.x, st.dungeon.returnZ || p.z, 7);
      if (back && (!g.world.walkable(p.x, p.z) || g.world.waterDepth(p.x, p.z) > 0.05 ||
          Math.hypot(p.x - back.x, p.z - back.z) > 14)) {
        p.x = back.x; p.z = back.z;
      }
      p.y = g.world.surface(p.x, p.z);
      sv.say("已返回地表，位置、背包、建築與墨窟進度已保存。");
      g.save();
    }
    wasInside = inside;

    if (inside && dungeonBoostedFor !== st.dungeon.visits) {
      dungeonBoostedFor = st.dungeon.visits;
      g.monsters.forEach(function (m) {
        if (m.dead || m.gone || m._svDungeonBoost) return;
        m._svDungeonBoost = true;
        var mul = m.boss ? 1.5 : 1.35;
        m.maxHp = Math.round(m.maxHp * mul);
        m.hp = Math.round(m.hp * mul);
        m.atk *= 1.3;
      });
    }

    updateBoss(g, dt);

    var marks = [];
    var finalNear = null;
    if (!inside) {
      var e = ensureEntrance(g, st);
      var ed = Math.hypot(e.x - p.x, e.z - p.z);
      if (ed < 22) {
        marks.push({ x: e.x, z: e.z, label: "墨窟入口", cls: "portal" });
        if (g.fx && ed < 22) {
          g.fx.spawn("ring", e.x, g.world.surface(e.x, e.z) + 0.08, e.z,
            { size: 2.1, life: 0.35, color: 0x6a5f9e, ground: true, alpha: 0.9 });
          g.fx.light(e.x, g.world.surface(e.x, e.z) + 1.4, e.z, 9, 0.22);
        }
      }
      if (ed < 4.2) finalNear = { type: "finalDungeon", label: "進入・墨窟", x: e.x, z: e.z };
      if (boss && !boss.dead && !boss.gone) {
        marks.push({ x: boss.x, z: boss.z, label: "荒野巨獸", cls: "chest" });
      }
    } else {
      var pts = dungeonPoints(g);
      if (pts) {
        var candidates = [];
        if (pts.exit) candidates.push({ type: "finalExit", label: "離開・墨窟", x: pts.exit.x, z: pts.exit.z, mark: "墨窟出口", cls: "portal" });
        if (pts.chest && st.dungeon.chestDay !== st.days) {
          candidates.push({ type: "finalChest", label: "開啟・高價值寶箱", x: pts.chest.x, z: pts.chest.z, mark: "高價值寶箱", cls: "chest" });
        }
        if (pts.mineral && (st.dungeon.mineralCd["ink-cave"] || 0) <= p.char.played) {
          candidates.push({ type: "finalMineral", label: "採集・稀有礦點", x: pts.mineral.x, z: pts.mineral.z, mark: "稀有礦點", cls: "glow" });
        }
        window.__svDungeonChest = pts.chest
            ? { x: pts.chest.x, z: pts.chest.z, available: st.dungeon.chestDay !== st.days,
                _openAt: (window.__svDungeonChest || {})._openAt || 0 }
            : null;
          window.__svDungeonMineral = pts.mineral
            ? { x: pts.mineral.x, z: pts.mineral.z,
                available: (st.dungeon.mineralCd["ink-cave"] || 0) <= p.char.played }
            : null;
          candidates.forEach(function (c) {
          var d = Math.hypot(c.x - p.x, c.z - p.z);
          if (d < 22) marks.push({ x: c.x, z: c.z, label: c.mark, cls: c.cls });
          if (d < 4.2 && (!finalNear || d < finalNear.dist)) {
            finalNear = Object.assign({}, c, { dist: d });
          }
          /* 墨窟寶箱／礦點已有實物模型，不再噴地面圓圈 */
        });
      }
    }
    var html = markerHtml(g, marks);
    if (markers._html !== html) { markers.innerHTML = html; markers._html = html; }
    if (finalNear) {
      window.__svNearExt = finalNear;
      lastFinalNear = finalNear;
      var quick = document.getElementById("sv-quick");
      if (quick && quick.textContent !== finalNear.label) {
        quick.textContent = finalNear.label;
        quick.classList.add("ready");
      }
    } else if (window.__svNearExt === lastFinalNear) {
      window.__svNearExt = null;
      lastFinalNear = null;
    }
    injectPanel(g);
  }
  setInterval(tick, 200);
  window.__svFinal = {
    defaults: defaults,
    spawnBoss: function () { return window.__game ? spawnBoss(window.__game) : null; },
    getBoss: function () { return boss; },
    enterDungeon: function () { return window.__game ? enterDungeon(window.__game) : false; },
    leaveDungeon: function () { return window.__game ? leaveDungeon(window.__game) : false; },
    equipArmor: function (type) { return window.__game ? equipArmor(window.__game, type) : false; }
  };
})();

/* ===== 2026-12-16 iPhone 修復：搖桿防卡住＋模態面板互斥 =====
   搖桿本體的 pointer/touch 生命週期在 index.js Pf() 以 window 層
   收尾；這裏再守面板開啟、死亡／重生、切換 App 時即時清零向量
   與圓鈕回中，並在直屏／矮橫屏把同時存在的面板改為單面板＋
   明確切換（NPC 商店／倉庫 ⇄ 背包），關閉一邊即完整返回另一邊。 */
(function () {
  "use strict";
  var SINGLE = "(orientation: portrait), (max-width: 759px), (orientation: landscape) and (max-height: 500px)";

  function resetStick(releaseAll) {
    var g = window.__game;
    if (g && g.input) {
      if (releaseAll && g.input.release) g.input.release();
      if (g.input.stick) { g.input.stick.x = 0; g.input.stick.y = 0; }
    }
    var stick = document.getElementById("stick");
    if (stick) {
      stick.classList.remove("held");
      var base = stick.firstElementChild;
      if (base) {
        base.style.left = base.style.top = base.style.right = base.style.bottom = "";
        var nub = base.firstElementChild;
        if (nub) nub.style.transform = "";
      }
    }
  }
  window.__svResetStick = resetStick;

  /* 開任何功能面板前先停下；右手技能／攻擊掣不在此列，
     雙指移動＋攻擊互不干擾。 */
  document.addEventListener("pointerdown", function (ev) {
    var t = ev.target;
    if (t && t.closest && t.closest("#menu button, #sv-toggles button, #sv-board-open, #sv-close")) {
      resetStick(false);
    }
  }, true);
  window.addEventListener("blur", function () { resetStick(true); });
  window.addEventListener("pagehide", function () { resetStick(true); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) resetStick(true);
  });

  /* 面板切換列（只在 NPC／倉庫與背包同時存在時出現） */
  var switcher = document.createElement("div");
  switcher.id = "sv-panel-switch";
  switcher.setAttribute("role", "tablist");
  switcher.setAttribute("aria-label", "面板切換");
  switcher.hidden = true;
  switcher.innerHTML =
    '<button type="button" id="sv-switch-npc" role="tab"></button>' +
    '<button type="button" id="sv-switch-bag" role="tab">背包</button>';
  function mountSwitcher() {
    if (document.body && !document.getElementById("sv-panel-switch")) {
      document.body.appendChild(switcher);
    }
  }
  if (document.body) mountSwitcher();
  else document.addEventListener("DOMContentLoaded", mountSwitcher);

  var activeId = null; // 目前顯示的面板 id（p-vendor 等的後綴）
  var wasPair = false;
  switcher.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    activeId = btn.id === "sv-switch-bag" ? "inventory" : switcher.dataset.npcId;
    syncPanels();
  });

  function panelId(panel) {
    var m = /(?:^|\s)p-([a-z]+)(?:\s|$)/.exec(panel.className || "");
    return m ? m[1] : null;
  }

  function syncPanels() {
    var panels = Array.prototype.slice.call(
      document.querySelectorAll("#panels .panel, #panels .overlay"));
    var single = window.matchMedia(SINGLE).matches;
    var ids = panels.map(panelId);
    var npcId = ids.indexOf("vendor") >= 0 ? "vendor"
      : ids.indexOf("stash") >= 0 ? "stash" : null;
    var pair = single && npcId && ids.indexOf("inventory") >= 0;

    if (!single || panels.length <= 1) {
      panels.forEach(function (p) { p.classList.remove("sv-panel-hidden"); });
      if (panels.length <= 1) activeId = ids[0] || null;
    } else {
      /* 預設先看 NPC；切換列往返商店／倉庫與背包。
         注意：撳 × 必須一次關閉全部面板（見下方 closeAllPanels），
         否則關背包剩商店、關商店剩背包，永遠關不完。 */
      if ((pair && !wasPair) || !activeId || ids.indexOf(activeId) < 0) {
        activeId = npcId || ids[ids.length - 1];
      }
      panels.forEach(function (p) {
        p.classList.toggle("sv-panel-hidden", panelId(p) !== activeId);
      });
    }

    wasPair = !!pair;
    document.body.classList.toggle("sv-panel-pair", !!pair);
    switcher.hidden = !pair;
    if (pair) {
      switcher.dataset.npcId = npcId;
      var npcBtn = document.getElementById("sv-switch-npc");
      var bagBtn = document.getElementById("sv-switch-bag");
      var npcLabel = npcId === "stash" ? "倉庫" : "商店";
      if (npcBtn.textContent !== npcLabel) npcBtn.textContent = npcLabel;
      npcBtn.setAttribute("aria-selected", activeId === npcId ? "true" : "false");
      bagBtn.setAttribute("aria-selected", activeId === "inventory" ? "true" : "false");
      npcBtn.classList.toggle("on", activeId === npcId);
      bagBtn.classList.toggle("on", activeId === "inventory");
    }
    return panels.length > 0;
  }

  /* 配對面板（NPC 商店／倉庫 + 背包）撳任何 ×：一次關閉全部模態層。
     原版每個 × 只關自己面板，配對時關背包剩商店、關商店剩背包，
     玩家永遠關不完（Siri 截圖「關不到」根源）。 */
  function closeAllPanels() {
    var g = window.__game;
    var panels = Array.prototype.slice.call(
      document.querySelectorAll("#panels .panel, #panels .overlay"));
    var ids = panels.map(panelId).filter(Boolean);
    if (g && g.bus) {
      ids.forEach(function (id) { g.bus.emit("ui:toggle", id); });
    }
    activeId = null;
    switcher.hidden = true;
    document.body.classList.remove("sv-panel-pair");
    /* 清走任何殘留遮罩／彈窗，HUD 即時恢復 */
    var trade = document.getElementById("sv-trade");
    if (trade) trade.classList.remove("show");
    setTimeout(syncPanels, 60);
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var xBtn = t.closest("#panels .panel .x, #panels .overlay .x");
    if (!xBtn) return;
    var ids = Array.prototype.slice.call(
      document.querySelectorAll("#panels .panel, #panels .overlay")).map(panelId);
    var paired = (ids.indexOf("vendor") >= 0 || ids.indexOf("stash") >= 0) &&
      ids.indexOf("inventory") >= 0;
    if (!paired) return;
    ev.preventDefault();
    ev.stopPropagation();
    closeAllPanels();
  }, true);

  var wasDead = false;
  var wasModal = false;
  function guard() {
    var modal = syncPanels();
    var drawer = document.body.classList.contains("sv-drawer-open");
    var board = document.body.classList.contains("sv-board-open");
    var g = window.__game;
    var dead = !!(g && g.player && g.player.dead);

    /* 流浪商販彈窗不可壓在任何模態面板之上 */
    if (modal || drawer || board) {
      var trade = document.getElementById("sv-trade");
      if (trade && trade.classList.contains("show")) trade.classList.remove("show");
    }
    /* 面板一開即停步；死亡與重生一刻同樣清零 */
    if ((modal || drawer || board) && !wasModal) resetStick(false);
    if (dead !== wasDead) resetStick(true);
    wasModal = modal || drawer || board;
    wasDead = dead;
  }
  setInterval(guard, 100);
  window.addEventListener("resize", guard);
  window.addEventListener("orientationchange", function () {
    resetStick(false);
    setTimeout(guard, 60);
  });
  guard();
})();

/* ===== 省電模式：畫質優先／平衡省電（預設）／極致省電 =====
   平衡／極致限制 30 FPS、WebGL 渲染解析度縮放（UI DOM 保持清晰）、
   減少陰影投射與環境粒子；面板／標題／靜止時再降幀，隱藏時暫停
   （rAF 本身暫停，恢復時重置幀時鐘，核心 dt 上限 0.05 秒，
   不跳時間、不扣飽食）；存檔節流，隱藏／離開頁面即時保存。 */
(function () {
  var MODES = {
    quality:  { label: "畫質優先", variant: "full", fps: 60, scale: 1, quality: "high",
      steady: false, casters: 24, particle: 1,    syncMs: 90,
      saveMs: 0,    panelFps: 20, titleFps: 30, idleFps: 30 },
    balanced: { label: "平衡省電", variant: "lite", fps: 30, scale: 0.7, quality: "low",
      steady: true,  casters: 14, particle: 0.5,  syncMs: 160,
      saveMs: 4000, panelFps: 10, titleFps: 15, idleFps: 15 },
    extreme:  { label: "極致省電", variant: "ultra", fps: 30, scale: 0.55, quality: "low",
      steady: true,  casters: 8,  particle: 0.25, syncMs: 280,
      saveMs: 8000, panelFps: 8,  titleFps: 10, idleFps: 10 }
  };
  var KEY = "brushwild.power.v1";
  /* 所有裝置首次開啟都係安全級啟動；舊存檔入面嘅畫質選擇唔會
     自動提升負荷，玩家今次入設定主動揀先解除封頂。 */
  var mode = "safeboot";
  var SAFE_CFG = window.__svUltraSafe
    ? { label: "極致安全啟動", variant: "ultra", fps: 30, scale: 0.25,
        quality: "low", steady: true, casters: 3, particle: 0.05,
        syncMs: 420, saveMs: 8000, panelFps: 8, titleFps: 10, idleFps: 10 }
    : { label: "安全級啟動", variant: window.__svBootCaps && window.__svBootCaps.variant || "lite",
        fps: 30, scale: window.__svSafe ? 0.32 : 0.4, quality: "low",
        steady: true, casters: 6, particle: 0.1, syncMs: 320,
        saveMs: 8000, panelFps: 8, titleFps: 10, idleFps: 10 };
  /* 軟件繪圖（CPU 繪圖）：Canvas 2D 超低負荷，15 FPS、零環境粒子、
     不編譯任何著色器；畫質模式切換在此模式下停用。 */
  var SOFTWARE_CFG = { label: "超低負荷模式", variant: "canvas2d", fps: 15,
    scale: 0.3, quality: "low", steady: true, casters: 0, particle: 0,
    syncMs: 420, saveMs: 8000, panelFps: 8, titleFps: 10, idleFps: 10 };
  var preparingVariant = null;
  var lastVariantError = "";
  function cfg() {
    if (window.__svSoftware) return SOFTWARE_CFG;
    return (window.__svSafe || !userLifted) ? SAFE_CFG : MODES[mode];
  }

  var patchedGame = null;
  var userLifted = false; /* 玩家今次親自揀省電模式先解除啟動封頂 */
  var saveTimer = null, lastSaveAt = 0, pendingSave = false;
  var lastInputAt = performance.now();
  var stillSince = performance.now(), lastPos = null;
  var frameStamps = [];

  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    var g = window.__game;
    if (g && g._svOrigSave && (pendingSave || document.hidden)) {
      pendingSave = false;
      lastSaveAt = Date.now();
      g._svOrigSave();
    }
  }

  function patch(g) {
    if (!g || patchedGame === g) return;
    patchedGame = g;

    /* 渲染解析度：canvas 像素 = CSS × DPR 封頂 × 模式縮放
       安全模式 DPR<=1、手機 <=1.5、桌面 <=2 */
    g.resize = function () {
      var rect = g.canvas.getBoundingClientRect();
      var caps = window.__svBootCaps;
      /* 低負荷預設封頂唔可以俾後載模組覆寫返上去（舊版手機
         DPR 1.5、sceneScale 0.56，抵銷咗啟動封頂）。 */
      var dprCap = window.__svSafe ? 1
        : (caps && caps.low && !userLifted ? caps.dprCap
          : caps && caps.mobile ? 1.5 : 2);
      var dpr = Math.min(window.devicePixelRatio || 1, dprCap) * cfg().scale;
      g.renderer.resize(Math.max(1, Math.round(rect.width)),
        Math.max(1, Math.round(rect.height)), dpr);
    };

    /* 存檔節流：平衡 4 秒、極致 8 秒內合併；隱藏／離開即時保存 */
    g._svOrigSave = g.save.bind(g);
    g.save = function () {
      var wait = cfg().saveMs - (Date.now() - lastSaveAt);
      if (!cfg().saveMs || document.hidden || wait <= 0) {
        if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
        pendingSave = false;
        lastSaveAt = Date.now();
        return g._svOrigSave();
      }
      pendingSave = true;
      if (!saveTimer) saveTimer = setTimeout(flushSave, wait);
    };

    /* 環境粒子減量（戰鬥提示、技能特效不受影響） */
    if (g.fx && g.fx.spawn && !g.fx._svPowerPatched) {
      var origSpawn = g.fx.spawn.bind(g.fx);
      g.fx._svPowerPatched = true;
      g.fx.spawn = function (kind) {
        if ((kind === "mote" || kind === "leaf" || kind === "cloud" ||
             kind === "ripple") && Math.random() > cfg().particle)
          return null;
        return origSpawn.apply(null, arguments);
      };
    }

    /* 陰影投射數量上限 */
    if (g.renderer && g.renderer.render && !g.renderer._svPowerPatched) {
      var origRender = g.renderer.render.bind(g.renderer);
      g.renderer._svPowerPatched = true;
      g.renderer.render = function (frame) {
        if (frame && frame.casterCount > cfg().casters)
          frame.casterCount = cfg().casters;
        return origRender(frame);
      };
    }

    /* 量測實際幀率（設定頁顯示與驗證用） */
    if (g.bus && g.bus.on) {
      g.bus.on("frame", function () {
        var now = performance.now();
        frameStamps.push(now);
        while (frameStamps.length && now - frameStamps[0] > 2000)
          frameStamps.shift();
      });
    }
  }

  function modalOpen() {
    var b = document.body.classList;
    return b.contains("sv-modal-open") || b.contains("sv-drawer-open") ||
      b.contains("sv-board-open") || b.contains("sv-trade-open") ||
      b.contains("sv-dead-open");
  }

  function effectiveFps(g) {
    var c = cfg();
    if (document.hidden) return 1;
    if (modalOpen()) return c.panelFps;
    if (!g.started || !document.body.classList.contains("sv-playing"))
      return c.titleFps;
    var p = g.player;
    if (p && !p.dead && !(g.survival && g.survival.placing) &&
        performance.now() - stillSince > 3000 &&
        performance.now() - lastInputAt > 3000) {
      var nearMonster = false;
      var list = (g.entities && g.entities.list) || [];
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        if (e && e.kind === "monster" && !e.dead && !e.gone &&
            Math.hypot(e.x - p.x, e.z - p.z) < 14) { nearMonster = true; break; }
      }
      if (!nearMonster) return c.idleFps;
    }
    return c.fps;
  }

  function apply(forceResize) {
    var g = window.__game;
    if (!g || !g.settings || !g.renderer) return;
    patch(g);
    var c = cfg();
    g.settings.fpsCap = effectiveFps(g);
    var bootCaps = window.__svBootCaps;
    if (bootCaps && bootCaps.low && !userLifted && bootCaps.fpsCap)
      g.settings.fpsCap = Math.min(g.settings.fpsCap, bootCaps.fpsCap);
    g.settings.quality = c.quality; /* 非 auto：停用自動升解析度 */
    g.renderer.quality = g.renderer.shaderVariant === "full" ? c.quality : "low";
    g.renderer.steady = c.steady || !!g.settings.steadyLines;
    if (g.view)
      g.view.smooth = mode === "quality" ? !!g.settings.smoothFigures : false;
    if (!g.renderer.software) {
      var target = window.__svUltraSafe ? 0.2 : window.__svSafe ? 0.25 : 0.8 * c.scale;
      if (bootCaps && bootCaps.low && !userLifted)
        target = Math.min(target, bootCaps.sceneScale);
      if (Math.abs((g.renderer.scale || 0) - target) > 0.001) {
        g.renderer.scale = target;
        forceResize = true;
      }
    }
    if (forceResize && g.canvas) g.resize();
    updateSettingsUI();
  }

  function announceMode() {
    var g = window.__game, c = cfg();
    var text = "已切換至「" + c.label + "」：" + c.fps + " FPS、渲染解析度 " +
      Math.round(c.scale * 100) + "%，介面保持清晰；下次開啟會先以安全級負荷啟動。";
    if (g && g.survival && g.survival.say) g.survival.say(text);
  }
  async function setMode(next, announce) {
    if (!MODES[next]) return false;
    var g = window.__game;
    if (window.__svSoftware) {
      if (announce && g && g.survival && g.survival.say)
        g.survival.say("目前以超低負荷模式運行：簡化畫面、低內部解析度與 15 FPS，玩法與存檔不變。");
      updateSettingsUI();
      return false;
    }
    if (window.__svSafe) {
      if (announce && g && g.survival && g.survival.say)
        g.survival.say(window.__svUltraSafe
          ? "目前以極致安全模式開啟，會維持最精簡著色器、低解析度與 30 FPS。"
          : "目前以安全模式開啟，會維持精簡著色器、低解析度與 30 FPS。");
      updateSettingsUI();
      return false;
    }
    if (preparingVariant) return false;
    var targetVariant = MODES[next].variant;
    var currentVariant = g && g.renderer ? g.renderer.shaderVariant : null;
    if (targetVariant !== currentVariant) {
      if (!window.__svSetShaderVariant) return false;
      preparingVariant = targetVariant;
      updateSettingsUI();
      if (announce && g && g.survival && g.survival.say)
        g.survival.say(targetVariant === "full"
          ? "正在逐個準備完整畫質著色器，準備期間繼續使用精簡版……"
          : "正在準備精簡著色器，準備期間維持目前畫面……");
      try {
        await window.__svSetShaderVariant(targetVariant, function (name) {
          if (announce && g && g.survival && g.survival.say)
            g.survival.say("正在準備" + (targetVariant === "full" ? "完整" : "精簡") +
              "畫質：" + name + "……");
        });
      } catch (err) {
        preparingVariant = null;
        lastVariantError = String(err && err.message || err).slice(0, 300);
        updateSettingsUI();
        if (announce && g && g.survival && g.survival.say)
          g.survival.say("畫質準備失敗，繼續使用目前精簡版。");
        console.error("著色器變體準備失敗：", err);
        return false;
      }
      preparingVariant = null;
    }
    mode = next;
    userLifted = true;
    var caps = window.__svBootCaps;
    if (caps) {
      caps.userLifted = true;
      caps.variant = targetVariant;
      if (next === "quality") {
        caps.dprCap = 2; caps.renderScale = 1; caps.sceneScale = 0.8;
        caps.fpsCap = 60; caps.chunkBatch = 2; caps.fillMs = 8;
        caps.skipWarm = true;
      } else if (next === "balanced") {
        caps.dprCap = 1.5; caps.renderScale = 0.7; caps.sceneScale = 0.56;
        caps.fpsCap = 30; caps.chunkBatch = 1; caps.fillMs = 4;
        caps.skipWarm = true;
      } else {
        caps.dprCap = 1; caps.renderScale = 0.4; caps.sceneScale = 0.32;
        caps.fpsCap = 30; caps.chunkBatch = 1; caps.fillMs = 3;
        caps.skipWarm = true;
      }
    }
    try { window.localStorage.setItem(KEY, mode); } catch (e) {}
    lastInputAt = performance.now();
    stillSince = performance.now();
    apply(true);
    updateSettingsUI();
    if (announce) announceMode();
    return true;
  }

  /* 設定「畫面」頁注入省電模式選擇（原版設定重繪後自動補回） */
  function injectSettings() {
    var body = document.querySelector(".overlay.settings .settings-body");
    if (!body || document.getElementById("sv-power-row")) return;
    if (body.textContent.indexOf("繪圖品質") < 0) return;
    var row = document.createElement("div");
    row.id = "sv-power-row";
    row.innerHTML =
      '<div class="label">省電模式</div>' +
      '<p class="dim sv-power-hint">' +
      (window.__svSoftware
        ? '偵測到軟件繪圖，已啟用超低負荷模式：簡化畫面、低內部解析度與 15 FPS，玩法與存檔不變。介面文字不受影響。'
        : '預設使用精簡著色器與安全級啟動：30 FPS、低解析度。' +
          '玩家主動選擇畫質優先後，才逐個非阻塞準備完整著色器；準備期間繼續使用精簡版。' +
          '平衡省電維持精簡版，極致省電改用最精簡版。介面文字不受影響。' +
          (window.__svUltraSafe ? '目前以極致安全模式開啟，會維持最精簡著色器與 30 FPS。'
            : window.__svSafe ? '目前以安全模式開啟，會維持精簡著色器、低解析度與 30 FPS。' : '')) +
      '</p>' +
      '<div class="sv-power-btns" role="group" aria-label="省電模式">' +
      '<button type="button" data-power="quality">畫質優先</button>' +
      '<button type="button" data-power="balanced">平衡省電</button>' +
      '<button type="button" data-power="extreme">極致省電</button></div>' +
      '<p class="dim" id="sv-power-stats"></p>';
    body.insertBefore(row, body.firstChild);
    row.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest
        ? ev.target.closest("button[data-power]") : null;
      if (btn) setMode(btn.getAttribute("data-power"), true);
    });
    updateSettingsUI();
  }

  function stats() {
    var g = window.__game;
    var now = performance.now();
    while (frameStamps.length && now - frameStamps[0] > 2000)
      frameStamps.shift();
    var fps = frameStamps.length > 1
      ? (frameStamps.length - 1) * 1000 /
        (frameStamps[frameStamps.length - 1] - frameStamps[0])
      : (g && g.fps ? g.fps : 0);
    return {
      mode: mode, label: cfg().label,
      fpsCap: g && g.settings ? g.settings.fpsCap : null,
      measuredFps: Math.round(fps * 10) / 10,
      frameMs: fps ? Math.round(1000 / fps * 10) / 10 : null,
      canvasW: g && g.canvas ? g.canvas.width : null,
      canvasH: g && g.canvas ? g.canvas.height : null,
      cssW: g && g.canvas ? Math.round(g.canvas.getBoundingClientRect().width) : null,
      cssH: g && g.canvas ? Math.round(g.canvas.getBoundingClientRect().height) : null,
      safe: !!window.__svSafe, ultra: !!window.__svUltraSafe,
      software: !!window.__svSoftware,
      rendererInfo: window.__svRendererInfo || null,
      softwareStats: window.__svSoftwareStats || null,
      variant: g && g.renderer ? g.renderer.shaderVariant : null,
      preparingVariant: preparingVariant, variantError: lastVariantError,
      shaderPrograms: (window.__svShaderStats || []).length,
      shaderMaxMs: (window.__svShaderStats || []).reduce(function (a, x) {
        return Math.max(a, x.totalMs || 0); }, 0),
      mobile: !!(window.__svBootCaps && window.__svBootCaps.mobile),
      low: !!(window.__svBootCaps && window.__svBootCaps.low),
      userLifted: userLifted,
      dprCap: window.__svSafe ? 1 :
        (window.__svBootCaps && window.__svBootCaps.low && !userLifted
          ? window.__svBootCaps.dprCap
          : window.__svBootCaps && window.__svBootCaps.mobile ? 1.5 : 2),
      deviceDpr: window.devicePixelRatio || 1,
      renderScale: cfg().scale,
      sceneScale: g && g.renderer ? g.renderer.scale : null,
      quality: g && g.renderer ? g.renderer.quality : null,
      hidden: document.hidden, modal: modalOpen()
    };
  }

  function updateSettingsUI() {
    var row = document.getElementById("sv-power-row");
    if (!row) return;
    Array.prototype.forEach.call(
      row.querySelectorAll("button[data-power]"), function (btn) {
        var on = btn.getAttribute("data-power") === mode;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.disabled = !!preparingVariant || !!window.__svSoftware;
      });
    var el = document.getElementById("sv-power-stats");
    if (el) {
      var s = stats();
      el.textContent = "目前：" + s.label + "・著色器 " + (s.variant || "—") +
        (s.preparingVariant ? "（準備 " + s.preparingVariant + " 中）" : "") +
        "・上限 " + (s.software ? "15 FPS（面板開啟時 8 FPS）"
          : s.fpsCap + " FPS") + "・實測約 " + s.measuredFps +
        " FPS（" + (s.frameMs || "—") + " ms/幀）・畫布 " +
        s.canvasW + "×" + s.canvasH + " 像素";
      if (s.software) {
        el.style.whiteSpace = "pre-line";
        el.textContent += "\n軟件繪圖：" +
          (s.rendererInfo && s.rendererInfo.renderer || "—") +
          "；超低負荷 Canvas 2D，內部解析度 " + s.canvasW + "×" + s.canvasH +
          (s.softwareStats && s.softwareStats.firstFrameAt
            ? "，首幀於開啟後 " + s.softwareStats.firstFrameAt + " ms" : "") +
          (s.softwareStats
            ? "，每幀繪製約 " + s.softwareStats.lastFrameMs + " ms" : "");
      }
      if (s.variantError) el.textContent += "\n畫質準備失敗：" + s.variantError;
      var shaders = window.__svShaderStats || [];
      if (shaders.length) {
        el.style.whiteSpace = "pre-line";
        el.textContent += "\n著色器量度：" + shaders.map(function (x) {
          return x.name + " " + x.totalBytes + " B（頂點 " + x.vertexBytes +
            "／片段 " + x.fragmentBytes + "），提交 " + x.submitMs +
            " ms，等待 " + x.vertexWaitMs + "+" + x.fragmentWaitMs +
            " ms，連結 " + x.linkWaitMs + " ms，總計 " + x.totalMs +
            " ms" + (x.parallel ? "（平行）" : "（分幀）");
        }).join("\n");
      }
    }
  }

  function tick() {
    var g = window.__game;
    if (g && g.player) {
      var p = g.player;
      if (!lastPos || Math.hypot(p.x - lastPos.x, p.z - lastPos.z) > 0.05 ||
          p.dash || p.action) {
        stillSince = performance.now();
        lastPos = { x: p.x, z: p.z };
      }
    }
    apply(false);
    injectSettings();
  }

  ["pointerdown", "touchstart", "keydown", "wheel"].forEach(function (type) {
    document.addEventListener(type, function () {
      lastInputAt = performance.now();
      stillSince = performance.now();
      var g = window.__game;
      if (g && g.settings && !modalOpen() && !document.hidden &&
          document.body.classList.contains("sv-playing"))
        g.settings.fpsCap = cfg().fps;
    }, { passive: true, capture: true });
  });

  document.addEventListener("visibilitychange", function () {
    var g = window.__game;
    if (document.hidden) {
      flushSave();
      if (g && g.settings) g.settings.fpsCap = 1;
    } else {
      /* 恢復：重置幀時鐘，避免時間跳躍（核心 dt 亦有 0.05 秒上限） */
      lastInputAt = performance.now();
      stillSince = performance.now();
      if (g) g.lastFrame = performance.now();
      apply(false);
    }
  });
  window.addEventListener("pagehide", flushSave);
  window.addEventListener("beforeunload", flushSave);
  window.addEventListener("orientationchange", function () {
    setTimeout(function () { apply(true); }, 80);
  });

  window.__svPower = {
    cfg: cfg, setMode: setMode, stats: stats,
    getMode: function () { return mode; },
    apply: function () { apply(true); }
  };
  setInterval(tick, 250);
  tick();
})();
