/* ============================================================
   留言版外部資料庫設定（Siri 日後只改這裏）
   ------------------------------------------------------------
   已按 Siri 批准填入免費 Firebase Spark 專案的 Web config。
   Firestore 地區 asia-east2，集合 survivorNotes。
   客戶端只用 Firestore REST：讀取最新 25 則；寫入用 commit
   的 REQUEST_TIME server transform，令 createdAt 等於伺服器時間。
   不登入任何帳號、不付費綁卡、不公開遊戲。
   如要停用，把 enabled 改 false，遊戲會顯示離線模式。
   ============================================================ */
var MESSAGE_BOARD_CONFIG = {
  enabled: true,
  provider: "firestore",
  endpoint: "",
  listUrl: "",
  postUrl: "",
  firebase: {
    apiKey: "AIzaSyDkmqmvbv0C9JU4MdYQN6mJ1nin2KrzLl0",
    authDomain: "brushwild-survivor-notes.firebaseapp.com",
    projectId: "brushwild-survivor-notes",
    storageBucket: "brushwild-survivor-notes.firebasestorage.app",
    messagingSenderId: "143984294357",
    appId: "1:143984294357:web:4c5984bf1993038fbea55c"
  },
  firebaseProjectId: "brushwild-survivor-notes",
  firebaseApiKey: "AIzaSyDkmqmvbv0C9JU4MdYQN6mJ1nin2KrzLl0",
  collection: "survivorNotes",
  contextTagOverride: ""
};
window.__svMessageBoardConfig = MESSAGE_BOARD_CONFIG;

(function () {
  "use strict";
  var OFFLINE_TEXT = "目前處於離線模式，無法載入線上留言";
  var memoryMessages = [];
  var cooldownUntil = 0;
  var cooldownTimer = null;
  var loading = false;
  function chars(text) { return Array.from(String(text || "")); }
  function clip(text, max) { return chars(text).slice(0, max).join(""); }

  function make(tag, id, className, text) {
    var node = document.createElement(tag);
    if (id) node.id = id;
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var openButton = make("button", "sv-board-open", null, "留言版");
  openButton.type = "button";
  openButton.setAttribute("aria-label", "開啟留言版");

  var mask = make("div", "sv-board-mask");
  mask.setAttribute("aria-hidden", "true");

  var panel = make("section", "sv-board", "plate");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "留言版");
  panel.hidden = true;

  var head = make("div", "sv-board-head");
  var title = make("strong", null, null, "荒野留言版");
  var refreshButton = make("button", "sv-board-refresh", null, "重新整理");
  refreshButton.type = "button";
  var closeButton = make("button", "sv-board-close", null, "關閉 ✕");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "關閉留言版");
  head.appendChild(title);
  head.appendChild(refreshButton);
  head.appendChild(closeButton);

  var notice = make("p", "sv-board-notice", null, "各地圖種子與探索進度不同，座標僅供探險參考。");
  var status = make("p", "sv-board-status", null, OFFLINE_TEXT);
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  var list = make("div", "sv-board-list");
  list.setAttribute("aria-label", "留言列表");

  var form = make("form", "sv-board-form");
  var contextLine = make("p", "sv-board-context", null, "狀態標籤：荒野旅人");
  var nicknameLabel = make("label", null, null, "暱稱（最多 12 字，空白會用「荒野旅人」）");
  var nicknameInput = make("input", "sv-board-nickname");
  nicknameInput.type = "text";
  nicknameInput.maxLength = 12;
  nicknameInput.autocomplete = "nickname";
  nicknameInput.placeholder = "荒野旅人";
  nicknameLabel.appendChild(nicknameInput);

  var messageLabel = make("label", null, null, "留言（最多 80 字）");
  var messageInput = make("textarea", "sv-board-message");
  messageInput.maxLength = 80;
  messageInput.rows = 3;
  messageInput.placeholder = "寫下你在荒野的見聞……";
  messageLabel.appendChild(messageInput);

  var coordRow = make("div", "sv-board-coord-row");
  var coordLabel = make("label", "sv-board-coord-label");
  var coordCheckbox = make("input", "sv-board-coord-check");
  coordCheckbox.type = "checkbox";
  coordCheckbox.checked = false;
  coordCheckbox.setAttribute("aria-label", "帶入目前座標");
  coordLabel.appendChild(coordCheckbox);
  coordLabel.appendChild(document.createTextNode("帶入目前座標"));
  var coordButton = make("button", "sv-board-coord-button", null, "一鍵帶入座標");
  coordButton.type = "button";
  coordRow.appendChild(coordLabel);
  coordRow.appendChild(coordButton);
  var coordPreview = make("p", "sv-board-coord-preview", null, "");

  var countLine = make("p", "sv-board-count", null, "0／80 字");
  var submitButton = make("button", "sv-board-submit", null, "送出留言");
  submitButton.type = "submit";

  form.appendChild(contextLine);
  form.appendChild(nicknameLabel);
  form.appendChild(messageLabel);
  form.appendChild(coordRow);
  form.appendChild(coordPreview);
  form.appendChild(countLine);
  form.appendChild(submitButton);

  panel.appendChild(head);
  panel.appendChild(notice);
  panel.appendChild(status);
  panel.appendChild(list);
  panel.appendChild(form);

  function mount() {
    if (!document.body || document.getElementById("sv-board")) return;
    document.body.appendChild(openButton);
    document.body.appendChild(mask);
    document.body.appendChild(panel);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  function contextTag() {
    if (MESSAGE_BOARD_CONFIG.contextTagOverride) return String(MESSAGE_BOARD_CONFIG.contextTagOverride).slice(0, 40);
    var g = window.__game;
    var days = g && g.survival && g.survival.state ? (g.survival.state.days || 1) : 1;
    var zone = window.__svZone || "晨光草原";
    return "第" + days + "天・" + zone;
  }

  function configured() {
    var c = MESSAGE_BOARD_CONFIG;
    if (!c.enabled) return false;
    if (c.provider === "memory") return true;
    if (c.provider === "firestore") return !!(c.firebaseProjectId && c.firebaseApiKey && c.collection);
    return !!(c.endpoint || c.listUrl || c.postUrl);
  }

  function firestoreBase() {
    var c = MESSAGE_BOARD_CONFIG;
    return "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(c.firebaseProjectId) +
      "/databases/(default)/documents";
  }
  function firestoreListUrl() {
    var c = MESSAGE_BOARD_CONFIG;
    return firestoreBase() + "/" + encodeURIComponent(c.collection) +
      "?pageSize=25&orderBy=" + encodeURIComponent("createdAt desc") +
      "&key=" + encodeURIComponent(c.firebaseApiKey);
  }
  function firestoreCommitUrl() {
    return firestoreBase() + ":commit?key=" + encodeURIComponent(MESSAGE_BOARD_CONFIG.firebaseApiKey);
  }
  function firestoreAutoId() {
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    var id = "";
    var values = new Uint8Array(20);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(values);
    else for (var i = 0; i < values.length; i++) values[i] = Math.floor(Math.random() * 256);
    for (var j = 0; j < values.length; j++) id += chars[values[j] % chars.length];
    return id;
  }

  function normalize(raw) {
    if (!raw || typeof raw !== "object") return null;
    var nickname = clip(String(raw.nickname || "荒野旅人").trim(), 12) || "荒野旅人";
    var message = clip(String(raw.message || "").trim(), 80);
    if (!message) return null;
    var createdAt = raw.createdAt;
    var time = typeof createdAt === "number" ? createdAt : Date.parse(createdAt || "");
    if (!Number.isFinite(time)) time = Date.now();
    return {
      nickname: nickname,
      message: message,
      contextTag: clip(String(raw.contextTag || "").trim(), 40),
      coordText: /^座標 \(-?\d+, -?\d+\)$/.test(String(raw.coordText || "").trim()) ? String(raw.coordText).trim() : "",
      createdAt: time
    };
  }

  function parseFirestore(data) {
    var docs = data && Array.isArray(data.documents) ? data.documents : [];
    return docs.map(function (doc) {
      var f = doc && doc.fields ? doc.fields : {};
      function text(key) { return f[key] && f[key].stringValue ? f[key].stringValue : ""; }
      var createdAt = f.createdAt && f.createdAt.timestampValue ? f.createdAt.timestampValue : text("createdAt");
      return normalize({
        nickname: text("nickname"),
        message: text("message"),
        contextTag: text("contextTag"),
        coordText: text("coordText"),
        createdAt: createdAt || doc.createTime
      });
    }).filter(Boolean);
  }

  function fetchJson(url, options) {
    options = options || {};
    var controller = window.AbortController ? new AbortController() : null;
    var timer = null;
    if (controller) {
      options.signal = controller.signal;
      timer = setTimeout(function () { controller.abort(); }, 10000);
    }
    return fetch(url, options).then(function (response) {
      if (!response.ok) throw new Error("留言服務回應失敗");
      return response.json();
    }).then(function (data) {
      if (timer) clearTimeout(timer);
      return data;
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  function loadRemote() {
    var c = MESSAGE_BOARD_CONFIG;
    if (c.provider === "memory") {
      return Promise.resolve(memoryMessages.slice());
    }
    if (c.provider === "firestore") {
      return fetchJson(firestoreListUrl()).then(parseFirestore);
    }
    var url = c.listUrl || c.endpoint;
    var separator = url.indexOf("?") >= 0 ? "&" : "?";
    return fetchJson(url + separator + "limit=25").then(function (data) {
      var rows = Array.isArray(data) ? data : (data && Array.isArray(data.messages) ? data.messages : []);
      return rows.map(normalize).filter(Boolean);
    });
  }

  function postRemote(entry) {
    var c = MESSAGE_BOARD_CONFIG;
    if (c.provider === "memory") {
      memoryMessages.unshift(entry);
      return Promise.resolve(entry);
    }
    if (c.provider === "firestore") {
      var documentName = "projects/" + c.firebaseProjectId + "/databases/(default)/documents/" +
        c.collection + "/" + firestoreAutoId();
      return fetchJson(firestoreCommitUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          writes: [{
            update: {
              name: documentName,
              fields: Object.assign({
                nickname: { stringValue: entry.nickname },
                message: { stringValue: entry.message },
                contextTag: { stringValue: entry.contextTag }
              }, entry.coordText ? { coordText: { stringValue: entry.coordText } } : {})
            },
            updateTransforms: [{
              fieldPath: "createdAt",
              setToServerValue: "REQUEST_TIME"
            }]
          }]
        })
      });
    }
    return fetchJson(c.postUrl || c.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
  }

  function formatTime(time) {
    try {
      return new Intl.DateTimeFormat("zh-Hant", {
        month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit"
      }).format(new Date(time));
    } catch (e) {
      return new Date(time).toLocaleString();
    }
  }

  function render(messages) {
    list.textContent = "";
    var rows = messages.map(normalize).filter(Boolean)
      .sort(function (a, b) { return b.createdAt - a.createdAt; })
      .slice(0, 25);
    if (!rows.length) {
      list.appendChild(make("p", null, "sv-board-empty", "暫時沒有留言，成為第一位留下足跡的旅人吧。"));
      return;
    }
    rows.forEach(function (entry) {
      var item = make("article", null, "sv-board-item");
      var meta = make("p", null, "sv-board-meta");
      var name = make("strong", null, null, entry.nickname);
      var time = make("span", null, null, formatTime(entry.createdAt));
      meta.appendChild(name);
      meta.appendChild(time);
      if (entry.coordText) meta.appendChild(make("span", null, "sv-board-tag sv-board-coord-tag", entry.coordText));
      if (entry.contextTag) meta.appendChild(make("span", null, "sv-board-tag", entry.contextTag));
      var body = make("p", null, "sv-board-text", entry.message);
      item.appendChild(meta);
      item.appendChild(body);
      list.appendChild(item);
    });
  }

  function setStatus(text) {
    status.textContent = text;
  }

  function refresh() {
    contextLine.textContent = "狀態標籤：" + contextTag();
    if (!configured()) {
      list.textContent = "";
      list.appendChild(make("p", null, "sv-board-empty", OFFLINE_TEXT));
      setStatus(OFFLINE_TEXT);
      return Promise.resolve(false);
    }
    if (loading) return Promise.resolve(false);
    loading = true;
    refreshButton.disabled = true;
    setStatus("正在載入留言……");
    return loadRemote().then(function (messages) {
      render(messages);
      setStatus("已載入最新留言（最多 25 則）。");
      return true;
    }).catch(function () {
      list.textContent = "";
      list.appendChild(make("p", null, "sv-board-empty", OFFLINE_TEXT));
      setStatus(OFFLINE_TEXT);
      return false;
    }).then(function (ok) {
      loading = false;
      refreshButton.disabled = false;
      return ok;
    });
  }

  function updateCooldown() {
    var left = Math.ceil((cooldownUntil - Date.now()) / 1000);
    if (left > 0) {
      submitButton.disabled = true;
      var label = "冷卻中（" + left + " 秒）";
      if (submitButton.textContent !== label) submitButton.textContent = label;
    } else {
      submitButton.disabled = false;
      if (submitButton.textContent !== "送出留言") submitButton.textContent = "送出留言";
      if (cooldownTimer) {
        clearInterval(cooldownTimer);
        cooldownTimer = null;
      }
    }
  }

  function startCooldown() {
    cooldownUntil = Date.now() + 20000;
    updateCooldown();
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = setInterval(updateCooldown, 250);
  }

  function currentCoord() {
    var g = window.__game;
    var player = g && g.player;
    if (!player || !Number.isFinite(player.x) || !Number.isFinite(player.z)) return null;
    return { x: Math.round(player.x), y: Math.round(player.z) };
  }
  function updateCoordPreview() {
    if (!coordCheckbox.checked) {
      coordPreview.textContent = "";
      return true;
    }
    var coord = currentCoord();
    if (!coord) {
      coordCheckbox.checked = false;
  coordCheckbox.setAttribute("aria-label", "帶入目前座標");
      coordPreview.textContent = "";
      setStatus("無法取得目前座標");
      return false;
    }
    coordPreview.textContent = "目前座標：(" + coord.x + ", " + coord.y + ")";
    return true;
  }
  coordCheckbox.addEventListener("change", updateCoordPreview);
  coordButton.addEventListener("click", function () {
    coordCheckbox.checked = true;
    updateCoordPreview();
  });

  function openBoard() {
    panel.hidden = false;
    document.body.classList.add("sv-board-open");
    contextLine.textContent = "狀態標籤：" + contextTag();
    updateCooldown();
    refresh();
  }

  function closeBoard() {
    panel.hidden = true;
    document.body.classList.remove("sv-board-open");
  }

  openButton.addEventListener("click", openBoard);
  closeButton.addEventListener("click", closeBoard);
  refreshButton.addEventListener("click", refresh);
  mask.addEventListener("click", closeBoard);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !panel.hidden) closeBoard();
  });

  messageInput.addEventListener("input", function () {
    if (chars(messageInput.value).length > 80) messageInput.value = clip(messageInput.value, 80);
    countLine.textContent = chars(messageInput.value).length + "／80 字";
  });
  nicknameInput.addEventListener("input", function () {
    if (chars(nicknameInput.value).length > 12) nicknameInput.value = clip(nicknameInput.value, 12);
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var left = Math.ceil((cooldownUntil - Date.now()) / 1000);
    if (left > 0) {
      setStatus("發布冷卻中，請再等 " + left + " 秒。");
      updateCooldown();
      return;
    }
    var nickname = clip(nicknameInput.value.trim(), 12) || "荒野旅人";
    var message = clip(messageInput.value.trim(), 80);
    if (!message) {
      setStatus("留言不可空白，請先寫下內容。未有送出。");
      messageInput.focus();
      return;
    }
    if (!configured()) {
      setStatus(OFFLINE_TEXT + "。留言未有送出，也不會影響單機存檔。");
      return;
    }
    var entry = {
      nickname: nickname,
      message: message,
      contextTag: contextTag(),
      createdAt: Date.now()
    };
    if (coordCheckbox.checked) {
      var coord = currentCoord();
      if (!coord) {
        coordCheckbox.checked = false;
  coordCheckbox.setAttribute("aria-label", "帶入目前座標");
        coordPreview.textContent = "";
        setStatus("無法取得目前座標");
        return;
      }
      entry.coordText = "座標 (" + coord.x + ", " + coord.y + ")";
      coordPreview.textContent = "目前座標：(" + coord.x + ", " + coord.y + ")";
    }
    submitButton.disabled = true;
    submitButton.textContent = "送出中……";
    postRemote(entry).then(function () {
      messageInput.value = "";
      countLine.textContent = "0／80 字";
      coordCheckbox.checked = false;
  coordCheckbox.setAttribute("aria-label", "帶入目前座標");
      coordPreview.textContent = "";
      setStatus("留言已發布。");
      startCooldown();
      return refresh().then(function () {
        setStatus("留言已發布。");
      });
    }).catch(function () {
      setStatus(OFFLINE_TEXT + "。留言未有送出，也不會影響單機存檔。");
      updateCooldown();
    });
  });

  window.__svMessageBoard = {
    config: MESSAGE_BOARD_CONFIG,
    refresh: refresh,
    open: openBoard,
    close: closeBoard
  };
})();
