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
    var landscape = innerWidth > innerHeight;
    if (landscape && (ev.key === "c" || ev.key === "C")) {
      ev.preventDefault(); ev.stopPropagation();
      setDrawer(drawer === "craft" ? null : "craft");
    } else if (landscape && ev.altKey && /^[1-8]$/.test(ev.key)) {
      ev.preventDefault(); ev.stopPropagation();
      hotUse(HOT[Number(ev.key) - 1][0]);
    }
  }, true);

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
    if (placing && !lastPlacing && drawer) setDrawer(null);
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
    if (foodBar) foodBar.classList.toggle("low", (st.hunger || 0) <= 20);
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
