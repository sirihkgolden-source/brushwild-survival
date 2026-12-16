/* 生存深度模組：食譜標籤、新鮮度、耐久、武器手感與多樣化建築。
   集中平衡表資料驅動；只透過既有遊戲物件運作，不改著色器與存檔結構。
   荒野巨獸、墨窟地牢與首領裝備由 survival-final.js 接續。 */
(function () {
  "use strict";

  var BALANCE = {
    ingredients: {
      meat:       { name: "生肉",     tags: { meat: 1 },                 nutrition: 1 },
      cooked:     { name: "熟肉",     tags: { meat: 1 },                 nutrition: 1 },
      fish:       { name: "鮮魚",     tags: { meat: 0.5, veggie: 0.5 },  nutrition: 0.75 },
      monsterMeat:{ name: "異變獸肉",   tags: { meat: 1, monster: 1 },     nutrition: 1 },
      berry:      { name: "漿果",     tags: { fruit: 1 },                nutrition: 0.5 },
      roasted:    { name: "烤漿果",   tags: { fruit: 1 },                nutrition: 0.5 },
      fruit:      { name: "生命果實", tags: { fruit: 1.5 },              nutrition: 1 },
      mushroom:   { name: "發光蘑菇", tags: { veggie: 1 },               nutrition: 0.5 },
      reed:       { name: "蘆葦",     tags: { filler: 1 },               nutrition: 0.25 }
    },
    /* 依優先級由高至低比對；過多 monster 會先產出高風險料理。 */
    dishes: [
      { id: "monsterDish", name: "異變盛宴", priority: 100, cook: 6,  hunger: 35,  hp: -15, sanity: -20,
        test: function (t) { return t.monster >= 2; } },
      { id: "feast", name: "高能大餐", priority: 90, cook: 14, hunger: 100, hp: 40, sanity: 15,
        test: function (t) { return t.meat >= 1.5 && t.fruit >= 1 && t.monster <= 1; } },
      { id: "meatball", name: "野味肉丸", priority: 80, cook: 8, hunger: 75, hp: 25, sanity: 12,
        test: function (t) { return t.meat >= 1 && t.monster <= 1; } },
      { id: "mushroomSoup", name: "鮮菇湯", priority: 70, cook: 7, hunger: 45, hp: 15, sanity: 25,
        test: function (t) { return t.veggie >= 1.5; } },
      { id: "jam", name: "果醬", priority: 60, cook: 6, hunger: 55, hp: 10, sanity: 10,
        test: function (t) { return t.fruit >= 2; } },
      { id: "stew", name: "基礎雜燴", priority: 10, cook: 5, hunger: 40, hp: 5, sanity: 0,
        test: function () { return true; } }
    ],
    freshnessDecay: { berry: .07, roasted: .04, meat: .11, cooked: .055, monsterMeat: .08, fruit: .045,
      mushroom: .05, fish: .1, meatball: .035, monsterDish: .06, feast: .03, mushroomSoup: .04, jam: .025, stew: .04, jerky: .012 },
    weapons: {
      basic: { name: "基礎近戰", speed: 1,    range: 1,    damage: 1,    knock: 1,   hitstop: .035, maxDurability: 120 },
      heavy: { name: "長柄重武", speed: .68,  range: 1.45, damage: 1.65, knock: 2.6, hitstop: .09,  maxDurability: 160 },
      light: { name: "快攻輕武", speed: 1.45, range: .82,  damage: .72,  knock: .45, hitstop: .018, maxDurability: 90 }
    },
    buildings: {
      dryingRack:  { name: "風乾架",   hp: 80,  status: "idle" },
      charcoalKiln:{ name: "炭窯",     hp: 100, status: "idle" },
      spikeTrap:   { name: "竹刺陷阱", hp: 90,  status: "idle" },
      lighthouse:  { name: "燈塔",     hp: 160, status: "idle" },
      pantry:      { name: "陰涼儲藏窖",   hp: 120, status: "idle" },
      signpost:    { name: "路標",     hp: 60,  status: "idle" }
    },
    recipes: [
      { id: "heavyWeapon", name: "長柄重武", tier: 1, lock: 1, cost: { wood: 5, stone: 3 }, desc: "慢攻、長距離、高傷害與強擊退，耐久 160" },
      { id: "lightWeapon", name: "快攻輕武", tier: 1, lock: 1, cost: { wood: 3, stone: 2 }, desc: "快攻、短距離、低傷害與弱擊退，耐久 90" },
      { id: "dryingRack", name: "風乾架", tier: 1, lock: 1, cost: { wood: 4, reed: 2 }, desc: "投入生肉，20 秒製成耐放肉乾" },
      { id: "charcoalKiln", name: "炭窯", tier: 1, lock: 1, cost: { stone: 6, wood: 2 }, desc: "投入木頭 ×2，25 秒燒成木炭 ×2" },
      { id: "spikeTrap", name: "竹刺陷阱", tier: 1, lock: 1, cost: { wood: 4, stone: 2 }, desc: "敵人踩中受傷減速，冷卻充能，可補充" },
      { id: "pantry", name: "陰涼儲藏窖", tier: 1, lock: 1, cost: { wood: 6, stone: 2, reed: 2 }, desc: "附近食物腐敗速度降至 30%" },
      { id: "signpost", name: "路標", tier: 0, cost: { wood: 2 }, desc: "標記地點，互動切換標籤" },
      { id: "lighthouse", name: "燈塔", tier: 2, lock: 2, cost: { wood: 6, stone: 4, goldOre: 2, gear: 1 }, desc: "大範圍照明，夜晚與冬季提供安全光圈" }
    ]
  };
  window.__svBalance = BALANCE;

  var FOOD_NAMES = { berry: "漿果", roasted: "烤漿果", meat: "生肉", cooked: "熟肉", monsterMeat: "異變獸肉",
    fruit: "生命果實", mushroom: "發光蘑菇", fish: "鮮魚", meatball: "野味肉丸", monsterDish: "異變盛宴",
    feast: "高能大餐", mushroomSoup: "鮮菇湯", jam: "果醬", stew: "基礎雜燴", jerky: "肉乾" };
  var ITEM_NAMES = Object.assign({}, FOOD_NAMES, { wood: "木頭", stone: "石頭", goldOre: "金礦石", gear: "精密機芯",
    reed: "蘆葦", charcoal: "木炭", spoiled: "腐敗物" });
  var DISH_BY_ID = {};
  BALANCE.dishes.forEach(function (d) { DISH_BY_ID[d.id] = d; });

  var markers = document.createElement("div");
  markers.id = "sv-depth-markers";
  markers.style.cssText = "position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden";
  function mountMarkers() {
    if (document.body && !document.getElementById("sv-depth-markers")) document.body.appendChild(markers);
  }
  if (document.body) mountMarkers(); else document.addEventListener("DOMContentLoaded", mountMarkers);

  function defaults(st) {
    ["monsterDish", "feast", "mushroomSoup", "jam", "stew", "jerky", "charcoal", "spoiled"].forEach(function (k) {
      st[k] = st[k] || 0;
    });
    st.freshness = st.freshness || {};
    Object.keys(BALANCE.freshnessDecay).forEach(function (k) {
      if (st.freshness[k] === undefined) st.freshness[k] = 100;
    });
    st.weaponType = BALANCE.weapons[st.weaponType] ? st.weaponType : "basic";
    st.weaponOwned = st.weaponOwned || { basic: true };
    st.weaponOwned.basic = true;
    st.weaponDurability = st.weaponDurability || {};
    Object.keys(BALANCE.weapons).forEach(function (k) {
      if (st.weaponDurability[k] === undefined) st.weaponDurability[k] = BALANCE.weapons[k].maxDurability;
    });
    if (st.goldToolDurability === undefined) st.goldToolDurability = 80;
    if (st.armorMaxDurability === undefined) st.armorMaxDurability = 100;
    (st.buildings || []).forEach(function (b) {
      b.state = b.state || {};
      if (!b.state.status) b.state.status = "idle";
      if (b.type === "spikeTrap" && b.state.charges === undefined) b.state.charges = 3;
      if (b.type === "signpost" && !b.state.label) b.state.label = "基地";
    });
  }

  function tagsOf(slots) {
    var t = { meat: 0, monster: 0, fruit: 0, veggie: 0, filler: 0, nutrition: 0 };
    slots.filter(Boolean).forEach(function (id) {
      var ing = BALANCE.ingredients[id];
      if (!ing) return;
      Object.keys(ing.tags).forEach(function (k) { t[k] += ing.tags[k]; });
      t.nutrition += ing.nutrition;
    });
    return t;
  }
  function dishFor(slots) {
    var t = tagsOf(slots);
    var sorted = BALANCE.dishes.slice().sort(function (a, b) { return b.priority - a.priority; });
    for (var i = 0; i < sorted.length; i++) if (sorted[i].test(t)) return { dish: sorted[i], tags: t };
    return { dish: DISH_BY_ID.stew, tags: t };
  }
  window.__svDishFor = dishFor;

  var patched = false;
  var prevCounts = {};
  var last = performance.now();
  var lastWeaponHit = 0;
  var saveT = 0;

  function patch(g) {
    if (patched || !g || !g.survival) return;
    patched = true;
    var sv = g.survival;
    defaults(sv.state);

    var origRecipes = sv.recipes.bind(sv);
    sv.recipes = function () { return origRecipes().concat(BALANCE.recipes); };

    var origCostText = sv.costText.bind(sv);
    sv.costText = function (r) {
      var st = sv.state;
      return Object.entries(r.cost).map(function (kv) {
        return (ITEM_NAMES[kv[0]] || kv[0]) + " " + (st[kv[0]] || 0) + "／" + kv[1];
      }).join("、") || origCostText(r);
    };

    var origBName = sv.bName.bind(sv);
    sv.bName = function (type) {
      return (BALANCE.buildings[type] && BALANCE.buildings[type].name) || origBName(type);
    };

    var origCraft = sv.craft.bind(sv);
    sv.craft = function (id) {
      var st = sv.state;
      defaults(st);
      if (id === "heavyWeapon" || id === "lightWeapon") {
        var r = BALANCE.recipes.find(function (x) { return x.id === id; });
        if (sv.placing) return sv.deny("正在放置建築，先確認或取消放置，未有扣除材料。");
        if (!sv.nearWorkbench) return sv.deny("「" + r.name + "」尚未解鎖：需靠近荒野製圖台（15 單位內）解鎖。未有扣除材料。");
        var lack = Object.entries(r.cost).filter(function (kv) { return (st[kv[0]] || 0) < kv[1]; });
        if (lack.length) return sv.deny("材料不足，未有扣除任何材料：" + lack.map(function (kv) {
          return ITEM_NAMES[kv[0]] + "還差 " + (kv[1] - (st[kv[0]] || 0)) + "（現有 " + (st[kv[0]] || 0) + "／" + kv[1] + "）";
        }).join("、") + "。");
        Object.entries(r.cost).forEach(function (kv) { st[kv[0]] -= kv[1]; });
        var type = id === "heavyWeapon" ? "heavy" : "light";
        st.weaponOwned[type] = true;
        st.weaponDurability[type] = BALANCE.weapons[type].maxDurability;
        st.weaponType = type;
        sv.say("合成並裝備" + r.name + "（耐久 " + st.weaponDurability[type] + "／" + BALANCE.weapons[type].maxDurability + "）。");
        g.save();
        return true;
      }
      if (BALANCE.buildings[id]) {
        var br = BALANCE.recipes.find(function (x) { return x.id === id; });
        if (sv.placing) return sv.deny("正在放置建築，先確認或取消放置，未有扣除材料。");
        if (br.lock === 1 && !sv.nearWorkbench) return sv.deny("「" + br.name + "」尚未解鎖：需靠近荒野製圖台（15 單位內）解鎖。未有扣除材料。");
        if (br.lock === 2 && !sv.nearAlchemy) return sv.deny("「" + br.name + "」尚未解鎖：需靠近精煉工坊（15 單位內）解鎖。未有扣除材料。");
        var black = Object.entries(br.cost).filter(function (kv) { return (st[kv[0]] || 0) < kv[1]; });
        if (black.length) return sv.deny("材料不足，未有扣除任何材料：" + black.map(function (kv) {
          return ITEM_NAMES[kv[0]] + "還差 " + (kv[1] - (st[kv[0]] || 0)) + "（現有 " + (st[kv[0]] || 0) + "／" + kv[1] + "）";
        }).join("、") + "。");
        Object.entries(br.cost).forEach(function (kv) { st[kv[0]] -= kv[1]; });
        sv.placing = id;
        var dir = [Math.sin(g.player.yaw || 0), Math.cos(g.player.yaw || 0)];
        sv.placePos = { x: g.player.x + dir[0] * 4, z: g.player.z + dir[1] * 4 };
        sv.say("已扣除材料，正在放置" + br.name + "：移動滑鼠或點按地面選位置（距離 3～12 單位），左鍵或「確認放置」建立，右鍵、Esc 或「取消」退回材料。");
        g.save();
        return true;
      }
      return origCraft(id);
    };

    var origConfirm = sv.confirmPlace.bind(sv);
    sv.confirmPlace = function () {
      var type = sv.placing;
      var ok = origConfirm();
      if (ok && BALANCE.buildings[type]) {
        var st = sv.state;
        var b = (st.buildings || []).filter(function (x) { return x.type === type; }).slice(-1)[0];
        if (b) {
          b.hp = BALANCE.buildings[type].hp;
          b.state = Object.assign({}, b.state, { status: "idle" });
          if (type === "spikeTrap") b.state.charges = 3;
          if (type === "signpost") b.state.label = "基地";
          sv.say(BALANCE.buildings[type].name + "已建立（生命 " + b.hp + "，狀態：閒置）。走近按 E 或點按互動。");
          g.save();
        }
      }
      return ok;
    };

    var origEat = sv.eat.bind(sv);
    sv.eat = function (id) {
      var st = sv.state;
      defaults(st);
      if (id === "spoiled") return sv.deny("腐敗物不可食用，可在已採集植物附近作肥料加速重生。未有扣除任何物資。");
      var dish = DISH_BY_ID[id];
      var jerky = id === "jerky";
      if (!dish && !jerky) return origEat(id);
      var name = jerky ? "肉乾" : dish.name;
      if ((st[id] || 0) <= 0) return sv.deny("沒有" + name + "可食，先用陶土燉鍋或風乾架製作。未有扣除任何物資。");
      if (st.hunger >= 100 && g.player.hp >= g.player.maxHp && (!dish || dish.hp >= 0)) {
        return sv.deny("飽食度與生命都已全滿，不用浪費" + name + "。未有扣除任何物資。");
      }
      st[id]--;
      var fresh = st.freshness[id] === undefined ? 100 : st.freshness[id];
      var factor = fresh < 25 ? 0.5 : 1;
      var hunger = Math.round((jerky ? 45 : dish.hunger) * factor);
      var hp = jerky ? 8 : dish.hp;
      var sanity = jerky ? 3 : dish.sanity;
      st.hunger = Math.min(100, st.hunger + hunger);
      st.sanity = Math.max(0, Math.min(100, (st.sanity === undefined ? 100 : st.sanity) + sanity));
      if (hp > 0) g.combat.healHero(Math.round(hp * factor), true);
      else if (hp < 0) g.combat.damage(g.player, Math.abs(hp), null, false, "physical", false, true);
      if (g.fx && g.fx.heal) g.fx.heal(g.player, 0x8fbf5a);
      sv.say("食下" + name + "，飽食度 +" + hunger + "、生命 " + (hp >= 0 ? "+" + Math.round(hp * factor) : hp) +
        "、心神 " + (sanity >= 0 ? "+" : "") + sanity + (factor < 1 ? "（新鮮度偏低，效果減半）" : "") +
        "（現有 " + st[id] + "）。");
      g.save();
      return true;
    };

    sv.potStart = function () {
      var st = sv.state;
      var b = (st.buildings || []).find(function (x) { return x.id === sv.openPot; });
      if (!b) return sv.deny("陶土燉鍋不在附近，先走近按 E 開啟。");
      b.state = b.state || { slots: [null, null, null], cookLeft: 0, ready: false };
      if (b.state.ready) return sv.deny((b.state.dishName || "料理") + "已煮好，先取出。");
      if (b.state.cookLeft > 0) return sv.deny("正在烹煮" + (b.state.dishName || "料理") + "，還剩 " + Math.ceil(b.state.cookLeft) + " 秒。");
      var filled = b.state.slots.filter(Boolean).length;
      if (filled < 3) return sv.deny("食材未滿：還差 " + (3 - filled) + " 個（現有 " + filled + "／3 格），未有扣除任何物資。");
      var result = dishFor(b.state.slots);
      b.state.dish = result.dish.id;
      b.state.dishName = result.dish.name;
      b.state.cookLeft = result.dish.cook;
      b.state.status = "working";
      sv.say("食材標籤：肉 " + result.tags.meat + "、異變獸 " + result.tags.monster + "、水果 " + result.tags.fruit +
        "、蔬菜 " + result.tags.veggie + "、填充 " + result.tags.filler + "。開始烹煮" + result.dish.name +
        "，" + result.dish.cook + " 秒後完成（飽食 +" + result.dish.hunger + "、生命 " +
        (result.dish.hp >= 0 ? "+" : "") + result.dish.hp + "、心神 " +
        (result.dish.sanity >= 0 ? "+" : "") + result.dish.sanity + "）。");
      g.save();
      return true;
    };
    sv.potTake = function () {
      var st = sv.state;
      var b = (st.buildings || []).find(function (x) { return x.id === sv.openPot; });
      if (!b || !b.state || !b.state.ready) return sv.deny("料理尚未煮好。");
      var dish = DISH_BY_ID[b.state.dish] || DISH_BY_ID.meatball;
      b.state.ready = false;
      b.state.slots = [null, null, null];
      b.state.status = "idle";
      st[dish.id] = (st[dish.id] || 0) + 1;
      st.freshness[dish.id] = 100;
      sv.say("取出" + dish.name + " ×1（現有 " + st[dish.id] + "），食用飽食 +" + dish.hunger +
        "、生命 " + (dish.hp >= 0 ? "+" : "") + dish.hp + "、心神 " +
        (dish.sanity >= 0 ? "+" : "") + dish.sanity + "。");
      g.save();
      return true;
    };

    var origInteract = sv.interactBuilding.bind(sv);
    sv.interactBuilding = function () {
      var b = sv.nearBuilding;
      if (!b || !BALANCE.buildings[b.type]) return origInteract();
      var st = sv.state;
      defaults(st);
      b.state = b.state || {};
      var maxHp = BALANCE.buildings[b.type].hp;
      if (b.hp < maxHp * 0.5 && b.state.status !== "ready" && !(b.state.left > 0)) {
        if ((st.wood || 0) < 1 || (st.stone || 0) < 1) {
          return sv.deny(sv.bName(b.type) + "需要修復（生命 " + Math.ceil(b.hp) + "／" + maxHp +
            "）：需要木頭 ×1、石頭 ×1（現有木頭 " + (st.wood || 0) + "、石頭 " + (st.stone || 0) + "），未有扣除材料。");
        }
        st.wood--; st.stone--;
        b.hp = Math.min(maxHp, b.hp + 50);
        b.state.status = "idle";
        sv.say("修復" + sv.bName(b.type) + "：木頭 -1、石頭 -1，生命回復至 " + Math.ceil(b.hp) + "／" + maxHp + "。");
        g.save();
        return true;
      }
      if (b.type === "dryingRack" || b.type === "charcoalKiln") {
        var isRack = b.type === "dryingRack";
        if (b.state.ready) {
          var out = isRack ? "jerky" : "charcoal";
          var amount = isRack ? 1 : 2;
          st[out] = (st[out] || 0) + amount;
          if (isRack) st.freshness.jerky = 100;
          b.state.ready = false; b.state.status = "idle"; b.state.left = 0;
          sv.say("領取" + ITEM_NAMES[out] + " ×" + amount + "（現有 " + st[out] + "）。" +
            (isRack ? "肉乾食用飽食 +45，而且很耐放。" : "木炭可在營火旁添火延長 60 秒。"));
          g.save();
          return true;
        }
        if (b.state.left > 0) return sv.deny(sv.bName(b.type) + "運作中，還剩 " + Math.ceil(b.state.left) + " 秒，未有扣除材料。");
        if (isRack) {
          if ((st.meat || 0) < 1) return sv.deny("風乾架需要生肉 ×1（現有 " + (st.meat || 0) + "），先打獵野生小獸。未有扣除材料。");
          st.meat--; b.state.left = 20; b.state.status = "working";
          sv.say("風乾架開始風乾生肉，20 秒後可領取肉乾（生肉現有 " + st.meat + "）。");
        } else {
          if ((st.wood || 0) < 2) return sv.deny("炭窯需要木頭 ×2（現有 " + (st.wood || 0) + "），先採集樹木。未有扣除材料。");
          st.wood -= 2; b.state.left = 25; b.state.status = "working";
          sv.say("炭窯開始燒炭，25 秒後可領取木炭 ×2（木頭現有 " + st.wood + "）。");
        }
        g.save();
        return true;
      }
      if (b.type === "spikeTrap") {
        if ((b.state.charges || 0) < 3) {
          if ((st.wood || 0) < 1) return sv.deny("竹刺陷阱充能不足（" + (b.state.charges || 0) + "／3）：補充需要木頭 ×1（現有 " + (st.wood || 0) + "），未有扣除材料。");
          st.wood--;
          b.state.charges = Math.min(3, (b.state.charges || 0) + 2);
          b.state.status = "idle";
          sv.say("補充竹刺陷阱：木頭 -1，充能 " + b.state.charges + "／3。");
        } else {
          sv.say("竹刺陷阱待命：充能 3／3，敵人踩中會受傷並減速，觸發後冷卻 4 秒。");
        }
        g.save();
        return true;
      }
      if (b.type === "lighthouse") {
        sv.say("燈塔運作中：大範圍照明，夜晚靠近可穩定心神，冬季靠近可回溫（生命 " + Math.ceil(b.hp) + "／" + maxHp + "）。");
        return true;
      }
      if (b.type === "pantry") {
        sv.say("陰涼儲藏窖運作中：附近食物腐敗速度降至 30%（生命 " + Math.ceil(b.hp) + "／" + maxHp + "）。");
        return true;
      }
      if (b.type === "signpost") {
        var labels = ["基地", "營火", "製圖台", "危險", "回家"];
        var idx = labels.indexOf(b.state.label || "基地");
        b.state.label = labels[(idx + 1) % labels.length];
        sv.say("路標已改為「" + b.state.label + "」（座標 " + Math.round(b.x) + "，" + Math.round(b.z) + "）。");
        g.save();
        return true;
      }
      return origInteract();
    };

    var origChestMove = sv.chestMove.bind(sv);
    sv.chestMove = function (id, dir) {
      var st = sv.state;
      var chest = (st.chests || [])[sv.openChest];
      var beforeBag = st[id] || 0;
      var beforeChest = chest && chest.items ? (chest.items[id] || 0) : 0;
      var ok = origChestMove(id, dir);
      if (ok && chest && BALANCE.freshnessDecay[id] !== undefined) {
        chest.freshness = chest.freshness || {};
        if (chest.freshness[id] === undefined) chest.freshness[id] = 100;
        if (dir > 0 && beforeChest >= 0) {
          chest.freshness[id] = beforeChest > 0
            ? (chest.freshness[id] * beforeChest + (st.freshness[id] || 100)) / (beforeChest + 1)
            : (st.freshness[id] || 100);
        } else if (dir < 0) {
          st.freshness[id] = beforeBag > 0
            ? ((st.freshness[id] || 100) * beforeBag + chest.freshness[id]) / (beforeBag + 1)
            : chest.freshness[id];
        }
        g.save();
      }
      return ok;
    };

    var origGather = sv.gather.bind(sv);
    sv.gather = function () {
      var st = sv.state;
      defaults(st);
      if (st.goldTool > 0 && st.goldToolDurability <= 0) {
        sv.say("金工具已損壞，採集產量回復正常；可在生存面板用金礦石修復。");
      }
      var ok = origGather();
      if (ok && sv.nearNode && sv.nearNode.kind === "wood") {
        var type = st.weaponType;
        st.weaponDurability[type] = Math.max(0, (st.weaponDurability[type] || 0) - 0.25);
      }
      return ok;
    };

    if (g.skills && g.skills.cast) {
      var origCast = g.skills.cast.bind(g.skills);
      g.skills.cast = function (skill, target, quiet) {
        var st = sv.state;
        defaults(st);
        if (!skill || !skill.def || skill.def.category !== "basic") return origCast(skill, target, quiet);
        var w = BALANCE.weapons[st.weaponType];
        var broken = (st.weaponDurability[st.weaponType] || 0) <= 0;
        var params = Object.assign({}, skill.params);
        if (params.coef !== undefined) params.coef *= w.damage * (broken ? 0.45 : 1);
        if (params.castTime !== undefined) params.castTime /= w.speed;
        if (params.reach !== undefined) params.reach *= w.range;
        if (params.knock !== undefined) params.knock *= w.knock;
        var def = Object.assign({}, skill.def);
        if (def.range) def.range *= w.range;
        var wrapped = Object.assign({}, skill, { params: params, def: def });
        var ok = origCast(wrapped, target, quiet);
        if (ok && broken) sv.say(w.name + "已損壞，傷害大幅下降；請在生存面板修復。");
        return ok;
      };
    }

    if (g.combat && g.combat.damage) {
      var origDamage = g.combat.damage.bind(g.combat);
      g.combat.damage = function (target, amount, source, crit, element, blocked, dot) {
        var result = origDamage(target, amount, source, crit, element, blocked, dot);
        var st = sv.state;
        if (!dot && source === g.player && target && target.kind === "monster" && amount > 0) {
          var now = performance.now();
          if (now - lastWeaponHit > 220) {
            lastWeaponHit = now;
            defaults(st);
            var type = st.weaponType;
            var w = BALANCE.weapons[type];
            st.weaponDurability[type] = Math.max(0, (st.weaponDurability[type] || 0) - 1);
            if (target.ai) {
              var dx = target.x - g.player.x, dz = target.z - g.player.z, d = Math.hypot(dx, dz) || 1;
              target.ai.pushX = (target.ai.pushX || 0) + dx / d * w.knock * 1.4;
              target.ai.pushZ = (target.ai.pushZ || 0) + dz / d * w.knock * 1.4;
            }
            if (g.hold) g.hold(w.hitstop);
            if (st.weaponDurability[type] <= 0) sv.say(w.name + "耐久耗盡，已損壞；請在生存面板修復。");
          }
        }
        return result;
      };
    }
  }

  function repair(kind) {
    var g = window.__game;
    if (!g) return;
    var sv = g.survival, st = sv.state;
    defaults(st);
    if (kind === "weapon") {
      var type = st.weaponType, w = BALANCE.weapons[type];
      if ((st.weaponDurability[type] || 0) >= w.maxDurability) return sv.deny(w.name + "耐久已滿，不用修復。未有扣除材料。");
      if ((st.wood || 0) < 2 || (st.stone || 0) < 1) return sv.deny("修復" + w.name + "需要木頭 ×2、石頭 ×1（現有木頭 " + (st.wood || 0) + "、石頭 " + (st.stone || 0) + "），未有扣除材料。");
      st.wood -= 2; st.stone -= 1;
      st.weaponDurability[type] = w.maxDurability;
      sv.say("修復" + w.name + "完成：耐久 " + w.maxDurability + "／" + w.maxDurability + "。");
    } else if (kind === "armor") {
      if (!st.armorOn && (st.armorDur || 0) <= 0) return sv.deny("尚未裝備木片護甲，先合成並裝備後才可修復。未有扣除材料。");
      if ((st.armorDur || 0) >= 100) return sv.deny("木片護甲耐久已滿，不用修復。未有扣除材料。");
      if ((st.wood || 0) < 2) return sv.deny("修復木片護甲需要木頭 ×2（現有 " + (st.wood || 0) + "），未有扣除材料。");
      st.wood -= 2;
      st.armorDur = 100;
      sv.say("修復木片護甲完成：耐久 100／100。");
    } else if (kind === "goldTool") {
      if ((st.goldTool || 0) <= 0) return sv.deny("尚未合成金工具，未有扣除材料。");
      if ((st.goldToolDurability || 0) >= 80) return sv.deny("金工具耐久已滿，不用修復。未有扣除材料。");
      if ((st.goldOre || 0) < 1) return sv.deny("修復金工具需要金礦石 ×1（現有 " + (st.goldOre || 0) + "），未有扣除材料。");
      st.goldOre -= 1;
      st.goldToolDurability = 80;
      sv.say("修復金工具完成：耐久 80／80，採集金礦脈產量加倍。");
    }
    g.save();
  }

  function useFertilizer() {
    var g = window.__game;
    if (!g) return;
    var sv = g.survival, st = sv.state;
    defaults(st);
    if ((st.spoiled || 0) <= 0) return sv.deny("沒有腐敗物可作肥料。未有扣除任何物資。");
    var played = g.player.char.played || 0;
    var changed = 0;
    Object.keys(st.harvested || {}).forEach(function (k) {
      if (st.harvested[k] > played) { st.harvested[k] = Math.max(played, st.harvested[k] - 360); changed++; }
    });
    Object.keys(st.nodeCd || {}).forEach(function (k) {
      if (st.nodeCd[k] > played) { st.nodeCd[k] = Math.max(played, st.nodeCd[k] - 360); changed++; }
    });
    if (!changed && !(sv.nearNode && sv.nearNode.kind === "berry")) {
      return sv.deny("附近沒有已採集植物可施肥，先採集漿果叢或樹木。未有扣除腐敗物。");
    }
    st.spoiled--;
    sv.say("使用腐敗物作肥料：附近植物與漿果重生提前 360 秒（腐敗物現有 " + st.spoiled + "）。");
    g.save();
  }

  function useCharcoal() {
    var g = window.__game;
    if (!g) return;
    var sv = g.survival, st = sv.state;
    defaults(st);
    sv.scan();
    if (!sv.nearFire) return sv.deny("要在營火旁才可添木炭，先走近營火。未有扣除任何物資。");
    if ((st.charcoal || 0) <= 0) return sv.deny("沒有木炭，先用炭窯燒製。未有扣除任何物資。");
    var fire = (st.campfires || []).find(function (f) { return f.x === sv.nearFire.x && f.z === sv.nearFire.z; });
    if (!fire) return sv.deny("附近沒有營火，先走近營火再添木炭。");
    st.charcoal--;
    fire.left = Math.min(360, fire.left + 60);
    sv.say("添了一塊木炭，營火還可燃燒 " + Math.ceil(fire.left) + " 秒（木炭現有 " + st.charcoal + "）。");
    g.save();
  }

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.dataset || !t.dataset.depth) return;
    var g = window.__game;
    if (!g) return;
    var sv = g.survival, st = sv.state;
    defaults(st);
    var action = t.dataset.depth;
    if (action.indexOf("eat:") === 0) sv.eat(action.slice(4));
    else if (action.indexOf("weapon:") === 0) {
      var type = action.slice(7);
      if (!st.weaponOwned[type]) sv.deny("尚未合成" + BALANCE.weapons[type].name + "，先在合成清單製作。未有扣除材料。");
      else {
        st.weaponType = type;
        var w = BALANCE.weapons[type];
        sv.say("已切換" + w.name + "：攻速 ×" + w.speed + "、距離 ×" + w.range + "、傷害 ×" + w.damage +
          "、擊退 ×" + w.knock + "，耐久 " + Math.ceil(st.weaponDurability[type]) + "／" + w.maxDurability + "。");
        g.save();
      }
    }
    else if (action === "repairWeapon") repair("weapon");
    else if (action === "repairArmor") repair("armor");
    else if (action === "repairGoldTool") repair("goldTool");
    else if (action === "fertilizer") useFertilizer();
    else if (action === "charcoal") useCharcoal();
  });

  function statusText(b) {
    var s = b.state || {};
    if (s.ready) return "待收成";
    if (s.left > 0) return "運作中 " + Math.ceil(s.left) + " 秒";
    if (s.cooldown > 0) return "冷卻中 " + Math.ceil(s.cooldown) + " 秒";
    if (s.status === "repair" || b.hp < (BALANCE.buildings[b.type] ? BALANCE.buildings[b.type].hp : 100) * 0.35) return "需修復";
    return "閒置";
  }

  var lastInject = 0;
  function injectPanel(g) {
    var now = performance.now();
    if (now - lastInject < 400) return;
    var panel = document.getElementById("survival");
    if (!panel || getComputedStyle(panel).display === "none") return;
    lastInject = now;
    var sv = g.survival, st = sv.state;
    defaults(st);
    var old = document.getElementById("sv-depth");
    var w = BALANCE.weapons[st.weaponType];
    var freshRows = Object.keys(BALANCE.freshnessDecay).filter(function (k) { return (st[k] || 0) > 0; }).map(function (k) {
      return FOOD_NAMES[k] + " " + Math.ceil(st.freshness[k]) + "%";
    }).join("、") || "暫無可腐敗食物";
    var dishButtons = ["feast", "meatball", "mushroomSoup", "jam", "stew", "monsterDish", "jerky"].map(function (id) {
      return '<button type="button" class="sv-btn" data-depth="eat:' + id + '">' + FOOD_NAMES[id] + " ×" + (st[id] || 0) + "</button>";
    }).join("");
    var weaponButtons = Object.keys(BALANCE.weapons).map(function (type) {
      var ww = BALANCE.weapons[type];
      return '<button type="button" class="sv-btn' + (st.weaponType === type ? " ready" : "") + '" data-depth="weapon:' + type + '">' +
        ww.name + (st.weaponOwned[type] ? " " + Math.ceil(st.weaponDurability[type]) + "／" + ww.maxDurability : "（未合成）") + "</button>";
    }).join("");
    var pot = (st.buildings || []).find(function (b) { return b.id === sv.openPot; });
    var potPreview = "";
    if (pot && pot.state && pot.state.slots) {
      var result = dishFor(pot.state.slots);
      potPreview = '<p class="sv-depth-note">陶土燉鍋預覽：' + (pot.state.slots.filter(Boolean).length === 3
        ? result.dish.name + "（" + result.dish.cook + " 秒，飽食 +" + result.dish.hunger + "、生命 " +
          (result.dish.hp >= 0 ? "+" : "") + result.dish.hp + "、心神 " + (result.dish.sanity >= 0 ? "+" : "") + result.dish.sanity + "）"
        : "放入 3 個食材後依標籤優先級決定料理") + "</p>";
    }
    var buildingRows = (st.buildings || []).filter(function (b) { return BALANCE.buildings[b.type]; }).map(function (b) {
      return sv.bName(b.type) + "：" + statusText(b) + "（生命 " + Math.ceil(b.hp) + "）";
    }).join("、") || "尚未建立加工／防禦／基地建築";
    var html =
      '<div class="sv-head"><strong>料理・新鮮度・耐久</strong><span class="dim">腐敗物 ' + (st.spoiled || 0) +
      "・木炭 " + (st.charcoal || 0) + "</span></div>" +
      potPreview +
      '<p class="sv-depth-note">新鮮度：' + freshRows + "。木箱與陰涼儲藏窖附近腐敗速度降至 30%。</p>" +
      '<div class="sv-actions sv-depth-actions">' + dishButtons + "</div>" +
      '<p class="sv-depth-note">目前武器：' + w.name + "（攻速 ×" + w.speed + "、距離 ×" + w.range +
      "、傷害 ×" + w.damage + "、擊退 ×" + w.knock + "，耐久 " + Math.ceil(st.weaponDurability[st.weaponType]) +
      "／" + w.maxDurability + "）；木片護甲耐久 " + Math.ceil(st.armorDur || 0) + "／100；金工具耐久 " +
      Math.ceil(st.goldToolDurability || 0) + "／80。</p>" +
      '<div class="sv-actions sv-depth-actions">' + weaponButtons +
      '<button type="button" class="sv-btn" data-depth="repairWeapon">修復武器</button>' +
      '<button type="button" class="sv-btn" data-depth="repairArmor">修復木片護甲</button>' +
      '<button type="button" class="sv-btn" data-depth="repairGoldTool">修復金工具</button>' +
      '<button type="button" class="sv-btn" data-depth="fertilizer">腐敗物施肥</button>' +
      '<button type="button" class="sv-btn" data-depth="charcoal">營火添木炭</button></div>' +
      '<p class="sv-depth-note">建築狀態：' + buildingRows + "。</p>";
    if (!old) {
      old = document.createElement("section");
      old.id = "sv-depth";
      old.className = "sv-depth";
    }
    if (old.parentNode !== panel) panel.appendChild(old);
    if (old._html !== html) { old.innerHTML = html; old._html = html; }
  }

  function tick() {
    var now = performance.now();
    var dt = Math.min(0.5, (now - last) / 1000);
    last = now;
    var g = window.__game;
    if (!g || !g.survival || !g.player) return;
    patch(g);
    if (!g.started || g.paused || g.player.dead) return;
    var sv = g.survival, st = sv.state, p = g.player;
    defaults(st);
    if (document.body.classList.contains("sv-drawer-open") || document.body.classList.contains("sv-board-open")) {
      injectPanel(g);
      return;
    }

    /* 新鮮度：數量增加時以新鮮食材加權；背包、木箱、陰涼儲藏窖分別計算。 */
    var nearPantry = (st.buildings || []).some(function (b) {
      return b.type === "pantry" && Math.hypot(b.x - p.x, b.z - p.z) < 12;
    });
    Object.keys(BALANCE.freshnessDecay).forEach(function (id) {
      var count = st[id] || 0;
      var prev = prevCounts[id] || 0;
      if (count > prev && prev > 0) {
        st.freshness[id] = ((st.freshness[id] || 100) * prev + 100 * (count - prev)) / count;
      } else if (count > 0 && prev === 0 && st.freshness[id] <= 0) {
        st.freshness[id] = 100;
      }
      prevCounts[id] = count;
      if (count <= 0) return;
      var stored = (st.chests || []).reduce(function (a, c) { return a + ((c.items && c.items[id]) || 0); }, 0);
      var chestFactor = stored > 0 ? 1 - 0.7 * (stored / (count + stored)) : 1;
      var factor = nearPantry ? 0.3 : chestFactor;
      st.freshness[id] -= BALANCE.freshnessDecay[id] * factor * dt;
      if (st.freshness[id] <= 0) {
        st[id]--;
        st.spoiled = (st.spoiled || 0) + 1;
        st.freshness[id] = st[id] > 0 ? 35 : 100;
        prevCounts[id] = st[id];
        sv.say(FOOD_NAMES[id] + "已腐敗，轉成腐敗物 ×1（現有 " + st.spoiled + "），可作肥料加速植物重生。");
        g.save();
      }
    });
    (st.chests || []).forEach(function (chest) {
      chest.freshness = chest.freshness || {};
      var chestNearPantry = (st.buildings || []).some(function (b) {
        return b.type === "pantry" && Math.hypot(b.x - chest.x, b.z - chest.z) < 12;
      });
      Object.keys(BALANCE.freshnessDecay).forEach(function (id) {
        if (!chest.items || (chest.items[id] || 0) <= 0) return;
        if (chest.freshness[id] === undefined) chest.freshness[id] = 100;
        chest.freshness[id] -= BALANCE.freshnessDecay[id] * 0.3 * (chestNearPantry ? 0.3 : 1) * dt;
        if (chest.freshness[id] <= 0) {
          chest.items[id]--;
          st.spoiled = (st.spoiled || 0) + 1;
          chest.freshness[id] = chest.items[id] > 0 ? 35 : 100;
          sv.say("木箱內的" + FOOD_NAMES[id] + "已腐敗，轉成腐敗物 ×1。");
          g.save();
        }
      });
    });

    /* 金工具耐久：採金礦時由擴充模組增加產量，這裏同步扣耐久。 */
    if (st.goldTool > 0 && st.goldToolDurability <= 0) {
      /* 保留數量但視為損壞；修復後回復加倍產量。 */
    }

    /* 建築狀態、加工、陷阱與燈塔。 */
    (st.buildings || []).forEach(function (b) {
      b.state = b.state || {};
      var maxHp = BALANCE.buildings[b.type] ? BALANCE.buildings[b.type].hp : 100;
      if (b.type === "pot" && b.state.ready) b.state.status = "ready";
      else if (b.type === "pot" && b.state.cookLeft > 0) b.state.status = "working";
      else if (b.hp < maxHp * 0.35) b.state.status = "repair";
      else if (!b.state.left && !b.state.ready && !b.state.cooldown) b.state.status = "idle";

      if ((b.type === "dryingRack" || b.type === "charcoalKiln") && b.state.left > 0) {
        b.state.left -= dt;
        b.state.status = "working";
        if (b.state.left <= 0) {
          b.state.left = 0;
          b.state.ready = true;
          b.state.status = "ready";
          sv.say(sv.bName(b.type) + "已完成，走近互動領取" + (b.type === "dryingRack" ? "肉乾" : "木炭 ×2") + "。");
          g.save();
        }
      }
      if (b.type === "spikeTrap") {
        b.state.cooldown = Math.max(0, (b.state.cooldown || 0) - dt);
        if (b.state.cooldown <= 0 && (b.state.charges || 0) > 0) {
          var target = (g.monsters || []).find(function (m) {
            return !m.dead && !m.gone && Math.hypot(m.x - b.x, m.z - b.z) < 1.7;
          });
          if (target) {
            b.state.charges--;
            b.state.cooldown = 4;
            b.state.status = "working";
            target.svSlowUntil = (g.time || 0) + 3;
            if (target.ai) {
              var dx = target.x - b.x, dz = target.z - b.z, d = Math.hypot(dx, dz) || 1;
              target.ai.pushX = (target.ai.pushX || 0) + dx / d * 5;
              target.ai.pushZ = (target.ai.pushZ || 0) + dz / d * 5;
            }
            g.combat.damage(target, Math.max(8, Math.round((p.level || 1) * 6)), p, false, "physical", false, true);
            if (g.fx) g.fx.sparkle(b.x, g.world.surface(b.x, b.z) + 0.7, b.z, 0xd64634, 10);
            sv.say("竹刺陷阱觸發！" + (target.name || "敵人") + "受傷並減速，陷阱充能剩 " + b.state.charges + "／3，冷卻 4 秒。");
            g.save();
          }
        }
      }
      if (b.type === "lighthouse" && g.world === g.overworld && Math.hypot(b.x - p.x, b.z - p.z) < 46 && g.fx) {
        g.fx.light(b.x, g.world.surface(b.x, b.z) + 3.2, b.z, 18, 0.32);
        g.fx.spawn("ring", b.x, g.world.surface(b.x, b.z) + 0.08, b.z,
          { size: 3.2, life: 0.35, color: 0xf4be3e, ground: true, alpha: 0.8 });
      }
      if (BALANCE.buildings[b.type] && g.world === g.overworld && Math.hypot(b.x - p.x, b.z - p.z) < 46 && g.fx) {
        var colors = { dryingRack: 0x8fbf5a, charcoalKiln: 0x4a2e18, spikeTrap: 0xd64634,
          lighthouse: 0xf4be3e, pantry: 0x4f86b4, signpost: 0x623c1e };
        g.fx.spawn("ring", b.x, g.world.surface(b.x, b.z) + 0.07, b.z,
          { size: b.type === "lighthouse" ? 2.2 : 1.15, life: 0.35, color: colors[b.type], ground: true, alpha: 0.9 });
      }
    });

    /* 陷阱減速以位置回拉模擬，不改敵人 AI。 */
    (g.monsters || []).forEach(function (m) {
      if (m.svSlowUntil && g.time < m.svSlowUntil && m._svPrevX !== undefined) {
        m.x = m._svPrevX + (m.x - m._svPrevX) * 0.45;
        m.z = m._svPrevZ + (m.z - m._svPrevZ) * 0.45;
      }
      m._svPrevX = m.x; m._svPrevZ = m.z;
    });

    /* 新建築標記與狀態。 */
    if (g.camera && g.world && g.world === g.overworld) {
      var depthHtml = (st.buildings || []).filter(function (b) {
        return BALANCE.buildings[b.type] && Math.hypot(b.x - p.x, b.z - p.z) < 65;
      }).map(function (b) {
        var y = g.world.surface(b.x, b.z) + 1.25;
        var pr = g.camera.project(b.x, y, b.z);
        if (!pr || pr.x < 0.02 || pr.x > 0.98 || pr.y < 0.04 || pr.y > 0.96) return "";
        var label = b.type === "signpost" ? "路標・" + (b.state.label || "基地") :
          sv.bName(b.type) + "・" + statusText(b);
        return '<div class="sv-marker" style="left:' + (pr.x * innerWidth).toFixed(0) + "px;top:" +
          (pr.y * innerHeight).toFixed(0) + 'px">' + label + "</div>";
      }).join("");
      if (markers._html !== depthHtml) { markers.innerHTML = depthHtml; markers._html = depthHtml; }
    } else if (markers.innerHTML) {
      markers.innerHTML = ""; markers._html = "";
    }

    injectPanel(g);
    saveT -= dt;
    if (saveT <= 0) { saveT = 20; g.save(); }
  }
  setInterval(tick, 200);
})();
