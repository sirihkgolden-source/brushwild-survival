/* 手機直屏生存 UI：緊湊狀態列、背包／合成抽屜、採集／互動快捷。
   只處理面板開關與顯示同步，不改遊戲數值、存檔與著色器。 */
(function () {
  "use strict";
  var PHASE = [[5, "黎明"], [8, "上午"], [12, "正午"], [17, "下午"], [20, "黃昏"], [24, "夜晚"]];
  var KIND = { wood: "樹木", stone: "岩石", berry: "漿果叢" };

  function el(tag, id, cls, html) {
    var n = document.createElement(tag);
    if (id) n.id = id;
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }

  var status = el("section", "sv-statusline", "plate",
    '<div class="sv-sl-main">' +
      '<div class="sv-sl-place" id="sv-sl-place">荒野</div>' +
      '<div class="sv-sl-bars">' +
        '<div class="sv-sl-meter"><span>生命</span><div class="sv-sl-bar hp"><i id="sv-bar-hp"></i></div><b id="sv-num-hp">–</b></div>' +
        '<div class="sv-sl-meter"><span id="sv-res-name">氣息</span><div class="sv-sl-bar res"><i id="sv-bar-res"></i></div><b id="sv-num-res">–</b></div>' +
        '<div class="sv-sl-meter"><span>飽食</span><div class="sv-sl-bar food"><i id="sv-bar-food"></i></div><b id="sv-num-food">–</b></div>' +
        '<div class="sv-sl-meter"><span>心神</span><div class="sv-sl-bar sanity"><i id="sv-bar-sanity"></i></div><b id="sv-num-sanity">–</b></div>' +
        '<div class="sv-sl-meter" id="sv-meter-temp"><span id="sv-temp-name">體溫</span><div class="sv-sl-bar temp"><i id="sv-bar-temp"></i></div><b id="sv-num-temp">–</b></div>' +
      '</div>' +
    '</div>' +
    '<button type="button" id="sv-quick" aria-label="採集或互動">採集／互動</button>' +
    '<button type="button" id="sv-eat" aria-label="快捷進食">進食<b id="sv-eat-count">0</b></button>');
  status.setAttribute("aria-label", "狀態");

  var toggles = el("div", "sv-toggles", null,
    '<button type="button" id="sv-open-bag" aria-label="開啟或關閉生存背包">生存\n背包</button>' +
    '<button type="button" id="sv-open-craft" aria-label="開啟或關閉生存合成">生存\n合成</button>');

  var closeBtn = el("button", "sv-close", null, "關閉 ✕");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "關閉生存面板");

  var mask = el("div", "sv-mask", null, "");
  mask.setAttribute("aria-hidden", "true");
  var toast = el("div", "sv-toast", null, "");
  toast.setAttribute("role", "status");
  var hotitems = el("div", "sv-hotitems", null, "");
  hotitems.setAttribute("aria-label", "快捷物品欄");
  var warn = el("div", "sv-warnbar", null, "");
  warn.setAttribute("role", "alert");
  var fade = el("div", "sv-restfade", null, "");
  fade.setAttribute("aria-hidden", "true");

  /* 自由放置工具列：建築名／距離／可否放置原因 + 旋轉／取消／確認 */
  var placebar = el("div", "sv-placebar", "plate",
    '<div id="sv-place-info" role="status" aria-live="polite">' +
      '<strong id="sv-place-name">放置建築</strong>' +
      '<span id="sv-place-reason">點按或拖動地面選位置</span>' +
    '</div>' +
    '<button type="button" id="sv-place-rotate" aria-label="旋轉建築方向">旋轉</button>' +
    '<button type="button" id="sv-place-cancel" aria-label="取消放置並退回材料">取消</button>' +
    '<button type="button" id="sv-place-confirm" aria-label="確認放置建築">確認放置</button>');
  placebar.setAttribute("role", "toolbar");
  placebar.setAttribute("aria-label", "建築放置");

  function mount() {
    if (!document.body || document.getElementById("sv-statusline")) return;
    document.body.appendChild(mask);
    document.body.appendChild(status);
    document.body.appendChild(hotitems);
    document.body.appendChild(toast);
    document.body.appendChild(toggles);
    document.body.appendChild(closeBtn);
    document.body.appendChild(warn);
    document.body.appendChild(fade);
    document.body.appendChild(placebar);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  var drawer = null; // "bag" | "craft" | null
  function setDrawer(next) {
    drawer = next;
    document.body.classList.toggle("sv-drawer-bag", drawer === "bag");
    document.body.classList.toggle("sv-drawer-craft", drawer === "craft");
    document.body.classList.toggle("sv-drawer-open", !!drawer);
    var bag = document.getElementById("sv-open-bag");
    var craft = document.getElementById("sv-open-craft");
    if (bag) { bag.classList.toggle("on", drawer === "bag"); bag.setAttribute("aria-expanded", drawer === "bag" ? "true" : "false"); }
    if (craft) { craft.classList.toggle("on", drawer === "craft"); craft.setAttribute("aria-expanded", drawer === "craft" ? "true" : "false"); }
    if (drawer) {
      var panel = document.getElementById("survival");
      if (panel) panel.scrollTop = 0;
    }
  }

  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.id === "sv-mask") { setDrawer(null); return; }
    var t = ev.target && ev.target.closest ? ev.target.closest("button") : ev.target;
    if (!t || (!t.id && !(t.dataset && t.dataset.hot))) return;
    if (t.id === "sv-open-bag") setDrawer(drawer === "bag" ? null : "bag");
    else if (t.id === "sv-open-craft") setDrawer(drawer === "craft" ? null : "craft");
    else if (t.id === "sv-close" || t.id === "sv-mask") setDrawer(null);
    else if (t.id === "sv-eat") quickEat();
    else if (t.id === "sv-hot-craft") setDrawer(drawer === "craft" ? null : "craft");
    else if (t.dataset && t.dataset.hot) hotUse(t.dataset.hot);
    else if (t.id === "sv-place-rotate") rotatePlace();
    else if (t.id === "sv-place-cancel") cancelPlaceNow();
    else if (t.id === "sv-place-confirm") confirmPlaceNow();
    else if (t.id === "sv-quick") {
      var g = window.__game;
      if (!g || !g.survival) return;
      var sv = g.survival;
      if (window.__svNearExt && window.__svExtInteract && window.__svExtInteract()) return;
      if (sv.nearBuilding && !sv.placing) sv.interactBuilding();
      else sv.gather();
    }
  });

  var FOOD_ORDER = [["feast", "高能大餐", 100], ["meatball", "野味肉丸", 75], ["cooked", "烤肉", 50], ["jerky", "肉乾", 45], ["jam", "果醬", 55], ["mushroomSoup", "鮮菇湯", 45], ["stew", "基礎雜燴", 40], ["roasted", "烤漿果", 35], ["fruit", "生命果實", 10], ["berry", "漿果", 20], ["mushroom", "發光蘑菇", 10], ["fish", "鮮魚", 25], ["monsterDish", "異變盛宴", 35]];
  function foodTotal(st) {
    return FOOD_ORDER.reduce(function (a, f) { return a + (st[f[0]] || 0); }, 0);
  }
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }
  window.__svToast = showToast;
  var lastPanelMsg = "";
  function pollPanelMsg() {
    if (!drawer) return;
    var msgEl = document.querySelector("#survival .sv-msg");
    if (!msgEl) return;
    var text = msgEl.textContent.trim();
    if (text && text !== lastPanelMsg) {
      lastPanelMsg = text;
      showToast(text);
    }
  }
  function quickEat() {
    var g = window.__game;
    if (!g || !g.survival) return;
    var st = g.survival.state;
    for (var i = 0; i < FOOD_ORDER.length; i++) {
      var f = FOOD_ORDER[i];
      if ((st[f[0]] || 0) > 0) {
        if (g.survival.eat(f[0])) showToast("已食用" + f[1] + " +" + f[2] + "飽食");
        return;
      }
    }
    showToast("沒有食物，先採集漿果或打獵");
    g.survival.deny("沒有食物可食，先採集漿果或打獵野生小獸。未有扣除任何物資。");
  }
  var HOT = [
    ["cooked", "烤肉"], ["meatball", "肉丸"], ["jerky", "肉乾"], ["torch", "火把"],
    ["armor", "木片護甲"], ["campfire", "營火"], ["chest", "木箱"], ["wall", "圍牆"]
  ];
  function hotUse(key) {
    var g = window.__game;
    if (!g || !g.survival) return;
    if (key === "torch") g.survival.useTorch();
    else if (key === "armor") g.survival.toggleArmor();
    else if (key === "campfire" || key === "chest" || key === "wall") g.survival.craft(key);
    else g.survival.eat(key);
  }
  document.addEventListener("keydown", function (ev) {
    var tag = ev.target && ev.target.tagName;
    if (/INPUT|TEXTAREA|SELECT/.test(tag || "")) return;
    var g0 = window.__game;
    if (g0 && g0.survival && g0.survival.placing) {
      if (ev.key === "r" || ev.key === "R") {
        ev.preventDefault(); ev.stopPropagation(); rotatePlace();
      } else if (ev.key === "Enter") {
        ev.preventDefault(); ev.stopPropagation(); confirmPlaceNow();
      }
      return;
    }
    var landscape = innerWidth > innerHeight;
    if (landscape && (ev.key === "c" || ev.key === "C")) {
      ev.preventDefault(); ev.stopPropagation();
      setDrawer(drawer === "craft" ? null : "craft");
    } else if (landscape && ev.altKey && /^[1-8]$/.test(ev.key)) {
      ev.preventDefault(); ev.stopPropagation();
      hotUse(HOT[Number(ev.key) - 1][0]);
    }
  }, true);

  /* ===== 自由放置：點按／拖動地面選位，3～12 單位夾邊界 ===== */
  var BUILD_RADIUS = { campfire: 0.62, chest: 0.62, workbench: 0.95, pot: 0.55,
    tent: 1.25, wall: 1.25, alchemy: 0.95, dryingRack: 0.85, charcoalKiln: 0.85,
    spikeTrap: 0.8, lighthouse: 0.95, pantry: 1.0, signpost: 0.35 };
  var placeClampNote = "";   // 太近／太遠夾邊界提示
  var placePatched = false;
  var dragPointerId = null;

  function placeCheck(g, sv) {
    var p = g.player;
    if (!sv.placing || !sv.placePos) return { ok: false, dist: 0, reason: "未在放置" };
    var x = sv.placePos.x, z = sv.placePos.z;
    var dist = Math.hypot(x - p.x, z - p.z);
    var radius = BUILD_RADIUS[sv.placing] || 0.7;
    function bad(reason) { return { ok: false, dist: dist, reason: reason }; }
    if (dist < 2.9) return bad("太近角色（距離 " + dist.toFixed(1) + "／最少 3 單位），拖遠一點");
    if (dist > 12.1) return bad("太遠（距離 " + dist.toFixed(1) + "／最多 12 單位），拖近一點或走近");
    if (g.world.waterDepth(x, z) > 0.05) return bad("水面不可放置，換去岸邊陸地");
    if (!g.world.walkable(x, z)) return bad("地面太陡／不可行走，換平坦位置");
    var buildings = sv.state.buildings || [];
    for (var i = 0; i < buildings.length; i++) {
      var b = buildings[i];
      var need = radius + (BUILD_RADIUS[b.type] || 0.7) + 0.25;
      if (Math.hypot(b.x - x, b.z - z) < need)
        return bad("與" + sv.bName(b.type) + "重疊，移開一點");
    }
    var obstacle = null;
    if (g.world.forEachProp) {
      g.world.forEachProp(x, z, 3.5, function (prop) {
        if (obstacle || !prop.def || !(prop.def.collide > 0)) return;
        var collide = prop.def.collide * (prop.scale || 1);
        var key = prop.def.id + ":" + prop.x.toFixed(1) + "," + prop.z.toFixed(1);
        if (window.__svDepletedMap && window.__svDepletedMap.has(key))
          collide *= window.__svDepletedMap.get(key);
        if (collide > 0 && Math.hypot(prop.x - x, prop.z - z) < collide + radius * 0.65)
          obstacle = prop.def.id;
      });
    }
    if (obstacle) {
      var names = { tree: "樹木", pine: "松樹", palm: "棕櫚", rock: "岩石", house: "房屋",
        stall: "攤檔", well: "水井", waystone: "路石", chest: "寶箱", tent: "帳篷",
        campfire: "營火", stone: "石柱", crystal: "水晶", beacon: "燈塔", windmill: "風車",
        delve: "墨窟入口", haystack: "草垛", mushroom: "蘑菇", bigcap: "巨菇" };
      return bad("與" + (names[obstacle] || "障礙物") + "重疊，移開一點");
    }
    var site = g.world.sites && g.world.sites.near ? g.world.sites.near(x, z) : null;
    if (site && site.plaza && Math.hypot(site.x - x, site.z - z) < site.plaza * 0.5)
      return bad("阻擋道路／廣場中心，移到廣場邊緣以外");
    var ents = (g.entities && g.entities.list) || [];
    for (var j = 0; j < ents.length; j++) {
      var e = ents[j];
      if (!e || e.dead || e.gone) continue;
      if ((e.kind === "npc" || e.kind === "monster") &&
          Math.hypot(e.x - x, e.z - z) < radius + (e.radius || 0.4) + 0.3)
        return bad("有角色阻擋，等佢行開或換位置");
    }
    return { ok: true, dist: dist, reason: "可放置" };
  }

  function clampPlace(g, sv, gx, gz) {
    var p = g.player;
    var dx = gx - p.x, dz = gz - p.z;
    var raw = Math.hypot(dx, dz);
    if (raw < 0.01) {
      var yaw = p.yaw || 0;
      dx = Math.sin(yaw); dz = Math.cos(yaw); raw = 1;
    }
    var clamped = Math.max(3, Math.min(12, raw));
    placeClampNote = raw > 12 ? "所指太遠，已夾到最遠 12 單位"
      : raw < 3 ? "所指太近，已夾到最近 3 單位" : "";
    sv.placePos = { x: p.x + dx / raw * clamped, z: p.z + dz / raw * clamped };
  }

  function groundAt(g, clientX, clientY) {
    var canvas = g.canvas || document.getElementById("view");
    if (!canvas || !g.camera || !g.camera.ray || !g.world.raycast) return null;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    var nx = (clientX - rect.left) / rect.width * 2 - 1;
    var ny = 1 - (clientY - rect.top) / rect.height * 2;
    var ray = g.camera.ray(nx, ny);
    return g.world.raycast(ray.origin, ray.dir);
  }

  function updatePlacebar() {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    var sv = g.survival;
    if (sv.placeYaw === undefined || sv.placeYaw === null)
      sv.placeYaw = g.player.yaw || 0;
    var check = placeCheck(g, sv);
    var nameEl = document.getElementById("sv-place-name");
    var reasonEl = document.getElementById("sv-place-reason");
    var confirmBtn = document.getElementById("sv-place-confirm");
    var name = "放置" + sv.bName(sv.placing) + "・距離 " + check.dist.toFixed(1) + "／3～12";
    if (nameEl && nameEl.textContent !== name) nameEl.textContent = name;
    var reason = check.ok
      ? "可放置" + (placeClampNote ? "（" + placeClampNote + "）" : "・拖動地面微調，旋轉改方向")
      : check.reason + (placeClampNote ? "（" + placeClampNote + "）" : "");
    if (reasonEl && reasonEl.textContent !== reason) reasonEl.textContent = reason;
    if (reasonEl) reasonEl.className = check.ok ? "good" : "bad";
    if (confirmBtn) confirmBtn.disabled = !check.ok;
    return check;
  }

  function rotatePlace() {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    var sv = g.survival;
    sv.placeYaw = ((sv.placeYaw || 0) + Math.PI / 12) % (Math.PI * 2);
    updatePlacebar();
  }

  function confirmPlaceNow() {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    var check = updatePlacebar();
    if (check && !check.ok) { g.survival.deny(check.reason + "，未有損失材料。"); return; }
    g.survival.confirmPlace();
    updatePlacebar();
  }

  function cancelPlaceNow() {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    g.survival.cancelPlace();
  }

  /* 包住核心放置函式：有效性原因、旋轉方向存入建築並保存 */
  function patchSurvival(g) {
    if (placePatched || !g || !g.survival) return;
    placePatched = true;
    var sv = g.survival;
    sv.placeValid = function () { return placeCheck(g, sv).ok; };
    var origSetPlace = sv.setPlace.bind(sv);
    sv.setPlace = function (x, z) {
      if (!sv.placing) return origSetPlace(x, z);
      clampPlace(g, sv, x, z);
      updatePlacebar();
    };
    var origConfirm = sv.confirmPlace.bind(sv);
    sv.confirmPlace = function () {
      var type = sv.placing;
      var yaw = sv.placeYaw;
      var pos = sv.placePos ? { x: sv.placePos.x, z: sv.placePos.z } : null;
      var ok = origConfirm();
      if (ok && type && pos) {
        var list = sv.state.buildings || [];
        for (var i = list.length - 1; i >= 0; i--) {
          if (list[i].type === type &&
              Math.hypot(list[i].x - pos.x, list[i].z - pos.z) < 0.01) {
            list[i].yaw = yaw || 0;
            break;
          }
        }
        sv.placeYaw = null;
        placeClampNote = "";
        g.save();
      }
      return ok;
    };
    var origCancel = sv.cancelPlace.bind(sv);
    sv.cancelPlace = function () {
      var ok = origCancel();
      if (ok) { sv.placeYaw = null; placeClampNote = ""; }
      return ok;
    };
  }

  /* 放置期間點按／拖動地面選位；攔截畫布輸入，唔誤觸移動／攻擊／採集。
     左搖桿（#stick）與工具列不在畫布上，照常可用。 */
  function placePointer(ev, isDown) {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    var canvas = g.canvas || document.getElementById("view");
    if (ev.target !== canvas) return;
    if (ev.pointerType === "mouse" && ev.button === 2 && isDown) {
      ev.preventDefault(); ev.stopPropagation();
      cancelPlaceNow();
      return;
    }
    if (isDown && ev.pointerType === "mouse" && ev.button !== 0) return;
    if (dragPointerId !== null && ev.pointerId !== dragPointerId) {
      ev.preventDefault(); ev.stopPropagation();
      return;
    }
    var ground = groundAt(g, ev.clientX, ev.clientY);
    ev.preventDefault();
    ev.stopPropagation();
    if (isDown) dragPointerId = ev.pointerId;
    if (ground) {
      clampPlace(g, g.survival, ground.x, ground.z);
      updatePlacebar();
    }
  }
  document.addEventListener("pointerdown", function (ev) { placePointer(ev, true); }, true);
  document.addEventListener("pointermove", function (ev) {
    var g = window.__game;
    if (!g || !g.survival || !g.survival.placing) return;
    if (ev.pointerType === "mouse" || dragPointerId === ev.pointerId)
      placePointer(ev, false);
  }, true);
  function endDrag(ev) {
    var g = window.__game;
    var canvas = g && (g.canvas || document.getElementById("view"));
    if (g && g.survival && g.survival.placing && ev.target === canvas)
      ev.stopPropagation();
    if (dragPointerId === ev.pointerId) dragPointerId = null;
  }
  document.addEventListener("pointerup", endDrag, true);
  document.addEventListener("pointercancel", endDrag, true);

  function pct(v, max) {
    if (!max || max <= 0) return "scaleX(0)";
    var f = Math.max(0, Math.min(1, v / max));
    return "scaleX(" + f.toFixed(3) + ")";
  }

  var lastPlacing = false;
  function sync() {
    var g = window.__game;
    if (!g || !g.player || !g.survival) return;
    var sv = g.survival;
    patchSurvival(g);
    var p = g.player;
    var st = sv.state || {};
    var playing = g.started && !document.body.classList.contains("titled");
    document.body.classList.toggle("sv-playing", !!playing);
    var originalModal = !!document.querySelector("#panels .panel, #panels .overlay, .scrim");
    var tradeOpen = !!document.querySelector("#sv-trade.show");
    var deadOpen = !!p.dead;
    document.body.classList.toggle("sv-modal-open", originalModal);
    document.body.classList.toggle("sv-trade-open", tradeOpen && !originalModal);
    document.body.classList.toggle("sv-dead-open", deadOpen);
    if (originalModal || deadOpen) {
      if (drawer) setDrawer(null);
      var boardClose = document.getElementById("sv-board-close");
      if (document.body.classList.contains("sv-board-open") && boardClose) boardClose.click();
    }

    /* 放置模式：收起抽屜，只留放置確認列 */
    /* 抽屜開啟時核心更新凍結，仍即時計算附近建築與解鎖距離 */
    var nearestBuilding = null, nearestDist = 4;
    sv.nearWorkbench = false; sv.nearAlchemy = false;
    (st.buildings || []).forEach(function (b) {
      var d = Math.hypot(b.x - p.x, b.z - p.z);
      if (d < nearestDist) { nearestDist = d; nearestBuilding = b; }
      if (b.type === "workbench" && d <= 15) sv.nearWorkbench = true;
      if (b.type === "alchemy" && d <= 15) sv.nearAlchemy = true;
    });
    if (nearestBuilding) sv.nearBuilding = nearestBuilding;
    else if (sv.nearBuilding && Math.hypot(sv.nearBuilding.x - p.x, sv.nearBuilding.z - p.z) >= 4) sv.nearBuilding = null;

    var placing = !!sv.placing;
    document.body.classList.toggle("sv-placing", placing);
    if (placing && !lastPlacing) {
      if (drawer) setDrawer(null);
      sv.placeYaw = p.yaw || 0;
      placeClampNote = "";
      dragPointerId = null;
    }
    if (placing) updatePlacebar();
    lastPlacing = placing;

    /* 木箱／陶土燉鍋開啟時自動彈出合成抽屜並捲到該區 */
    var chestOpen = sv.openChest !== null && sv.openChest !== undefined;
    if (((chestOpen && !sync._chestWas) || (sv.openPot && !sync._potWas)) && !placing) {
      setDrawer("craft");
    }
    if ((chestOpen && !sync._chestWas) || (sv.openPot && !sync._potWas)) {
      setTimeout(function () {
        var panel = document.getElementById("survival");
        var sec = panel && panel.querySelector(".sv-chest");
        if (panel && sec) panel.scrollTop = Math.max(0, sec.offsetTop - 8);
      }, 60);
    }
    sync._chestWas = chestOpen;
    sync._potWas = !!sv.openPot;

    /* 野狼警告與休息淡出（面板收起時仍要顯示） */
    var showWarn = !!(sv.warnMsg && g.time < sv.warnUntil && !deadOpen && !originalModal &&
      !drawer && !tradeOpen && !document.body.classList.contains("sv-board-open"));
    var warnText = showWarn ? sv.warnMsg : "";
    if (warn.textContent !== warnText) warn.textContent = warnText;
    warn.classList.toggle("show", showWarn);
    fade.classList.toggle("show", sv.resting > 0);
    pollPanelMsg();
    if (drawer || originalModal || tradeOpen || document.body.classList.contains("sv-board-open")) return;

    /* 快捷按鈕標籤 */
    var quick = document.getElementById("sv-quick");
    if (quick) {
      var label = "採集";
      if (window.__svNearExt) label = window.__svNearExt.label;
      else if (sv.nearBuilding && !placing) label = "互動・" + sv.bName(sv.nearBuilding.type);
      else if (sv.nearNode) label = "採集・" + (KIND[sv.nearNode.kind] || "資源");
      if (quick.textContent !== label) quick.textContent = label;
      quick.classList.toggle("ready", !!(sv.nearBuilding || sv.nearNode || window.__svNearExt));
    }

    /* 緊湊狀態列 */
    var zone = document.getElementById("zone");
    var place = zone && zone.textContent ? zone.textContent.trim() : "荒野";
    var phase = "夜晚";
    for (var i = 0; i < PHASE.length; i++) {
      if (g.hour < PHASE[i][0]) { phase = PHASE[i][1]; break; }
    }
    var days = st.days || 1;
    var next = (st.nextHound === undefined || st.nextHound === null) ? 3 : st.nextHound;
    var hound = next <= 0 ? "野狼今晚" : "野狼" + next + "天";
    var placeEl = document.getElementById("sv-sl-place");
    var season = window.__svSeason;
    var zoneName = window.__svZone || place;
    var placeText = (innerWidth > innerHeight ? "等級 " + (p.level || 1) + " · " : "") + zoneName + " " + phase + " · 第" + days + "天" +
      (season ? " · " + season.name.charAt(0) + "剩" + season.remain : "") + " · " + hound;
    if (placeEl && placeEl.textContent !== placeText) placeEl.textContent = placeText;

    var resName = (p.build && p.build.cls && p.build.cls.resource && p.build.cls.resource.name) || "氣息";
    var resMax = (p.build && p.build.derived && p.build.derived.maxResource) || 100;
    var nameEl = document.getElementById("sv-res-name");
    if (nameEl && nameEl.textContent !== resName) nameEl.textContent = resName;

    var setBar = function (id, v, max) {
      var n = document.getElementById(id);
      var value = pct(v, max);
      if (n && n._svTransform !== value) { n.style.transform = value; n._svTransform = value; }
    };
    var setNum = function (id, txt) {
      var n = document.getElementById(id);
      if (n && n.textContent !== txt) n.textContent = txt;
    };
    setBar("sv-bar-hp", p.hp, p.maxHp);
    setNum("sv-num-hp", Math.ceil(p.hp) + "/" + p.maxHp);
    setBar("sv-bar-res", p.resource, resMax);
    setNum("sv-num-res", String(Math.floor(p.resource)));
    setBar("sv-bar-food", st.hunger || 0, 100);
    setNum("sv-num-food", String(Math.floor(st.hunger || 0)));
    var foodBar = document.querySelector(".sv-sl-bar.food");
    if (foodBar) foodBar.classList.toggle("low", (st.hunger || 0) <= 25);
    setBar("sv-bar-sanity", st.sanity === undefined ? 100 : st.sanity, 100);
    setNum("sv-num-sanity", String(Math.floor(st.sanity === undefined ? 100 : st.sanity)));
    var isWinter = season && season.idx === 1, isSummer = season && season.idx === 3;
    var tempMeter = document.getElementById("sv-meter-temp");
    var tempDisplay = (isWinter || isSummer) ? "" : "none";
    if (tempMeter && tempMeter.style.display !== tempDisplay) tempMeter.style.display = tempDisplay;
    var tempName = document.getElementById("sv-temp-name");
    var tempLabel = isSummer ? "過熱" : "體溫";
    if (tempName && tempName.textContent !== tempLabel) tempName.textContent = tempLabel;
    var tempVal = isSummer ? (st.heat || 0) : (st.temp === undefined ? 100 : st.temp);
    setBar("sv-bar-temp", tempVal, 100);
    setNum("sv-num-temp", String(Math.floor(tempVal)));
    var eatBtn = document.getElementById("sv-eat");
    var total = foodTotal(st);
    var eatCount = document.getElementById("sv-eat-count");
    if (eatCount && eatCount.textContent !== String(total)) eatCount.textContent = String(total);
    if (eatBtn) eatBtn.classList.toggle("empty", total <= 0);
    if (innerWidth > innerHeight) {
      var html = HOT.map(function (h, i) {
        var n = h[0] === "torch" ? (st.torch || 0) : h[0] === "armor" ? ((st.armor || 0) + (st.armorOn ? 1 : 0)) : h[0] === "campfire" ? ((st.wood || 0) >= 3 && (st.stone || 0) >= 2 ? "可建" : "缺料") : h[0] === "chest" ? ((st.wood || 0) >= 4 ? "可建" : "缺料") : h[0] === "wall" ? ((st.wood || 0) >= 3 ? "可建" : "缺料") : (st[h[0]] || 0);
        return '<button type="button" data-hot="' + h[0] + '" aria-label="快捷欄 ' + (i + 1) + '：' + h[1] + ' ' + n + '">' +
          '<span>' + h[1] + '</span><b>' + n + '</b><small>' + (i + 1) + '</small></button>';
      }).join("") + '<button type="button" id="sv-hot-craft" aria-label="開啟合成">合成鎚</button>';
      if (hotitems._html !== html) { hotitems.innerHTML = html; hotitems._html = html; }
    }
  }
  setInterval(sync, 250);
})();
