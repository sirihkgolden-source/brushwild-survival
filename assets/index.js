(function(){"use strict";var Lr=document.createElement("style");Lr.textContent="@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url("+new URL("alegreya-cyrillic-ext-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-cyrillic-ext-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-cyrillic-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-cyrillic-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-greek-ext-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-greek-ext-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+1F00-1FFF}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-greek-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-greek-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-vietnamese-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-vietnamese-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-latin-ext-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-latin-ext-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Alegreya;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("alegreya-latin-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("alegreya-latin-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:Patrick Hand;font-style:normal;font-display:swap;font-weight:400;src:url('+new URL("patrick-hand-vietnamese-400-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("patrick-hand-vietnamese-400-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}@font-face{font-family:Patrick Hand;font-style:normal;font-display:swap;font-weight:400;src:url('+new URL("patrick-hand-latin-ext-400-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("patrick-hand-latin-ext-400-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Patrick Hand;font-style:normal;font-display:swap;font-weight:400;src:url('+new URL("patrick-hand-latin-400-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("patrick-hand-latin-400-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:Atkinson Hyperlegible;font-style:normal;font-display:swap;font-weight:400;src:url('+new URL("atkinson-hyperlegible-latin-ext-400-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("atkinson-hyperlegible-latin-ext-400-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Atkinson Hyperlegible;font-style:normal;font-display:swap;font-weight:400;src:url('+new URL("atkinson-hyperlegible-latin-400-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("atkinson-hyperlegible-latin-400-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:Atkinson Hyperlegible;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("atkinson-hyperlegible-latin-ext-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("atkinson-hyperlegible-latin-ext-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Atkinson Hyperlegible;font-style:normal;font-display:swap;font-weight:700;src:url('+new URL("atkinson-hyperlegible-latin-700-normal.woff2",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+') format("woff2"),url('+new URL("atkinson-hyperlegible-latin-700-normal.woff",document.currentScript&&document.currentScript.tagName.toUpperCase()==="SCRIPT"&&document.currentScript.src||document.baseURI).href+`) format("woff");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}:root{--paper: #f1ebdc;--page: #e8e2d4;--ink: #4a2e18;--pen: #623c1e;--dim: #7a5f48;--vermilion: #d64634;--red-ink: #b3341f;--blue-ink: #48608f;--green-ink: #3d7332;--ochre: #a8780f;--focus: #1f58a8;--faint: rgba(98, 60, 30, .72);--poppy: #d8584a;--wet: #4f86b4;--sun: #f4be3e;--mustard: #e2b034;--leaf: #5e9c4e;--slate: #546c9c;--hand: "Patrick Hand", "Comic Sans MS", "Segoe Print", "Bradley Hand", cursive;--display: "Alegreya", "Iowan Old Style", Georgia, serif;--wobble: 5px 3px 6px 4px / 3px 6px 4px 5px;--vh: 100vh;--view-h: var(--vh);--u: 4px;--sl: env(safe-area-inset-left, 0px);--sr: env(safe-area-inset-right, 0px);--st: env(safe-area-inset-top, 0px);--sb: env(safe-area-inset-bottom, 0px)}@supports (height: 100dvh){:root{--vh: 100dvh}}*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden;background:var(--page)}body{font:400 17px/1.3 var(--hand);color:var(--ink);-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}canvas#view{position:fixed;left:0;top:0;width:100%;height:var(--view-h);display:block;outline:none;touch-action:none}button{font:inherit;color:inherit;cursor:pointer}[hidden]{display:none!important}#ui{position:fixed;inset:0;pointer-events:none;transition:opacity .6s ease}body.titled #ui{opacity:0}#ui section,#ui nav,#panels>*{pointer-events:auto}.plate{background:var(--paper);border:1.6px solid var(--pen);border-radius:var(--wobble);box-shadow:inset 0 0 0 3px var(--paper),inset 0 0 0 4px #623c1e47,2px 3px #623c1e29}.dim{color:var(--dim)}.label{font-size:15px;color:var(--red-ink)}:focus-visible{outline:3px solid var(--focus);outline-offset:2px;border-radius:4px}:focus:not(:focus-visible){outline:none}#status{display:flex;gap:12px;align-items:center;padding:12px 16px 12px 13px}.badge{flex:none;width:46px;height:46px;border-radius:50% 48% 52% 49%;display:grid;place-items:center;font:400 24px/1 var(--hand);color:var(--ink);background:var(--paper);border:2.2px solid var(--vermilion);box-shadow:inset 0 0 0 2.5px var(--paper),inset 0 0 0 3.6px #d6463473}.bars{flex:1;min-width:0;display:grid;gap:4px}.who{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:19px;line-height:1.1}.coin{color:var(--ink);white-space:nowrap;font-size:17px}.boon{margin-left:auto;color:var(--blue-ink);white-space:nowrap;font-size:15px}.way{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:8px 14px 9px;border:1.2px solid var(--faint);border-radius:var(--wobble)}.way strong{font-weight:400;font-size:19px}.way small{color:var(--dim);font-size:15px;grid-column:1}.way .btn{grid-row:1 / span 2;grid-column:2}.meter{display:flex;align-items:center;gap:8px}.meter b{font-weight:400;font-size:15px;min-width:62px;text-align:right;white-space:nowrap}.bar{position:relative;flex:1;height:12px;border:1.4px solid var(--pen);border-radius:2px 3px;background:var(--paper);overflow:hidden}.bar i{position:absolute;inset:0;width:100%;transform-origin:left;transition:transform .18s ease-out}.bar.hp i{background:repeating-linear-gradient(118deg,var(--poppy) 0 2.5px,rgba(216,88,74,.35) 2.5px 3.6px)}.bar.hp.low{border-color:var(--red-ink);box-shadow:0 0 0 2px #b3341f80;animation:low 1.9s ease-in-out infinite}@keyframes low{50%{box-shadow:0 0 0 2px #b3341f1f}}.bar.xp{height:8px;flex:none}.bar.xp i{background:repeating-linear-gradient(118deg,var(--ochre) 0 2.5px,rgba(168,120,15,.5) 2.5px 3.6px)}.meter svg{flex:none;width:15px;height:15px}#target{padding:9px 16px 13px;display:grid;gap:6px}#compass{display:grid;justify-items:center;gap:8px;pointer-events:none!important}#map-ring{width:176px;height:176px;padding:0;background:none;cursor:pointer;pointer-events:auto!important;border-radius:50%;border:2px solid var(--pen);box-shadow:0 0 0 3px var(--paper),0 0 0 4.4px #623c1eb3,inset 0 0 0 1px #623c1e4d}#place{padding:5px 14px 6px;display:flex;flex-wrap:wrap;justify-content:center;gap:0 10px;align-items:baseline;white-space:nowrap;font-size:18px;max-width:204px}#place .dim{font-size:15px}#tracker{padding:9px 14px 11px}#log{display:flex;flex-direction:column;gap:5px;pointer-events:none!important}#log p{margin:0;padding:4px 12px 5px;align-self:flex-start;background:var(--paper);border:1.3px solid var(--pen);border-radius:var(--wobble);font-size:16px;transition:opacity .8s ease}#log p.old{opacity:0}#log em{font-style:normal;color:var(--red-ink)}#toast{padding:12px 32px 15px;text-align:center;opacity:0;transition:opacity .5s ease;pointer-events:none}#toast.show{opacity:1}#toast strong{display:block;font:400 31px/1.15 var(--hand);color:var(--ink)}#toast span{display:block;color:var(--dim);margin-top:2px}#hotbar{display:flex;gap:9px;padding-top:20px}.slot{position:relative;width:56px;height:56px;padding:0;overflow:visible;background:var(--paper);border:1.6px solid var(--pen);border-radius:var(--wobble);box-shadow:2px 3px #623c1e29;transition:transform .08s ease,background .12s ease}.slot:hover{background:#fbf6e9}.slot:active,.slot.fired{transform:translateY(3px);background:#ffe9a8}.slot svg{position:absolute;inset:8px;width:38px;height:38px}.slot .key{position:absolute;left:50%;top:-19px;transform:translate(-50%);min-width:22px;padding:0 6px;background:var(--paper);border:1.3px solid var(--pen);border-bottom:none;border-radius:4px 5px 0 0;font-size:15px;line-height:17px;text-align:center}.slot .count{position:absolute;right:3px;bottom:1px;padding:0 3px;background:var(--paper);border-radius:3px;font-size:15px;line-height:16px}.slot .cool{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:repeating-linear-gradient(118deg,#623c1e99 0 1.6px,#f1ebdcbf 1.6px 4.2px);-webkit-mask:conic-gradient(#000 var(--left, 0%),transparent 0);mask:conic-gradient(#000 var(--left, 0%),transparent 0)}.slot.locked svg,.slot.empty svg{opacity:.25;filter:grayscale(1)}.slot.dry svg{opacity:.45}.sep{width:1px;margin:4px 3px;border-left:1.4px dashed var(--faint)}#guide{width:max-content;max-width:min(600px,calc(100vw - 32px));padding:8px 12px 10px 18px;display:flex;align-items:center;gap:16px}#guide .words{flex:1;display:grid;gap:1px}#guide p{margin:0;font-size:18px;line-height:1.25}#guide .btn{flex:none}#guide.tip{padding-right:18px}[data-hint]{outline:3px solid var(--vermilion);outline-offset:4px}[data-hint]:after{content:"";position:absolute;inset:-10px;border:2px solid var(--vermilion);border-radius:inherit;opacity:0;animation:hint 1.6s ease-in-out infinite;pointer-events:none}@keyframes hint{0%,to{opacity:0}50%{opacity:.7}}.np.goal{border:2px solid var(--red-ink)}#guide-arrow{position:absolute;left:0;top:0;width:44px;height:44px;z-index:1;pointer-events:none}#guide-arrow svg{width:100%;height:100%;display:block}#menu{display:flex;gap:9px}#menu button{position:relative;width:46px;height:46px;background:var(--paper);border:1.6px solid var(--pen);border-radius:var(--wobble);box-shadow:2px 3px #623c1e29;display:grid;place-items:center;padding:0;transition:transform .08s ease,background .12s ease}#menu button:hover{background:#fbf6e9}#menu button:active{transform:translateY(3px)}#menu button svg{width:26px;height:26px}#menu button.alert:after{content:"";position:absolute;right:-5px;top:-5px;width:11px;height:11px;border-radius:50%;background:var(--vermilion);border:1.4px solid var(--pen)}#plates,#floaters{position:absolute;left:0;top:0;right:0;height:var(--view-h);overflow:hidden;pointer-events:none;z-index:0}#ui section,#ui nav,#toast{z-index:2}#stick{z-index:1}.np{position:absolute;left:0;top:0;padding:1px 10px 3px;background:var(--paper);border:1.3px solid var(--pen);border-radius:var(--wobble);font-size:16px;line-height:1.2;white-space:nowrap;text-align:center;will-change:transform}.np small{color:var(--dim);margin-left:6px;font-size:14px}.np .mini{display:block;height:6px;margin:2px 0 1px;border:1px solid var(--pen);border-radius:2px;background:var(--paper);overflow:hidden}.np .mini i{display:block;height:100%;background:repeating-linear-gradient(118deg,var(--poppy) 0 2px,rgba(216,88,74,.35) 2px 3px);transform-origin:left}.np.npc{color:var(--blue-ink)}.np.elite{border-width:2px;color:#8a2f20}.np.loot{font-size:14px;padding:0 8px 2px}.np.loot.rare{color:var(--blue-ink);border-color:var(--blue-ink)}.fl{position:absolute;left:0;top:0;font:400 27px/1 var(--hand);color:var(--mustard);white-space:nowrap;will-change:transform,opacity;-webkit-text-stroke:3.4px var(--pen);paint-order:stroke fill;letter-spacing:.02em}.fl.crit{font-size:38px;color:var(--sun)}.fl.hurt{color:#f0705c}.fl.heal{color:#86c06a;font-size:22px}.fl.xp{font-size:20px;color:#9db4d8;-webkit-text-stroke-width:3px}.fl.miss{font-size:20px;color:var(--paper);-webkit-text-stroke-width:3px}#panels{position:absolute;inset:0;pointer-events:none}.panel{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(400px,calc(100vw - 32px));max-height:calc(100vh - 210px);display:flex;flex-direction:column;padding:0;overflow:hidden}.panel.left{left:16px;top:132px;transform:none;max-height:calc(100vh - 232px)}.panel.right{left:auto;right:208px;top:16px;transform:none;max-height:calc(100vh - 120px)}.panel header{display:flex;justify-content:space-between;align-items:center;margin:0 14px;padding:12px 0 9px 8px;border-bottom:1.4px solid var(--pen)}.panel h2{margin:0;font:400 27px/1.1 var(--hand)}.panel .x{width:30px;height:30px;background:var(--paper);border:1.4px solid var(--pen);border-radius:var(--wobble);font:400 20px/1 var(--hand);padding:0 0 2px}.panel .x:hover{background:#ffe9a8}.panel .body{padding:14px 22px 20px;overflow-y:auto;display:grid;gap:12px}.panel p{margin:0}.panel p.dim{color:var(--dim)}.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}.row{display:flex;align-items:center;justify-content:space-between;gap:12px}.attr{display:grid;grid-template-columns:1fr auto 34px;align-items:center;gap:10px;padding:7px 12px 8px;border:1.2px solid var(--faint);border-radius:var(--wobble)}.attr strong{font-weight:400;font-size:19px}.attr small{display:block;color:var(--dim);font-size:15px;line-height:1.2}.attr .val{font-size:24px;min-width:40px;text-align:right}.attr .val u{text-decoration:none;color:var(--green-ink);font-size:16px;margin-left:2px}.plus{width:34px;height:34px;border:1.5px solid var(--pen);border-radius:var(--wobble);font:400 24px/1 var(--hand);padding:0 0 3px;color:var(--ink);background:repeating-linear-gradient(118deg,var(--sun) 0 2.5px,rgba(244,190,62,.4) 2.5px 3.6px)}.plus:hover{filter:brightness(1.07)}.plus:disabled{opacity:.3;cursor:default;background:var(--paper)}.sheet{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;font-size:16px}.sheet div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;text-align:right;border-bottom:1.2px dotted var(--faint);padding:2px 0}.sheet span{color:var(--dim);flex:none;text-align:left}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}.cell{position:relative;aspect-ratio:1;background:var(--paper);border:1.2px solid var(--faint);border-radius:var(--wobble);padding:0}button.cell{border-color:var(--pen)}button.cell:hover{background:#ffe9a8}.cell svg{position:absolute;inset:12%;width:76%;height:76%}.cell .count{position:absolute;right:2px;bottom:0;padding:0 3px;background:var(--paper);border-radius:3px;font-size:15px;line-height:16px}.cell.worn{border:2.4px solid var(--blue-ink)}.hint{min-height:44px;padding:8px 12px;border:1.2px dashed var(--faint);border-radius:var(--wobble);font-size:16px}.hint strong{font-weight:400;color:var(--red-ink)}.btn{padding:6px 18px 8px;background:var(--paper);border:1.5px solid var(--pen);border-radius:var(--wobble);box-shadow:2px 2px #623c1e29}.btn:hover{background:#ffe9a8}.btn.primary,button.primary{background:repeating-linear-gradient(118deg,var(--sun) 0 2.5px,rgba(244,190,62,.4) 2.5px 3.6px)}.btn:disabled{opacity:.35;cursor:default}.offer{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:9px 14px 10px;border:1.2px solid var(--faint);border-radius:var(--wobble)}.offer strong{font-weight:400;font-size:19px}.offer small{color:var(--dim);font-size:15px;grid-column:1}.offer .btn{grid-row:1 / span 2;grid-column:2}.keys-list{display:grid;grid-template-columns:auto 1fr;gap:7px 16px;font-size:16px}.keys-list kbd{font:400 15px/1 var(--hand);padding:3px 8px 5px;background:var(--paper);border:1.3px solid var(--pen);border-radius:var(--wobble);white-space:nowrap;justify-self:start}#title{position:fixed;inset:0;display:grid;place-items:center;transition:opacity .9s ease}body:not(.titled) #title{opacity:0;pointer-events:none}.title-card{text-align:center;padding:30px 56px 28px;max-width:calc(100vw - 40px);background:var(--paper);border:1.8px solid var(--pen);border-radius:8px 5px 9px 6px/5px 9px 6px 8px;box-shadow:inset 0 0 0 4px var(--paper),inset 0 0 0 5.2px #623c1e4d,3px 4px #623c1e2e}.title-card h1{margin:0;font:700 clamp(56px,9vw,96px)/1.05 var(--display);letter-spacing:.02em;color:transparent;-webkit-text-stroke:2px var(--pen);paint-order:stroke fill;background:repeating-linear-gradient(118deg,#3f7a45 0 2.6px,#3f7a458c 2.6px 3.8px);-webkit-background-clip:text;background-clip:text}.title-card .tag{margin:4px 0 22px;font:400 23px/1.2 var(--hand);color:var(--dim)}.title-actions{display:flex;gap:12px;justify-content:center}.title-actions button{padding:8px 34px 11px;background:var(--paper);border:1.7px solid var(--pen);border-radius:var(--wobble);box-shadow:2px 3px #623c1e2e;font:400 23px/1 var(--hand)}.title-actions button.primary{background:repeating-linear-gradient(118deg,var(--sun) 0 2.5px,rgba(244,190,62,.4) 2.5px 3.6px)}.title-actions button:disabled{opacity:.7;cursor:progress}.title-actions button:hover{filter:brightness(1.06)}.title-card .keys{margin:22px 0 0;font-size:16px;color:var(--dim)}#fatal{position:fixed;inset:0;display:grid;place-items:center;background:var(--page)}#fatal .plate{padding:22px 30px;max-width:560px}#fatal h2{margin:0 0 8px;font:400 27px/1.2 var(--hand)}#fatal p{margin:0;color:var(--dim);white-space:pre-wrap;font:14px/1.35 ui-monospace,Menlo,monospace}@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}[data-hint]:after{animation:none;opacity:.6}.bar.hp.low{animation:none}}@media(max-width:520px){.title-card{padding:22px 20px 20px}.title-card h1{font-size:clamp(40px,13vw,60px)}.title-card .tag{font-size:20px;margin-bottom:16px}.title-actions{flex-wrap:wrap}.title-card .keys{margin-top:16px}}@media(max-height:430px){.title-card{padding:12px 40px 14px}.title-card h1{font-size:50px}.title-card .tag{margin:0 0 12px;font-size:20px}.title-card .keys{margin-top:12px}}#stick{display:none}body.touch{position:fixed;inset:0;overscroll-behavior:none;touch-action:manipulation;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}body.touch #status,body.touch #target,body.touch #compass,body.touch #tracker,body.touch #log,body.touch #toast,body.touch #hotbar,body.touch #guide,body.touch #menu,body.touch #prompt{position:absolute}body.touch #status{left:16px;top:16px;width:306px}body.touch #target{left:50%;top:16px;transform:translate(-50%);width:280px}body.touch #compass{right:16px;top:16px;width:176px}body.touch #tracker{right:16px;top:262px;width:176px}body.touch #log{left:16px;bottom:16px;width:330px}body.touch #toast{left:50%;top:21%;transform:translate(-50%)}body.touch #guide{left:50%;bottom:104px;transform:translate(-50%)}body.touch #menu{right:16px;bottom:16px}body.touch #prompt{left:50%;transform:translate(-50%);bottom:calc(60 * var(--u) + var(--sb))}body.touch #stick{display:block;position:absolute;pointer-events:auto;touch-action:none}#stick .base{position:absolute;width:calc(27 * var(--u));height:calc(27 * var(--u));border-radius:50%;border:2px solid var(--pen);background:#f1ebdc6b;box-shadow:0 0 0 3px #f1ebdcd9,0 0 0 4.4px #623c1e8c,inset 0 0 0 1px #623c1e4d}#stick .nub{position:absolute;left:50%;top:50%;width:calc(12 * var(--u));height:calc(12 * var(--u));margin:calc(-6 * var(--u)) 0 0 calc(-6 * var(--u));border-radius:50%;background:var(--paper);border:2px solid var(--pen);box-shadow:inset 0 0 0 3px var(--paper),inset 0 0 0 4.4px #d6463480,2px 3px #623c1e2e}#stick.held .nub{background:#ffe9a8}body.touch #hotbar{left:auto;right:var(--sr);bottom:var(--sb);transform:none;display:block;width:0;height:0;padding:0}body.touch .sep,body.touch .slot .key{display:none}body.touch .slot{position:absolute;width:calc(12.5 * var(--u));height:calc(12.5 * var(--u));border-radius:50%;touch-action:none;box-shadow:0 0 0 2.5px #f1ebdcd9,2px 3px #623c1e33}body.touch .slot svg{inset:17%;width:66%;height:66%}body.touch .slot .cool{border-radius:50%}body.touch .slot .count{right:-4px;bottom:-4px;min-width:22px;padding:0 4px;border:1.2px solid var(--pen);border-radius:9px;text-align:center;line-height:17px}body.touch .slot.act{right:calc(6 * var(--u));bottom:calc(4.5 * var(--u));width:calc(18.5 * var(--u));height:calc(18.5 * var(--u));border-width:2.2px;box-shadow:inset 0 0 0 3px var(--paper),inset 0 0 0 4.6px #d6463480,0 0 0 2.5px #f1ebdcd9,2px 3px #623c1e33}body.touch .slot.act svg{inset:20%;width:60%;height:60%}.slot.act .i-talk,.slot.act.talk .i-attack{display:none}.slot.act.talk .i-talk{display:block}.slot.act.idle svg{opacity:.5}body.touch .slot.s0{right:calc(31.5 * var(--u));bottom:calc(7.5 * var(--u))}body.touch .slot.s1{right:calc(27.2 * var(--u));bottom:calc(20.7 * var(--u))}body.touch .slot.s2{right:calc(15.95 * var(--u));bottom:calc(28.9 * var(--u))}body.touch .slot.s3{right:calc(2.05 * var(--u));bottom:calc(28.9 * var(--u))}body.touch .slot.next{right:calc(44 * var(--u));bottom:calc(19.4 * var(--u));width:calc(11 * var(--u));height:calc(11 * var(--u))}body.touch .slot.d0,body.touch .slot.d1{width:calc(11.5 * var(--u));height:calc(11.5 * var(--u))}body.touch .fl{font-size:22px;-webkit-text-stroke-width:3px}body.touch .fl.crit{font-size:30px}body.touch .fl.heal,body.touch .fl.xp,body.touch .fl.miss{font-size:18px}body.touch .np{font-size:14px;padding:0 8px 2px}body.touch .np small{font-size:13px}body.touch .panel,body.touch .panel.left,body.touch .panel.right{left:50%;right:auto;top:calc(50% + (var(--st) - var(--sb)) / 2);transform:translate(-50%,-50%);width:min(430px,calc(100vw - 16px - var(--sl) - var(--sr)));max-height:calc(var(--vh) - 16px - var(--st) - var(--sb))}body.touch .panel .body{touch-action:pan-y;overscroll-behavior:contain}body.touch .panel .x{width:44px;height:44px;font-size:26px}body.touch .plus{width:44px;height:44px}body.touch .attr{grid-template-columns:1fr auto 44px}body.touch .btn{min-height:44px;padding:8px 16px 10px}@media(orientation:portrait){body.touch{--u: clamp(3.4px, 1.026vw, 4.9px);--status-h: 86px;--below: calc(var(--view-h) + var(--status-h) + 14px)}body.touch:not(.titled){--view-h: clamp(56.25vw, calc(var(--vh) - 60 * var(--u) - 224px - var(--sb)), 80vw)}body.touch:not(.titled) #ui:before{content:"";position:absolute;left:0;right:0;top:var(--view-h);border-top:1.8px solid var(--pen);box-shadow:0 3.4px 0 -1px #623c1e4d}body.touch #target{left:8px;top:calc(8px + var(--st));transform:none;width:min(200px,52vw);padding:5px 12px 9px;gap:4px}body.touch #target .who{font-size:17px}body.touch #compass{right:8px;top:calc(8px + var(--st));width:84px}body.touch #map-ring{width:84px;height:84px}body.touch #toast{top:calc(var(--view-h) - 10px);transform:translate(-50%,-100%);padding:7px 20px 9px;width:max-content;max-width:calc(100vw - 24px)}body.touch #toast strong{font-size:24px}body.touch #toast span{font-size:16px}body.touch #status{left:8px;right:8px;top:calc(var(--view-h) + 8px);width:auto;height:var(--status-h);padding:8px 14px 8px 10px}body.touch #pname{visibility:hidden}body.touch.boon #place .dim{display:none}body.touch #place{position:fixed;left:76px;top:calc(var(--view-h) + 16px);padding:0;background:none;border:0;box-shadow:none;font-size:19px;line-height:1.1;max-width:calc(100vw - 170px);flex-wrap:nowrap;overflow:hidden}body.touch .hud-notes{position:absolute;left:8px;right:8px;top:var(--below);bottom:calc(60 * var(--u) + var(--sb));display:flex;flex-direction:column;gap:6px;pointer-events:none}body.touch .hud-notes #tracker,body.touch .hud-notes #guide,body.touch .hud-notes #log,body.touch .hud-notes #prompt{position:relative;inset:auto;transform:none;flex:none}body.touch .hud-notes #tracker{align-self:flex-start;width:auto;max-width:100%;padding:3px 12px 5px;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:8px;align-items:baseline}body.touch .hud-notes #tracker .tracker-text{grid-column:2}body.touch .hud-notes #guide{width:auto;max-width:none;padding:6px 10px 8px 14px}body.touch .hud-notes #guide p{font-size:16px}body.touch .hud-notes #log{flex:1 1 auto;min-height:0;width:auto;justify-content:flex-end;overflow:hidden}body.touch .hud-notes #prompt{align-self:center}body.touch #menu{left:8px;right:auto;top:auto;bottom:calc(46.5 * var(--u) + var(--sb));flex-direction:row;gap:calc(1.6 * var(--u))}body.touch #menu button{width:calc(11 * var(--u));height:calc(11 * var(--u))}body.touch .slot.d0{right:calc(17.5 * var(--u));bottom:calc(46.5 * var(--u))}body.touch .slot.d1{right:calc(3 * var(--u));bottom:calc(46.5 * var(--u))}body.touch #stick{left:0;bottom:var(--sb);width:calc(100vw - 56 * var(--u));height:calc(44 * var(--u))}body.touch #stick .base{left:calc(50% - 13.5 * var(--u));top:calc(50% - 13.5 * var(--u))}}@media(orientation:landscape){body.touch{--u: clamp(3.3px, 1.03vh, 4.8px)}body.touch #status{left:calc(10px + var(--sl));top:8px;width:226px;padding:7px 12px 7px 9px;gap:9px}body.touch .badge{width:38px;height:38px;font-size:21px}body.touch .bars{gap:3px}body.touch .who{font-size:17px}body.touch .coin{font-size:15px}body.touch .meter b{font-size:14px;min-width:54px}body.touch .bar.xp{height:6px}body.touch #menu{left:calc(10px + var(--sl));right:auto;top:98px;bottom:auto;flex-direction:row;gap:4px}body.touch #menu button{width:42px;height:42px}body.touch #tracker{left:calc(10px + var(--sl));right:auto;top:146px;width:auto;max-width:226px;padding:3px 12px 5px;display:flex;gap:8px;align-items:baseline;white-space:nowrap}body.touch #target{top:8px;width:210px;padding:5px 14px 9px;gap:4px}body.touch #compass{right:calc(10px + var(--sr));top:8px;width:auto;gap:5px;justify-items:end}body.touch #map-ring{width:96px;height:96px}body.touch #place{padding:2px 10px 4px;font-size:16px;gap:7px}body.touch #place .dim{font-size:14px}body.touch #toast{top:8px;padding:6px 24px 8px;max-width:calc(100vw - 500px)}body.touch #toast strong{font-size:25px}body.touch #log{display:flex;left:50%;right:auto;transform:translate(-50%);bottom:calc(8px + var(--sb));width:max-content;max-width:calc(100vw - 144 * var(--u));align-items:center}body.touch #log p{align-self:center;font-size:15px}body.touch #guide{top:66px;bottom:auto;max-width:calc(100vw - 500px);padding:6px 10px 8px 14px;gap:10px}body.touch #guide p{font-size:16px}body.touch #stick{left:0;bottom:0;width:40vw;height:52vh}body.touch #stick .base{left:calc(var(--sl) + 9 * var(--u));bottom:calc(var(--sb) + 7 * var(--u))}body.touch .slot.d0{right:calc(60.5 * var(--u));bottom:calc(3 * var(--u))}body.touch .slot.d1{right:calc(46 * var(--u));bottom:calc(3 * var(--u))}}@media(orientation:landscape)and (max-width:739px){body.touch #target{width:176px}body.touch #toast{left:calc(246px + var(--sl));right:calc(124px + var(--sr));top:8px;transform:none;max-width:none}body.touch #guide{left:calc(246px + var(--sl));right:calc(124px + var(--sr));top:8px;transform:none;width:auto;max-width:none}body.touch #log{left:calc(10px + var(--sl));transform:none;bottom:auto;top:182px;max-width:46vw;max-height:64px;overflow:hidden;align-items:flex-start;justify-content:flex-end}body.touch #log p{align-self:flex-start}}:root{--ui-scale: 1;--ts: 1;--hud-opacity: 1;--r-common: #7a5f48;--r-magic: #3f64b3;--r-rare: #8a6a08;--r-legendary: #c8561a;--r-unique: #8a5a2b;--good: #2f6e2a;--bad: #b3341f;--ward: #4f86b4}body.font-legible{--hand: "Atkinson Hyperlegible", system-ui, -apple-system, "Segoe UI", sans-serif}body.font-legible .title-card h1{font-family:Atkinson Hyperlegible,sans-serif}body.contrast{--paper: #ffffff;--page: #ffffff;--ink: #000000;--pen: #000000;--dim: #2b2b2b;--faint: rgba(0, 0, 0, .8);--red-ink: #9a1c08;--blue-ink: #133f8f}body.contrast .plate,body.contrast .slot,body.contrast .btn,body.contrast .cell{border-width:2.2px;box-shadow:none}body.contrast .np{background:#fff;border-width:2px;color:#000}body.calm *,body.calm *:before,body.calm *:after{transition-duration:.01s!important;animation:none!important}#panels>.panel,#panels>.overlay,.tooltip,.confirm,#title .title-card{zoom:calc(var(--ui-scale) * var(--ts))}#app{position:fixed;inset:0;pointer-events:none}#title,.scrim,#panels>*,.tooltip{pointer-events:auto}#panels{z-index:3}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.good{color:var(--good)}.bad{color:var(--bad)}.small{font-size:15px}.ico{display:inline-block;line-height:0}.ico svg{width:100%;height:100%}.btn.small{padding:3px 12px 5px;font-size:15px}.btn.danger{background:repeating-linear-gradient(118deg,#f0a090 0 2.5px,#d6463440 2.5px 3.6px)}.btn.on,.chip.on{background:repeating-linear-gradient(118deg,var(--sun) 0 2.5px,rgba(244,190,62,.4) 2.5px 3.6px)}.link{background:none;border:0;padding:0;color:var(--blue-ink);text-decoration:underline;text-underline-offset:3px}.coin:before{content:"";display:inline-block;width:10px;height:10px;margin-right:5px;border-radius:50%;background:var(--sun);border:1.3px solid var(--pen);vertical-align:-1px}.meter .ico{flex:none;width:15px;height:15px}.bar .ward{position:absolute;inset:0;transform-origin:left;background:repeating-linear-gradient(28deg,#4f86b4e6 0 2px,#f1ebdc66 2px 4px);border-right:1.4px solid var(--ward)}.bar.res i{background:repeating-linear-gradient(118deg,var(--res, #4f86b4) 0 2.5px,color-mix(in srgb,var(--res, #4f86b4) 40%,transparent) 2.5px 3.6px)}.buffs{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:4px}.buffs li{position:relative;padding:0 6px 1px;font-size:13px;line-height:16px;border:1.2px solid var(--blue-ink);border-radius:var(--wobble);color:var(--blue-ink);overflow:hidden}.buffs li.debuff{border-color:var(--red-ink);color:var(--red-ink)}.buffs li .t{position:absolute;left:0;bottom:0;height:2px;width:100%;background:currentColor;transform-origin:left}#target .affixes{font-size:14px;color:var(--red-ink);margin-top:-4px}#target.boss{border-width:2.2px}#target.boss .who{font-size:21px}#target.boss .bar{height:15px}#prompt{padding:6px 16px 8px 8px;font-size:18px;display:flex;gap:10px;align-items:center;white-space:nowrap}#prompt .key{min-width:32px;padding:2px 8px 4px;background:var(--paper);border:1.4px solid var(--pen);border-radius:var(--wobble);font:inherit}#tracker .tracker-text+.tracker-text{margin-top:4px;padding-top:4px;border-top:1px dotted var(--faint)}#threats{position:absolute;left:0;top:0;right:0;height:var(--view-h);pointer-events:none;overflow:hidden;z-index:1}.threat{position:absolute;left:0;top:0;width:34px;height:22px;background:var(--danger-pencil, #e2b034);clip-path:polygon(0 20%,60% 20%,60% 0,100% 50%,60% 100%,60% 80%,0 80%);filter:drop-shadow(0 0 1.5px #623c1e) drop-shadow(0 0 1.5px #623c1e)}#fps{font:13px ui-monospace,Menlo,monospace;color:var(--ink);background:var(--paper);padding:0 6px;border-radius:3px}.caption{color:var(--blue-ink)}#hotbar .slot{width:52px;height:52px}#hotbar .slot .ico{position:absolute;inset:7px;width:auto;height:auto}#hotbar .slot .ico svg{position:static;width:100%;height:100%}#menu button.on{background:#ffe9a8}#menu button .ico{width:26px;height:26px}body.touch .slot .ico{position:absolute;inset:17%}body.touch .slot.act .ico{inset:20%}body.touch .slot.s4{right:calc(40 * var(--u));bottom:calc(32 * var(--u))}body.touch .slot.s0 .key,body.touch .slot.s4 .key{display:none}.np em{display:block;font-style:normal;font-size:13px;color:var(--red-ink);line-height:1.1}.np.boss{border-width:2.4px;color:#5a1a10;font-size:18px}.np .mini{position:relative}.np .mini b{position:absolute;inset:0;transform-origin:left;background:#4f86b4b3;transform:scaleX(0)}.np.loot{color:var(--rc, var(--ink));border-color:var(--rc, var(--pen))}.np.loot.r-legendary,.np.loot.r-unique{border-width:2.2px;font-size:15px}.np.loot.gold{color:var(--ink)}.fl.dot{font-size:19px;color:#d8c8a8;-webkit-text-stroke-width:2px}.panel .head-actions{display:flex;gap:8px;align-items:center}.cell{color:var(--rc, var(--pen))}.cell.r-magic,.cell.r-rare,.cell.r-legendary,.cell.r-unique{border-color:var(--rc);border-width:2px}.cell.r-legendary,.cell.r-unique{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--rc) 25%,transparent)}.cell .ico{position:absolute;inset:12%}.cell .art{position:absolute;left:2px;top:2px;display:block;width:calc(100% - 4px);height:calc(100% - 4px);border-radius:5px}.cell.junk .art{filter:grayscale(.8)}.cell .ico.ghost{opacity:.55}.cell.sel{outline:3px solid var(--focus);outline-offset:1px}.cell.junk{opacity:.55;background:repeating-linear-gradient(135deg,transparent 0 6px,rgba(179,52,31,.15) 6px 8px)}.cell.dim{opacity:.4}.cell .new{position:absolute;right:2px;top:0;font-size:13px;color:var(--vermilion)}.cell.empty{border-style:dashed;border-color:var(--faint)}.doll-row{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start}.doll{display:grid;grid-template-columns:repeat(3,52px);grid-template-rows:repeat(4,52px);gap:6px}.doll .cell{width:52px;height:52px}.d-helm{grid-area:1 / 2}.d-amulet{grid-area:1 / 3}.d-mainhand{grid-area:2 / 1}.d-chest{grid-area:2 / 2}.d-offhand{grid-area:2 / 3}.d-gloves{grid-area:3 / 1}.d-legs{grid-area:3 / 2}.d-ring1{grid-area:3 / 3}.d-boots{grid-area:4 / 2}.d-ring2{grid-area:4 / 3}.doll-side{display:grid;gap:10px}.sheet.small{font-size:15px;grid-template-columns:1fr}.bag{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:4px}.bag .cell{border-radius:4px}.sel-actions{display:grid;gap:6px;padding:8px 10px;border:1.2px solid var(--faint);border-radius:var(--wobble)}.sel-name{font-size:18px}.sel-actions .btns,.gamble{display:flex;flex-wrap:wrap;gap:6px}.mats{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:15px}.mat{display:inline-flex;align-items:center;gap:4px}.mat .ico{width:20px;height:20px}.attrs{display:grid;gap:6px}.attrs .attr{grid-template-columns:1fr auto}.attr.primary{border-color:var(--red-ink)}.todo{margin:0;padding-left:18px;display:grid;gap:4px}.enchant{display:grid;gap:8px}.btn.line{text-align:left}.rarity-key{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:16px}.tooltip{position:fixed;z-index:20;width:max-content;max-width:300px;padding:10px 14px 12px;pointer-events:none;font-size:16px}.tooltip.wide{max-width:340px}.itip{display:grid;gap:4px}.itip-head{display:grid;grid-template-columns:88px 1fr;gap:12px;align-items:center;margin-bottom:2px}.itip-art{display:block;width:88px;height:88px;border-radius:9px;border:1.6px solid var(--rc)}.itip-name{font:400 21px/1.15 var(--hand);color:var(--rc)}.itip-type{color:var(--rc);font-size:15px}.itip-power{color:var(--dim);font-size:14px}.itip-main b{font-weight:400;font-size:19px}.itip-affixes{margin:2px 0;padding:0;list-style:none;display:grid;gap:2px}.itip-affixes li:before{content:"◆ ";color:var(--rc);font-size:11px}.itip-affixes li.implicit{color:var(--dim)}.itip-affixes li.implicit:before{content:"◇ "}.itip-affixes li.greater:before{content:"★ ";color:var(--sun)}.itip-legend{margin:2px 0;color:#a14412}body.contrast .itip-legend{color:#7a2c00}.itip-flavor{margin:0;color:var(--dim);font-style:italic}.itip-foot{display:flex;justify-content:space-between;gap:12px;font-size:15px;border-top:1px dotted var(--faint);padding-top:4px}.itip-compare{border-top:1.2px solid var(--pen);padding-top:4px}.itip-compare ul{margin:2px 0 0;padding:0;list-style:none;display:grid;gap:1px;font-size:15px}.setting{display:grid;grid-template-columns:1fr auto;gap:4px 16px;align-items:center;padding:8px 0;border-bottom:1px dotted var(--faint)}.setting strong{font-weight:400;font-size:18px;display:block}.setting small{display:block;color:var(--dim);font-size:14px;line-height:1.25}.setting.slider{grid-template-columns:1fr minmax(120px,200px) 52px}.setting output{text-align:right;font-size:15px}.setting input[type=range]{width:100%;accent-color:var(--vermilion)}.toggle{cursor:pointer;position:relative}.toggle input{position:absolute;opacity:0;width:44px;height:26px;right:0;margin:0;cursor:pointer}.toggle i{width:46px;height:26px;border:1.6px solid var(--pen);border-radius:14px;background:var(--paper);position:relative}.toggle i:after{content:"";position:absolute;left:3px;top:3px;width:17px;height:17px;border-radius:50%;background:var(--pen);transition:transform .15s ease}.toggle input:checked+i{background:repeating-linear-gradient(118deg,var(--leaf) 0 2.5px,rgba(94,156,78,.35) 2.5px 3.6px)}.toggle input:checked+i:after{transform:translate(20px)}.toggle input:focus-visible+i{outline:3px solid var(--focus);outline-offset:2px}.choice{grid-template-columns:1fr}.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{padding:4px 12px 6px;background:var(--paper);border:1.4px solid var(--pen);border-radius:var(--wobble);font-size:16px}.tabs{display:flex;flex-direction:column;gap:6px}.tabs.row{flex-direction:row;flex-wrap:wrap}.tab{text-align:left;padding:7px 14px 9px;background:var(--paper);border:1.4px solid var(--faint);border-radius:var(--wobble);font-size:18px}.tab.on{border-color:var(--pen);background:repeating-linear-gradient(118deg,var(--sun) 0 2.5px,rgba(244,190,62,.4) 2.5px 3.6px)}.overlay{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(1120px,calc(100vw - 24px));height:min(820px,calc(100vh - 24px));display:flex;flex-direction:column;overflow:hidden}.overlay>header{display:flex;justify-content:space-between;align-items:center;margin:0 16px;padding:12px 0 9px 8px;border-bottom:1.4px solid var(--pen)}.overlay h2{margin:0;font:400 28px/1.1 var(--hand)}.overlay h3{margin:6px 0 2px;font:400 21px/1.1 var(--hand);color:var(--red-ink)}.overlay .x{width:32px;height:32px;background:var(--paper);border:1.4px solid var(--pen);border-radius:var(--wobble);font:400 20px/1 var(--hand)}.overlay .head-actions{display:flex;gap:10px;align-items:center}.overlay .body{padding:14px 22px 20px;overflow-y:auto;display:grid;gap:12px}.points{color:var(--red-ink);font-size:19px}.tree-layout{flex:1;min-height:0;display:grid;grid-template-columns:1fr 320px}.branches{overflow-y:auto;padding:8px 14px 20px 26px;display:grid;gap:10px;align-content:start;position:relative}.branches:before{content:"";position:absolute;left:13px;top:18px;bottom:18px;border-left:2px solid var(--pen)}.branch{position:relative;padding:6px 0 8px 14px}.branch:before{content:"";position:absolute;left:-14px;top:18px;width:22px;border-top:2px solid var(--pen)}.branch.shut{opacity:.6}.branch h3{color:var(--ink)}.branch h3 small{font-size:15px;color:var(--red-ink)}.nodes{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:flex-start}.skill-group{display:flex;gap:6px;align-items:center;padding:4px 6px;border:1.2px dashed var(--faint);border-radius:var(--wobble)}.subs{display:flex;flex-direction:column;gap:4px}.node{position:relative;width:40px;height:40px;padding:0;background:var(--paper);border:1.6px solid var(--faint);border-radius:50%}.node.big{width:58px;height:58px;border-radius:var(--wobble)}.node.k-passive,.node.k-key{width:46px;height:46px;border-radius:8px 3px}.node.k-key{border-style:double;border-width:4px}.node .ico{position:absolute;inset:14%}.node.has{border-color:var(--pen);background:#fff6dc;box-shadow:0 0 0 2px var(--sun)}.node.can{border-color:var(--pen);border-style:dashed}.node.has.can{border-style:solid}.node.sel{outline:3px solid var(--focus);outline-offset:2px}.node:not(.has) .ico{opacity:.55;filter:grayscale(.6)}.node .tag{position:absolute;left:-4px;top:-4px;min-width:16px;padding:0 3px;background:var(--paper);border:1.2px solid var(--pen);border-radius:6px;font-size:12px;line-height:14px}.node .rank{position:absolute;right:-6px;bottom:-6px;padding:0 4px;background:var(--paper);border:1.2px solid var(--pen);border-radius:6px;font-size:12px;line-height:14px}.detail{border-left:1.4px solid var(--pen);padding:14px 18px;overflow-y:auto}.node-detail{display:grid;gap:10px}.node-detail h3{margin:0;color:var(--ink);font-size:24px}.node-detail p{margin:0}.bar-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.slotpick{display:grid;gap:0;text-align:center;padding:4px 6px 6px;font-size:14px}.slotpick b{font-weight:400;font-size:13px;color:var(--dim)}.settings-layout{flex:1;min-height:0;display:grid;grid-template-columns:200px 1fr;gap:18px;padding:14px 18px 18px}.settings-body{overflow-y:auto;padding-right:8px}.settings-body h3{margin-top:16px}.bindings{display:grid;gap:2px;margin-bottom:8px}.binding{display:grid;grid-template-columns:1fr 96px 96px 96px;gap:6px;align-items:center;padding:3px 0;border-bottom:1px dotted var(--faint)}.binding .key{padding:3px 6px 5px;background:var(--paper);border:1.3px solid var(--pen);border-radius:var(--wobble);font-size:15px}.binding .key.pad{border-style:dashed}.binding .key.wait{background:#ffe9a8}.btn.file{position:relative;overflow:hidden;text-align:center}.btn.file input{position:absolute;inset:0;opacity:0;cursor:pointer}.overlay.menu{width:min(380px,calc(100vw - 24px));height:auto;padding:18px 26px 22px;display:grid;gap:10px}.overlay.menu h2{text-align:center}.overlay.help{width:min(640px,calc(100vw - 24px));height:auto;max-height:calc(100vh - 24px)}.scrim{position:fixed;inset:0;z-index:30;display:grid;place-items:center;background:#e8e2d499}.confirm{width:min(440px,calc(100vw - 32px));padding:18px 24px 20px;display:grid;gap:12px}.confirm h2{margin:0;font:400 26px/1.15 var(--hand)}.confirm p{margin:0}#title{z-index:4}.title-actions{flex-wrap:wrap}.title-actions button{font-size:21px}.title-card h2{margin:0 0 12px;font:400 32px/1.1 var(--hand)}.title-card.heroes,.title-card.create{text-align:left;width:min(720px,calc(100vw - 32px));display:grid;gap:14px;padding:24px 30px 26px;max-height:calc(100vh - 32px);overflow-y:auto}.hero-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}.hero{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}.hero-play{display:grid;text-align:left;padding:8px 14px 10px;background:var(--paper);border:1.5px solid var(--pen);border-radius:var(--wobble)}.hero-play strong{font-weight:400;font-size:22px}.hero-play span{color:var(--dim);font-size:15px}.hero-play:hover{background:#ffe9a8}.classes{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.class-card{position:relative;min-width:0;display:grid;gap:4px;justify-items:start;text-align:left;padding:10px 14px 12px;background:var(--paper);border:1.6px solid var(--faint);border-radius:var(--wobble)}.class-art{display:block;justify-self:stretch;width:100%;aspect-ratio:6 / 5;border-radius:8px;border:1.2px solid var(--faint)}.class-card.on .class-art{border-color:var(--pen)}.class-card strong{font-weight:400;font-size:24px}.class-card small{color:var(--dim);font-size:15px}.class-level{position:absolute;top:4px;right:4px;padding:0 8px;font:700 12px/20px Atkinson Hyperlegible,sans-serif;font-style:normal;color:#fff;background:#1f8fb0;border:1.5px solid var(--pen);border-radius:999px}.class-card.on{border-color:var(--pen);border-width:2.4px;background:#fff6dc}.class-skills{display:flex;gap:4px}.class-skills .ico{width:30px;height:30px}.about{margin:0}.name-field{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;font-size:18px}.name-field input{font:inherit;padding:6px 10px;background:var(--paper);border:1.5px solid var(--pen);border-radius:var(--wobble);color:var(--ink)}@media(max-width:640px){.classes{grid-template-columns:repeat(2,minmax(0,1fr))}.class-card strong{font-size:20px}.tree-layout{grid-template-columns:1fr;grid-template-rows:1fr auto}.detail{border-left:0;border-top:1.4px solid var(--pen);max-height:42vh}.settings-layout{grid-template-columns:1fr}.tabs{flex-direction:row;flex-wrap:wrap}.binding{grid-template-columns:1fr 72px 72px 72px}.doll-row{grid-template-columns:1fr}}.hud-col,.hud-dock,.hud-row{pointer-events:none}body.touch .hud-col,body.touch .hud-dock,body.touch .hud-row{display:contents}body.touch #ui section,body.touch #ui nav{zoom:var(--ui-scale)}body.touch #log,body.touch #toast,body.touch #guide{zoom:calc(var(--ui-scale) * var(--ts))}#ui section,#ui nav{opacity:var(--hud-opacity)}#ui #toast:not(.show){opacity:0}body:not(.touch){--hl: 330px;--hr: 200px;--dock: 236px}body:not(.touch) .hud-col,body:not(.touch) .hud-dock{position:absolute;z-index:2;zoom:var(--ui-scale);display:flex;flex-direction:column;gap:10px}body:not(.touch) .hud-left{left:16px;top:16px;bottom:var(--dock);width:var(--hl)}body:not(.touch) .hud-right{right:16px;top:16px;bottom:var(--dock);width:var(--hr);align-items:flex-end}body:not(.touch) .hud-center{top:16px;left:50%;transform:translate(-50%);width:min(420px,calc(100vw - (2*(max(var(--hl),var(--hr)) + 44px))));align-items:center}body:not(.touch) .hud-dock{left:16px;right:16px;bottom:16px;align-items:center;justify-content:flex-end}body:not(.touch) .hud-row{display:flex;align-items:flex-end;justify-content:center;gap:18px;flex-wrap:wrap-reverse;max-width:100%}body:not(.touch) #log,body:not(.touch) #toast,body:not(.touch) #guide{zoom:var(--ts)}body:not(.touch) #status{width:100%}body:not(.touch) #target,body:not(.touch) #toast{width:100%}body:not(.touch) #toast strong{font-size:27px}body:not(.touch) #log{flex:1 1 auto;min-height:0;overflow:hidden}body:not(.touch) #compass{width:auto}body:not(.touch) #map-ring{width:calc(var(--hr) - 24px);height:calc(var(--hr) - 24px)}body:not(.touch) #place{max-width:var(--hr)}body:not(.touch) #tracker{width:100%}body:not(.touch) #menu{flex-direction:row;gap:7px;padding-bottom:2px}body:not(.touch) #menu button{width:44px;height:44px}body:not(.touch) #guide{max-width:min(600px,100%)}@media(max-width:1080px){body:not(.touch){--hl: 268px;--hr: 168px}}@media(max-width:880px){body:not(.touch){--hl: 236px;--hr: 150px;--dock: 290px}body:not(.touch) #hotbar .slot{width:46px;height:46px}}@media(max-height:640px){body:not(.touch){--hr: 150px}}body:not(.touch) .panel{top:16px;transform:none;max-height:calc(100vh - 32px)}body:not(.touch) .panel.left{left:16px;right:auto;width:min(400px,calc(50vw - 24px))}body:not(.touch) .panel.right{right:16px;left:auto;width:min(400px,calc(50vw - 24px))}body:not(.touch) .panel.wide{width:min(560px,calc(50vw - 24px))}body.touch #fps{position:absolute;left:4px;bottom:2px}#title.side{justify-items:start;padding-left:clamp(16px,4vw,64px)}#title.side .title-card.create{width:min(540px,calc(100vw - 32px))}@media(max-width:760px){#title.side{justify-items:center;padding-left:0}}.swatches{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.swatches>span{min-width:64px;font-size:18px}.swatch{width:30px;height:30px;border-radius:50%;border:1.6px solid var(--pen);padding:0;box-shadow:inset 0 0 0 3px var(--paper);cursor:pointer}.swatch.on{outline:3px solid var(--pen);outline-offset:2px}.bar.food i{background:repeating-linear-gradient(118deg,#d98a2b 0 2.5px,#d98a2b59 2.5px 3.6px)}.bar.food.low{border-color:var(--red-ink);box-shadow:0 0 0 2px #b3341f80;animation:low 1.9s ease-in-out infinite}.food-ico{flex:none;width:15px;height:15px;display:grid;place-items:center;font-size:12px;line-height:1;color:#a85f10;border:1.2px solid #a85f10;border-radius:50%}#starve{position:fixed;inset:0;pointer-events:none;z-index:1;box-shadow:inset 0 0 90px 34px #961e128c}#starve.warn{box-shadow:inset 0 0 70px 20px #961e124d}#survival{padding:8px 10px 7px;display:grid;gap:6px}.sv-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:16px;line-height:1.15}.sv-head strong{font-weight:400;color:var(--red-ink);white-space:nowrap}.sv-head .dim{font-size:13.5px;text-align:right}.sv-items{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.sv-item{min-height:46px;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:5px;padding:5px 7px;background:var(--paper);border:1.4px solid var(--pen);border-radius:var(--wobble);font-size:15px;line-height:1.1;touch-action:manipulation}.sv-item b{font-weight:400;font-size:17px}.sv-item:active,.sv-btn:active{background:#ffe9a8}.sv-ico{width:16px;height:16px;flex:none;border:1.3px solid var(--pen)}.sv-ico.wood{background:repeating-linear-gradient(90deg,#a9743f 0 3px,#8a5a2b 3px 5px);border-radius:3px}.sv-ico.stone{background:#9a958c;border-radius:45% 55% 50% 50%/60% 60% 40% 40%}.sv-ico.berry{background:radial-gradient(circle at 35% 35%,#e87a8a 0 3px,#c63e5a 4px);border-radius:50%}.sv-ico.roasted{background:radial-gradient(circle at 35% 35%,#f0a35e 0 3px,#b35a1e 4px);border-radius:50%}.sv-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.sv-btn{min-height:44px;padding:5px 2px;background:var(--paper);border:1.4px solid var(--faint);border-radius:var(--wobble);font-size:15.5px;line-height:1.1;color:var(--dim);touch-action:manipulation}.sv-btn.ready{border-color:var(--pen);color:var(--ink);background:repeating-linear-gradient(118deg,#f4be3e8c 0 2.5px,#f4be3e2e 2.5px 3.6px)}.sv-msg{margin:0;font-size:14.5px;line-height:1.25;color:var(--ink);min-height:18px}@media(orientation:portrait){body.touch{--status-h: 114px}body.touch:not(.titled){--view-h: clamp(56.25vw, calc(var(--vh) - 60 * var(--u) - 356px - var(--sb)), 80vw)}body.touch .hud-notes #survival{position:relative;flex:none}body.touch .hud-notes #tracker{display:none}body.touch #survival{padding:6px 8px 5px;gap:5px}body.touch .sv-item{min-height:42px;font-size:14px;padding:4px 5px;gap:4px;white-space:nowrap}body.touch .sv-ico{width:13px;height:13px}body.touch .sv-btn{min-height:42px;font-size:14.5px;white-space:nowrap}body.touch .hud-notes #guide{padding:4px 8px 5px 10px}body.touch .hud-notes #guide p{font-size:14.5px}}@media(orientation:landscape){body.touch #survival{position:absolute;left:calc(10px + var(--sl));top:192px;width:238px}body.touch #menu{top:140px}body.touch #tracker{top:192px;left:calc(258px + var(--sl))}}
/*$vite$:1*/`,document.head.appendChild(Lr);var Qs=typeof document<"u"?document.currentScript:null;const $p="modulepreload",Fp=function(a,e){return new URL(a,e).href},Ip={},l0=function(e,t,o){let s=Promise.resolve();function n(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return s.then(r=>{for(const i of r||[])i.status==="rejected"&&n(i.reason);return e().catch(n)})};var Oo,K,$r,Fr,Gt,Ir,Dr,Ur,Js,jo,Ja,Nr,en,tn,an,Go={},Wo=[],c0=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,eo=Array.isArray;function qt(a,e){for(var t in e)a[t]=e[t];return a}function on(a){a&&a.parentNode&&a.parentNode.removeChild(a)}function Ca(a,e,t){var o,s,n,r={};for(n in e)n=="key"?o=e[n]:n=="ref"?s=e[n]:r[n]=e[n];if(arguments.length>2&&(r.children=arguments.length>3?Oo.call(arguments,2):t),typeof a=="function"&&a.defaultProps!=null)for(n in a.defaultProps)r[n]===void 0&&(r[n]=a.defaultProps[n]);return Ko(a,r,o,s,null)}function Ko(a,e,t,o,s){var n={type:a,props:e,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++$r,__i:-1,__u:0};return s==null&&K.vnode!=null&&K.vnode(n),n}function he(a){return a.children}function kt(a,e){this.props=a,this.context=e}function la(a,e){if(e==null)return a.__?la(a.__,a.__i+1):null;for(var t;e<a.__k.length;e++)if((t=a.__k[e])!=null&&t.__e!=null)return t.__e;return typeof a.type=="function"?la(a):null}function d0(a){if(a.__P&&a.__d){var e=a.__v,t=e.__e,o=[],s=[],n=qt({},e);n.__v=e.__v+1,K.vnode&&K.vnode(n),sn(a.__P,n,e,a.__n,a.__P.namespaceURI,32&e.__u?[t]:null,o,t??la(e),!!(32&e.__u),s),n.__v=e.__v,n.__.__k[n.__i]=n,Vr(o,n,s),e.__e=e.__=null,n.__e!=t&&Hr(n)}}function Hr(a){if((a=a.__)!=null&&a.__c!=null)return a.__e=a.__c.base=null,a.__k.some(function(e){if(e!=null&&e.__e!=null)return a.__e=a.__c.base=e.__e}),Hr(a)}function Br(a){(!a.__d&&(a.__d=!0)&&Gt.push(a)&&!Vo.__r++||Ir!=K.debounceRendering)&&((Ir=K.debounceRendering)||Dr)(Vo)}function Vo(){try{for(var a,e=1;Gt.length;)Gt.length>e&&Gt.sort(Ur),a=Gt.shift(),e=Gt.length,d0(a)}finally{Gt.length=Vo.__r=0}}function Or(a,e,t,o,s,n,r,i,l,c,d){var p,f,u,m,x,v,y=o&&o.__k||Wo,g=e.length;for(l=h0(t,e,y,l,g),p=0;p<g;p++)(u=t.__k[p])!=null&&(f=u.__i!=-1&&y[u.__i]||Go,u.__i=p,v=sn(a,u,f,s,n,r,i,l,c,d),m=u.__e,u.ref&&f.ref!=u.ref&&(f.ref&&nn(f.ref,null,u),d.push(u.ref,u.__c||m,u)),x==null&&m!=null&&(x=m),4&u.__u?(l=jr(u,l,a),f.__e&&(f.__e=null)):typeof u.type=="function"&&v!==void 0?l=v:m&&(l=m.nextSibling),u.__u&=-7);return t.__e=x,l}function h0(a,e,t,o,s){var n,r,i,l,c,d=t.length,p=d,f=0;for(a.__k=new Array(s),n=0;n<s;n++)(r=e[n])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r=="string"||typeof r=="number"||typeof r=="bigint"||r.constructor==String?r=a.__k[n]=Ko(null,r,null,null,null):eo(r)?r=a.__k[n]=Ko(he,{children:r},null,null,null):r.constructor===void 0&&r.__b>0?r=a.__k[n]=Ko(r.type,r.props,r.key,r.ref?r.ref:null,r.__v):a.__k[n]=r,l=n+f,r.__=a,r.__b=a.__b+1,i=null,(c=r.__i=u0(r,t,l,p))!=-1&&(p--,(i=t[c])&&(i.__u|=2)),i==null||i.__v==null?(c==-1&&(s>d?f--:s<d&&f++),typeof r.type!="function"&&(r.__u|=4)):c!=l&&(c==l-1?f--:c==l+1?f++:(c>l?f--:f++,r.__u|=4))):a.__k[n]=null;if(p)for(n=0;n<d;n++)(i=t[n])!=null&&(2&i.__u)==0&&(i.__e==o&&(o=la(i)),Xr(i,i));return o}function jr(a,e,t){var o,s;if(typeof a.type=="function"){for(o=a.__k,s=0;o&&s<o.length;s++)o[s]&&(o[s].__=a,e=jr(o[s],e,t));return e}a.__e!=e&&(e&&a.type&&!e.parentNode&&(e=la(a)),e=t.insertBefore(a.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Yo(a,e){return e=e||[],a==null||typeof a=="boolean"||(eo(a)?a.some(function(t){Yo(t,e)}):e.push(a)),e}function u0(a,e,t,o){var s,n,r,i=a.key,l=a.type,c=e[t],d=c!=null&&(2&c.__u)==0;if(c===null&&i==null||d&&i==c.key&&l==c.type)return t;if(o>(d?1:0)){for(s=t-1,n=t+1;s>=0||n<e.length;)if((c=e[r=s>=0?s--:n++])!=null&&(2&c.__u)==0&&i==c.key&&l==c.type)return r}return-1}function Gr(a,e,t){e[0]=="-"?a.setProperty(e,t??""):a[e]=t==null?"":typeof t!="number"||c0.test(e)?t:t+"px"}function Xo(a,e,t,o,s){var n,r;e:if(e=="style")if(typeof t=="string")a.style.cssText=t;else{if(typeof o=="string"&&(a.style.cssText=o=""),o)for(e in o)t&&e in t||Gr(a.style,e,"");if(t)for(e in t)o&&t[e]==o[e]||Gr(a.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")n=e!=(e=e.replace(Nr,"$1")),r=e.toLowerCase(),e=r in a||e=="onFocusOut"||e=="onFocusIn"?r.slice(2):e.slice(2),a.l||(a.l={}),a.l[e+n]=t,t?o?t[Ja]=o[Ja]:(t[Ja]=en,a.addEventListener(e,n?an:tn,n)):a.removeEventListener(e,n?an:tn,n);else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in a)try{a[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?a.removeAttribute(e):a.setAttribute(e,e=="popover"&&t==1?"":t))}}function Wr(a){return function(e){if(this.l){var t=this.l[e.type+a];if(e[jo]==null)e[jo]=en++;else if(e[jo]<t[Ja])return;return t(K.event?K.event(e):e)}}}function sn(a,e,t,o,s,n,r,i,l,c){var d,p,f,u,m,x,v,y,g,b,w,k,_,S,L,$,I=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),n=[i=e.__e=t.__e]),(d=K.__b)&&d(e);e:if(typeof I=="function"){p=r.length;try{if(g=e.props,b=I.prototype&&I.prototype.render,w=(d=I.contextType)&&o[d.__c],k=d?w?w.props.value:d.__:o,t.__c?y=(f=e.__c=t.__c).__=f.__E:(b?e.__c=f=new I(g,k):(e.__c=f=new kt(g,k),f.constructor=I,f.render=p0),w&&w.sub(f),f.state||(f.state={}),f.__n=o,u=f.__d=!0,f.__h=[],f._sb=[]),b&&f.__s==null&&(f.__s=f.state),b&&I.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=qt({},f.__s)),qt(f.__s,I.getDerivedStateFromProps(g,f.__s))),m=f.props,x=f.state,f.__v=e,u)b&&I.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),b&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(b&&I.getDerivedStateFromProps==null&&g!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(g,k),e.__v==t.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(g,f.__s,k)===!1){e.__v!=t.__v&&(f.props=g,f.state=f.__s,f.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(U){U&&(U.__=e)}),Wo.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&r.push(f),i=la(t);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(g,f.__s,k),b&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,x,v)})}if(f.context=k,f.props=g,f.__P=a,f.__e=!1,_=K.__r,S=0,b)f.state=f.__s,f.__d=!1,_&&_(e),d=f.render(f.props,f.state,f.context),Wo.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,_&&_(e),d=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++S<25);f.state=f.__s,f.getChildContext!=null&&(o=qt(qt({},o),f.getChildContext())),b&&!u&&f.getSnapshotBeforeUpdate!=null&&(v=f.getSnapshotBeforeUpdate(m,x)),L=d!=null&&d.type===he&&d.key==null?Yr(d.props.children):d,i=Or(a,eo(L)?L:[L],e,t,o,s,n,r,i,l,c),f.base=e.__e,e.__u&=-161,f.__h.length&&r.push(f),y&&(f.__E=f.__=null)}catch(U){if(r.length=p,e.__v=null,l||n!=null){if(U.then){for(e.__u|=l?160:128;i&&i.nodeType==8&&i.nextSibling;)i=i.nextSibling;n!=null&&(n[n.indexOf(i)]=null),e.__e=i}else if(n!=null)for($=n.length;$--;)on(n[$])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),U.then||Kr(e),K.__e(U,e,t)}}else n==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):i=e.__e=f0(t.__e,e,t,o,s,n,r,l,c);return(d=K.diffed)&&d(e),128&e.__u?void 0:i}function Kr(a){a&&(a.__c&&(a.__c.__e=!0),a.__k&&a.__k.some(Kr))}function Vr(a,e,t){for(var o=0;o<t.length;o++)nn(t[o],t[++o],t[++o]);K.__c&&K.__c(e,a),a.some(function(s){try{a=s.__h,s.__h=[],a.some(function(n){n.call(s)})}catch(n){K.__e(n,s.__v)}})}function Yr(a){return typeof a!="object"||a==null||a.__b>0?a:eo(a)?a.map(Yr):a.constructor!==void 0?null:qt({},a)}function f0(a,e,t,o,s,n,r,i,l){var c,d,p,f,u,m,x,v=t.props||Go,y=e.props,g=e.type;if(g=="svg"?s="http://www.w3.org/2000/svg":g=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),n!=null){for(c=0;c<n.length;c++)if((u=n[c])&&"setAttribute"in u==!!g&&(g?u.localName==g:u.nodeType==3)){a=u,n[c]=null;break}}if(a==null){if(g==null)return document.createTextNode(y);a=document.createElementNS(s,g,y.is&&y),i&&(K.__m&&K.__m(e,n),i=!1),n=null}if(g==null)v===y||i&&a.data==y||(a.data=y);else{if(n=g=="textarea"&&y.defaultValue!=null?null:n&&Oo.call(a.childNodes),!i&&n!=null)for(v={},c=0;c<a.attributes.length;c++)v[(u=a.attributes[c]).name]=u.value;for(c in v)u=v[c],c=="dangerouslySetInnerHTML"?p=u:c=="children"||c in y||c=="value"&&"defaultValue"in y||c=="checked"&&"defaultChecked"in y||Xo(a,c,null,u,s);for(c in y)u=y[c],c=="children"?f=u:c=="dangerouslySetInnerHTML"?d=u:c=="value"?m=u:c=="checked"?x=u:i&&typeof u!="function"||v[c]===u||Xo(a,c,u,v[c],s);if(d)i||p&&(d.__html==p.__html||d.__html==a.innerHTML)||(a.innerHTML=d.__html),e.__k=[];else if(p&&(a.innerHTML=""),Or(e.type=="template"?a.content:a,eo(f)?f:[f],e,t,o,g=="foreignObject"?"http://www.w3.org/1999/xhtml":s,n,r,n?n[0]:t.__k&&la(t,0),i,l),n!=null)for(c=n.length;c--;)on(n[c]);i&&g!="textarea"||(c="value",g=="progress"&&m==null?a.removeAttribute("value"):m!=null&&(m!==a[c]||g=="progress"&&!m||g=="option"&&m!=v[c])&&Xo(a,c,m,v[c],s),c="checked",x!=null&&x!=a[c]&&Xo(a,c,x,v[c],s))}return a}function nn(a,e,t){try{if(typeof a=="function"){var o=typeof a.__u=="function";o&&a.__u(),o&&e==null||(a.__u=a(e))}else a.current=e}catch(s){K.__e(s,t)}}function Xr(a,e,t){var o,s;if(K.unmount&&K.unmount(a),(o=a.ref)&&(o.current&&o.current!=a.__e||nn(o,null,e)),(o=a.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(n){K.__e(n,e)}o.base=o.__P=o.__n=null}if(o=a.__k)for(s=0;s<o.length;s++)o[s]&&Xr(o[s],e,t||typeof a.type!="function");t||on(a.__e),a.__c=a.__=a.__e=void 0}function p0(a,e,t){return this.constructor(a,t)}function m0(a,e,t){var o,s,n,r;e==document&&(e=document.documentElement),K.__&&K.__(a,e),s=(o=!1)?null:e.__k,n=[],r=[],sn(e,a=e.__k=Ca(he,null,[a]),s||Go,Go,e.namespaceURI,s?null:e.firstChild?Oo.call(e.childNodes):null,n,s?s.__e:e.firstChild,o,r),Vr(n,a,r),a.props.children=null}Oo=Wo.slice,K={__e:function(a,e,t,o){for(var s,n,r;e=e.__;)if((s=e.__c)&&!s.__)try{if((n=s.constructor)&&n.getDerivedStateFromError!=null&&(s.setState(n.getDerivedStateFromError(a)),r=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(a,o||{}),r=s.__d),r)return s.__E=s}catch(i){a=i}throw a}},$r=0,Fr=function(a){return a!=null&&a.constructor===void 0},kt.prototype.setState=function(a,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=qt({},this.state),typeof a=="function"&&(a=a(qt({},t),this.props)),a&&qt(t,a),a!=null&&this.__v&&(e&&this._sb.push(e),Br(this))},kt.prototype.forceUpdate=function(a){this.__v&&(this.__e=!0,a&&this.__h.push(a),Br(this))},kt.prototype.render=he,Gt=[],Dr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ur=function(a,e){return a.__v.__b-e.__v.__b},Vo.__r=0,Js=Math.random().toString(8),jo="__d"+Js,Ja="__a"+Js,Nr=/(PointerCapture)$|Capture$/i,en=0,tn=Wr(!1),an=Wr(!0);const Zr=new URLSearchParams(location.search),g0={touch:Zr.has("touch")?Zr.get("touch")!=="0":matchMedia("(pointer: coarse)").matches},le={TEX:256,CHUNK:32,CELL:4,SEA:0,PROP_HMAX:9.5,VIEW:108,ROAD_L:256},ve={FOV:34,SCALE_MIN:.45,SCALE_MAX:1.5,SCALE_START:.8,SCALE_LITE:.62,ENTITY_DPR_MAX:2,MAX_CASTERS:24,MAX_LIGHTS:8,MAX_BLIPS:32},Ta={behind:[.36,10.5],above:[.8,15.5]},Mt={SEED:20261123,DAY_SECONDS:720,START_HOUR:9.5,SAVE_KEY:"brushwild.save.v1",MAX_MONSTERS:10,PLAYER_SPEED:5.4},rn=Math.PI*2,Le=(a,e,t)=>a<e?e:a>t?t:a,v0=a=>a<0?0:a>1?1:a,J=(a,e,t)=>a+(e-a)*t,j=(a,e,t)=>{const o=v0((t-a)/(e-a));return o*o*(3-2*o)},Wt=(a,e,t,o)=>J(a,e,1-Math.exp(-t*o));function b0(a,e){let t=(e-a)%rn;return t>Math.PI&&(t-=rn),t<-Math.PI&&(t+=rn),t}const to=(a,e,t,o)=>a+b0(a,e)*(1-Math.exp(-t*o)),Be={sub:(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],add:(a,e)=>[a[0]+e[0],a[1]+e[1],a[2]+e[2]],scale:(a,e)=>[a[0]*e,a[1]*e,a[2]*e],dot:(a,e)=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2],cross:(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],norm:a=>{const e=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/e,a[1]/e,a[2]/e]}},ln={perspective(a,e,t,o,s){const n=1/Math.tan(e/2),r=1/(o-s);return a.fill(0),a[0]=n/t,a[5]=n,a[10]=(s+o)*r,a[11]=-1,a[14]=2*s*o*r,a},view(a,e,t,o,s){return a[0]=t[0],a[4]=t[1],a[8]=t[2],a[12]=-Be.dot(t,e),a[1]=o[0],a[5]=o[1],a[9]=o[2],a[13]=-Be.dot(o,e),a[2]=-s[0],a[6]=-s[1],a[10]=-s[2],a[14]=Be.dot(s,e),a[3]=0,a[7]=0,a[11]=0,a[15]=1,a},mul(a,e,t){for(let o=0;o<4;o++){const s=t[o*4],n=t[o*4+1],r=t[o*4+2],i=t[o*4+3];a[o*4]=e[0]*s+e[4]*n+e[8]*r+e[12]*i,a[o*4+1]=e[1]*s+e[5]*n+e[9]*r+e[13]*i,a[o*4+2]=e[2]*s+e[6]*n+e[10]*r+e[14]*i,a[o*4+3]=e[3]*s+e[7]*n+e[11]*r+e[15]*i}return a}},Oe=[],Qr=new Map;function $e(a){return a.index=Oe.length,a.snow=a.snow||0,a.leaf=a.leaf||[0],Oe.push(a),Qr.set(a.id,a),a}const Jr=a=>Qr.get(a),x0=[[.455,.659,.353],[.91,.643,.188],[.91,.588,.588],[.33,.533,.463],[.588,.698,.471],[.878,.361,.275],[.957,.804,.376],[.376,.62,.502],[.7,.79,.47],[.53,.65,.51],[.8,.52,.56],[.6,.73,.74]],Kt=(a,e,t,o=.08)=>j(e-o,e+o,a)*(1-j(t-o,t+o,a));$e({id:"meadow",name:"雲雀草原",score:()=>.62,ground:[.455,.659,.353],ground2:[.588,.698,.471],rock:[.588,.557,.518],grass:1,sand:0,flowers:.8,leaf:[0,4,6],props:[["tree",.02,.5],["birch",.006,.08],["bush",.03,.1,0],["rock",.012,.02],["stump",.004,.02]],monsters:[["sproutling",6],["puffcap",3],["bristlehog",2]],particles:"pollen"}),$e({id:"grove",name:"花瓣林",score:a=>.5+(a.magic-.66)*4.5,ground:[.5,.68,.42],ground2:[.62,.72,.5],rock:[.82,.64,.59],grass:1,sand:0,flowers:1,leaf:[2,2,10,4],props:[["tree",.1,.55],["birch",.02,.06,8],["bush",.04,.1,2],["rock",.01,.02]],monsters:[["wisp",4],["sproutling",3],["puffcap",3]],variant:{prefix:"花瓣",pencil:[232,150,150]},particles:"petals"}),$e({id:"pinewood",name:"深杉林",score:a=>.5+(.4-a.temp)*4+(a.moist-.5)*1.5+j(8,13,a.elev)*.5,ground:[.455,.612,.541],ground2:[.44,.58,.4],rock:[.5,.52,.56],grass:.55,sand:0,flowers:.15,leaf:[3,3,7],props:[["pine",.2,.75,3],["rock",.03,.03],["bush",.02,.05,7],["mushroom",.01,.03],["stump",.01,.03],["deadtree",.005,.02]],monsters:[["bristlehog",5],["puffcap",4],["wisp",2]],variant:{prefix:"杉",pencil:[86,128,112]},particles:"pollen"}),$e({id:"amberwood",name:"琥珀林",score:a=>.5+(a.temp-.66)*3.2+(.5-a.moist)*1,ground:[.86,.76,.46],ground2:[.69,.72,.45],rock:[.69,.5,.33],grass:.85,sand:0,flowers:.3,leaf:[1,5,6],props:[["tree",.07,.6],["bush",.03,.08,1],["rock",.02,.02],["stump",.01,.02],["deadtree",.004,.01]],monsters:[["bristlehog",5],["sproutling",3],["cragling",2]],variant:{prefix:"琥珀",pencil:[240,158,74]},particles:"leaves"}),$e({id:"shore",name:"鹽境",score:a=>.5+Math.min((1.15-a.elev)*1.8,.9)-j(.66,.8,a.moist)*a.far*.9,ground:[.886,.737,.51],ground2:[.92,.82,.62],rock:[.588,.557,.518],grass:0,sand:1,flowers:0,leaf:[7],props:[["palm",.05,.1,7],["rock",.03,.03],["bush",.01,.02,7],["reeds",.01,.02]],monsters:[["shellsnap",6],["sproutling",1]],variant:{prefix:"潮汐",pencil:[70,150,150]},particles:"pollen"}),$e({id:"highland",name:"天墜原",score:a=>.5+(a.elev-15)*.35,ground:[.59,.66,.5],ground2:[.588,.557,.518],rock:[.52,.54,.6],grass:.5,sand:0,flowers:.1,leaf:[3],props:[["rock",.1,.12],["pine",.04,.18,3],["crystal",.012,.012],["cairn",.012,.012]],monsters:[["cragling",6],["wisp",2]],variant:{prefix:"岩崖",pencil:[112,118,140]},particles:"snow"}),$e({id:"wheat",name:"稻草湖",score:a=>.5+Kt(a.temp,.46,.66)*Kt(a.moist,.3,.56)*Kt(a.wild,0,.42)*a.far*.6-j(6,10,a.elev),ground:[.93,.8,.42],ground2:[.88,.7,.34],rock:[.69,.5,.33],grass:.9,sand:0,flowers:.35,leaf:[0,6],props:[["haystack",.035,.05],["fence",.03,.03],["tree",.012,.1],["scarecrow",.006,.006],["bush",.01,.03,6]],monsters:[["sproutling",5],["bristlehog",4],["puffcap",1]],variant:{prefix:"稻草",pencil:[232,164,48]},particles:"pollen"}),$e({id:"marsh",name:"蘆葦沼",score:a=>.5+j(.66,.8,a.moist)*(1-j(3.5,7,a.elev))*a.far*1.1,ground:[.5,.63,.5],ground2:[.6,.66,.44],rock:[.5,.52,.5],grass:.8,sand:0,flowers:.2,leaf:[9,9,7],props:[["reeds",.16,.2],["willow",.05,.3],["deadtree",.02,.04],["mushroom",.02,.04],["bush",.02,.05,9],["stump",.01,.02]],monsters:[["shellsnap",4],["wisp",3],["puffcap",3]],variant:{prefix:"沼澤",pencil:[96,140,120]},particles:"fireflies"}),$e({id:"frost",name:"霜林",score:a=>.5+j(.3,.16,a.temp)*a.far*.9,ground:[.72,.8,.86],ground2:[.62,.72,.8],rock:[.52,.56,.66],grass:.1,sand:0,flowers:0,snow:.92,leaf:[11,3],props:[["pine",.1,.5,11],["deadtree",.02,.04],["rock",.03,.03],["crystal",.012,.02],["stump",.005,.02]],monsters:[["cragling",4],["wisp",3],["bristlehog",3]],variant:{prefix:"霜",pencil:[176,198,222]},particles:"snow"}),$e({id:"heath",name:"玫瑰荒原",score:a=>.5+Kt(a.wild,.58,.8)*Kt(a.temp,.3,.7,.1)*a.far*.6-j(.62,.75,a.moist)*.3,ground:[.78,.6,.62],ground2:[.62,.68,.5],rock:[.6,.56,.58],grass:.75,sand:0,flowers:.6,leaf:[10,8],props:[["bush",.12,.2,10],["stone",.01,.01],["cairn",.012,.012],["rock",.03,.03],["birch",.01,.12,8],["deadtree",.005,.01]],monsters:[["wisp",4],["sproutling",3],["bristlehog",3]],variant:{prefix:"荒原",pencil:[206,124,136]},particles:"petals"}),$e({id:"capwood",name:"菇蓋林",score:a=>.5+j(.34,.2,a.magic)*j(.42,.6,a.moist)*a.far*.9,ground:[.42,.56,.56],ground2:[.5,.58,.46],rock:[.46,.5,.58],grass:.6,sand:0,flowers:.1,leaf:[7,3],props:[["bigcap",.12,.6],["mushroom",.06,.1],["stump",.02,.03],["bush",.02,.04,7],["rock",.015,.02]],monsters:[["puffcap",7],["sproutling",2],["wisp",2]],variant:{prefix:"幽暗",pencil:[84,108,156]},particles:"fireflies"}),$e({id:"birchwood",name:"銀樺林",score:a=>.5+Kt(a.temp,.28,.46)*Kt(a.moist,.34,.6)*Kt(a.magic,.36,.6)*a.far*.5,ground:[.66,.76,.5],ground2:[.74,.78,.52],rock:[.62,.6,.58],grass:1,sand:0,flowers:.7,leaf:[8,6,0],props:[["birch",.12,.7],["bush",.03,.06,8],["rock",.012,.02],["stump",.01,.02],["mushroom",.006,.02]],monsters:[["sproutling",5],["puffcap",3],["wisp",2]],variant:{prefix:"樺",pencil:[214,204,172]},particles:"leaves"}),$e({id:"cinder",name:"燼原",score:a=>.5+j(.76,.9,a.wild)*j(.4,.6,a.temp)*a.far*1.2,ground:[.5,.42,.42],ground2:[.62,.46,.38],rock:[.34,.33,.38],grass:.2,sand:0,flowers:0,leaf:[5,1],props:[["deadtree",.08,.2],["rock",.08,.1],["campfire",.012,.012],["cairn",.02,.02],["crystal",.006,.01]],monsters:[["cragling",6],["wisp",3],["bristlehog",2]],variant:{prefix:"灰燼",pencil:[122,62,44]},particles:"leaves"}),$e({id:"crypt",name:"地窖",hidden:!0,score:()=>-10,ground:[.7,.65,.58],ground2:[.62,.59,.54],rock:[.56,.53,.5],grass:0,sand:0,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"}),$e({id:"cave",name:"洞窟",hidden:!0,score:()=>-10,ground:[.62,.54,.44],ground2:[.55,.5,.43],rock:[.5,.48,.46],grass:0,sand:.3,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"});function ao(a,e,t){let o=Math.imul(a|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)|0;return o=Math.imul(o^o>>>15,2246822507),o=Math.imul(o^o>>>13,3266489909),(o^o>>>16)>>>0}const ue=(a,e,t)=>ao(a,e,t)/4294967296,Zo=[1,-1,1,-1,1.4142,-1.4142,0,0],Qo=[1,1,-1,-1,0,0,1.4142,-1.4142];function Fe(a,e,t=0){const o=Math.floor(a),s=Math.floor(e),n=a-o,r=e-s,i=n*n*n*(n*(n*6-15)+10),l=r*r*r*(r*(r*6-15)+10),c=ao(o,s,t)&7,d=ao(o+1,s,t)&7,p=ao(o,s+1,t)&7,f=ao(o+1,s+1,t)&7,u=Zo[c]*n+Qo[c]*r,m=Zo[d]*(n-1)+Qo[d]*r,x=Zo[p]*n+Qo[p]*(r-1),v=Zo[f]*(n-1)+Qo[f]*(r-1),y=u+(m-u)*i,g=x+(v-x)*i;return y+(g-y)*l}function tt(a,e,t,o=0,s=2.03,n=.5){let r=1,i=0,l=0;for(let c=0;c<t;c++)i+=r*Fe(a,e,o+c*131),l+=r,a*=s,e*=s,r*=n;return i/l}function y0(a,e,t,o=0){let s=1,n=0,r=0,i=1;for(let l=0;l<t;l++){let c=1-Math.abs(Fe(a,e,o+l*71));c*=c,n+=c*s*i,r+=s,i=c,a*=2.1,e*=2.1,s*=.5}return n/r}function w0(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ei=new Map;function Rt(a,e){ei.set(a,typeof e=="function"?e:()=>e)}const k0=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;function M0(a={}){const e={WORLD_TEX:le.TEX.toFixed(1),CELL:le.CELL.toFixed(1),CELLS:le.TEX/le.CELL|0,SEA:le.SEA.toFixed(2),PROP_HMAX:le.PROP_HMAX.toFixed(2),VIEW_DIST:le.VIEW.toFixed(1),MAX_CASTERS:ve.MAX_CASTERS,MAX_LIGHTS:ve.MAX_LIGHTS,MAX_BLIPS:ve.MAX_BLIPS,SV_LITE:0,SV_ULTRA:0,SV_CASTER_LIMIT:ve.MAX_CASTERS,SV_LIGHT_LIMIT:ve.MAX_LIGHTS,SV_BLIP_LIMIT:ve.MAX_BLIPS,SV_DEPLETED_LIMIT:24,...a};return Object.entries(e).map(([t,o])=>`#define ${t} ${o}`).join(`
`)+`
`}function ti(a,e){const t=new Set,o=s=>s.replace(/^[ \t]*#include <([\w./-]+)>[ \t]*$/gm,(n,r)=>{if(t.has(r))return"";t.add(r);const i=ei.get(r);if(!i)throw new Error(`未知著色器片段 <${r}>`);return o(i(e||{}))});return k0+M0(e)+o(a)}const Aa=[],ai=new Map;function se(a){return a.type=Aa.length+1,a.scale=a.scale||[1,1],Aa.push(a),ai.set(a.id,a),a}const Jo=a=>ai.get(a);Rt("props",svDef=>svDef&&svDef.SV_LITE?`
struct Prop { int type; vec3 base; float rot; float scale; float seed; float pal; };
uniform vec4 uDepleted[24];
uniform int uDepletedCount;
vec4 depletedAt(Prop pr) {
  for (int i = 0; i < SV_DEPLETED_LIMIT; i++) {
    if (i >= uDepletedCount) break;
    vec4 e = uDepleted[i];
    if (length(pr.base.xz - e.xy) < 0.65) return e;
  }
  return vec4(0.0, 0.0, -1.0, 0.0);
}
float sdf_lite(vec3 q, Prop pr, out float mat) {
  int t = pr.type;
  mat = 0.0;
  float d = sdEllipsoid(q - vec3(0.0, 0.65, 0.0), vec3(0.62, 0.62, 0.62));
  float top = 1e3;
  if (t == 1 || t == 14 || t == 15 || t == 16) {
    d = sdTaper(q, vec3(0.0), vec3(0.0, 2.25, 0.0), 0.2, 0.1);
    top = sdEllipsoid(q - vec3(0.0, 3.0, 0.0), vec3(1.08, 1.12, 1.08));
  } else if (t == 2) {
    d = sdTaper(q, vec3(0.0), vec3(0.0, 2.0, 0.0), 0.18, 0.1);
    top = sdConeUp(q - vec3(0.0, 1.35, 0.0), 1.05, 3.4);
  } else if (t == 4) {
    d = sdTaper(q, vec3(0.0), vec3(0.25, 3.0, 0.0), 0.16, 0.09);
    top = sdEllipsoid(q - vec3(0.25, 3.35, 0.0), vec3(1.15, 0.42, 1.15));
  } else if (t == 3 || t == 17) {
    d = sdEllipsoid(q - vec3(0.0, 0.48, 0.0), vec3(0.78, 0.5, 0.78));
    top = sdEllipsoid(q - vec3(0.28, 0.72, 0.12), vec3(0.5, 0.38, 0.5));
  } else if (t == 5 || t == 18) {
    d = sdCylinder(q, 0.24, 0.72);
    top = sdEllipsoid(q - vec3(0.0, 0.86, 0.0), vec3(0.72, 0.34, 0.72));
  } else if (t == 6 || t == 20) {
    d = sdEllipsoid(q - vec3(0.0, 0.55, 0.0), vec3(0.78, 0.58, 0.68));
  } else if (t == 7) {
    d = sdConeUp(q, 0.55, 1.55);
    top = sdConeUp(q - vec3(0.34, 0.0, 0.12), 0.32, 0.95);
  } else if (t == 8) {
    d = sdRoundBox(q - vec3(0.0, 0.72, 0.0), vec3(0.42, 0.72, 0.3), 0.08);
  } else if (t == 9 || t == 12 || t == 27 || t == 31) {
    d = sdRoundBox(q - vec3(0.0, 0.95, 0.0), vec3(1.18, 0.95, 1.0), 0.06);
    top = sdConeUp(q - vec3(0.0, 1.82, 0.0), 1.42, 0.95);
  } else if (t == 10 || t == 11 || t == 22 || t == 29 || t == 30 || t == 32) {
    d = sdCylinder(q, 0.17, 1.75);
    top = sdEllipsoid(q - vec3(0.0, 1.95, 0.0), vec3(0.42, 0.48, 0.42));
  } else if (t == 13 || t == 28) {
    d = sdCylinder(q, 0.72, 0.62);
    top = sdEllipsoid(q - vec3(0.0, 0.82, 0.0), vec3(0.42, 0.5, 0.42));
  } else if (t == 21) {
    d = sdRoundBox(q - vec3(0.0, 0.42, 0.0), vec3(0.62, 0.42, 0.44), 0.05);
    top = sdRoundBox(q - vec3(0.0, 0.88, 0.0), vec3(0.64, 0.16, 0.46), 0.05);
  } else if (t == 23) {
    d = sdEllipsoid(q - vec3(0.0, 0.62, 0.0), vec3(0.85, 0.62, 0.85));
  } else if (t == 24) {
    d = sdRoundBox(q - vec3(0.0, 0.55, 0.0), vec3(1.05, 0.55, 0.12), 0.04);
  } else if (t == 25 || t == 26) {
    d = sdCylinder(q, 0.2, 2.15);
    top = sdEllipsoid(q - vec3(0.0, 2.28, 0.0), vec3(0.82, 0.82, 0.18));
  } else if (t == 19) {
    d = sdCylinder(q, 0.42, 0.55);
  }
  if (top < d) { d = top; mat = 1.0; }
  return d * 0.88;
}
bool propSeeThrough(int type, float mat) {
  return mat > 0.5 && mat < 1.5 && (type == 1 || type == 2 || type == 4 || type == 14 || type == 15);
}
void mat_lite(vec3 q, float mat, Prop pr, inout Surf s) {
  int t = pr.type;
  s.cover = 0.48;
  s.soft = 0.35;
  s.ink = penLine(abs(fract(q.y * 2.2 + pr.seed) - 0.5) * 0.12) * 0.28;
  if (mat > 9.5) {
    s.albedo = t == 21 ? P_WOOD : P_BARK;
    s.cover = 0.72;
    return;
  }
  if (mat > 0.5) {
    if (t == 1 || t == 2 || t == 3 || t == 4 || t == 14 || t == 15 || t == 17)
      s.albedo = uLeafPal[int(clamp(pr.pal + 0.5, 0.0, 11.0))];
    else if (t == 5 || t == 18) s.albedo = P_POPPY;
    else if (t == 9 || t == 12 || t == 27 || t == 31) s.albedo = P_BRICK;
    else if (t == 10 || t == 28 || t == 32) { s.albedo = P_SUN; s.glow = 0.75; s.cover = 0.35; }
    else if (t == 7) { s.albedo = P_TEAL; s.glow = 0.35; }
    else s.albedo = P_WOOD;
    s.leafy = (t == 1 || t == 2 || t == 3 || t == 4 || t == 14 || t == 15) ? 1.0 : 0.0;
    s.wrap = 0.35;
    return;
  }
  if (t == 6 || t == 8 || t == 11 || t == 13 || t == 20 || t == 29) s.albedo = P_STONE;
  else if (t == 7) s.albedo = P_TEAL;
  else if (t == 23) s.albedo = P_BUTTER;
  else if (t == 9 || t == 12 || t == 21 || t == 27 || t == 31) s.albedo = P_CREAM;
  else s.albedo = P_BARK;
}
float propSdf(vec3 q, Prop pr, out float mat) {
  vec4 dep = depletedAt(pr);
  bool harvestable = pr.type == 1 || pr.type == 2 || pr.type == 3 || pr.type == 4 || pr.type == 6;
  if (dep.z > -0.5 && (harvestable || pr.type == 21) && dep.w >= 0.0) {
    mat = 10.0;
    return pr.type == 21
      ? sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.58, 0.3, 0.4), 0.05)
      : sdCylinder(q, 0.34, 0.42);
  }
  return sdf_lite(q, pr, mat);
}
void propMat(vec3 q, float mat, Prop pr, inout Surf s) { mat_lite(q, mat, pr, s); }
`:`
struct Prop { int type; vec3 base; float rot; float scale; float seed; float pal; };
uniform vec4 uDepleted[24];
uniform int uDepletedCount;
vec4 depletedAt(Prop pr) {
  for (int i = 0; i < SV_DEPLETED_LIMIT; i++) {
    if (i >= uDepletedCount) break;
    vec4 e = uDepleted[i];
    if (length(pr.base.xz - e.xy) < 0.65) return e;
  }
  return vec4(0.0, 0.0, -1.0, 0.0);
}
float depletedSdf(vec3 q, Prop pr, float kind, out float mat) {
  mat = 10.0;
  if (kind < 0.5) {
    float stump = sdCylinder(q, 0.24, 0.42);
    stump = max(stump, (q.y - 0.42) + length(q.xz) * 0.25);
    float roots = sdTaper(q, vec3(0.0, 0.12, 0.0), vec3(0.55, 0.0, 0.2), 0.09, 0.03);
    roots = min(roots, sdTaper(q, vec3(0.0, 0.12, 0.0), vec3(-0.45, 0.0, 0.35), 0.09, 0.03));
    roots = min(roots, sdTaper(q, vec3(0.0, 0.12, 0.0), vec3(0.1, 0.0, -0.55), 0.09, 0.03));
    float log = sdCapsule(q, vec3(0.5, 0.13, 0.45), vec3(1.25, 0.13, 0.75), 0.13);
    float d = min(stump, roots);
    if (log < d) { d = log; mat = 11.0; }
    if (q.y > 0.36 && stump <= min(roots, log)) mat = 12.0;
    return d;
  }
  if (kind < 1.5) {
    float d = 1e3;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      vec3 off = vec3(sin(fi * 2.6 + pr.seed * 20.0), 0.0, cos(fi * 2.6 + pr.seed * 20.0)) * (0.18 + 0.4 * fract(fi * 0.43));
      float r = 0.16 + 0.14 * fract(fi * 0.61 + pr.seed);
      float chunk = length((q - vec3(off.x, r * 0.55, off.z)) * vec3(1.0, 1.3, 1.0)) - r;
      chunk = max(chunk, dot(q - vec3(off.x, 0.0, off.z), vec3(0.6, 0.75, 0.3)) - r * 0.95);
      d = min(d, chunk);
    }
    mat = 13.0;
    return d;
  }
  if (kind < 2.5) {
    float d = 1e3;
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float a = fi * 1.05 + pr.seed * 20.0;
      vec3 tip = vec3(cos(a) * 0.42, 0.38 + 0.22 * fract(fi * 0.53), sin(a) * 0.42);
      d = min(d, sdTaper(q, vec3(0.0, 0.02, 0.0), tip, 0.035, 0.01));
      d = min(d, sdTaper(q, tip * 0.6, tip + vec3(cos(a + 0.7) * 0.2, 0.14, sin(a + 0.7) * 0.2), 0.02, 0.006));
    }
    mat = 14.0;
    return d;
  }
  float planks = sdRoundBox(q - vec3(0.0, 0.09, 0.0), vec3(0.5, 0.09, 0.34), 0.03);
  vec3 lp = q - vec3(0.25, 0.16, -0.3);
  lp.yz = rot2(0.7) * lp.yz;
  float lid = sdRoundBox(lp, vec3(0.48, 0.05, 0.3), 0.02);
  float d = min(planks, lid);
  mat = lid < planks ? 16.0 : 15.0;
  return d;
}
void depletedMat(vec3 q, float mat, Prop pr, inout Surf s) {
  if (mat < 10.5) { s.albedo = P_BARK; s.cover = 0.85; return; }
  if (mat < 11.5) { s.albedo = P_WOOD; s.cover = 0.82;
    s.ink = penLine((abs(fract(q.x * 4.0) - 0.5)) / 4.0) * 0.4; return; }
  if (mat < 12.5) { s.albedo = P_TAN; s.cover = 0.55;
    s.ink = penLine((abs(fract(length(q.xz) * 9.0) - 0.5)) / 9.0) * 0.7; return; }
  if (mat < 13.5) { s.albedo = P_STONE; s.cover = 0.75; s.moss = 0.5;
    s.ink = penLine((abs(fract(q.y * 7.0) - 0.5)) / 7.0) * 0.4; return; }
  if (mat < 14.5) { s.albedo = P_UMBER; s.cover = 0.85; return; }
  s.albedo = mix(P_UMBER, P_BARK, mat - 15.0); s.cover = 0.85;
  s.ink = penLine((abs(fract(q.y * 5.5 + 0.2) - 0.5)) / 5.5) * 0.45;
}

${Aa.map(a=>a.glsl).join(`
`)}
float propSdfFull(vec3 q, Prop pr, out float mat) {
  mat = 0.0;
  switch (pr.type) {
${Aa.map(a=>`    case ${a.type}: return sdf_${a.id}(q, pr, mat);`).join(`
`)}
  }
  return 1e3;
}
bool propSeeThrough(int type, float mat) {
  if (mat < 0.5 || mat > 1.5) return false;
  return ${Aa.filter(a=>a.seeThrough).map(a=>`type == ${a.type}`).join(" || ")||"false"};
}
void propMatFull(vec3 q, float mat, Prop pr, inout Surf s) {
  switch (pr.type) {
${Aa.map(a=>`    case ${a.type}: mat_${a.id}(q, mat, pr, s); break;`).join(`
`)}
  }
}
float propSdf(vec3 q, Prop pr, out float mat) {
  vec4 dep = depletedAt(pr);
  bool harvestable = pr.type == 1 || pr.type == 2 || pr.type == 3 || pr.type == 4 || pr.type == 6;
  bool chest = pr.type == 21;
  if (dep.z < -0.5 || (!harvestable && !chest)) return propSdfFull(q, pr, mat);
  if (dep.w < 0.0) {
    float t = clamp(-dep.w, 0.0, 1.0);
    if (dep.z < 0.5) {
      vec3 tq = q;
      tq.xy = rot2(t * t * 1.45) * tq.xy;
      float m2;
      float falling = propSdfFull(tq, pr, m2);
      float m3;
      float remnant = depletedSdf(q, pr, dep.z, m3);
      if (t > 0.82 && remnant < falling) { mat = m3; return remnant; }
      mat = m2;
      return falling;
    }
    if (dep.z > 2.5) {
      float m2;
      float full = propSdfFull(q, pr, m2);
      float m3;
      float remnant = depletedSdf(q, pr, dep.z, m3);
      if (t > 0.55 && remnant < full) { mat = m3; return remnant; }
      mat = m2;
      return full;
    }
    float shrink = 1.0 - t * 0.72;
    float m2;
    float full = propSdfFull(q / shrink, pr, m2) * shrink;
    float m3;
    float remnant = depletedSdf(q, pr, dep.z, m3);
    if (t > 0.6 && remnant < full) { mat = m3; return remnant; }
    mat = m2;
    return full;
  }
  if (chest) return depletedSdf(q, pr, 3.0, mat);
  float remnant = depletedSdf(q, pr, dep.z, mat);
  if (dep.w > 0.78) {
    float grow = mix(0.22, 1.0, smoothstep(0.78, 1.0, dep.w));
    float m2;
    float young = propSdfFull(q / grow, pr, m2) * grow;
    if (young < remnant) { mat = m2; return young; }
  }
  return remnant;
}
void propMat(vec3 q, float mat, Prop pr, inout Surf s) {
  if (mat > 9.5) { depletedMat(q, mat, pr, s); return; }
  propMatFull(q, mat, pr, s);
}

`),se({id:"tree",seeThrough:!0,reach:1.5,height:4.5,collide:.34,scale:[.82,1.2],map:[.25,.45,.22],glsl:`
float sdf_tree(vec3 q, Prop pr, out float mat) {
q.xz += 0.035 * sin(uTime * 1.2 + pr.seed * 30.0) * max(q.y - 1.2, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.06, 2.3, 0.02), 0.2, 0.1);
float bound = length(q - vec3(0.0, 3.0, 0.0)) - 1.75;
if (bound > 0.7) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
vec3 w = vec3(pr.seed - 0.5, 0.0, fract(pr.seed * 7.3) - 0.5) * 0.3;
float can = length(q - vec3(0.0, 3.0, 0.0)) - 1.05;
can = smin(can, length(q - vec3(0.66, 2.5, 0.3) - w) - 0.78, 0.16);
can = smin(can, length(q - vec3(-0.6, 2.6, -0.4) + w) - 0.76, 0.16);
can = smin(can, length(q - vec3(-0.15, 2.45, 0.74) - w.zyx) - 0.68, 0.16);
can = smin(can, length(q - vec3(0.2, 3.75, -0.2) + w.zyx) - 0.66, 0.16);
can += 0.06 * sin(q.x * 4.7 + pr.seed * 17.0) * sin(q.y * 5.1) * sin(q.z * 4.9 + 1.3);
can += 0.022 * sin(q.x * 10.3 + 2.0) * sin(q.y * 9.1 + pr.seed * 9.0) * sin(q.z * 9.7);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void leafSurf(vec3 q, Prop pr, inout Surf s, float lo, float hi) {
vec3 leaf = uLeafPal[int(pr.pal + 0.5)];
float clump = vnoise3(q * 2.3 + pr.seed * 10.0);
float lift = smoothstep(lo, hi, q.y);
s.albedo = mix(leaf, mix(leaf, P_BUTTER, 0.45), smoothstep(0.56, 0.66, clump) * mix(0.35, 0.9, lift));
s.cover = mix(0.62, 0.9, clump);
s.soft = 1.0;
s.ink = penLine((clump - 0.44) / 1.9) * 0.42;
s.wrap = 0.5; s.leafy = 1.0;
s.occ = mix(0.55, 1.0, lift) * mix(0.72, 1.0, smoothstep(0.22, 0.42, clump));
}
void barkSurf(vec3 q, Prop pr, inout Surf s) {
float a = atan(q.z, q.x);
float streak = vnoise(vec2(a * 3.0, q.y * 1.6 + pr.seed * 10.0));
s.albedo = mix(P_BARK, P_UMBER, streak * 0.55);
s.cover = 0.78;
s.ink = penLine((abs(fract(a * 1.3 + vnoise(vec2(q.y * 2.0, pr.seed * 7.0)) * 0.8) - 0.5)) / 1.3 * 0.18) * step(0.55, streak) * 0.5;
}
void mat_tree(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 2.1, 4.2);
if (fract(pr.seed * 7.13) < 0.3 && pr.pal < 0.5) {
vec2 v = voronoi(q.xy * 2.6 + q.z * 1.9 + pr.seed * 20.0);
float fruit = smoothstep(0.13, 0.09, v.x) * step(0.72, v.y);
s.albedo = mix(s.albedo, P_POPPY, fruit);
s.cover = mix(s.cover, 0.95, fruit);
}
}
`}),se({id:"pine",seeThrough:!0,reach:1.42,height:5.7,collide:.3,scale:[.8,1.25],map:[.13,.32,.27],glsl:`
float sdf_pine(vec3 q, Prop pr, out float mat) {
q.xz += 0.02 * sin(uTime * 1.1 + pr.seed * 30.0) * max(q.y - 1.0, 0.0) * vec2(0.7, 0.4);
float trunk = sdCylinder(q, 0.15, 1.6);
float fr = 0.07 * sin(q.x * 5.0 + pr.seed * 20.0) * sin(q.z * 5.0 + q.y * 2.0);
float c1 = sdConeUp(q - vec3(0.0, 0.9, 0.0), 1.3 + fr, 2.3);
float c2 = sdConeUp(q - vec3(0.0, 2.3, 0.0), 1.05 + fr, 2.1);
float c3 = sdConeUp(q - vec3(0.0, 3.6, 0.0), 0.75 + fr, 2.0);
float can = min(c1, min(c2, c3)) - 0.05;
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.82;
}
void mat_pine(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 5.4);
float tier = fract((q.y - 0.9) / 1.35);
s.occ *= mix(0.6, 1.0, smoothstep(0.0, 0.6, tier));
s.ink = max(s.ink * 0.6, penLine(tier * 1.35) * 0.75);
s.cover = mix(s.cover, 0.12, gSnow * smoothstep(0.55, 0.95, tier));
}
`}),se({id:"bush",seeThrough:!0,reach:1,height:1.1,collide:0,scale:[.7,1.25],map:[.3,.5,.25],glsl:`
float sdf_bush(vec3 q, Prop pr, out float mat) {
mat = 1.0;
q.xz += 0.02 * sin(uTime * 1.6 + pr.seed * 30.0) * q.y;
float d = length(q - vec3(0.0, 0.42, 0.0)) - 0.6;
d = smin(d, length(q - vec3(0.48, 0.33, 0.15)) - 0.44, 0.2);
d = smin(d, length(q - vec3(-0.4, 0.36, -0.25)) - 0.48, 0.2);
d += 0.04 * sin(q.x * 7.0 + pr.seed * 9.0) * sin(q.y * 7.5) * sin(q.z * 6.5);
return d * 0.82;
}
void mat_bush(vec3 q, float mat, Prop pr, inout Surf s) {
leafSurf(q, pr, s, 0.1, 0.9);
vec2 v = voronoi(q.xz * 5.0 + q.y * 3.0 + pr.seed * 20.0);
float berry = smoothstep(0.16, 0.1, v.x) * step(0.6, v.y) * step(0.35, q.y);
bool bloom = pr.pal > 1.5 && pr.pal < 2.5;
s.albedo = mix(s.albedo, bloom ? PAPER : P_POPPY, berry);
s.cover = mix(s.cover, bloom ? 0.0 : 0.95, berry);
}
`}),se({id:"palm",seeThrough:!0,reach:1.7,height:4,collide:.26,scale:[.85,1.05],map:[.3,.52,.4],glsl:`
float sdf_palm(vec3 q, Prop pr, out float mat) {
vec3 b = vec3(0.22, 1.6, 0.0), c = vec3(0.55, 3.1, 0.0);
float trunk = min(sdTaper(q, vec3(0.0), b, 0.17, 0.12), sdTaper(q, b, c, 0.12, 0.09));
vec3 h = q - c;
h.xz -= 0.04 * sin(uTime * 1.3 + pr.seed * 30.0);
float bound = length(h) - 1.2;
if (bound > 0.6) { mat = 0.0; return min(trunk, bound); }
float sec = TAU / 7.0;
float a = mod(atan(h.z, h.x) + sec * 0.5, sec) - sec * 0.5;
float r = length(h.xz);
vec3 f = vec3(r * cos(a), h.y, r * sin(a));
float droop = 0.35 * f.x - 0.48 * f.x * f.x;
vec3 g = vec3(f.x - 0.57, f.y - droop, f.z);
float frond = sdRoundBox(g, vec3(0.55, 0.025, 0.17 * (1.0 - 0.75 * abs(g.x) / 0.55) + 0.03), 0.02) * 0.6;
float nuts = length(h - vec3(0.0, -0.12, 0.0)) - 0.17;
mat = trunk < min(frond, nuts) ? 0.0 : (frond < nuts ? 1.0 : 2.0);
return min(trunk, min(frond, nuts));
}
void mat_palm(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = mix(P_TAN, P_BARK, 0.5);
s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 2.6) - 0.5)) / 2.6) * 0.6;
} else if (mat < 1.5) {
leafSurf(q, pr, s, 2.2, 3.6);
s.ink = max(s.ink * 0.4, 0.0);
} else { s.albedo = P_UMBER; s.cover = 0.9; }
}
`}),se({id:"mushroom",reach:.75,height:1.3,collide:.2,scale:[.7,1.5],map:[.7,.3,.25],glsl:`
float sdf_mushroom(vec3 q, Prop pr, out float mat) {
float stem = sdTaper(q, vec3(0.0), vec3(0.04, 0.72, 0.0), 0.14, 0.09);
vec3 c = q - vec3(0.04, 0.7, 0.0);
float cap = max(length(c * vec3(1.0, 1.55, 1.0)) - 0.6, -c.y - 0.03) * 0.65;
vec3 c2 = q - vec3(-0.42, 0.3, 0.3);
float small = min(sdCapsule(q, vec3(-0.4, 0.0, 0.28), vec3(-0.42, 0.3, 0.3), 0.06),
max(length(c2 * vec3(1.0, 1.5, 1.0)) - 0.26, -c2.y - 0.02) * 0.65);
float caps = min(cap, small);
mat = stem < caps ? 0.0 : 1.0;
return min(stem, caps);
}
void mat_mushroom(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.3; return; }
vec2 v = voronoi(q.xz * 4.5 + pr.seed * 20.0);
float under = step(q.y, q.x < -0.2 ? 0.3 : 0.69);
float spot = smoothstep(0.22, 0.16, v.x) * (1.0 - under);
s.albedo = mix(pr.seed > 0.5 ? P_POPPY : P_SLATE, P_TAN, under);
s.cover = mix(mix(0.86, 0.35, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.19) / 4.5) * (1.0 - under) * 0.6,
under * smoothstep(0.2, 0.0, abs(fract(atan(q.z, q.x - 0.04) * 3.0) - 0.5)) * 0.5);
s.glow = spot * uNight * 0.8;
}
`}),se({id:"rock",reach:1.25,height:1.5,collide:.8,scale:[.5,1.35],map:[.5,.5,.52],glsl:`
const vec3 ROCK_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, 0.9, 0.31));
float rockBody(vec3 c, float r, float seed) {
float d = length(c * vec3(1.0, 1.2, 1.0)) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, ROCK_N[i]) - r * (0.62 + 0.25 * fract(seed * (7.0 + float(i) * 3.3))));
return d - 0.04;
}
float sdf_rock(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.3, 0.0), 0.95, pr.seed);
vec3 c2 = q - vec3(0.75, 0.1, 0.35);
c2.xz = c2.zx;
return min(d, rockBody(c2, 0.45, pr.seed + 0.37)) * 0.9;
}
void mat_rock(vec3 q, float mat, Prop pr, inout Surf s) {
float strata = vnoise(vec2(q.y * 6.0 + vnoise(q.xz * 2.0) * 2.0, pr.seed * 9.0));
s.albedo = uRockCol;
s.cover = mix(0.5, 0.8, strata);
s.ink = smoothstep(0.04, 0.0, abs(fract(strata * 2.0 + 0.25) - 0.5)) * 0.65;
s.moss = 1.0;
}
`}),se({id:"crystal",reach:.9,height:2,collide:.55,scale:[.8,1.5],map:[.5,.8,.95],light:{color:[.35,.75,1],radius:5,y:1,always:!0},glsl:`
float crystalShard(vec3 q, float r, float h) {
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
float d = max(hx - r, -q.y);
return max(d, (q.y - h) * 0.55 + hx * 0.85) * 0.8;
}
float sdf_crystal(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = crystalShard(q, 0.26, 1.9);
vec3 a = q; a.xy = rot2(0.5) * a.xy;
d = min(d, crystalShard(a - vec3(0.12, 0.0, 0.1), 0.18, 1.3));
vec3 b = q; b.zy = rot2(-0.6) * b.zy; b.xy = rot2(-0.35) * b.xy;
d = min(d, crystalShard(b - vec3(-0.1, 0.0, -0.05), 0.16, 1.15));
return d;
}
void mat_crystal(vec3 q, float mat, Prop pr, inout Surf s) {
float band = 0.5 + 0.5 * sin(q.y * 5.0 + q.x * 3.0 + uTime * 1.5);
s.albedo = mix(P_TEAL, P_SKY, band);
s.cover = mix(0.75, 0.1, smoothstep(0.55, 0.9, band));
s.glow = 0.25 + 0.3 * band;
}
`}),se({id:"stone",reach:.6,height:2.6,collide:.5,scale:[.9,1.2],map:[.6,.6,.65],glsl:`
float sdf_stone(vec3 q, Prop pr, out float mat) {
mat = 0.0;
q.xy = rot2(0.06 * (pr.seed - 0.5) * 4.0) * q.xy;
float w = 0.42 - 0.06 * q.y;
return sdRoundBox(q - vec3(0.0, 1.2, 0.0), vec3(w, 1.25, 0.22), 0.1) * 0.9;
}
void mat_stone(vec3 q, float mat, Prop pr, inout Surf s) {
float n = vnoise(q.xy * 5.0 + pr.seed * 9.0);
s.albedo = uRockCol;
s.cover = mix(0.5, 0.75, n);
vec2 r = vec2(q.x, q.y - 1.5);
float sp = abs(fract(length(r) * 3.2 - atan(r.y, r.x) / TAU) - 0.5);
float rune = smoothstep(0.1, 0.03, sp) * step(length(r), 0.3) * step(0.15, abs(q.z));
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.9, rune);
s.glow = rune * uNight * 0.7;
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.4;
s.moss = 0.6;
}
`}),se({id:"house",reach:3.4,height:4.5,collide:2.5,map:[.75,.42,.3],light:{color:[1,.72,.4],radius:6,y:1.4,forward:2.3},glsl:`
float sdf_house(vec3 q, Prop pr, out float mat) {
float body = sdBox(q - vec3(0.0, 1.25, 0.0), vec3(2.2, 1.25, 1.7));
vec2 rz = vec2(abs(q.z), q.y);
float side = dot(rz - vec2(2.15, 2.3), vec2(0.572, 0.82));
float roof = max(max(side, 2.3 - q.y), abs(q.x) - 2.5);
float gable = max(max(side + 0.22, 2.3 - q.y), abs(q.x) - 2.2);
float chim = sdBox(q - vec3(1.25, 3.5, 0.7), vec3(0.27, 0.75, 0.27));
float walls = min(body, gable);
float step_ = sdBox(q - vec3(0.0, 0.08, 1.9), vec3(0.6, 0.08, 0.25));
mat = 0.0;
float d = walls;
if (roof < d) { d = roof; mat = 1.0; }
if (chim < d) { d = chim; mat = 2.0; }
if (step_ < d) { d = step_; mat = 2.0; }
return d;
}
void mat_house(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec2 pv = pavers(q.xy * 3.0 + q.z * 2.0);
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY;
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0) * 0.8;
return;
}
if (mat > 0.5) {
float run = abs(q.z) * 3.2 - q.y * 0.4;
float row = fract(run);
if (pr.seed < 0.34) {
s.albedo = mix(P_WOOD, P_HONEY, 0.35); s.cover = 0.72;
float straw = vnoise(vec2(q.x * 9.0, run * 0.7));
s.ink = max(penLine(row / 3.2) * 0.65, penLine((abs(fract(q.x * 3.5 + straw) - 0.5)) / 3.5) * step(0.5, straw) * 0.5);
} else {
s.albedo = pr.seed < 0.67 ? mix(P_BRICK, P_POPPY, 0.4) : P_SLATE;
float col = fract(q.x * 2.4 + floor(run) * 0.5);
s.cover = mix(0.6, 0.9, hash12(vec2(floor(q.x * 2.4 + floor(run) * 0.5), floor(run))));
s.ink = max(penLine(row / 3.2) * 0.75, penLine(col / 2.4) * 0.4);
}
s.cover = mix(s.cover, 0.08, gSnow * 0.85);
return;
}
bool front = abs(q.z) > 1.69;
vec2 f = front ? vec2(q.x, q.y) : vec2(q.z, q.y);
float tim = min(abs(f.y - 2.4) - 0.1, abs(abs(f.x) - (front ? 2.1 : 1.6)) - 0.09);
tim = min(tim, f.y - 0.2);
tim = min(tim, max(abs(f.y - 3.0) - 0.05, 2.5 - f.y));
s.albedo = P_CREAM; s.cover = 0.16;
if (tim < 0.0) { s.albedo = P_BARK; s.cover = 0.85; }
s.ink = penLine(tim) * 0.8;
vec2 w = vec2(abs(f.x) - (front ? 1.25 : 0.0), f.y - 1.45);
float dw = max(abs(w.x) - 0.36, abs(w.y) - 0.42);
float lit = step(0.25, fract(pr.seed * 7.3 + floor(f.x + 3.0) * 0.37 + (front ? 0.0 : 0.5)));
if (dw < 0.0) {
s.albedo = P_SLATE; s.cover = mix(0.7, 0.0, uNight * lit);
s.glow = uNight * lit;
s.ink = max(penLine(w.x), penLine(w.y)) * 0.8;
}
s.ink = max(s.ink, penLine(dw) * 0.9);
if (q.z > 1.69) {
float dd = max(abs(q.x) - 0.42, q.y - 1.55);
if (dd < 0.0) {
s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; s.glow = 0.0;
s.ink = penLine((abs(fract(q.x * 3.5) - 0.5)) / 3.5) * 0.5;
float knob = step(length(vec2(q.x - 0.27, q.y - 0.8)), 0.06);
s.albedo = mix(s.albedo, P_HONEY, knob); s.cover = mix(s.cover, 0.95, knob);
}
s.ink = max(s.ink, penLine(dd) * 0.9);
}
}
`}),se({id:"lamp",reach:.35,height:3,collide:.15,map:[1,.85,.5],light:{color:[1,.7,.36],radius:9,y:2.5},glsl:`
float sdf_lamp(vec3 q, Prop pr, out float mat) {
float post = min(sdCylinder(q, 0.055, 2.35), sdCylinder(q, 0.13, 0.25));
float glass = sdRoundBox(q - vec3(0.0, 2.55, 0.0), vec3(0.15, 0.2, 0.15), 0.04);
float cap = sdConeUp(q - vec3(0.0, 2.74, 0.0), 0.27, 0.22);
float iron = min(post, cap);
mat = glass < iron ? 1.0 : 0.0;
return min(iron, glass);
}
void mat_lamp(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CHARCOAL; s.cover = 0.9; return; }
s.albedo = P_BUTTER;
s.cover = mix(0.45, 0.0, uNight);
s.glow = uNight;
}
`}),se({id:"waystone",reach:1.1,height:3.9,collide:.75,map:[.4,.9,1],light:{color:[.35,.8,1],radius:8,y:3.2,always:!0},glsl:`
float sdf_waystone(vec3 q, Prop pr, out float mat) {
float base = min(sdCylinder(q, 1.05, 0.16), sdCylinder(q, 0.75, 0.32));
float w = 0.4 - 0.065 * q.y;
float mono = sdRoundBox(q - vec3(0.0, 1.7, 0.0), vec3(w, 1.45, w * 0.72), 0.06) * 0.9;
float orb = length(q - vec3(0.0, 3.55 + 0.08 * sin(uTime * 1.4), 0.0)) - 0.2;
float stone = min(base, mono);
mat = orb < stone ? 1.0 : 0.0;
return min(stone, orb);
}
void mat_waystone(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_SKY; s.cover = 0.12; s.glow = 0.8; return; }
float n = vnoise(q.xy * 4.0 + q.z * 3.0);
s.albedo = mix(P_STONE, P_SLATE, 0.3);
s.cover = mix(0.5, 0.78, n);
float lines = smoothstep(0.08, 0.02, abs(fract(q.y * 1.6 + 0.2 * sin(q.x * 9.0)) - 0.5)) * step(0.5, q.y) * step(q.y, 3.0) * step(abs(q.x), 0.2);
float ring = smoothstep(0.06, 0.02, abs(length(q.xz) - 0.9)) * step(q.y, 0.2);
float rune = max(lines, ring);
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.92, rune);
s.glow = rune * (0.3 + 0.5 * uNight) * (0.6 + 0.4 * sin(uTime * 1.4 - q.y * 2.0));
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.35;
}
`}),se({id:"stall",reach:1.75,height:2.6,collide:1.3,map:[.85,.6,.35],glsl:`
float sdf_stall(vec3 q, Prop pr, out float mat) {
float counter = sdBox(q - vec3(0.0, 0.5, 0.0), vec3(1.2, 0.5, 0.55));
vec3 a = vec3(abs(q.x) - 1.18, q.y, abs(q.z) - 0.55);
float posts = sdCylinder(a, 0.05, 2.1);
vec3 r = q - vec3(0.0, 2.2, 0.15);
r.zy = rot2(0.28) * r.zy;
float awn = sdBox(r, vec3(1.4, 0.035, 0.95));
float goods = length(vec3(mod(q.x + 0.3, 0.6) - 0.3, q.y - 1.08, q.z)) - 0.15;
goods = max(goods, abs(q.x) - 1.1);
float wood = min(counter, posts);
mat = 0.0;
float d = wood;
if (awn < d) { d = awn; mat = 1.0; }
if (goods < d) { d = goods; mat = 2.0; }
return d;
}
void mat_stall(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = P_WOOD; s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 3.0 + q.x * 0.6) - 0.5)) / 3.0) * 0.55;
return;
}
if (mat < 1.5) {
float stripe = step(0.5, fract(q.x * 1.6));
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE;
s.cover = mix(0.06, 0.82, stripe);
s.ink = penLine((abs(fract(q.x * 3.2) - 0.5)) / 3.2) * 0.5;
return;
}
float k = floor((q.x + 0.3) / 0.6);
float pick = fract(k * 0.37 + pr.seed);
s.albedo = pick < 0.33 ? P_APRICOT : (pick < 0.66 ? P_LEAF : P_BUTTER);
s.cover = 0.85;
}
`}),se({id:"well",reach:1.1,height:2.5,collide:.9,map:[.55,.55,.6],glsl:`
float sdf_well(vec3 q, Prop pr, out float mat) {
float ring = max(sdCylinder(q, 0.78, 0.7), -(length(q.xz) - 0.56));
float water = sdCylinder(q, 0.6, 0.45);
vec3 a = vec3(abs(q.x) - 0.7, q.y, q.z);
float posts = sdCylinder(a, 0.06, 1.9);
float roof = sdConeUp(q - vec3(0.0, 1.85, 0.0), 1.05, 0.62);
mat = 0.0;
float d = ring;
if (posts < d) { d = posts; mat = 1.0; }
if (roof < d) { d = roof; mat = 2.0; }
if (water < d) { d = water; mat = 3.0; }
return d;
}
void mat_well(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
vec2 pv = pavers(vec2(atan(q.z, q.x) * 2.2, q.y * 3.2));
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : mix(P_STONE, P_CLAY, 0.5);
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0 * 0.75) * 0.8;
} else if (mat < 1.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 2.5) {
s.albedo = P_SLATE; s.cover = 0.8;
s.ink = penLine((abs(fract(q.y * 6.0) - 0.5)) / 6.0) * 0.5;
} else { s.albedo = P_TEAL; s.cover = 0.6; s.soft = 1.0; }
}
`}),se({id:"birch",seeThrough:!0,reach:1.15,height:4.7,collide:.2,scale:[.85,1.2],map:[.6,.72,.45],glsl:`
float sdf_birch(vec3 q, Prop pr, out float mat) {
q.xz += 0.03 * sin(uTime * 1.3 + pr.seed * 30.0) * max(q.y - 1.5, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.16 * (pr.seed - 0.5), 3.6, 0.0), 0.11, 0.05);
float bound = length(q - vec3(0.0, 3.5, 0.0)) - 1.4;
if (bound > 0.6) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
float can = length((q - vec3(0.0, 3.9, 0.0)) * vec3(1.0, 0.8, 1.0)) - 0.76;
can = smin(can, length(q - vec3(0.5, 3.2, 0.2)) - 0.55, 0.14);
can = smin(can, length(q - vec3(-0.45, 3.35, -0.3)) - 0.53, 0.14);
can = smin(can, length(q - vec3(-0.1, 2.85, 0.5)) - 0.45, 0.14);
can += 0.04 * sin(q.x * 6.0 + pr.seed * 17.0) * sin(q.y * 6.3) * sin(q.z * 5.9);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.75;
}
void mat_birch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { leafSurf(q, pr, s, 2.6, 4.4); return; }
s.albedo = P_CREAM; s.cover = 0.1;
float dash = step(0.6, vnoise(vec2(atan(q.z, q.x) * 2.0 + pr.seed * 9.0, floor(q.y * 3.3 + pr.seed))));
s.ink = dash * penLine((abs(fract(q.y * 3.3 + pr.seed) - 0.5)) / 3.3) * 0.85;
}
`}),se({id:"willow",seeThrough:!0,reach:1.72,height:3.9,collide:.3,scale:[.85,1.08],map:[.4,.55,.42],glsl:`
float sdf_willow(vec3 q, Prop pr, out float mat) {
float trunk = sdTaper(q, vec3(0.0), vec3(0.1, 2.0, 0.05), 0.24, 0.14);
vec3 c = q - vec3(0.0, 2.3, 0.0);
c.xz += 0.04 * sin(uTime * 1.1 + pr.seed * 30.0 + q.y * 1.5) * max(2.3 - q.y, 0.0);
float dome = length(c * vec3(1.0, 0.82, 1.0)) - 1.55;
float hollow = length((c + vec3(0.0, 0.5, 0.0)) * vec3(1.0, 0.7, 1.0)) - 1.25;
float can = max(max(dome, -hollow), 0.55 - q.y);
can += 0.07 * sin(atan(c.z, c.x) * 9.0 + pr.seed * 20.0) * smoothstep(1.6, 0.6, q.y);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void mat_willow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 3.6);
float strand = abs(fract(atan(q.z, q.x) * 4.5 + pr.seed * 3.0) - 0.5) / 4.5 * 1.2;
s.ink = max(s.ink * 0.4, penLine(strand) * smoothstep(2.6, 1.2, q.y) * 0.45);
}
`}),se({id:"deadtree",reach:1.12,height:3.5,collide:.22,scale:[.8,1.25],map:[.5,.45,.4],glsl:`
float sdf_deadtree(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = sdTaper(q, vec3(0.0), vec3(0.1, 2.4, 0.0), 0.2, 0.09);
d = min(d, sdTaper(q, vec3(0.06, 1.5, 0.0), vec3(0.9, 2.6, 0.2), 0.08, 0.03));
d = min(d, sdTaper(q, vec3(0.05, 1.9, 0.0), vec3(-0.75, 2.9, -0.25), 0.07, 0.03));
d = min(d, sdTaper(q, vec3(0.1, 2.4, 0.0), vec3(0.25, 3.4, 0.45), 0.06, 0.02));
d = min(d, sdTaper(q, vec3(0.6, 2.25, 0.13), vec3(1.05, 2.3, -0.3), 0.04, 0.02));
return d;
}
void mat_deadtree(vec3 q, float mat, Prop pr, inout Surf s) {
barkSurf(q, pr, s);
s.albedo = mix(s.albedo, P_STONE, 0.5);
s.cover = 0.66;
}
`}),se({id:"reeds",reach:.62,height:1.75,collide:0,scale:[.8,1.3],map:[.42,.56,.36],glsl:`
float sdf_reeds(vec3 q, Prop pr, out float mat) {
float sec = TAU / 5.0;
float k = floor(atan(q.z, q.x) / sec + 0.5);
float ca = k * sec;
float h = 1.1 + 0.5 * fract(sin(k * 12.9898 + pr.seed * 78.233) * 43758.5453);
vec3 root = vec3(cos(ca) * 0.26, 0.0, sin(ca) * 0.26);
vec3 top = vec3(root.x * 1.7 + 0.05 * sin(uTime * 1.8 + pr.seed * 30.0 + k), h, root.z * 1.7);
float stem = sdCapsule(q, root, top, 0.026);
float head = sdCapsule(q, mix(root, top, 0.72), mix(root, top, 0.94), 0.058);
mat = head < stem ? 1.0 : 0.0;
return min(stem, head) * 0.8;
}
void mat_reeds(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_UMBER; s.cover = 0.95; }
else { s.albedo = P_GREEN; s.cover = 0.9; }
}
`}),se({id:"bigcap",seeThrough:!0,reach:1.66,height:3.8,collide:.36,scale:[.75,1.2],map:[.6,.35,.3],glsl:`
float sdf_bigcap(vec3 q, Prop pr, out float mat) {
float lean = 0.24 * (pr.seed - 0.5);
float stem = sdTaper(q, vec3(0.0), vec3(lean, 2.7, 0.0), 0.3, 0.2);
vec3 c = q - vec3(lean, 2.7, 0.0);
float bound = length(c) - 1.72;
if (bound > 0.6) { mat = stem < bound ? 0.0 : 1.0; return min(stem, bound); }
float cap = max(length(c * vec3(1.0, 1.7, 1.0)) - 1.6, -c.y - 0.05) * 0.58;
mat = stem < cap ? 0.0 : 1.0;
return min(stem, cap);
}
void mat_bigcap(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.26; s.ink = penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.25) * 0.4; return; }
vec3 c = q - vec3(0.24 * (pr.seed - 0.5), 2.7, 0.0);
float under = step(c.y, 0.0);
vec2 v = voronoi(c.xz * 1.7 + pr.seed * 20.0);
float spot = smoothstep(0.26, 0.2, v.x) * (1.0 - under);
float pick = fract(pr.seed * 5.3);
s.albedo = mix(pick < 0.3 ? P_POPPY : (pick < 0.6 ? P_SLATE : (pick < 0.8 ? P_TEAL : P_HONEY)), P_TAN, under);
s.cover = mix(mix(0.86, 0.4, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.23) / 1.7) * (1.0 - under) * 0.6,
under * penLine((abs(fract(atan(c.z, c.x) * 5.0) - 0.5)) / 5.0 * length(c.xz)) * 0.5);
s.soft = 1.0;
s.glow = spot * uNight * 0.8;
}
`}),se({id:"stump",reach:.68,height:.5,collide:.4,scale:[.8,1.3],map:[.6,.48,.32],glsl:`
float sdf_stump(vec3 q, Prop pr, out float mat) {
float d = sdCylinder(q, 0.34 + 0.04 * sin(atan(q.z, q.x) * 5.0 + pr.seed * 9.0), 0.42);
float root = sdTaper(vec3(abs(q.x), q.y, abs(q.z)), vec3(0.24, 0.14, 0.24), vec3(0.5, 0.0, 0.5), 0.09, 0.04);
mat = (q.y > 0.4 && d < root) ? 1.0 : 0.0;
return min(d, root) * 0.85;
}
void mat_stump(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
s.albedo = P_WOOD; s.cover = 0.5;
s.ink = penLine((abs(fract(length(q.xz) * 9.0 + 0.3) - 0.5)) / 9.0) * 0.6;
}
`}),se({id:"cairn",reach:.72,height:1.45,collide:.6,scale:[.8,1.4],map:[.5,.5,.52],glsl:`
float sdf_cairn(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.28, 0.0), 0.55, pr.seed);
vec3 b = q - vec3(0.05, 0.75, 0.0);
b.xz = b.zx;
d = min(d, rockBody(b, 0.38, pr.seed + 0.3));
d = min(d, rockBody(q - vec3(-0.03, 1.12, 0.04), 0.24, pr.seed + 0.6));
return d * 0.9;
}
void mat_cairn(vec3 q, float mat, Prop pr, inout Surf s) { mat_rock(q, mat, pr, s); s.moss = 0.4; }
`}),se({id:"chest",reach:.8,height:.95,collide:.6,map:[.87,.7,.43],glsl:`
float sdf_chest(vec3 q, Prop pr, out float mat) {
float box = sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.52, 0.29, 0.36), 0.03);
vec3 l = q - vec3(0.0, 0.58, 0.0);
if (pr.pal > 0.5) { l = q - vec3(0.0, 0.58, -0.36); l.yz = rot2(1.3) * l.yz; l.z -= 0.36; }
float lid = max(max(length(l.yz * vec2(1.0, 0.86)) - 0.31, -l.y), abs(l.x) - 0.54);
float latch = sdRoundBox(q - vec3(0.0, 0.5, 0.38), vec3(0.07, 0.1, 0.03), 0.012);
float d = min(box, lid);
mat = latch < d ? 2.0 : (lid < box ? 1.0 : 0.0);
return min(d, latch) * 0.9;
}
void mat_chest(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) { s.albedo = P_BUTTER; s.cover = 0.9; return; }
s.albedo = mix(P_WOOD, P_BARK, 0.3 + 0.35 * mat); s.cover = 0.82;
s.ink = max(penLine(abs(abs(q.x) - 0.3) - 0.035), penLine(fract(q.y * 6.0 + 0.2) - 0.5) * 0.35 * (1.0 - mat));
}
`}),se({id:"beacon",reach:1.5,height:9.2,collide:1.2,map:[.95,.6,.3],light:{color:[1,.7,.36],radius:13,y:8.4,always:!0},glsl:`
float sdf_beacon(vec3 q, Prop pr, out float mat) {
float tower = sdTaper(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 7.3, 0.0), 1.2, 0.82);
float gallery = sdCylinder(q - vec3(0.0, 7.2, 0.0), 1.2, 0.28);
float bowl = sdCylinder(q - vec3(0.0, 7.48, 0.0), 0.55, 0.32);
float fire = sdEllipsoid(q - vec3(0.0, 8.35, 0.0), vec3(0.42, 0.66, 0.42));
float stone = min(tower, min(gallery, bowl));
mat = fire < stone ? 1.0 : 0.0;
return min(stone, fire) * 0.85;
}
void mat_beacon(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_APRICOT; s.cover = mix(0.5, 0.0, uNight); s.glow = 1.0; return; }
s.albedo = mix(P_STONE, P_TAN, 0.25 + 0.2 * pr.seed); s.cover = 0.72;
float course = fract(q.y / 0.62);
float ang = atan(q.z, q.x) * 3.0 + floor(q.y / 0.62) * 1.7;
s.ink = max(penLine(course - 0.5) * 0.5 * step(q.y, 7.2), penLine(fract(ang) - 0.5) * 0.3 * step(q.y, 7.2));
if (q.z > 0.6 && abs(q.x) < 0.3 && q.y < 1.3) { s.albedo = P_CHARCOAL; s.cover = 0.9; s.ink = 0.0; }
}
`}),se({id:"haystack",reach:1,height:1.45,collide:.85,scale:[.8,1.2],map:[.9,.72,.3],glsl:`
float sdf_haystack(vec3 q, Prop pr, out float mat) {
mat = 0.0;
return max(sdEllipsoid(q - vec3(0.0, 0.5, 0.0), vec3(0.95, 0.92, 0.95)), -q.y);
}
void mat_haystack(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_HONEY, P_WOOD, 0.5); s.cover = 0.78; s.soft = 1.0;
float straw = vnoise(vec2(atan(q.z, q.x) * 6.0 + pr.seed * 9.0, q.y * 2.0));
s.ink = penLine((abs(fract(atan(q.z, q.x) * 3.0 + straw * 0.6) - 0.5)) / 3.0 * 0.6) * step(0.45, straw) * 0.5;
}
`}),se({id:"fence",reach:1.28,height:1,collide:0,map:[.7,.55,.35],glsl:`
float sdf_fence(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float posts = min(sdCylinder(vec3(abs(q.x) - 1.1, q.y, q.z), 0.07, 1.0), sdCylinder(q, 0.07, 0.95));
float rails = min(sdBox(q - vec3(0.0, 0.75, 0.0), vec3(1.2, 0.05, 0.03)), sdBox(q - vec3(0.0, 0.4, 0.0), vec3(1.2, 0.05, 0.03)));
return min(posts, rails);
}
void mat_fence(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = P_WOOD; s.cover = 0.66;
s.ink = step(0.6, vnoise(q.xy * vec2(3.0, 18.0) + pr.seed * 9.0)) * 0.35;
}
`}),se({id:"scarecrow",reach:.82,height:2.25,collide:.2,map:[.7,.4,.3],glsl:`
float sdf_scarecrow(vec3 q, Prop pr, out float mat) {
float pole = min(sdCylinder(q, 0.05, 1.9), sdCapsule(q, vec3(-0.75, 1.35, 0.0), vec3(0.75, 1.35, 0.0), 0.045));
float shirt = min(sdRoundBox(q - vec3(0.0, 1.12, 0.0), vec3(0.3, 0.36, 0.13), 0.08), sdCapsule(q, vec3(-0.62, 1.35, 0.0), vec3(0.62, 1.35, 0.0), 0.1));
float head = length(q - vec3(0.0, 1.78, 0.0)) - 0.2;
float hat = min(sdCylinder(q - vec3(0.0, 1.9, 0.0), 0.36, 0.035), sdConeUp(q - vec3(0.0, 1.9, 0.0), 0.2, 0.3));
mat = 0.0;
float d = pole;
if (shirt < d) { d = shirt; mat = 1.0; }
if (head < d) { d = head; mat = 2.0; }
if (hat < d) { d = hat; mat = 3.0; }
return d;
}
void mat_scarecrow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 1.5) {
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE; s.cover = 0.8;
s.ink = penLine(max(abs(q.x - 0.1) - 0.09, abs(q.y - 1.05) - 0.09)) * 0.7;
} else if (mat < 2.5) {
s.albedo = P_TAN; s.cover = 0.4;
vec2 e = vec2(abs(q.x) - 0.07, q.y - 1.8);
s.ink = max(penLine(abs(e.x) - abs(e.y)) * step(max(abs(e.x), abs(e.y)), 0.04), penLine(q.y - 1.7) * step(abs(q.x), 0.07)) * step(0.0, q.z);
} else { s.albedo = mix(P_WOOD, P_HONEY, 0.4); s.cover = 0.75; }
}
`}),se({id:"windmill",reach:2.35,height:6.2,collide:1.25,map:[.85,.8,.7],glsl:`
float sdf_windmill(vec3 q, Prop pr, out float mat) {
float tower = max(sdTaper(q, vec3(0.0), vec3(0.0, 4.2, 0.0), 1.05, 0.7), q.y - 4.2);
float cap = sdConeUp(q - vec3(0.0, 4.2, 0.0), 0.86, 0.9);
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
float sails = min(sdBox(h - vec3(1.25, 0.15, 0.0), vec3(0.92, 0.2, 0.025)), sdBox(h - vec3(1.1, 0.0, 0.0), vec3(1.15, 0.035, 0.035)));
sails = min(sails, sdCapsule(q, vec3(0.0, 3.9, 0.6), vec3(0.0, 3.9, 0.98), 0.09));
mat = 0.0;
float d = tower;
if (cap < d) { d = cap; mat = 1.0; }
if (sails < d) { d = sails; mat = 2.0; }
return d * 0.85;
}
void mat_windmill(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
s.albedo = P_CREAM; s.cover = 0.14;
s.ink = max(penLine((abs(fract(h.x * 4.0) - 0.5)) / 4.0), penLine(h.y - 0.15)) * 0.6 * step(0.05, h.y);
if (h.y < 0.05) { s.albedo = P_BARK; s.cover = 0.85; }
return;
}
if (mat > 0.5) { s.albedo = pr.seed < 0.5 ? P_SLATE : mix(P_BRICK, P_POPPY, 0.4); s.cover = 0.82; s.ink = penLine((abs(fract(q.y * 5.0) - 0.5)) / 5.0) * 0.5; return; }
s.albedo = P_CREAM; s.cover = 0.14;
float a = atan(q.x, q.z);
vec2 pv = pavers(vec2(a * 3.0, q.y * 2.6));
float foot = smoothstep(1.4, 0.3, q.y);
if (foot > 0.4) { s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY; s.cover = mix(0.3, 0.65, pv.y); }
s.ink = penLine(0.5 * pv.x / 2.6) * 0.7 * foot;
float door = max(abs(a) * 1.0 - 0.3, q.y - 1.35);
if (door < 0.0) { s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; }
float win = max(abs(a) - 0.2, abs(q.y - 2.7) - 0.26);
if (win < 0.0) { s.albedo = P_SLATE; s.cover = mix(0.72, 0.0, uNight); s.glow = uNight; }
s.ink = max(s.ink, max(penLine(door * 0.9), penLine(win * 0.8)) * 0.85);
}
`}),se({id:"tent",reach:1.62,height:1.5,collide:1.2,map:[.85,.75,.6],glsl:`
float sdf_tent(vec3 q, Prop pr, out float mat) {
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
float cloth = max(max(side, -q.y), abs(q.x) - 1.2);
float poles = sdCylinder(vec3(abs(q.x) - 1.2, q.y, q.z), 0.04, 1.52);
mat = poles < cloth ? 1.0 : 0.0;
return min(cloth, poles);
}
void mat_tent(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_BARK; s.cover = 0.85; return; }
float stripe = step(0.5, fract(q.x * 1.25 + 0.25));
s.albedo = pr.seed < 0.4 ? P_BRICK : (pr.seed < 0.75 ? P_SLATE : P_SAGE);
s.cover = mix(0.08, 0.8, stripe);
s.ink = penLine((abs(fract(q.x * 2.5 + 0.5) - 0.5)) / 2.5) * 0.45;
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
if (abs(q.x) > 1.19 && side < -0.34) { s.albedo = P_UMBER; s.cover = 0.92; s.ink = 0.0; }
if (abs(q.x) > 1.19) s.ink = max(s.ink, penLine(side + 0.34) * 0.8);
}
`}),se({id:"campfire",reach:.68,height:.95,collide:.5,map:[.9,.5,.3],light:{color:[1,.7,.36],radius:8,y:.6,always:!0},glsl:`
float sdf_campfire(vec3 q, Prop pr, out float mat) {
float sec = TAU / 7.0;
float ca = floor(atan(q.z, q.x) / sec + 0.5) * sec;
float stones = length(q - vec3(cos(ca) * 0.5, 0.07, sin(ca) * 0.5)) - 0.13;
float logs = min(sdCapsule(q, vec3(-0.3, 0.1, -0.12), vec3(0.3, 0.16, 0.14), 0.07), sdCapsule(q, vec3(-0.14, 0.12, 0.28), vec3(0.16, 0.16, -0.3), 0.07));
float tk = floor(uTime * 12.0);
float fl = 0.5 + 0.12 * sin(tk * 2.1 + pr.seed * 9.0);
vec3 f = q - vec3(0.03 * sin(tk * 1.7), 0.2, 0.0);
float flame = sdEllipsoid(f - vec3(0.0, fl * 0.5, 0.0), vec3(0.17, fl * 0.55, 0.17));
mat = 0.0;
float d = stones;
if (logs < d) { d = logs; mat = 1.0; }
if (flame < d) { d = flame; mat = 2.0; }
return d * 0.9;
}
void mat_campfire(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = uRockCol; s.cover = 0.7; }
else if (mat < 1.5) { s.albedo = P_UMBER; s.cover = 0.9; }
else {
float rim = smoothstep(0.03, 0.14, length(q.xz));
s.albedo = mix(P_SUN, P_POPPY, smoothstep(0.25, 0.75, q.y));
s.cover = mix(0.08, 0.85, rim);
s.glow = 0.5 * (1.0 - rim);
s.soft = 1.0;
}
}
`}),se({id:"pillar",reach:.62,height:3.5,collide:.42,map:[.82,.74,.66],glsl:`
float sdf_pillar(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float h = 1.0 + 2.4 * pr.seed;
float shaft = sdCylinder(q, 0.3 + 0.02 * cos(atan(q.z, q.x) * 10.0), h);
shaft = max(shaft, dot(q - vec3(0.0, h - 0.15, 0.0), vec3(0.432, 0.864, 0.259)));
float base = sdBox(q - vec3(0.0, 0.1, 0.0), vec3(0.42, 0.1, 0.42));
return min(shaft, base) * 0.9;
}
void mat_pillar(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_PEACH, P_STONE, 0.4 + 0.3 * vnoise(q.xy * 3.0 + pr.seed * 9.0));
s.cover = 0.46;
s.ink = max(penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.3) * 0.5 * step(0.2, q.y),
penLine((abs(fract(q.y * 0.9 + pr.seed) - 0.5)) / 0.9) * 0.7);
s.moss = 0.8;
}
`}),se({id:"signpost",reach:.78,height:1.75,collide:.15,map:[.7,.55,.35],glsl:`
float sdf_signpost(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.06, 1.7);
float boards = min(sdBox(q - vec3(0.28, 1.45, 0.0), vec3(0.42, 0.13, 0.03)), sdBox(q - vec3(-0.25, 1.1, 0.0), vec3(0.38, 0.12, 0.03)));
mat = boards < post ? 1.0 : 0.0;
return min(post, boards);
}
void mat_signpost(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; return; }
s.albedo = P_WOOD; s.cover = 0.35;
float row = q.y > 1.3 ? q.y - 1.45 : q.y - 1.1;
s.ink = penLine(row + 0.02 * sin(q.x * 40.0)) * step(0.3, fract(q.x * 3.1 + pr.seed)) * 0.8;
}
`}),se({id:"delve",reach:2,height:3.3,collide:1.35,map:[.35,.35,.4],glsl:`
float sdf_delve(vec3 q, Prop pr, out float mat) {
mat = 0.0;
vec3 d = q - vec3(0.0, 0.0, 0.95);
float door = min(sdBox(vec3(d.x, d.y - 0.62, 0.0), vec3(0.62, 0.62, 1.0)), length(d.xy - vec2(0.0, 1.22)) - 0.62);
float hole = max(door, abs(d.z) - 0.62);
float body;
if (pr.pal < 0.5) {
body = sdRoundBox(q - vec3(0.0, 1.25, 0.0), vec3(1.6, 1.25, 1.0), 0.06);
body = min(body, sdRoundBox(q - vec3(0.0, 2.62, 0.0), vec3(1.85, 0.16, 1.2), 0.05));
body = min(body, sdRoundBox(q - vec3(0.0, 2.98, 0.0), vec3(0.5, 0.24, 0.5), 0.05));
} else {
body = length((q - vec3(0.0, 0.4, -0.2)) * vec3(0.55, 0.75, 0.72)) - 1.2;
body = smin(body, length((q - vec3(1.0, 0.25, -0.5)) * vec3(0.8, 1.0, 0.9)) - 0.95, 0.45);
body = smin(body, length((q - vec3(-1.05, 0.2, -0.3)) * vec3(0.85, 1.0, 0.9)) - 0.9, 0.45);
body += 0.06 * sin(q.x * 5.1 + pr.seed * 7.0) * sin(q.y * 4.3) * sin(q.z * 4.7);
}
float d0 = max(body, -hole);
if (door < 0.02 && q.z < 0.45) mat = 1.0;
return d0 * 0.85;
}
void mat_delve(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_CHARCOAL; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; return; }
if (pr.pal < 0.5) {
s.albedo = mix(P_STONE, P_CLAY, 0.2 + 0.25 * vnoise(q.xy * 2.0 + pr.seed * 5.0));
s.cover = 0.55;
float course = abs(fract(q.y * 1.6) - 0.5) / 1.6;
float joint = abs(fract(q.x * 0.9 + step(0.5, fract(q.y * 0.8)) * 0.5) - 0.5) / 0.9;
s.ink = max(penLine(course) * 0.6, penLine(joint) * 0.45 * step(q.y, 2.45));
s.moss = 0.7;
} else {
s.albedo = mix(uRockCol, P_STONE, 0.35);
s.cover = 0.62;
s.ink = penLine(abs(fract(vnoise(q.xz * 1.3 + pr.seed) * 3.0) - 0.5) * 0.3) * 0.4;
s.moss = 0.5;
}
}
`}),se({id:"torch",reach:.4,height:2.35,collide:.15,map:[1,.7,.4],light:{color:[1,.7,.36],radius:8,y:2.05,always:!0},glsl:`
float sdf_torch(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.055, 1.78);
float cup = sdCylinder(q - vec3(0.0, 1.72, 0.0), 0.16, 0.16) - 0.01;
float flame = length((q - vec3(0.0, 2.08 + 0.03 * sin(uTime * 9.0 + pr.seed * 20.0), 0.0)) * vec3(1.0, 0.6, 1.0)) - 0.14;
float iron = min(post, cup);
mat = flame < iron ? 1.0 : 0.0;
return min(iron, flame);
}
void mat_torch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = q.y > 1.68 ? P_CHARCOAL : P_BARK; s.cover = 0.85; return; }
s.albedo = P_APRICOT; s.cover = 0.08; s.glow = 1.0;
}
`});const Vt=le.ROAD_L,cn=new Map;function ca(a,e,t=1,o=null){cn.set(a,{build:e,weight:t,suits:o})}const da=(a,e,t,o)=>Math.atan2(-(t-a),o-e),oi=["奧","布","科","頓","艾","芬","加","哈","伊","凱","洛","馬","諾","橡","彭","奎","蘿","瑟","托","烏","薇","溫","灰","琳","卡","棘"],si=["村","莊","湖","林","渡","谷","園","坡","窩","村","驛","窪","井","原","境"];function ni(a,e,t){return oi[Math.floor(ue(a,e,t+601)*oi.length)]+si[Math.floor(ue(a,e,t+602)*si.length)]}function _0(a,e,t){const o=new Map,s=5;function n(i,l){const c=Math.floor((i+2)/s),d=Math.floor((l+2)/s);return c===0&&d===0?!1:i===c*s-2+Math.floor(ue(c,d,a+551)*s)&&l===d*s-2+Math.floor(ue(c,d,a+552)*s)}function r(i,l){const c=i+","+l;if(o.has(c))return o.get(c);const d=i*Vt,p=l*Vt,f=e(d,p),u=t(d,p,f);let m=null;if(i===0&&l===0)m="town";else if(n(i,l))m="market";else if(ue(i,l,a+501)<.82){const v=[...cn].filter(([g,b])=>g!=="town"&&g!=="market"&&(!b.suits||b.suits.includes(u)));let y=ue(i,l,a+503)*v.reduce((g,[,b])=>g+b.weight,0);for(const[g,b]of v)if(y-=b.weight,y<=0){m=g;break}}let x=null;if(m){const v=y=>ue(i*7+y,l*13-y,a+510+y);x=cn.get(m).build({x:d,z:p,i,j:l,natural:f,biome:u,name:ni(i,l,a),rand:v}),x&&Object.assign(x,{kind:m,x:d,z:p,i,j:l,key:c,ground:x.ground||"cobble"})}return o.set(c,x),x}return{siteAt:r,near:(i,l)=>r(Math.round(i/Vt),Math.round(l/Vt)),inRange(i,l,c){const d=[],p=Math.floor((i-c)/Vt),f=Math.ceil((i+c)/Vt),u=Math.floor((l-c)/Vt),m=Math.ceil((l+c)/Vt);for(let x=p;x<=f;x++)for(let v=u;v<=m;v++){const y=r(x,v);y&&Math.hypot(y.x-i,y.z-l)<=c&&d.push(y)}return d}}}const oo=a=>a.natural>1.6&&a.natural<15;function ri(a,e,t){const o=[{id:"waystone",x:a,z:e,rot:0}];for(let s=0;s<4;s++){for(const r of[-18,18]){const i=(45+s*90+r)*Math.PI/180,l=a+Math.cos(i)*19.5,c=e+Math.sin(i)*19.5;o.push({id:"house",x:l,z:c,rot:da(l,c,a,e),seed:((s*2+(r>0?1:0))/8+.05+t)%1})}const n=(45+s*90)*Math.PI/180;o.push({id:"lamp",x:a+Math.cos(n)*12.5,z:e+Math.sin(n)*12.5,rot:0})}return o.push({id:"stall",x:a+9.5,z:e-4.5,rot:da(a+9.5,e-4.5,a,e),seed:(.2+t)%1}),o.push({id:"stall",x:a-9.5,z:e-4.5,rot:da(a-9.5,e-4.5,a,e),seed:(.8+t)%1}),o.push({id:"well",x:a-6.5,z:e+8.5,rot:.4}),o.push({id:"chest",x:a,z:e-12.5,rot:0}),o}const ii=(a,e,t)=>[{id:"alchemist",name:t[0],role:"alchemist",x:a+10.36,z:e-4.91},{id:"warden",name:t[1],role:"warden",x:a-10.36,z:e-4.91},{id:"smith",name:t[2],role:"smith",x:a+5.5,z:e+9.5},{id:"stash",name:t[3],role:"stash",x:a+1.6,z:e-10.6}];ca("town",({x:a,z:e})=>({name:"爐心鎮",r:26,fade:22,h:3,plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:ri(a,e,0),npcs:ii(a,e,["奧黛特","布","塔姆辛","佩爾"])}));const li=["艾格妮絲","華特","希爾德","奧斯里克","莫德","艾達","羅爾夫","伊索爾德","吉爾","貝莎","卡斯伯特","莉絲","奧爾多","奈爾","皮爾斯","伊內斯"];ca("market",a=>{if(!(a.natural>.9&&a.natural<17))return null;const{x:e,z:t}=a,o=s=>li[Math.floor(a.rand(40+s)*li.length)];return{name:a.name,r:26,fade:22,h:Math.max(1.6,a.natural),plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:ri(e,t,a.rand(1)),npcs:ii(e,t,[o(1),o(2),o(3),o(4)])}},0),ca("shrine",a=>{if(!oo(a))return null;const{x:e,z:t}=a,o=[{id:"waystone",x:e,z:t,rot:a.rand(1)*6.28}];for(let s=0;s<4;s++){if(a.rand(10+s)<.2)continue;const n=(45+s*90)*Math.PI/180,r=e+Math.cos(n)*7.2,i=t+Math.sin(n)*7.2;o.push({id:"stone",x:r,z:i,rot:da(r,i,e,t),seed:a.rand(20+s)})}return o.push({id:"signpost",x:e+6.4,z:t+1.6,rot:a.rand(2)*6.28}),{name:`${a.name}神龕`,r:9.5,fade:10,h:a.natural,plaza:4.6,clear:10.5,safe:0,waystone:!0,structures:o,npcs:[]}},3),ca("camp",a=>{if(!oo(a))return null;const{x:e,z:t}=a,o=[{id:"campfire",x:e,z:t,rot:a.rand(1)*6.28}],s=[[6,6],[-6,6],[6,-6],[-6,-6]],n=Math.floor(a.rand(2)*4);s.forEach(([l,c],d)=>{if(d===n){o.push({id:"stump",x:e+l*.9,z:t+c*.9,rot:a.rand(30+d)*6.28,seed:a.rand(40+d)});return}o.push({id:"tent",x:e+l,z:t+c,rot:da(e+l,t+c,e,t)+Math.PI/2,seed:a.rand(20+d)})}),o.push({id:"signpost",x:e+1.6,z:t+6.6,rot:a.rand(3)*6.28});const[r,i]=s[n];return{name:`${a.name}營地`,r:11,fade:9,h:a.natural,plaza:3.2,ground:"dirt",clear:12,safe:14,structures:o,npcs:[{id:"tinker",name:`${a.name.slice(0,3)}，修補匠`,role:"tinker",x:e+r*.45,z:t+i*.45}]}},2),ca("ruin",a=>{if(!oo(a))return null;const{x:e,z:t}=a,o=[{id:"cairn",x:e,z:t,rot:a.rand(1)*6.28,scale:1.3}];for(let s=0;s<8;s++){if(a.rand(10+s)<.3)continue;const n=(22.5+s*45)*Math.PI/180;o.push({id:"pillar",x:e+Math.cos(n)*7,z:t+Math.sin(n)*7,rot:a.rand(20+s)*6.28,seed:a.rand(30+s)})}return{name:`${a.name}遺跡`,r:10.5,fade:10,h:a.natural,plaza:8.6,clear:12,safe:0,den:!0,structures:o,npcs:[]}},2),ca("farm",a=>{if(!oo(a)||a.natural>9)return null;const{x:e,z:t}=a,o=a.rand(1)<.5?1:-1,s=(d,p)=>[e+d*o,t+p],[n,r]=s(-7,-7),[i,l]=s(8,-8),c=[{id:"house",x:n,z:r,rot:da(n,r,e,t),seed:a.rand(2)},{id:"windmill",x:i,z:l,rot:da(i,l,e,t),seed:a.rand(3)},{id:"scarecrow",x:s(-8,7)[0],z:s(-8,7)[1],rot:a.rand(4)*6.28,seed:a.rand(5)},{id:"signpost",x:s(2.2,6.4)[0],z:s(2.2,6.4)[1],rot:a.rand(6)*6.28}];for(const[d,[p,f]]of[[6.5,6],[10.5,10],[6,10.5]].entries()){const[u,m]=s(p,f);c.push({id:"haystack",x:u,z:m,rot:a.rand(10+d)*6.28,seed:a.rand(20+d),scale:.85+.3*a.rand(30+d)})}return{name:`${a.name}農莊`,r:13,fade:10,h:a.natural,plaza:5,ground:"dirt",clear:14.5,safe:16,structures:c,npcs:[]}},2,["meadow","wheat","amberwood","birchwood","grove"]);const z0=["pinewood","highland","frost","cinder","capwood","marsh","shore"];ca("dungeon",a=>{if(!oo(a))return null;const{x:e,z:t}=a,o=z0.includes(a.biome),s=[{id:"delve",x:e,z:t,rot:0,pal:o?1:0,seed:a.rand(1)},{id:"signpost",x:e+5.2,z:t+4.4,rot:a.rand(2)*6.28},{id:o?"rock":"stone",x:e-6,z:t-3,rot:a.rand(3)*6.28,seed:a.rand(4),scale:.8},{id:o?"rock":"stone",x:e+6.5,z:t-2.5,rot:a.rand(5)*6.28,seed:a.rand(6),scale:.7}];return{name:o?/hollow$/i.test(a.name)?`${a.name}洞窟`:`${a.name}窪地`:`${a.name}地窖`,r:9,fade:9,h:a.natural,plaza:4.5,ground:"dirt",clear:10.5,safe:0,structures:s,npcs:[],delve:o?"cave":"crypt",door:{x:e,z:t+2.1},biome:a.biome}},1.6);const Yt=96,je=le.CELL,es={cache:{weight:5,clear:4.5,name:()=>"藏匿點",build:(a,e,t)=>[{id:"chest",x:a,z:e,rot:t(1)*6.28},{id:"cairn",x:a+(t(2)<.5?je:-je),z:e+(t(3)<.5?je:0),rot:t(4)*6.28,scale:1.25}]},stones:{weight:3,clear:7,name:a=>`${a}石陣`,build:(a,e,t)=>[{id:"crystal",x:a,z:e,rot:t(1)*6.28,scale:1.3},{id:"stone",x:a+je,z:e+je,rot:.8,seed:t(2),scale:.62},{id:"stone",x:a-je,z:e+je,rot:-.8,seed:t(3),scale:.62},{id:"stone",x:a,z:e-je,rot:3.14,seed:t(4),scale:.62}]},beacon:{weight:2,clear:8,name:a=>`${a}烽火台`,build:(a,e,t)=>[{id:"beacon",x:a,z:e,rot:t(1)*6.28},{id:"signpost",x:a+je,z:e+je,rot:t(2)*6.28}]}},S0=Object.values(es).reduce((a,e)=>a+e.weight,0);function C0(a,e,t){const o=new Map;function s(n,r){const i="f"+n+","+r;if(o.has(i))return o.get(i);let l=null;if(ue(n,r,a+701)<.62){const c=(Math.floor((n+.2+.6*ue(n,r,a+702))*Yt/je)+.5)*je,d=(Math.floor((r+.2+.6*ue(n,r,a+703))*Yt/je)+.5)*je,p=e(c,d),f=t.near(c,d),u=Math.abs(e(c+3,d)-p)<1.2&&Math.abs(e(c,d+3)-p)<1.2;if(p>1.4&&p<15&&u&&!(f&&Math.hypot(f.x-c,f.z-d)<f.clear+16)){let m=ue(n,r,a+704)*S0,x="cache";for(const g in es)if(m-=es[g].weight,m<=0){x=g;break}const v=es[x],y=g=>ue(n*5+g,r*11-g,a+710+g);l={key:i,kind:x,x:c,z:d,i:n,j:r,clear:v.clear,name:v.name(ni(n+400,r-300,a)),structures:v.build(c,d,y)}}}return o.set(i,l),l}return{findAt:s,near:(n,r)=>s(Math.floor(n/Yt),Math.floor(r/Yt)),inRange(n,r,i){const l=[];for(let c=Math.floor((n-i)/Yt);c<=Math.floor((n+i)/Yt);c++)for(let d=Math.floor((r-i)/Yt);d<=Math.floor((r+i)/Yt);d++){const p=s(c,d);p&&Math.hypot(p.x-n,p.z-r)<=i&&l.push(p)}return l}}}const te=le.CHUNK,_t=le.CELL,at=te/_t,Xt=le.ROAD_L;function T0(a){const e=a|0;function t(g,b){const w=g+60*Fe(g*.003,b*.003,e+1),k=b+60*Fe(g*.003+31.7,b*.003-12.3,e+2);return tt(w*.0019,k*.0019,4,e+3)*1.6+.2+.75*Math.exp(-(g*g+b*b)/9e4)}const o=(g,b)=>Le(.5+.95*tt(g*.0014-500,b*.0014+150,2,e+12),0,1);function s(g,b){const w=t(g,b),k=Math.hypot(g,b);let _=w<0?Math.max(w*14,-7):7*(1-Math.exp(-w*3));const S=j(0,.12,w),L=1+2.6*j(-.2,.5,Fe(g*.0031+5.1,b*.0031+9.2,e+4));_+=tt(g*.011,b*.011,4,e+5)*L*S;let $=j(.08,.5,tt(g*.0016+90.1,b*.0016-40.7,3,e+6)+.12);$*=j(.1,.4,w)*j(150,330,k),$>0&&(_+=$*$*(y0(g*.0058,b*.0058,4,e+7)*38+4));const I=Math.abs(tt(g*.0027+200.3,b*.0027+77.7,2,e+8)),U=(1-j(.008,.04,I))*(1-j(5,10,_))*j(70,150,k);U>0&&(_=J(_,Math.min(_,-.55),U));const V=j(.66,.82,.5+.5*tt(g*.006+70,b*.006-30,2,e+17))*S*j(170,300,k)*(1-$);V>0&&(_=J(_,Math.min(_,-2.4),V*.92));const oe=j(.68,.84,o(g,b))*(1-j(3,7.5,_))*S*j(130,250,k);return oe>0&&(_=J(_,.32+1.15*tt(g*.05,b*.05,2,e+16),oe)),_}const n=_0(e,s,(g,b,w)=>Oe[u(p(g,b,w))].id),r=C0(e,(g,b)=>l(g,b),n),i=new Set;function l(g,b){let w=s(g,b);const k=n.near(g,b);if(k){const _=1-j(k.r,k.r+k.fade,Math.hypot(g-k.x,b-k.z));_>0&&(w=J(w,k.h,_))}return w}function c(g,b){const w=g-Math.round(g/Xt)*Xt,k=b-Math.round(b/Xt)*Xt,_=j(24,96,Math.hypot(w,k)),S=g+26*_*Fe(g*.007,b*.007,e+9),L=b+26*_*Fe(g*.007+50,b*.007+50,e+10);return Math.min(Math.abs(S-Math.round(S/Xt)*Xt),Math.abs(L-Math.round(L/Xt)*Xt))}const d={elev:0,temp:0,moist:0,magic:0,wild:0,far:0};function p(g,b,w){const k=Math.hypot(g,b),_=1-j(110,250,k);return d.elev=w,d.temp=J(Le(.5+1.05*tt(g*.0013+300,b*.0013+300,2,e+11),0,1),.5,_),d.moist=J(o(g,b),.5,_),d.magic=J(Le(.5+1*tt(g*.0024+900,b*.0024-900,2,e+13),0,1),.45,_),d.wild=J(Le(.5+1.05*tt(g*.0019+1300,b*.0019+700,2,e+15),0,1),.45,_),d.far=j(150,330,k),d}const f=new Float32Array(16);function u(g){let b=0,w=-1e9,k=0;for(let _=0;_<Oe.length;_++){const S=Oe[_].score(g);f[_]=S,S>w&&(w=S,b=_)}for(let _=0;_<Oe.length;_++){const S=Math.exp(Math.max(-30,9*(f[_]-w)));f[_]=S,k+=S}for(let _=0;_<Oe.length;_++)f[_]/=k;return b}const m=(g,b)=>j(-.12,.3,tt(g*.009,b*.009,3,e+14));function x(g,b){const w=(g+.5)*_t,k=(b+.5)*_t,_=n.near(w,k);if(_&&Math.hypot(w-_.x,k-_.z)<_.clear)return null;const S=r.near(w,k);if(S&&Math.hypot(w-S.x,k-S.z)<S.clear)return null;const L=l(w,k);if(L<.3||c(w,k)<4.2)return null;const $=p(w,k,L);u($);let I=ue(g,b,e+21),U=0;for(;U<Oe.length-1&&(I-=f[U],!(I<=0));U++);const V=Oe[U].props,oe=m(w,k);let G=ue(g,b,e+22),ke=null;for(let q=0;q<V.length;q++)if(G-=J(V[q][1],V[q][2],oe),G<=0){ke=V[q];break}if(!ke)return null;const Je=Jo(ke[0]),Ya=J(Je.scale[0],Je.scale[1],ue(g,b,e+23)),ia=Math.max(0,_t/2-Je.reach*Ya-.04),T=w+(ue(g,b,e+24)*2-1)*ia,A=k+(ue(g,b,e+25)*2-1)*ia,F=l(T,A);if(F<(Je.id==="reeds"?.05:.5)||Math.hypot(l(T+1,A)-F,l(T,A+1)-F)>(Je.id==="rock"?1.1:.62)||Je.id!=="rock"&&Je.id!=="crystal"&&Je.id!=="cairn"&&F>23+3*ue(g,b,e+27))return null;let z=ke[3];if(z===void 0){const q=Oe[U].leaf,Z=.5+.5*tt(T*.004+40,A*.004-80,2,e+29),B=ue(g,b,e+30);z=q[Math.floor((B<.22?ue(g,b,e+31):Le(Z*1.6-.3,0,.999))*q.length)]}return{def:Je,type:Je.type,x:T,y:F-.06,z:A,scale:Ya,rot:ue(g,b,e+26)*6.2832,seed:ue(g,b,e+28),pal:z}}function v(g){return g.built||(g.built=g.structures.map((b,w)=>{const k=Jo(b.id);return{def:k,type:k.type,x:b.x,y:l(b.x,b.z)-.04,z:b.z,scale:b.scale||1,rot:b.rot||0,seed:b.seed??ue(w,g.i*31+g.j,e+40),pal:b.pal||0,site:g,...k.id==="chest"&&i.has(g.key)?{pal:1}:null}})),g.built}function y(g,b){const w=g*te,k=b*te,_=te+2,S=new Float32Array(_*_);let L=1e9,$=-1e9;for(let C=0;C<_;C++)for(let z=0;z<_;z++){const q=l(w+z-1,k+C-1);S[C*_+z]=q,q<L&&(L=q),q>$&&($=q)}const I=4,U=te/I+1,V=new Float32Array(U*U*4);for(let C=0;C<U;C++)for(let z=0;z<U;z++){const q=p(w+z*I,k+C*I,0);V.set([q.temp,q.moist,q.magic,q.wild],(C*U+z)*4)}const oe=(C,z,q)=>{const Z=C/I,B=z/I,ee=Math.min(Z|0,U-2),O=Math.min(B|0,U-2),Q=Z-ee,H=B-O,Y=(O*U+ee)*4+q,ie=J(V[Y],V[Y+4],Q),Re=J(V[Y+U*4],V[Y+U*4+4],Q);return J(ie,Re,H)},G={cx:g,cz:b,minH:L,maxH:$,height:new Float32Array(te*te*4),color:new Uint8Array(te*te*4),mat:new Uint8Array(te*te*4),propsA:new Float32Array(at*at*4),propsB:new Uint8Array(at*at*4),biome:new Uint8Array(te*te),props:[]},ke=n.near(w+te/2,k+te/2),Je=j(150,330,Math.hypot(w+te/2,k+te/2));for(let C=0;C<te;C++)for(let z=0;z<te;z++){const q=w+z,Z=k+C,B=(C*te+z)*4,ee=S[(C+1)*_+z+1],O=Math.hypot((S[(C+1)*_+z+2]-S[(C+1)*_+z])/2,(S[(C+2)*_+z+1]-S[C*_+z+1])/2);d.elev=ee,d.temp=oe(z,C,0),d.moist=oe(z,C,1),d.magic=oe(z,C,2),d.wild=oe(z,C,3),d.far=Je,G.biome[C*te+z]=u(d);const Q=.5+.5*tt(q*.045,Z*.045,2,e+30);let H=0,Y=0,ie=0,Re=0,ct=0,Xa=0,Ys=0,Xs=0,Zs=0,r0=0;for(let Qa=0;Qa<Oe.length;Qa++){const et=f[Qa];if(et<.004)continue;const dt=Oe[Qa];H+=et*J(dt.ground[0],dt.ground2[0],Q),Y+=et*J(dt.ground[1],dt.ground2[1],Q),ie+=et*J(dt.ground[2],dt.ground2[2],Q),Ys+=et*dt.rock[0],Xs+=et*dt.rock[1],Zs+=et*dt.rock[2],Re+=et*dt.grass,ct+=et*dt.sand,Xa+=et*dt.flowers,r0+=et*dt.snow}const Za=1-j(.35,1.3,ee);Za>0&&(H=J(H,.886,Za),Y=J(Y,.76,Za),ie=J(ie,.55,Za)),ct=Math.max(ct,Za),Re*=1-Za;const za=j(.62,1,O)*j(.2,1.5,ee);H=J(H,Ys,za),Y=J(Y,Xs,za),ie=J(ie,Zs,za);const i0=Fe(q*.05,Z*.05,e+31),Bo=Math.max(j(21,26,ee+3*i0),r0*j(-.75,.1,i0+(ee>.3?.4:-1)))*(1-za*.75);H=J(H,.93,Bo),Y=J(Y,.95,Bo),ie=J(ie,1,Bo);let Et=(1-j(1.3,2.6,c(q,Z)))*j(.1,.5,ee)*(1-j(.55,.8,O)),Sa=0;if(ke){const Qa=Math.hypot(q-ke.x,Z-ke.z),et=1-j(ke.plaza-1.2,ke.plaza+.6,Qa+1.2*Fe(q*.3,Z*.3,e+32));ke.ground==="dirt"?Et=Math.max(Et,et):Sa=et}Et>0&&(H=J(H,.886,Et*.9),Y=J(Y,.737,Et*.9),ie=J(ie,.51,Et*.9)),Sa>0&&(H=J(H,.925,Sa),Y=J(Y,.78,Sa),ie=J(ie,.69,Sa)),Et=Math.max(Et*.5,Sa);const Lp=Math.max(za,Bo,Math.max(Et*2,Sa));Re*=1-Math.min(1,Lp),G.height[B]=ee,G.height[B+2]=Xa*Re,G.height[B+3]=j(.9,0,ee),G.color[B]=H*255,G.color[B+1]=Y*255,G.color[B+2]=ie*255,G.color[B+3]=Et*255,G.mat[B]=Re*255,G.mat[B+1]=ct*(1-za)*255,G.mat[B+2]=Bo*255,G.mat[B+3]=za*255}const Ya=g*at,ia=b*at,T=C=>{const z=C.def.reach*C.scale*1.35,q=Math.min(.85,.3+C.def.height*.12),Z=Math.max(0,Math.floor(C.x-z-w)),B=Math.min(te-1,Math.ceil(C.x+z-w)),ee=Math.max(0,Math.floor(C.z-z-k)),O=Math.min(te-1,Math.ceil(C.z+z-k));for(let Q=ee;Q<=O;Q++)for(let H=Z;H<=B;H++){const Y=q*(1-j(.35*z,z,Math.hypot(w+H-C.x,k+Q-C.z))),ie=(Q*te+H)*4+1;Y>G.height[ie]&&(G.height[ie]=Y)}},A=(C,z,q)=>{const Z=(q*at+z)*4;return G.propsA[Z+3]!==0?!1:(G.propsA[Z]=C.x-(w+(z+.5)*_t),G.propsA[Z+1]=C.z-(k+(q+.5)*_t),G.propsA[Z+2]=C.y,G.propsA[Z+3]=C.type,G.propsB[Z]=(C.rot/6.2832%1+1)%1*255,G.propsB[Z+1]=Le(C.scale/2,0,1)*255,G.propsB[Z+2]=C.seed*255,G.propsB[Z+3]=C.pal,!0)},F=[];ke&&Math.hypot(ke.x-(w+te/2),ke.z-(k+te/2))<ke.clear+te&&F.push(ke);for(const C of r.inRange(w+te/2,k+te/2,te))F.push(C);for(const C of F)for(const z of v(C)){const q=z.def.reach*z.scale;if(!(z.x+q<w-2||z.x-q>w+te+2||z.z+q<k-2||z.z-q>k+te+2)){T(z),z.x>=w&&z.x<w+te&&z.z>=k&&z.z<k+te&&G.props.push(z);for(let Z=0;Z<at;Z++)for(let B=0;B<at;B++){const ee=Le(z.x,w+B*_t,w+(B+1)*_t),O=Le(z.z,k+Z*_t,k+(Z+1)*_t);Math.hypot(ee-z.x,O-z.z)<q&&!A(z,B,Z)&&console.warn(`${C.name}：${z.def.id}與另一建築重疊於同一格`)}}}for(let C=-1;C<=at;C++)for(let z=-1;z<=at;z++){const q=x(Ya+z,ia+C);q&&(T(q),!(z<0||C<0||z>=at||C>=at)&&A(q,z,C)&&G.props.push(q))}for(const C of G.props)C.y+C.def.height*C.scale>G.maxH&&(G.maxH=C.y+C.def.height*C.scale);return G}return{seed:e,height:l,naturalHeight:s,roadDist:c,sampleClimate:p,biomeWeights:u,generateChunk:y,sites:n,finds:r,opened:i,forest:m}}const Me=le.CHUNK,dn=(a,e)=>(a+32768)*65536+(e+32768);class ci{constructor(e,t){this.seed=e,this.gen=t||T0(e),this.sites=this.gen.sites,this.finds=this.gen.finds,this.chunks=new Map,this.last=null}chunk(e,t){const o=this.last;if(o&&o.cx===e&&o.cz===t)return o;const s=dn(e,t);let n=this.chunks.get(s);return n||this.chunks.set(s,n=this.gen.generateChunk(e,t)),this.last=n}openFind(e){this.gen.opened.add(e.key),e.built=null;const t=Math.floor(e.x/Me),o=Math.floor(e.z/Me);return this.chunks.delete(dn(t,o)),this.last=null,[t,o]}refreshAt(e,t){const o=Math.floor(e/Me),s=Math.floor(t/Me);return this.chunks.delete(dn(o,s)),this.last=null,[o,s]}prune(e,t,o=14){if(this.chunks.size<700)return;const s=Math.floor(e/Me),n=Math.floor(t/Me);for(const[r,i]of this.chunks)(Math.abs(i.cx-s)>o||Math.abs(i.cz-n)>o)&&this.chunks.delete(r);this.last=null}texel(e,t){const o=Math.floor(e/Me),s=Math.floor(t/Me);return this.chunk(o,s).height[((t-s*Me)*Me+(e-o*Me))*4]}height(e,t){const o=Math.floor(e),s=Math.floor(t),n=e-o,r=t-s,i=this.texel(o,s),l=this.texel(o+1,s),c=this.texel(o,s+1),d=this.texel(o+1,s+1);return i+(l-i)*n+(c+(d-c)*n-(i+(l-i)*n))*r}surface(e,t){return Math.max(this.height(e,t),le.SEA)}waterDepth(e,t){return Math.max(0,le.SEA-this.height(e,t))}slope(e,t){return Math.hypot(this.height(e+.6,t)-this.height(e-.6,t),this.height(e,t+.6)-this.height(e,t-.6))/1.2}biome(e,t){const o=Math.round(e),s=Math.round(t),n=Math.floor(o/Me),r=Math.floor(s/Me);return Oe[this.chunk(n,r).biome[(s-r*Me)*Me+(o-n*Me)]]}walkable(e,t){return this.height(e,t)>le.SEA-.75&&this.slope(e,t)<.95}forEachProp(e,t,o,s){const n=o+4,r=Math.floor((e-n)/Me),i=Math.floor((e+n)/Me),l=Math.floor((t-n)/Me),c=Math.floor((t+n)/Me);for(let d=l;d<=c;d++)for(let p=r;p<=i;p++){const f=this.chunk(p,d).props;for(let u=0;u<f.length;u++){const m=f[u],x=m.x-e,v=m.z-t;x*x+v*v<=n*n&&s(m)}}}moveCircle(e,t,o,s,n,r){let i=e+o,l=t+s;return this.walkable(i,l)||(this.walkable(i,t)?l=t:this.walkable(e,l)?i=e:(i=e,l=t)),this.forEachProp(i,l,n,c=>{let d=c.def.collide*c.scale;if(d<=0)return;const svk=c.def.id+":"+c.x.toFixed(1)+","+c.z.toFixed(1);if(window.__svDepletedMap&&window.__svDepletedMap.has(svk)){d*=window.__svDepletedMap.get(svk);if(d<=0)return}const p=i-c.x,f=l-c.z,u=Math.hypot(p,f),m=d+n;u<m&&u>1e-4&&(i=c.x+p/u*m,l=c.z+f/u*m)}),r.x=i,r.z=l,r}raycast(e,t,o=220){let s=0;for(let n=0;n<260&&s<o;n++){const r=e[0]+t[0]*s,i=e[1]+t[1]*s,l=e[2]+t[2]*s,c=i-this.surface(r,l);if(c<.02)return{x:r,y:i-c,z:l,t:s};s+=Math.max(.05,c*.45)}return null}}function A0(a){if(new URLSearchParams(location.search).get("blockWebGL")==="1")throw new Error("WebGL 已被診斷模式阻擋。");const e=a.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:window.__svBootCaps&&(window.__svBootCaps.safe||window.__svBootCaps.low)?"low-power":"high-performance",preserveDrawingBuffer:!1});if(!e)throw new Error("此遊戲需要 WebGL2，但此瀏覽器不支援。");const t={floatTargets:!!e.getExtension("EXT_color_buffer_float"),halfFloatTargets:!!e.getExtension("EXT_color_buffer_half_float"),floatLinear:!!e.getExtension("OES_texture_float_linear")};if(!t.floatTargets&&!t.halfFloatTargets)throw new Error("此 GPU 無法渲染至浮點紋理。");return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.caps=t,e.__svParallel=e.getExtension("KHR_parallel_shader_compile"),{gl:e,caps:t}}const svShaderStats=window.__svShaderStats||(window.__svShaderStats=[]);
const svYieldFrame=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve()));
const svYieldMain=()=>new Promise(resolve=>setTimeout(resolve,0));
function svVariantDefines(variant,extra={}){
  const table={
    full:{SV_LITE:0,SV_ULTRA:0,MARCH_STEPS:120,SHADOW_STEPS:28,
      SV_CASTER_LIMIT:24,SV_LIGHT_LIMIT:8,SV_BLIP_LIMIT:32,SV_DEPLETED_LIMIT:24},
    lite:{SV_LITE:1,SV_ULTRA:0,MARCH_STEPS:48,SHADOW_STEPS:4,
      SV_CASTER_LIMIT:6,SV_LIGHT_LIMIT:4,SV_BLIP_LIMIT:16,SV_DEPLETED_LIMIT:8},
    ultra:{SV_LITE:1,SV_ULTRA:1,MARCH_STEPS:36,SHADOW_STEPS:0,
      SV_CASTER_LIMIT:3,SV_LIGHT_LIMIT:2,SV_BLIP_LIMIT:8,SV_DEPLETED_LIMIT:4}
  };
  return {...(table[variant]||table.lite),...extra};
}
async function svCompileShader(gl,type,source,name,variant,ext,record){
  if(variant!=="ultra"&&new URLSearchParams(location.search).get("shaderStall")==="1")
    await new Promise(resolve=>setTimeout(resolve,60000));
  const shader=gl.createShader(type);
  if(!shader)throw new Error(`無法建立著色器「${name}」`);
  const bytes=new TextEncoder().encode(source).length;
  gl.shaderSource(shader,source);
  const submitStart=performance.now();
  gl.compileShader(shader);
  const submitMs=Math.round((performance.now()-submitStart)*10)/10;
  const waitStart=performance.now();
  if(ext){
    while(!gl.getShaderParameter(shader,ext.COMPLETION_STATUS_KHR)){
      if(performance.now()-waitStart>45000){
        gl.deleteShader(shader);
        throw new Error(`著色器「${name}」編譯逾時`);
      }
      await svYieldFrame();
    }
  }else{
    await svYieldFrame();await svYieldFrame();await svYieldMain();
  }
  const waitMs=Math.round((performance.now()-waitStart)*10)/10;
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
    const log=gl.getShaderInfoLog(shader)||"未知錯誤";
    gl.deleteShader(shader);
    throw new Error(`著色器「${name}」編譯失敗：${log}`);
  }
  record.push({bytes,submitMs,waitMs});
  return shader;
}
const P0={5126:(a,e,t,o)=>o>1||t.length?a.uniform1fv(e,t):a.uniform1f(e,t),35664:(a,e,t)=>a.uniform2fv(e,t),35665:(a,e,t)=>a.uniform3fv(e,t),35666:(a,e,t)=>a.uniform4fv(e,t),5124:(a,e,t,o)=>o>1||t.length?a.uniform1iv(e,t):a.uniform1i(e,t),35676:(a,e,t)=>a.uniformMatrix4fv(e,!1,t),35675:(a,e,t)=>a.uniformMatrix3fv(e,!1,t)};class so{static async create(gl,name,vertexSource,fragmentSource,defines,variant="lite"){const started=performance.now(),record=[],ext=gl.__svParallel||gl.getExtension("KHR_parallel_shader_compile");gl.__svParallel=ext;const vertex=await svCompileShader(gl,gl.VERTEX_SHADER,ti(vertexSource,defines),name+" (vertex)",variant,ext,record);await svYieldFrame();let fragment;try{fragment=await svCompileShader(gl,gl.FRAGMENT_SHADER,ti(fragmentSource,defines),name+" (fragment)",variant,ext,record)}catch(err){gl.deleteShader(vertex);throw err}await svYieldFrame();const program=Object.create(so.prototype);program.gl=gl;program.name=name;program.variant=variant;const handle=program.handle=gl.createProgram();if(!handle){gl.deleteShader(vertex);gl.deleteShader(fragment);throw new Error(`無法建立程式「${name}」`)}gl.attachShader(handle,vertex);gl.attachShader(handle,fragment);const linkSubmitStart=performance.now();gl.linkProgram(handle);const linkSubmitMs=Math.round((performance.now()-linkSubmitStart)*10)/10;const linkWaitStart=performance.now();if(ext){while(!gl.getProgramParameter(handle,ext.COMPLETION_STATUS_KHR)){if(performance.now()-linkWaitStart>45000)throw new Error(`程式「${name}」連結逾時`);await svYieldFrame()}}else{await svYieldFrame();await svYieldFrame();await svYieldMain()}const linkWaitMs=Math.round((performance.now()-linkWaitStart)*10)/10;if(!gl.getProgramParameter(handle,gl.LINK_STATUS))throw new Error(`程式「${name}」連結失敗：${gl.getProgramInfoLog(handle)}`);gl.deleteShader(vertex);gl.deleteShader(fragment);program.uniforms={};const active=gl.getProgramParameter(handle,gl.ACTIVE_UNIFORMS);for(let i=0;i<active;i++){const u=gl.getActiveUniform(handle,i);program.uniforms[u.name.replace(/\[0\]$/,"")]={loc:gl.getUniformLocation(handle,u.name),type:u.type,size:u.size}}program.unit=0;const stat={name,variant,parallel:!!ext,vertexBytes:record[0]?.bytes||0,fragmentBytes:record[1]?.bytes||0,totalBytes:(record[0]?.bytes||0)+(record[1]?.bytes||0),vertexWaitMs:record[0]?.waitMs||0,fragmentWaitMs:record[1]?.waitMs||0,submitMs:Math.round(((record[0]?.submitMs||0)+(record[1]?.submitMs||0)+linkSubmitMs)*10)/10,linkWaitMs,totalMs:Math.round((performance.now()-started)*10)/10,at:Math.round(started)};program.shaderStat=stat;svShaderStats.push(stat);try{document.dispatchEvent(new CustomEvent("sv-shader-compiled",{detail:stat}))}catch(e){}return program}constructor(){throw new Error("著色器必須以非阻塞方式準備。")}use(){return this.gl.useProgram(this.handle),this.unit=0,this}set(e,t){const o=this.uniforms[e];return o&&P0[o.type](this.gl,o.loc,t,o.size),this}tex(e,t,o=this.gl.TEXTURE_2D){const s=this.uniforms[e];if(!s)return this;const n=this.gl;return n.activeTexture(n.TEXTURE0+this.unit),n.bindTexture(o,t),n.uniform1i(s.loc,this.unit++),this}}function hi(a,{width:e,height:t,internal:o,format:s,type:n,filter:r=a.NEAREST,wrap:i=a.CLAMP_TO_EDGE,data:l=null}){const c=a.createTexture();return a.bindTexture(a.TEXTURE_2D,c),a.texImage2D(a.TEXTURE_2D,0,o,e,t,0,s,n,l),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,i),c}let hn=class{constructor(e,t,o=!1){this.gl=e,this.spec=t,this.useDepth=o,this.width=0,this.height=0,this.textures=[],this.fbo=null}resize(e,t){const o=this.gl;if(e=Math.max(1,e|0),t=Math.max(1,t|0),e===this.width&&t===this.height)return!1;this.dispose(),this.width=e,this.height=t,this.fbo=o.createFramebuffer(),o.bindFramebuffer(o.FRAMEBUFFER,this.fbo),this.textures=this.spec.map((n,r)=>{const i=n.precise&&o.caps&&o.caps.floatTargets,l=hi(o,{width:e,height:t,internal:i?o.RGBA32F:o.RGBA16F,format:o.RGBA,type:i?o.FLOAT:o.HALF_FLOAT,filter:n.filter==="nearest"||i?o.NEAREST:o.LINEAR});return o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+r,o.TEXTURE_2D,l,0),l}),this.useDepth&&(this.depth=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,this.depth),o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_COMPONENT24,e,t),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,this.depth));const s=o.checkFramebufferStatus(o.FRAMEBUFFER);if(s!==o.FRAMEBUFFER_COMPLETE)throw new Error("渲染目標不完整：0x"+s.toString(16));return o.bindFramebuffer(o.FRAMEBUFFER,null),!0}bind(e=this.textures.length){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),t.drawBuffers(this.textures.map((o,s)=>s<e?t.COLOR_ATTACHMENT0+s:t.NONE))}dispose(){const e=this.gl;this.textures.forEach(t=>e.deleteTexture(t)),this.depth&&e.deleteRenderbuffer(this.depth),this.fbo&&e.deleteFramebuffer(this.fbo),this.textures=[],this.depth=null,this.fbo=null}};function E0(a,e,t){a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t)}function un(a){a.drawArrays(a.TRIANGLES,0,3)}Rt("common",svDef=>svDef&&svDef.SV_LITE?`
#define PI 3.14159265
#define TAU 6.2831853
#define saturate(x) clamp(x, 0.0, 1.0)
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
    mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return 0.667 * vnoise(p) + 0.333 * vnoise(p * 2.03 + 17.1); }
float vnoise3(vec3 p) { return vnoise(p.xz + p.y * 0.73); }
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdEllipsoid(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-4); }
float sdBox(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }
float sdRoundBox(vec3 p, vec3 b, float r) { return sdBox(p, b - r) - r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a, ba = b - a;
  float h = saturate(dot(pa, ba) / dot(ba, ba));
  return length(pa - ba * h) - r;
}
float sdTaper(vec3 p, vec3 a, vec3 b, float ra, float rb) {
  vec3 pa = p - a, ba = b - a;
  float h = saturate(dot(pa, ba) / dot(ba, ba));
  return length(pa - ba * h) - mix(ra, rb, h);
}
float sdCylinder(vec3 p, float r, float h) {
  vec2 d = vec2(length(p.xz) - r, abs(p.y - h * 0.5) - h * 0.5);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}
float sdConeUp(vec3 p, float r, float h) {
  vec2 w = vec2(length(p.xz), p.y);
  vec2 n = normalize(vec2(h, r));
  return max(dot(w - vec2(r, 0.0), n), -p.y);
}
float sdTorusY(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
vec2 octEncode(vec3 n) {
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  return n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
}
vec3 octDecode(vec2 e) {
  vec3 n = vec3(e.x, 1.0 - abs(e.x) - abs(e.y), e.y);
  float t = max(-n.y, 0.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.z += n.z >= 0.0 ? -t : t;
  return normalize(n);
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`:`
#define PI 3.14159265
#define TAU 6.2831853
#define saturate(x) clamp(x, 0.0, 1.0)
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * 0.1031);
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xx + p3.yz) * p3.zy);
}
float hash13(vec3 p3) {
p3 = fract(p3 * 0.1031);
p3 += dot(p3, p3.zyx + 31.32);
return fract((p3.x + p3.y) * p3.z);
}
vec3 hash31(float p) {
vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xxy + p3.yzz) * p3.zyx);
}
float vnoise(vec2 p) {
vec2 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
float vnoise3(vec3 p) {
vec3 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(
mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y),
f.z);
}
float fbm(vec2 p) {
float a = 0.5, s = 0.0;
for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
return s / 0.9375;
}
vec2 voronoi(vec2 p) {
vec2 i = floor(p), f = fract(p);
float best = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
vec2 o = hash22(i + g);
float d = length(g + o - f);
if (d < best) { best = d; id = hash12(i + g + 7.7); }
}
return vec2(best, id);
}
vec2 pavers(vec2 p) {
vec2 i = floor(p), f = fract(p);
float f1 = 8.0, f2 = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
float d = length(g + hash22(i + g) * 0.8 + 0.1 - f);
if (d < f1) { f2 = f1; f1 = d; id = hash12(i + g + 7.7); } else if (d < f2) f2 = d;
}
return vec2(f2 - f1, id);
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdEllipsoid(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-4); }
float sdBox(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }
float sdRoundBox(vec3 p, vec3 b, float r) { return sdBox(p, b - r) - r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - r;
}
float sdTaper(vec3 p, vec3 a, vec3 b, float ra, float rb) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - mix(ra, rb, h);
}
float sdCylinder(vec3 p, float r, float h) {
vec2 d = vec2(length(p.xz) - r, abs(p.y - h * 0.5) - h * 0.5);
return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}
float sdConeUp(vec3 p, float r, float h) {
vec2 w = vec2(length(p.xz), p.y);
vec2 n = normalize(vec2(h, r));
return max(dot(w - vec2(r, 0.0), n), -p.y);
}
float sdTorusY(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
vec2 octEncode(vec3 n) {
n /= (abs(n.x) + abs(n.y) + abs(n.z));
vec2 e = n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
return e;
}
vec3 octDecode(vec2 e) {
vec3 n = vec3(e.x, 1.0 - abs(e.x) - abs(e.y), e.y);
float t = max(-n.y, 0.0);
n.x += n.x >= 0.0 ? -t : t;
n.z += n.z >= 0.0 ? -t : t;
return normalize(n);
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`);const fn=`
out vec2 vUv;
void main() {
vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
vUv = p;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,no=le.TEX,Lt=le.CHUNK,be=no/Lt,ui=no/le.CELL,fi=Lt/le.CELL;class q0{constructor(e,t){this.gl=e,this.world=t;const o=(s,n,r,i)=>hi(e,{width:s,height:s,internal:n,format:e.RGBA,type:r,filter:i,wrap:e.REPEAT});this.height=o(no,e.RGBA16F,e.FLOAT,e.LINEAR),this.color=o(no,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.mat=o(no,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.propsA=o(ui,e.RGBA16F,e.FLOAT,e.NEAREST),this.propsB=o(ui,e.RGBA8,e.UNSIGNED_BYTE,e.NEAREST),this.slots=new Array(be*be).fill(null),this.maxY=40,this.pending=[]}setWorld(e){this.world=e,this.slots.fill(null)}update(e,t,o=2){const s=Math.floor(e/Lt+.5),n=Math.floor(t/Lt+.5),r=this.pending;r.length=0;let i=-1e9;for(let c=n-be/2;c<n+be/2;c++)for(let d=s-be/2;d<s+be/2;d++){const p=(c%be+be)%be*be+(d%be+be)%be,f=this.slots[p];if(f&&f.cx===d&&f.cz===c){f.maxH>i&&(i=f.maxH);continue}r.push({cx:d,cz:c,si:p,d:Math.hypot(d+.5-e/Lt,c+.5-t/Lt)})}r.sort((c,d)=>c.d-d.d);const l=Math.min(o,r.length);for(let c=0;c<l;c++){const d=r[c],p=this.world.chunk(d.cx,d.cz);this.upload(p,d.si),p.maxH>i&&(i=p.maxH)}return this.maxY=i+.5,r.length-l}refresh(e,t){const o=(t%be+be)%be*be+(e%be+be)%be,s=this.slots[o];s&&s.cx===e&&s.cz===t&&this.upload(this.world.chunk(e,t),o)}upload(e,t){const o=this.gl,s=t%be,n=t/be|0,r=(i,l,c,d)=>{o.bindTexture(o.TEXTURE_2D,i),o.texSubImage2D(o.TEXTURE_2D,0,s*l,n*l,l,l,o.RGBA,c,d)};r(this.height,Lt,o.FLOAT,e.height),r(this.color,Lt,o.UNSIGNED_BYTE,e.color),r(this.mat,Lt,o.UNSIGNED_BYTE,e.mat),r(this.propsA,fi,o.FLOAT,e.propsA),r(this.propsB,fi,o.UNSIGNED_BYTE,e.propsB),this.slots[t]={cx:e.cx,cz:e.cz,maxH:e.maxH}}bind(e){e.tex("uHeightTex",this.height).tex("uColorTex",this.color).tex("uMatTex",this.mat).tex("uPropTexA",this.propsA).tex("uPropTexB",this.propsB).set("uMaxY",this.maxY)}}Rt("pencil",svDef=>svDef&&svDef.SV_LITE?`
const vec3 PAPER = vec3(0.910, 0.886, 0.831);
const vec3 INK_SEPIA = vec3(0.384, 0.235, 0.118);
const vec3 INK_SOFT = vec3(0.502, 0.376, 0.259);
const vec3 INK_DARK = vec3(0.180, 0.140, 0.150);
const vec3 INK_BLACK = vec3(0.141, 0.137, 0.180);
const vec3 INK_LEAF = vec3(0.180, 0.478, 0.275);
const vec3 INK_WET = vec3(0.227, 0.502, 0.659);
const vec3 P_BUTTER = vec3(0.973, 0.816, 0.361), P_SUN = vec3(0.957, 0.745, 0.243), P_HONEY = vec3(0.910, 0.643, 0.188);
const vec3 P_APRICOT = vec3(0.941, 0.620, 0.290), P_POPPY = vec3(0.878, 0.361, 0.275), P_TAN = vec3(0.886, 0.737, 0.510);
const vec3 P_BARK = vec3(0.690, 0.502, 0.329), P_UMBER = vec3(0.478, 0.243, 0.173), P_CREAM = vec3(0.973, 0.910, 0.745);
const vec3 P_BRICK = vec3(0.737, 0.329, 0.235), P_LEAF = vec3(0.455, 0.659, 0.353), P_GREEN = vec3(0.376, 0.620, 0.329);
const vec3 P_SAGE = vec3(0.588, 0.698, 0.471), P_PINE = vec3(0.455, 0.612, 0.541), P_TEAL = vec3(0.275, 0.588, 0.588);
const vec3 P_SKY = vec3(0.533, 0.706, 0.847), P_SLATE = vec3(0.329, 0.424, 0.612), P_DUSK = vec3(0.259, 0.298, 0.612);
const vec3 P_INDIGO = vec3(0.157, 0.196, 0.502), P_STONE = vec3(0.588, 0.557, 0.518), P_WOOD = vec3(0.871, 0.698, 0.431);
const vec3 P_ROSE = vec3(0.878, 0.439, 0.502), P_PEACH = vec3(0.925, 0.780, 0.690), P_CLAY = vec3(0.820, 0.640, 0.590);
const vec3 P_MUSTARD = vec3(0.886, 0.690, 0.204), P_VERMILION = vec3(0.839, 0.275, 0.204), P_CHARCOAL = vec3(0.290, 0.300, 0.370);
uniform vec4 uPencil;
uniform vec3 uPaperAnchor;
uniform vec3 uPaperRight, uPaperUp, uPaperFwd;
uniform vec3 uPaperRightB, uPaperUpB, uPaperFwdB;
uniform float uPaperMix;
const float SLANT = 1.082;
const float PITCH0 = 1.0 / 64.0;

vec2 pencilLod(float viewDepth) {
  float l = max(log2(max(uPencil.x * uPencil.y * viewDepth, 1e-5) / PITCH0), 0.0);
  return vec2(floor(l), fract(l));
}
vec2 paperCoords(vec3 worldPos, vec3 right, vec3 up) {
  vec3 d = worldPos - uPaperAnchor;
  return vec2(dot(d, right), dot(d, up));
}
float pencilLay(vec2 uv, vec2 lod, float cover, float soft, float ang, float seed) {
  if (cover < 0.015) return 0.0;
  float pitch = PITCH0 * exp2(lod.x);
  vec2 dir = vec2(cos(ang), sin(ang));
  float across = (dot(uv, vec2(-dir.y, dir.x)) + seed * 0.37) / pitch;
  float row = floor(across + 0.5);
  float tooth = vnoise(uv / max(pitch * 0.7, 1e-4) + seed * 3.1);
  float keep = 0.72 + 0.28 * hash11(row * 0.731 + seed * 57.0);
  float stripe = soft > 0.5 ? 0.82 : 1.0 - smoothstep(0.24, 0.5, abs(across - row));
  float density = mix(0.34, 1.0, cover) * keep * stripe;
  return smoothstep(tooth - 0.48, tooth + 0.28, density);
}
vec3 shadowPencil(vec3 c) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float sat = (mx - mn) / max(mx, 1e-3);
  return mix(vec3(0.50, 0.55, 0.69), c * c * 1.12, smoothstep(0.12, 0.42, sat));
}
vec3 nightPencil(vec3 c) { return mix(P_INDIGO * 1.15, c * vec3(0.62, 0.72, 0.95), 0.42); }
vec3 paperSheet(vec2 px) {
  float g = vnoise(px * 0.18) * 0.7 + hash12(floor(px)) * 0.3;
  return PAPER * (1.0 + (g - 0.5) * 0.055);
}
vec3 layOn(vec3 page, vec3 pigment, float density) { return mix(page, pigment * (page / PAPER), density); }
vec3 shadeOn(vec3 page, vec3 pigment, float density) { return page * mix(vec3(1.0), pigment, density); }
vec3 inkOn(vec3 page, vec3 ink, float amount) { return mix(page, ink, amount); }
`:`
const vec3 PAPER = vec3(0.910, 0.886, 0.831);
const vec3 INK_SEPIA = vec3(0.384, 0.235, 0.118);
const vec3 INK_SOFT = vec3(0.502, 0.376, 0.259);
const vec3 INK_DARK = vec3(0.180, 0.140, 0.150);
const vec3 INK_BLACK = vec3(0.141, 0.137, 0.180);
const vec3 INK_LEAF = vec3(0.180, 0.478, 0.275);
const vec3 INK_WET = vec3(0.227, 0.502, 0.659);
const vec3 P_BUTTER = vec3(0.973, 0.816, 0.361), P_SUN = vec3(0.957, 0.745, 0.243), P_HONEY = vec3(0.910, 0.643, 0.188);
const vec3 P_APRICOT = vec3(0.941, 0.620, 0.290), P_POPPY = vec3(0.878, 0.361, 0.275), P_TAN = vec3(0.886, 0.737, 0.510);
const vec3 P_BARK = vec3(0.690, 0.502, 0.329), P_UMBER = vec3(0.478, 0.243, 0.173), P_CREAM = vec3(0.973, 0.910, 0.745);
const vec3 P_BRICK = vec3(0.737, 0.329, 0.235), P_LEAF = vec3(0.455, 0.659, 0.353), P_GREEN = vec3(0.376, 0.620, 0.329);
const vec3 P_SAGE = vec3(0.588, 0.698, 0.471), P_PINE = vec3(0.455, 0.612, 0.541), P_TEAL = vec3(0.275, 0.588, 0.588);
const vec3 P_SKY = vec3(0.533, 0.706, 0.847), P_SLATE = vec3(0.329, 0.424, 0.612), P_DUSK = vec3(0.259, 0.298, 0.612);
const vec3 P_INDIGO = vec3(0.157, 0.196, 0.502), P_STONE = vec3(0.588, 0.557, 0.518), P_WOOD = vec3(0.871, 0.698, 0.431);
const vec3 P_ROSE = vec3(0.878, 0.439, 0.502), P_PEACH = vec3(0.925, 0.780, 0.690), P_CLAY = vec3(0.820, 0.640, 0.590);
const vec3 P_MUSTARD = vec3(0.886, 0.690, 0.204), P_VERMILION = vec3(0.839, 0.275, 0.204), P_CHARCOAL = vec3(0.290, 0.300, 0.370);
uniform vec4 uPencil;
uniform vec3 uPaperAnchor;
uniform vec3 uPaperRight, uPaperUp, uPaperFwd;
uniform vec3 uPaperRightB, uPaperUpB, uPaperFwdB;
uniform float uPaperMix;
const float SLANT = 1.082;
const float PITCH0 = 1.0 / 64.0;
vec2 pencilLod(float viewDepth) {
float l = max(log2(max(uPencil.x * uPencil.y * viewDepth, 1e-5) / PITCH0), 0.0);
return vec2(floor(l), fract(l));
}
vec2 paperCoords(vec3 worldPos, vec3 right, vec3 up) {
vec3 d = worldPos - uPaperAnchor;
return vec2(dot(d, right), dot(d, up));
}
float pullPressure(float i, float along, vec2 lod, float seed) {
float id = i * exp2(lod.x);
float rh = hash11(id * 0.731 + seed * 57.0);
float pa = vnoise(vec2(along * 0.06, id * 0.37 + seed));
float pb = vnoise(vec2(along * 0.03, id * 0.37 + seed));
float keep = 1.0 - mod(i, 2.0) * smoothstep(0.2, 0.95, lod.y);
return mix(0.82, 1.06, rh) * mix(0.66, 1.12, mix(pa, pb, lod.y)) * keep;
}
float pullWeight(float i, vec2 lod, float seed) {
return mix(0.84, 1.1, hash11(i * exp2(lod.x) * 0.731 + seed * 57.0));
}
float pencilLay(vec2 uv, vec2 lod, float cover, float soft, float ang, float seed) {
if (cover < 0.015) return 0.0;
float pitch = PITCH0 * exp2(lod.x);
float w = lod.y, wide = mix(1.0, 2.0, w);
float tooth = 0.6 * mix(vnoise(uv / (pitch * 0.45) + seed * 3.1), vnoise(uv / (pitch * 0.9) + seed * 3.1), w)
+ 0.4 * mix(vnoise(uv / (pitch * 0.19) + 7.7), vnoise(uv / (pitch * 0.38) + 7.7), w);
vec2 wander = (vec2(vnoise(uv * 1.3 + seed), vnoise(uv * 1.3 + seed + 31.7)) - 0.5) * 0.022;
vec2 dir = vec2(cos(ang), sin(ang));
float along = dot(uv + wander, dir) / pitch;
float across = (dot(uv + wander, vec2(-dir.y, dir.x)) + seed * 0.37) / pitch;
if (soft > 0.5) {
float i0 = floor(across), f = across - i0;
float odd0 = mod(i0, 2.0);
float iE = i0 + odd0, iO = i0 + 1.0 - odd0, iE2 = 2.0 * iO - iE;
float pE = pullWeight(iE, lod, seed), pE2 = pullWeight(iE2, lod, seed);
float pO = mix(pullWeight(iO, lod, seed), 0.5 * (pE + pE2), smoothstep(0.2, 0.95, w));
float t = f * f * (3.0 - 2.0 * f);
float streak = odd0 < 0.5 ? mix(pE, pO, t) : mix(pO, pE, t);
float drift = mix(0.78, 1.12, vnoise(uv * vec2(0.9, 0.9) + dir * dot(uv, dir) * 0.6 + seed * 5.0));
float p = mix(0.36, 1.0, cover) * streak * drift;
return smoothstep(tooth - 0.42, tooth + 0.3, p * 0.86);
}
float i = floor(across + 0.5), fy = across - i;
float rh = hash11(i * exp2(lod.x) * 0.317 + seed * 11.0);
float halfW = 0.5 * mix(0.6, 1.5, cover) * wide * (1.0 - 0.45 * mod(i, 2.0) * w);
float centre = (rh - 0.5) * 0.3 * wide;
float shape = 1.0 - smoothstep(halfW - 0.3 * wide, halfW, abs(fy - centre));
float p = mix(0.45, 1.0, cover) * pullPressure(i, along, lod, seed);
return max(shape, 0.3 * step(0.6, cover)) * smoothstep(tooth - 0.34, tooth + 0.22, p * 0.88);
}
vec3 shadowPencil(vec3 c) {
float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
float sat = (mx - mn) / max(mx, 1e-3);
vec3 deep = mix(c, c * c * 1.15, 0.62);
float warm = saturate((c.r - c.b) * 2.4 - max(c.g - c.r, 0.0) * 6.0);
deep = mix(deep, P_BRICK * (0.62 + 0.45 * mx), warm * 0.5);
float own = mix(smoothstep(0.12, 0.34, sat), smoothstep(0.3, 0.55, sat), warm);
return mix(vec3(0.50, 0.55, 0.69), deep, own);
}
vec3 nightPencil(vec3 c) {
return mix(P_INDIGO * 1.15, c * vec3(0.62, 0.72, 0.95), 0.42);
}
vec3 paperSheet(vec2 px) {
float g = vnoise(px * 0.55) * 0.5 + vnoise(px * 0.13) * 0.3 + hash12(floor(px)) * 0.2;
return PAPER * (1.0 + (g - 0.5) * 0.07);
}
vec3 layOn(vec3 page, vec3 pigment, float density) { return mix(page, pigment * (page / PAPER), density); }
vec3 shadeOn(vec3 page, vec3 pigment, float density) { return page * mix(vec3(1.0), pigment, density); }
vec3 inkOn(vec3 page, vec3 ink, float amount) { return mix(page, ink, amount); }
`),Rt("frame",`
uniform vec3 uCamPos, uCamRight, uCamUp, uCamFwd;
uniform vec2 uTanFov;
uniform vec3 uFocus;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunDisk, uMoonDisk;
uniform float uNight;
uniform float uGold;
uniform float uCloud;
uniform vec2 uWind;
`),Rt("sky",svDef=>svDef&&svDef.SV_LITE?`
vec3 skyLay(vec3 rd, out float cover, out float ink) {
  float h = max(rd.y, 0.0);
  ink = 0.0;
  vec3 pig = mix(P_SKY, P_APRICOT, uGold * exp(-h * 5.0));
  pig = mix(pig, P_INDIGO, uNight * 0.82);
  cover = mix(0.16, 0.52, smoothstep(0.0, 0.55, h));
  cover = mix(cover, 0.78, uNight);
  if (rd.y > 0.02) {
    vec2 uv = rd.xz / (rd.y + 0.18) * 1.1 + uWind * uTime * 0.012;
    float cloud = smoothstep(0.58 - uCloud * 0.24, 0.72 - uCloud * 0.24, fbm(uv));
    cover *= 1.0 - cloud * 0.72;
  }
  cover *= 1.0 - smoothstep(0.9984, 0.9990, dot(rd, uSunDisk)) * (1.0 - uNight);
  cover *= 1.0 - smoothstep(0.9986, 0.9991, dot(rd, uMoonDisk)) * uNight;
  float mist = smoothstep(-0.005, 0.03, rd.y);
  cover *= mist;
  return pig;
}
`:`
vec3 skyLay(vec3 rd, out float cover, out float ink) {
float h = max(rd.y, 0.0);
ink = 0.0;
vec3 pig = P_SKY;
cover = mix(0.1, 0.5, smoothstep(0.02, 0.5, h));
float low = exp(-h * 6.0);
pig = mix(pig, mix(P_APRICOT, P_ROSE, 0.3), uGold * low * 0.9);
cover = mix(cover, 0.4, uGold * low);
pig = mix(pig, mix(P_INDIGO, P_DUSK, 0.4), uNight);
cover = mix(cover, mix(0.6, 0.86, smoothstep(0.0, 0.5, h)), uNight);
if (rd.y > 0.01) {
vec2 uv = rd.xz / (rd.y + 0.16) * 1.1 + uWind * uTime * 0.012;
float edge = 0.6 - uCloud * 0.28;
float cloud = smoothstep(edge - 0.02, edge + 0.06, fbm(uv)) * smoothstep(0.01, 0.14, rd.y);
cover *= 1.0 - cloud * mix(0.96, 0.5, uNight);
if (uNight > 0.05) {
vec2 sp = rd.xz / (rd.y + 0.35) * 42.0;
vec2 cell = floor(sp);
float star = hash12(cell);
vec2 so = hash22(cell + 3.1) - 0.5;
cover *= 1.0 - smoothstep(0.1, 0.04, length(fract(sp) - 0.5 - so * 0.6)) * step(0.8, star) * uNight;
}
}
cover *= 1.0 - smoothstep(0.9984, 0.9990, dot(rd, uSunDisk)) * (1.0 - uNight) * step(0.0, rd.y);
float md = dot(rd, uMoonDisk);
float moon = smoothstep(0.9986, 0.9991, md) * (1.0 - 0.9 * smoothstep(0.9986, 0.9991, dot(rd, normalize(uMoonDisk + vec3(0.022, 0.013, 0.0)))));
cover *= 1.0 - moon * uNight;
vec2 az = normalize(rd.xz + 1e-5);
float r1 = 0.02 + 0.1 * fbm(az * 2.2 + 4.0);
float r2 = 0.01 + 0.06 * fbm(az * 3.6 + 11.0);
float m1 = smoothstep(r1 + 0.002, r1, rd.y), m2 = smoothstep(r2 + 0.002, r2, rd.y);
vec3 far1 = mix(P_SKY, P_SAGE, 0.4), far2 = mix(P_SAGE, P_PINE, 0.45);
far1 = mix(far1, nightPencil(far1), uNight); far2 = mix(far2, nightPencil(far2), uNight);
pig = mix(pig, far1, m1); cover = mix(cover, mix(0.26, 0.6, uNight), m1);
pig = mix(pig, far2, m2); cover = mix(cover, mix(0.36, 0.72, uNight), m2);
ink = max(smoothstep(0.003, 0.0, abs(rd.y - r1)), smoothstep(0.003, 0.0, abs(rd.y - r2))) * 0.3;
float mist = smoothstep(-0.005, 0.03, rd.y);
cover *= mist; ink *= mist;
return pig;
}
`),Rt("lighting",`
struct Surf { vec3 albedo; float cover; float ink; float soft; float solid; float glow; float wrap; float leafy; float moss; float occ; };
Surf newSurf() { return Surf(P_STONE, 0.8, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0); }
uniform vec4 uLightPos[MAX_LIGHTS];
uniform vec3 uLightCol[MAX_LIGHTS];
uniform int uLightCount;
float gSun = 1.0;
float gPen = 0.02;
float penLine(float d) { return 1.0 - smoothstep(gPen * 0.55, gPen * 1.15, abs(d)); }
float lightPool(vec3 p, vec3 N) {
float acc = 0.0;
for (int i = 0; i < SV_LIGHT_LIMIT; i++) {
if (i >= uLightCount) break;
vec3 d = uLightPos[i].xyz - p;
float r = uLightPos[i].w, d2 = dot(d, d);
if (d2 < r * r) {
float att = 1.0 - d2 / (r * r);
float nl = dot(N, d * inversesqrt(d2 + 1e-4)) * 0.5 + 0.5;
acc += uLightCol[i].r * att * att * mix(0.5, 1.0, nl);
}
}
return saturate(acc);
}
float shadeAmount(Surf s, vec3 N, float shadow, float ao) {
float ndl = dot(N, uSunDir);
float i = saturate((ndl + s.wrap) / (1.0 + s.wrap)) * shadow;
float lit = 0.45 * smoothstep(0.015, 0.075, i) + 0.55 * smoothstep(0.3, 0.38, i);
float sh = max(1.0 - lit, (1.0 - ao) * 0.85);
return max(sh, (1.0 - gSun) * 0.9);
}
float sphereShadow(vec3 ro, vec3 rd, vec4 sph, float k) {
vec3 oc = ro - sph.xyz;
float b = dot(oc, rd);
float c = dot(oc, oc) - sph.w * sph.w;
float h = b * b - c;
return (b > 0.0) ? step(-0.0001, c) : smoothstep(0.0, 1.0, h * k / b);
}
`),Rt("terrain",`
uniform sampler2D uHeightTex;
uniform sampler2D uColorTex;
uniform sampler2D uMatTex;
uniform sampler2D uPropTexA;
uniform sampler2D uPropTexB;
uniform float uMaxY;
const float INV_T = 1.0 / WORLD_TEX;
vec4 hSample(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0); }
float hAt(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0).r; }
vec3 terrainNormal(vec2 xz) {
const float e = 0.7;
return normalize(vec3(hAt(xz - vec2(e, 0.0)) - hAt(xz + vec2(e, 0.0)), 2.0 * e,
hAt(xz - vec2(0.0, e)) - hAt(xz + vec2(0.0, e))));
}
bool cellProp(ivec2 cell, out Prop pr) {
ivec2 tc = cell & (CELLS - 1);
vec4 a = texelFetch(uPropTexA, tc, 0);
pr.type = int(a.w + 0.5);
if (pr.type == 0) return false;
vec4 b = texelFetch(uPropTexB, tc, 0);
vec2 c = (vec2(cell) + 0.5) * CELL + a.xy;
pr.base = vec3(c.x, a.z, c.y);
pr.rot = b.x * TAU; pr.scale = b.y * 2.0; pr.seed = b.z; pr.pal = b.w * 255.0;
return true;
}
mat2 propRot(Prop pr) { return rot2(pr.rot); }
vec3 toProp(vec3 p, Prop pr, mat2 r) { vec3 q = p - pr.base; q.xz = r * q.xz; return q / pr.scale; }
float cellExit(vec2 xz, vec2 dir) {
vec2 f = fract(xz / CELL);
vec2 e = mix(f, 1.0 - f, step(0.0, dir)) * CELL / (abs(dir) + 1e-5);
return min(e.x, e.y) + 0.02;
}
struct Hit { float t; int kind; float mat; Prop pr; ivec2 cell; };
bool gReveal = false;
float gRevealT = 0.0;
void marchScene(vec3 ro, vec3 rd, float tMin, float tMax, out Hit hit) {
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
float t = tMin, tPrev = tMin;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < MARCH_STEPS; i++) {
vec3 p = ro + rd * t;
float above = p.y - hAt(p.xz);
float eps = 0.0016 * t + 0.003;
if (above < eps) {
float a = tPrev, b = t;
for (int k = 0; k < 5; k++) {
float m = 0.5 * (a + b);
vec3 q = ro + rd * m;
if (q.y - hAt(q.xz) < eps) b = m; else a = m;
}
hit.t = b; hit.kind = 1;
return;
}
float d;
if (above < PROP_HMAX) {
d = above * 0.5;
ivec2 cell = ivec2(floor(p.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(p, pr, pm), pr, m) * pr.scale;
if (dp < eps) {
if (!(gReveal && t < gRevealT && propSeeThrough(pr.type, m))) {
hit.t = t; hit.kind = 2; hit.mat = m; hit.pr = pr; hit.cell = cell;
return;
}
dp = 0.3;
}
d = min(d, dp);
}
d = min(d, cellExit(p.xz, rd.xz));
} else {
d = (above - PROP_HMAX) * 0.5 + 0.35;
}
tPrev = t;
t += max(d, 0.02);
if (t > tMax) break;
}
}
float shadowMarch(vec3 p, vec3 L) {
float res = 1.0, t = 0.1;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < SHADOW_STEPS; i++) {
vec3 q = p + L * t;
float above = q.y - hAt(q.xz);
if (above < -0.03) return 0.0;
float d = above * 0.6 + 0.06;
if (t > 1.5) res = min(res, 16.0 * above / t);
if (above < PROP_HMAX) {
ivec2 cell = ivec2(floor(q.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(q, pr, pm), pr, m) * pr.scale;
if (dp < 0.01) return 0.0;
res = min(res, 11.0 * dp / t);
d = min(d, dp);
}
d = min(d, cellExit(q.xz, L.xz));
}
t += clamp(d, 0.07, 5.0);
if (res < 0.02 || q.y > uMaxY || t > 46.0) break;
}
return saturate(res);
}
float cloudShadow(vec2 xz) {
float d = fbm(xz * 0.011 + uWind * uTime * 0.02);
float edge = 0.66 - uCloud * 0.3;
return 1.0 - 0.3 * smoothstep(edge - 0.08, edge + 0.08, d) * (1.0 - uNight * 0.6);
}
`),Rt("ground",svDef=>svDef&&svDef.SV_LITE?`
float gGrass = 0.0;
void groundSurf(vec3 p, float t, inout vec3 N, out Surf s, out float canopy) {
  s = newSurf();
  vec2 uv = (p.xz + 0.5) * INV_T;
  vec4 ct = textureLod(uColorTex, uv, 0.0);
  vec4 mt = textureLod(uMatTex, uv, 0.0);
  vec4 hs = textureLod(uHeightTex, uv, 0.0);
  canopy = hs.g;
  float grass = mt.r, sand = mt.g, snow = mt.b, rock = mt.a, path = ct.a;
  float lod = smoothstep(85.0, 24.0, t);
  float swatch = vnoise(p.xz * 0.055);
  vec3 col = ct.rgb;
  col = mix(col, P_BUTTER, smoothstep(0.58, 0.82, swatch) * grass * 0.22);
  s.soft = 1.0;
  s.cover = mix(0.4, 0.66, swatch) * mix(0.75, 1.0, grass);
  gGrass = grass * lod;
  if (path > 0.03) {
    col = mix(col, mix(P_TAN, P_STONE, smoothstep(0.55, 0.9, path)), smoothstep(0.03, 0.3, path));
    s.cover = mix(s.cover, 0.34, path);
    s.ink = max(s.ink, smoothstep(0.46, 0.5, abs(fract(p.x * 0.55 + p.z * 0.35) - 0.5)) * path * 0.35);
    gGrass *= 1.0 - smoothstep(0.08, 0.35, path);
  }
  col = mix(col, P_TAN, sand * 0.72);
  s.cover = mix(s.cover, 0.22, sand);
  col = mix(col, uRockCol, rock * 0.82);
  s.cover = mix(s.cover, 0.66, rock);
  col = mix(col, mix(P_SKY, P_SLATE, 0.2), snow);
  s.cover = mix(s.cover, 0.08, snow);
  s.albedo = col;
}
`:`
float gGrass = 0.0;
void groundSurf(vec3 p, float t, inout vec3 N, out Surf s, out float canopy) {
s = newSurf();
vec2 uv = (p.xz + 0.5) * INV_T;
vec4 ct = textureLod(uColorTex, uv, 0.0);
vec4 mt = textureLod(uMatTex, uv, 0.0);
vec4 hs = textureLod(uHeightTex, uv, 0.0);
canopy = hs.g;
float grass = mt.r, sand = mt.g, snow = mt.b, rock = mt.a, path = ct.a;
float lod = smoothstep(85.0, 24.0, t);
vec3 col = ct.rgb;
float swatch = fbm(p.xz * 0.07);
float swatch2 = fbm(p.xz * 0.023 + 40.0);
col = mix(col, mix(col, P_BUTTER, 0.42), smoothstep(0.5, 0.78, swatch2) * grass * 0.75);
col = mix(col, mix(col, P_PINE, 0.5), smoothstep(0.45, 0.2, swatch2) * grass * 0.6);
s.soft = 1.0;
s.cover = mix(0.4, 0.68, swatch) * mix(0.75, 1.0, grass);
gGrass = grass * lod;
float fl = hs.b * grass * lod;
if (fl > 0.02) {
vec2 fv = voronoi(p.xz * 1.9 + 31.0);
float bloom = smoothstep(0.14, 0.1, fv.x) * step(1.0 - fl * 0.3, fract(fv.y * 3.7));
col = mix(col, fv.y < 0.66 ? P_ROSE : P_SUN, bloom);
s.cover = mix(s.cover, fv.y < 0.33 ? 0.0 : 0.95, bloom);
s.ink = max(s.ink, smoothstep(0.04, 0.02, fv.x) * step(fv.y, 0.33) * bloom * 0.7);
gGrass *= 1.0 - bloom;
}
if (path > 0.03) {
float cob = smoothstep(0.6, 0.85, path);
float on = smoothstep(0.03, 0.3, path);
float pf = mix(2.4, 1.2, cob);
vec2 pv = pavers(p.xz * pf);
float joint = penLine(0.5 * pv.x / pf);
vec3 dirt = mix(P_TAN, P_BARK, 0.25 * pv.y);
float dirtCover = mix(0.16, 0.34, swatch);
float dirtInk = joint * step(0.82, pv.y) * 0.55;
float tone = fract(pv.y * 7.31);
vec3 stone = tone < 0.4 ? P_PEACH : (tone < 0.75 ? P_CLAY : mix(P_STONE, P_CREAM, 0.5));
float stoneCover = mix(0.36, 0.8, fract(pv.y * 3.17));
col = mix(col, mix(dirt, stone, cob), on);
s.cover = mix(s.cover, mix(dirtCover, stoneCover, cob), on);
s.ink = max(s.ink, mix(dirtInk, joint * 0.8, cob) * on * mix(0.4, 1.0, lod));
gGrass *= 1.0 - smoothstep(0.08, 0.35, path);
}
if (sand > 0.04) {
vec2 sv = voronoi(p.xz * 3.1);
col = mix(col, mix(P_TAN, P_CREAM, 0.45), sand);
s.cover = mix(s.cover, 0.14 + 0.3 * hs.a + 0.1 * swatch, sand);
s.ink = max(s.ink, smoothstep(0.07, 0.035, sv.x) * step(0.8, sv.y) * 0.5 * sand * lod);
}
if (rock > 0.04) {
float strata = vnoise(vec2(p.y * 3.2 + vnoise(p.xz * 0.5) * 3.0, dot(p.xz, vec2(0.4, 0.3))));
col = mix(col, uRockCol, rock * 0.85);
s.cover = mix(s.cover, mix(0.5, 0.78, strata), rock);
s.ink = max(s.ink, smoothstep(0.05, 0.0, abs(fract(strata * 3.0) - 0.5)) * 0.6 * rock * lod);
N = normalize(N + vec3(strata - 0.5, 0.0, 0.5 - strata) * 0.5 * rock);
}
if (snow > 0.04) {
float drift = vnoise(vec2(dot(p.xz, vec2(0.8, 0.6)) * 0.22, dot(p.xz, vec2(-0.6, 0.8)) * 1.3));
col = mix(col, mix(P_SKY, P_SLATE, 0.2), snow);
s.cover = mix(s.cover, 0.015 + 0.13 * smoothstep(0.5, 0.15, drift * 0.6 + swatch * 0.6), snow);
}
s.albedo = col;
}
`);const R0=`
in vec2 vUv;
layout(location = 0) out vec4 oLay;
layout(location = 1) out vec4 oGbuf;
layout(location = 2) out vec4 oMark;
layout(location = 3) out vec4 oSheet;
uniform vec3 uRockCol;
uniform vec3 uLeafPal[12];
uniform vec4 uCasters[MAX_CASTERS];
uniform int uCasterCount;
uniform vec4 uReveal;
uniform float uPen;
float gSnow = 0.0;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
#include <props>
#include <terrain>
#include <ground>
#include <sky>
float casterShadow(vec3 p) {
float s = 1.0;
for (int i = 0; i < SV_CASTER_LIMIT; i++) {
if (i >= uCasterCount) break;
s = min(s, sphereShadow(p, uSunDir, uCasters[i], 4.0));
}
return s;
}
float casterContact(vec3 p) {
float o = 0.0;
for (int i = 0; i < SV_CASTER_LIMIT; i++) {
if (i >= uCasterCount) break;
vec4 c = uCasters[i];
float flat_ = 1.0 - smoothstep(0.35 * c.w, 1.15 * c.w, length(p.xz - c.xz));
o = max(o, flat_ * (1.0 - smoothstep(0.0, 1.3 * c.w, abs(p.y - (c.y - c.w)))));
}
return o;
}
vec3 propNormal(vec3 q, Prop pr) {
const vec2 e = vec2(1.0, -1.0) * 0.012;
float m;
return normalize(e.xyy * propSdf(q + e.xyy, pr, m) + e.yyx * propSdf(q + e.yyx, pr, m) +
e.yxy * propSdf(q + e.yxy, pr, m) + e.xxx * propSdf(q + e.xxx, pr, m));
}
void lightSurf(inout Surf s, vec3 p, vec3 N, float shadow, float ao, out float shade) {
shade = shadeAmount(s, N, shadow, ao * s.occ);
float facing = smoothstep(0.55, 0.95, dot(N, uSunDir)) * (1.0 - shade);
s.cover *= 1.0 - 0.28 * facing;
float pool = lightPool(p, N);
s.cover *= (1.0 - 0.88 * max(pool, s.glow));
shade *= (1.0 - max(pool, s.glow));
s.albedo = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - pool));
s.cover = mix(s.cover, min(1.0, s.cover * 1.22 + 0.08 * step(0.02, s.cover)), uNight * (1.0 - pool) * (1.0 - s.glow));
}
void main() {
vec2 ndc = vUv * 2.0 - 1.0;
vec3 ro = uCamPos;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 oc = ro.xz - uFocus.xz;
float qa = dot(rd.xz, rd.xz), qb = dot(oc, rd.xz), qc = dot(oc, oc) - VIEW_DIST * VIEW_DIST;
float disc = qb * qb - qa * qc;
float tMax = (qa > 1e-6 && disc > 0.0) ? min((-qb + sqrt(disc)) / qa, 420.0) : 420.0;
float tMin = 0.05;
if (ro.y > uMaxY) tMin = rd.y < 0.0 ? (uMaxY - ro.y) / rd.y : tMax;
vec2 fromHero = (ndc - uReveal.xy) * vec2(uTanFov.x / uTanFov.y, 1.0);
gReveal = length(fromHero) < uReveal.z * (0.86 + 0.28 * vnoise(vUv * 26.0));
gRevealT = uReveal.w - 0.7;
Hit hit;
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
if (tMin < tMax) marchScene(ro, rd, tMin, tMax, hit);
float tw = (rd.y < -1e-4 && ro.y > SEA) ? (SEA - ro.y) / rd.y : 1e9;
bool wet = tw < hit.t;
Surf s = newSurf();
vec3 N = vec3(0.0, 1.0, 0.0);
float depth = hit.t, id = 0.0, shade = 0.0, grass = 0.0, kind = 0.0;
vec2 sheet = vec2(8.0);
if (hit.kind == 0 && !wet) {
float skyInk;
s.albedo = skyLay(rd, s.cover, skyInk);
s.ink = skyInk;
kind = 1.0;
depth = 9000.0;
id = -1.0;
} else {
vec3 p = ro + rd * hit.t;
gPen = max(hit.t * uPen, 0.004);
if (hit.kind == 1) {
N = terrainNormal(p.xz);
vec3 Nd = N;
float canopy;
groundSurf(p, hit.t, Nd, s, canopy);
float sh = wet ? 1.0 : shadowMarch(p + N * 0.05, uSunDir);
gSun = cloudShadow(p.xz);
sh = min(sh, casterShadow(p + N * 0.03));
float ao = (1.0 - 0.3 * canopy) * (1.0 - 0.55 * casterContact(p));
lightSurf(s, p, Nd, sh, ao, shade);
grass = gGrass;
kind = s.soft;
id = 0.02;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * hit.t;
} else if (hit.kind == 2) {
mat2 pm = propRot(hit.pr);
vec3 q = toProp(p, hit.pr, pm);
vec3 n = propNormal(q, hit.pr);
vec2 buv = (hit.pr.base.xz + 0.5) * INV_T;
vec4 bm = textureLod(uMatTex, buv, 0.0);
gSnow = bm.b;
propMat(q, hit.mat, hit.pr, s);
vec3 ng = n;
if (s.leafy > 0.5) {
vec3 j = vec3(vnoise3(q * 2.6 + 1.7), vnoise3(q * 2.6 + 5.3), vnoise3(q * 2.6 + 9.1)) - 0.5;
n = normalize(n + j * 1.1 + vec3(0.0, 0.22, 0.0));
}
if (s.moss > 0.0) {
float mossy = smoothstep(0.55, 0.8, n.y) * s.moss * max(bm.r, bm.b);
s.albedo = mix(s.albedo, mix(textureLod(uColorTex, buv, 0.0).rgb, P_SAGE, 0.3), mossy);
}
mat2 back = transpose(pm);
N = vec3(back * n.xz, n.y).xzy;
vec3 Ng = vec3(back * ng.xz, ng.y).xzy;
gSun = cloudShadow(p.xz);
float sh = shadowMarch(p + Ng * 0.08, uSunDir);
float open = saturate(propSdf(q + ng * 0.4, hit.pr, hit.mat) / 0.4);
float ao = (0.6 + 0.4 * saturate(q.y * 0.5)) * mix(0.5, 1.0, open);
lightSurf(s, p, N, sh, ao, shade);
kind = s.soft;
id = 0.1 + 0.9 * hash12(floor(hit.pr.base.xz * 2.0 + 0.5));
vec3 stand = hit.pr.base + vec3(0.0, 1.5 * hit.pr.scale, 0.0) - ro;
sheet = max(vec2(dot(stand, uPaperFwd), dot(stand, uPaperFwdB)), 1.0);
} else {
s.albedo = P_SLATE; s.cover = 0.7;
}
if (wet) {
vec3 wp = ro + rd * tw;
float depthV = max(SEA - hAt(wp.xz), 0.0);
float k = saturate(depthV / 3.0);
float wob = vnoise(wp.xz * 1.3 + uTime * 0.2);
float lip = 1.0 - smoothstep(0.04, 0.14 + 0.1 * wob, depthV);
float band = smoothstep(0.72, 0.9, sin(depthV * 11.0 - uTime * 1.6 + wob * 4.0));
band *= (1.0 - smoothstep(0.3, 1.0, depthV)) * step(0.35, wob + 0.15);
float foam = saturate(lip + band * 0.7);
vec3 water = mix(P_SKY, mix(P_TEAL, P_SLATE, 0.45), k);
s.albedo = mix(mix(s.albedo, water, saturate(0.45 + depthV * 0.9)), nightPencil(water), uNight);
s.cover = mix(0.32, 0.72, k) * (1.0 - foam) * mix(1.0, 1.15, uNight);
s.ink = 0.0;
shade = (1.0 - cloudShadow(wp.xz)) * 0.6 * (1.0 - foam);
N = vec3(0.0, 1.0, 0.0);
depth = tw; p = wp; id = 0.05; grass = 0.0;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * tw;
kind = 2.0 - foam;
}
float thin = 1.0 - 0.42 * smoothstep(26.0, 100.0, depth);
float edge = 1.0 - smoothstep(VIEW_DIST * 0.66, VIEW_DIST * 0.97, length(p.xz - uFocus.xz));
s.cover *= thin * edge;
shade *= thin * edge;
s.ink *= mix(1.0, 0.55, smoothstep(26.0, 100.0, depth)) * edge;
grass *= edge;
id = edge < 0.03 ? -1.0 : id;
}
oLay = vec4(s.albedo, s.cover);
oGbuf = vec4(octEncode(N), depth, id);
oMark = vec4(shade, s.ink, grass, kind);
oSheet = vec4(sheet, 0.0, 1.0);
}
`;class $0{
constructor(e){this.gl=e;this.programs={};this.pending={}}
async prepare(variant){
  if(this.programs[variant])return this.programs[variant];
  if(!this.pending[variant]){
    this.pending[variant]=so.create(this.gl,"world:"+variant,fn,R0,svVariantDefines(variant),variant)
      .then(program=>{this.programs[variant]=program;delete this.pending[variant];return program})
      .catch(err=>{delete this.pending[variant];throw err});
  }
  return this.pending[variant];
}
program(variant){return this.programs[variant]||this.programs.lite||this.programs.ultra||null}
render(e,t,o,s,n){
  const r=this.gl,program=this.program(n);
  if(!program)return;
  const i=program.use();
  e.bind();r.disable(r.DEPTH_TEST);r.disable(r.BLEND);s(i);o.bind(i);
  i.set("uCasters",t.casters).set("uCasterCount",t.casterCount)
   .set("uDepleted",window.__svDepletedData||new Float32Array(96))
   .set("uDepletedCount",window.__svDepletedCount||0)
   .set("uPen",2*t.camera.tan[1]/e.height*1.3);
  un(r);
}
}const pn=new Map,Pa=24;function zt(a){return pn.set(a.id,a),a}window.__svRegisterArchetype=zt;const F0=`
layout(location = 0) in vec4 iPosScale;
layout(location = 1) in vec4 iPose;
layout(location = 2) in vec4 iLook;
layout(location = 3) in vec4 iColA;
layout(location = 4) in vec4 iColB;
layout(location = 5) in vec4 iColC;
uniform mat4 uViewProj;
uniform vec3 uCamRight, uCamUp;
uniform vec2 uBound;
out vec3 vWorld;
flat out vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
float s = iPosScale.w;
vec3 c = iPosScale.xyz + vec3(0.0, uBound.x * s, 0.0);
vec3 wp = c + (uCamRight * corner.x + uCamUp * corner.y) * (uBound.y * s * 1.22 + 0.12);
vWorld = wp;
vPosScale = iPosScale; vPose = iPose; vLook = iLook; vColA = iColA; vColB = iColB; vColC = iColC;
gl_Position = uViewProj * vec4(wp, 1.0);
}
`;
/* 精簡／極致模式人物：四個可選角色各自輪廓、髮型、服裝、武器分明，
   唔再係同一橢圓身只換色。kit: 0 守望者 1 鎮民 2 燼火術士
   3 疾行者 4 生化人。顏色跟創角選擇（eColA 衣、eColB 飾、eColC 髮）。 */
const svFigureEntity = `
vec3 gHip, gChest, gHead, gHandL, gHandR, gFootL, gFootR;
float gKit;
void entPose() {
  gKit = eExtra;
  float w = ePose.x, mv = clamp(ePose.w, 0.0, 1.0);
  float sw = sin(w), bob = abs(cos(w)) * 0.045 * mv +
    0.008 * sin(uTime * 2.0 + eLook.x * 6.28) * (1.0 - mv);
  float lean = 0.06 * mv;
  gHip = vec3(0.0, 0.47 + bob, 0.0);
  gChest = gHip + vec3(0.0, 0.27, lean);
  gHead = gChest + vec3(0.0, 0.43, lean * 0.6);
  float reach = 0.24 * mv, lift = 0.09 * mv;
  gFootL = vec3(-0.12, 0.07 + max(cos(w), 0.0) * lift, sw * reach);
  gFootR = vec3(0.12, 0.07 + max(-cos(w), 0.0) * lift, -sw * reach);
  float pump = 0.16 * mv;
  gHandL = gChest + vec3(-0.30, -0.24, -sw * pump + 0.03);
  gHandR = gChest + vec3(0.30, -0.24, sw * pump + 0.03);
  if (gKit > 2.5 && gKit < 3.5) { gHandL = gChest + vec3(-0.34, -0.16, 0.14); }
  if (gKit > 3.5) { gHandR = gChest + vec3(0.34, -0.18, 0.10); }
}
float pick(float d, float nd, float m, inout float mat) {
  if (nd < d) { mat = m; return nd; }
  return d;
}
float entMap(vec3 q, out float mat) {
  mat = 2.0;
  vec3 hp = q - gHead;
  float broad = gKit < 0.5 ? 1.14 : gKit > 3.5 ? 1.22 :
    (gKit > 2.5 && gKit < 3.5) ? 0.86 : 1.0;
  /* 軀幹與衣襬／長袍 */
  float d;
  if (gKit > 3.5) {
    d = sdRoundBox(q - vec3(0.0, gChest.y - 0.10, 0.0),
      vec3(0.20, 0.24, 0.15), 0.05);
    d = pick(d, sdRoundBox(q - vec3(0.0, gHip.y + 0.02, 0.0),
      vec3(0.17, 0.13, 0.14), 0.04), 3.0, mat);
    /* 肩甲 */
    d = pick(d, length(q - gChest - vec3(-0.24, 0.10, 0.0)) - 0.13, 5.0, mat);
    d = pick(d, length(q - gChest - vec3(0.24, 0.10, 0.0)) - 0.13, 5.0, mat);
    /* 胸口核心 */
    d = pick(d, length(q - gChest - vec3(0.0, 0.02, 0.16)) - 0.055, 8.0, mat);
  } else if (gKit > 1.5 && gKit < 2.5) {
    d = sdTaper(q, vec3(0.0, gChest.y + 0.06, 0.0),
      vec3(0.0, 0.05, 0.0), 0.155, 0.27);
    /* 披風 */
    d = pick(d, sdTaper(q, gChest + vec3(0.0, 0.10, -0.10),
      vec3(0.0, 0.10, -0.24), 0.17, 0.24), 5.0, mat);
    /* 腰繩 */
    d = pick(d, sdTorusY(q - vec3(0.0, gHip.y + 0.10, 0.0), 0.185, 0.028),
      5.0, mat);
  } else {
    d = sdTaper(q, gHip + vec3(0.0, 0.08, 0.0),
      gChest + vec3(0.0, 0.05, 0.0), 0.165 * broad, 0.15 * broad);
    d = pick(d, sdTaper(q, vec3(0.0, gHip.y + 0.10, 0.0),
      vec3(0.0, gHip.y - 0.13, 0.0), 0.165 * broad, 0.20 * broad), 2.0, mat);
    /* 腰帶 */
    d = pick(d, sdTorusY(q - vec3(0.0, gHip.y + 0.06, 0.0),
      0.175 * broad, 0.03), 5.0, mat);
  }
  /* 雙腿與靴（長袍遮住大部份） */
  float tall = gKit > 2.5 ? 0.26 : 0.18;
  vec3 kneeL = vec3(-0.11, gHip.y - 0.05, gFootL.z * 0.4);
  vec3 kneeR = vec3(0.11, gHip.y - 0.05, gFootR.z * 0.4);
  d = pick(d, sdTaper(q, kneeL, gFootL + vec3(0.0, 0.05, 0.0), 0.068, 0.056),
    3.0, mat);
  d = pick(d, sdTaper(q, kneeR, gFootR + vec3(0.0, 0.05, 0.0), 0.068, 0.056),
    3.0, mat);
  d = pick(d, min(sdTaper(q, gFootL + vec3(0.0, -0.02, 0.0),
    gFootL + vec3(0.0, tall, 0.0), 0.068, 0.072),
    sdEllipsoid(q - gFootL - vec3(0.0, -0.02, 0.055),
      vec3(0.072, 0.05, 0.115))), 4.0, mat);
  d = pick(d, min(sdTaper(q, gFootR + vec3(0.0, -0.02, 0.0),
    gFootR + vec3(0.0, tall, 0.0), 0.068, 0.072),
    sdEllipsoid(q - gFootR - vec3(0.0, -0.02, 0.055),
      vec3(0.072, 0.05, 0.115))), 4.0, mat);
  /* 雙臂與手 */
  vec3 shL = gChest + vec3(-0.19 * broad, 0.04, 0.0);
  vec3 shR = gChest + vec3(0.19 * broad, 0.04, 0.0);
  float armMat = gKit > 3.5 ? 5.0 : 2.0;
  d = pick(d, sdTaper(q, shL, gHandL, 0.066, 0.052), armMat, mat);
  if (gKit > 3.5) {
    /* 右臂炮：粗大炮管加發光炮口 */
    d = pick(d, sdTaper(q, shR, gHandR, 0.075, 0.065), 5.0, mat);
    vec3 mz = gHandR + vec3(0.02, 0.02, 0.30);
    d = pick(d, sdTaper(q, gHandR - vec3(0.0, 0.0, 0.04), mz, 0.105, 0.09),
      6.0, mat);
    d = pick(d, length(q - mz - vec3(0.0, 0.0, 0.03)) - 0.055, 8.0, mat);
  } else {
    d = pick(d, sdTaper(q, shR, gHandR, 0.066, 0.052), armMat, mat);
  }
  float handMat = gKit > 3.5 ? 6.0 : 0.0;
  d = pick(d, length(q - gHandL) - 0.07, handMat, mat);
  if (gKit < 3.5) d = pick(d, length(q - gHandR) - 0.07, handMat, mat);
  /* 頭 */
  if (gKit > 3.5) {
    d = pick(d, sdRoundBox(hp, vec3(0.24, 0.27, 0.24), 0.09), 6.0, mat);
    /* 發光面甲 */
    d = pick(d, sdRoundBox(hp - vec3(0.0, 0.03, 0.22),
      vec3(0.17, 0.055, 0.05), 0.03), 8.0, mat);
    /* 天線 */
    d = pick(d, sdCapsule(q, gHead + vec3(0.16, 0.24, -0.04),
      gHead + vec3(0.22, 0.46, -0.06), 0.018), 6.0, mat);
    d = pick(d, length(q - gHead - vec3(0.22, 0.48, -0.06)) - 0.035, 8.0, mat);
  } else {
    d = pick(d, length(hp) - 0.30, 0.0, mat);
  }
  /* 髮型／頭飾／兜帽 */
  if (gKit < 0.5) {
    float hair = length(hp - vec3(0.0, 0.05, -0.05)) - 0.325;
    hair = max(hair, hp.z * 0.85 - hp.y * 0.55 - 0.17);
    hair = min(hair, sdCapsule(q, gHead + vec3(0.0, 0.06, -0.28),
      gHead + vec3(0.03, -0.34, -0.42), 0.075));
    d = pick(d, hair, 1.0, mat);
    /* 圍巾 */
    d = pick(d, sdTorusY(q - gChest - vec3(0.0, 0.17, 0.0), 0.14, 0.062),
      5.0, mat);
    d = pick(d, sdTaper(q, gChest + vec3(0.07, 0.15, -0.12),
      gChest + vec3(0.12, -0.12, -0.30), 0.055, 0.035), 5.0, mat);
    /* 劍與盾 */
    vec3 blade = normalize(vec3(0.22, 0.82, 0.42));
    d = pick(d, sdTaper(q, gHandR + blade * 0.10,
      gHandR + blade * 0.78, 0.04, 0.012), 6.0, mat);
    d = pick(d, sdCapsule(q, gHandR - blade * 0.08,
      gHandR + blade * 0.09, 0.028), 7.0, mat);
    vec3 sq = q - gHandL - vec3(-0.07, 0.03, 0.09);
    float shield = max(length(sq.xy * vec2(1.0, 0.84)) - 0.24,
      abs(sq.z) - 0.03) - 0.008;
    d = pick(d, shield, 9.0, mat);
  } else if (gKit < 1.5) {
    float hair = length(hp - vec3(0.0, 0.04, -0.05)) - 0.32;
    hair = max(hair, hp.z * 0.85 - hp.y * 0.55 - 0.17);
    d = pick(d, hair, 1.0, mat);
    /* 寬邊帽與圍裙 */
    d = pick(d, sdCylinder(hp - vec3(0.0, 0.13, 0.0), 0.46, 0.045), 5.0, mat);
    d = pick(d, sdConeUp(hp - vec3(0.0, 0.15, 0.0), 0.26, 0.30), 5.0, mat);
    d = pick(d, sdRoundBox(q - gChest - vec3(0.0, -0.22, 0.16),
      vec3(0.14, 0.22, 0.035), 0.03), 9.0, mat);
  } else if (gKit < 2.5) {
    float hood = length(hp - vec3(0.0, 0.04, -0.06)) - 0.36;
    hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.20);
    d = pick(d, hood, 5.0, mat);
    float hair = length(hp - vec3(0.0, 0.02, -0.03)) - 0.31;
    hair = max(hair, hp.z * 0.85 - hp.y * 0.4 - 0.19);
    d = pick(d, hair, 1.0, mat);
    /* 法杖與燼火寶珠 */
    vec3 st = gHandR + vec3(0.03, 0.0, 0.06);
    d = pick(d, sdCapsule(q, st - vec3(0.0, 0.55, 0.0),
      st + vec3(0.0, 0.80, 0.0), 0.03), 7.0, mat);
    d = pick(d, length(q - st - vec3(0.0, 0.90, 0.0)) - 0.09, 8.0, mat);
  } else if (gKit < 3.5) {
    float hood = length(hp - vec3(0.0, 0.04, -0.06)) - 0.35;
    hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.20);
    hood = min(hood, sdTaper(q, gChest + vec3(0.0, 0.14, -0.08),
      gChest + vec3(0.0, -0.20, -0.24), 0.16, 0.11));
    d = pick(d, hood, 5.0, mat);
    float hair = length(hp - vec3(0.0, 0.02, -0.03)) - 0.31;
    hair = max(hair, hp.z * 0.85 - hp.y * 0.4 - 0.19);
    d = pick(d, hair, 1.0, mat);
    /* 弓（左手）與箭袋、短刀 */
    vec3 b = q - gHandL;
    float arc = length(vec2(length(b.yz - vec2(0.0, -0.5)) - 0.5, b.x)) - 0.03;
    arc = max(arc, -(b.z + 0.28));
    d = pick(d, arc, 7.0, mat);
    vec3 top = gHandL + vec3(0.0, 0.45, -0.28);
    vec3 low = gHandL + vec3(0.0, -0.45, -0.28);
    d = pick(d, sdCapsule(q, top, low, 0.008), 6.0, mat);
    d = pick(d, sdCapsule(q, gChest + vec3(-0.10, 0.16, -0.20),
      gChest + vec3(0.08, -0.24, -0.24), 0.07), 7.0, mat);
    vec3 blade = normalize(vec3(0.3, -0.5, 0.6));
    d = pick(d, sdTaper(q, gHandR + blade * 0.08,
      gHandR + blade * 0.42, 0.032, 0.008), 6.0, mat);
  }
  return d;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  vec3 skin = vec3(0.93, 0.78, 0.62);
  s.cover = 0.85; s.soft = 0.25;
  if (mat < 0.5) {
    s.albedo = skin;
    if (q.z > gHead.z + 0.20) {
      vec2 e = vec2(abs(q.x) - 0.11, q.y - gHead.y - 0.01);
      if (length(e / vec2(0.032, 0.05)) < 1.0) {
        s.albedo = vec3(0.16, 0.11, 0.08); s.cover = 0.95;
      }
      vec2 mo = vec2(q.x, q.y - gHead.y + 0.13);
      if (length(mo / vec2(0.045, 0.02)) < 1.0) s.ink = 0.7;
    }
  } else if (mat < 1.5) { s.albedo = max(eColC, vec3(0.08)); }
  else if (mat < 2.5) {
    s.albedo = max(eColA, vec3(0.08));
    s.ink = penLine(q.y - gHip.y - 0.06) * 0.5;
  }
  else if (mat < 3.5) { s.albedo = mix(max(eColA, vec3(0.08)),
    vec3(0.25, 0.20, 0.16), 0.55); }
  else if (mat < 4.5) { s.albedo = P_UMBER; }
  else if (mat < 5.5) { s.albedo = max(eColB, vec3(0.08)); }
  else if (mat < 6.5) { s.albedo = vec3(0.72, 0.76, 0.82); s.cover = 0.35; }
  else if (mat < 7.5) { s.albedo = P_BARK; }
  else if (mat < 8.5) {
    s.albedo = gKit > 3.5 ? vec3(0.35, 0.9, 0.95) : vec3(1.0, 0.62, 0.25);
    s.cover = 0.25; s.glow = 0.9;
  } else {
    s.albedo = mix(max(eColB, vec3(0.08)), P_CREAM, 0.35);
    s.ink = penLine(length((q - gHandL).xy) - 0.15) * 0.6;
  }
}
`;

const svGenericEntity=`
void entPose() {}
float entMap(vec3 q, out float mat) {
  float h = max(uBound.x * 2.0, 0.42);
  float r = max(uBound.y * 0.34, 0.16);
  float body = sdEllipsoid(q - vec3(0.0, h * 0.42, 0.0), vec3(r, h * 0.42, r));
  float head = length(q - vec3(0.0, h * 0.84, 0.0)) - r * 0.52;
  float base = sdCylinder(q, r * 0.74, 0.08);
  mat = 0.0;
  float d = body;
  if (head < d) { d = head; mat = 1.0; }
  if (base < d) { d = base; mat = 2.0; }
  return d * 0.9;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  vec3 body = max(eColA, vec3(0.08));
  vec3 top = max(eColB, body * 0.72);
  vec3 accent = max(eColC, body * 0.55);
  s.albedo = mat < 0.5 ? body : mat < 1.5 ? top : accent;
  s.cover = 0.78;
  s.soft = 0.3;
  s.ink = penLine(abs(fract(q.y * 3.0 + eLook.x) - 0.5) * 0.09) * 0.32;
}
`,I0=(a,svVariant="full",svGlsl)=>`
in vec3 vWorld;
flat in vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oAux;
uniform vec2 uBound;
uniform float uFar, uPixel;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
vec4 ePose, eLook;
vec3 eColA, eColB, eColC;
float eMove, eExtra, eSpare;
${svVariant==="full"?a.glsl:(svGlsl||svGenericEntity)}
${svVariant==="full"?`vec3 entNormal(vec3 p) {
const vec2 e = vec2(1.0, -1.0) * 0.006;
float m;
return normalize(e.xyy * entMap(p + e.xyy, m) + e.yyx * entMap(p + e.yyx, m) +
e.yxy * entMap(p + e.yxy, m) + e.xxx * entMap(p + e.xxx, m));
}`:`vec3 entNormal(vec3 p) {
float m;
float dx = entMap(p + vec3(0.012, 0.0, 0.0), m) - entMap(p - vec3(0.012, 0.0, 0.0), m);
float dy = entMap(p + vec3(0.0, 0.012, 0.0), m) - entMap(p - vec3(0.0, 0.012, 0.0), m);
return normalize(vec3(dx, dy + 0.35, 0.25));
}`}
void main() {
ePose = vec4(vPose.yzw, vColA.w); eLook = vLook;
eColA = vColA.rgb; eColB = vColB.rgb; eColC = vColC.rgb;
eMove = vColA.w; eExtra = vColB.w; eSpare = vColC.w;
float scale = vPosScale.w;
mat2 R = rot2(vPose.x);
vec3 rdW = normalize(vWorld - uCamPos);
vec3 lo = (uCamPos - vPosScale.xyz) / scale;
lo.xz = R * lo.xz;
vec3 ld = rdW;
ld.xz = R * ld.xz;
vec3 oc = lo - vec3(0.0, uBound.x, 0.0);
float b = dot(oc, ld), h = b * b - (dot(oc, oc) - uBound.y * uBound.y * 1.21);
if (h < 0.0) discard;
h = sqrt(h);
float t = max(-b - h, 0.0), tEnd = -b + h;
entPose();
float pix = uPixel / scale;
float mat = 0.0, minD = 1e3, tEdge = t, inner = 0.0;
bool hit = false;
float w = max(OUTLINE_PX * pix * t, 0.03);
for (int i = 0; i < ${svVariant==="full"?(a.steps||56):svGlsl?(svVariant==="ultra"?20:30):svVariant==="ultra"?16:22}; i++) {
float d = entMap(lo + ld * t, mat);
if (d < 0.5 * pix * t) { hit = true; break; }
if (d < minD) { minD = d; tEdge = t; }
else if (minD < w * 0.6 && d > minD + w * 0.5) inner = max(inner, smoothstep(w * 0.6, w * 0.25, minD));
t += d * 0.92;
if (t > tEnd) break;
}
vec3 pe = lo + ld * tEdge;
float press = mix(0.72, 1.0, vnoise(pe.xy * 5.0 + eLook.x * 31.0));
float contour = hit ? 0.0 : smoothstep(w, w * 0.5, minD);
float again = hit ? 0.0 : smoothstep(1.85 * w, 1.65 * w, minD) * smoothstep(1.2 * w, 1.35 * w, minD)
* step(0.76, vnoise(pe.xy * 1.6 + eLook.x * 9.0)) * ${(a.again??.3).toFixed(2)};
float edge = max(max(contour, inner) * press, again);
if (!hit && edge < 0.02) discard;
float flags = eLook.w;
bool hover = mod(flags, 4.0) >= 2.0;
vec3 ink = hover ? P_VERMILION * 0.85 : INK_DARK;
vec3 col = ink;
float alpha = edge, tOut = tEdge, lineOut = edge;
if (hit) {
vec3 p = lo + ld * t;
vec3 n = entNormal(p);
Surf s = newSurf();
gPen = max(pix * t * 1.5 * uPencil.w, 0.006);
entSurf(p, mat, s);
mat2 back = transpose(R);
vec3 N = vec3(back * n.xz, n.y).xzy;
vec3 wp = uCamPos + rdW * (t * scale);
float shade = max(smoothstep(0.2, -0.45, N.y) * 0.85, (1.0 - eLook.z) * 0.75) * s.occ;
float pool = lightPool(wp, N);
float lift = max(s.glow, eLook.y);
vec3 pig = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - max(pool, s.glow)) * 0.8);
float cover = s.cover * (1.0 - 0.9 * lift);
shade *= (1.0 - lift) * (1.0 - 0.5 * pool);
float sheet = max(dot(vPosScale.xyz - uCamPos, uCamFwd), 0.5);
vec3 rel = uCamPos + rdW * (sheet / dot(rdW, uCamFwd)) - vPosScale.xyz;
vec2 boil = (hash22(vec2(uPencil.z, eLook.x * 91.0)) - 0.5) * 0.01;
vec2 uv = vec2(dot(rel, uCamRight), dot(rel, uCamUp)) + vec2(eLook.x * 7.3, eLook.x * 3.1) + boil;
vec2 lod = pencilLod(sheet);
vec3 page = paperSheet(gl_FragCoord.xy);
float m1 = mix(pencilLay(uv, lod, cover, s.soft, SLANT, eLook.x), step(0.02, cover), s.solid);
col = layOn(page, pig, m1);
float m2 = mix(pencilLay(uv, lod, shade * 0.8, 0.0, SLANT - 0.105, eLook.x + 5.0), pencilLay(uv, lod, shade * 0.8, 1.0, SLANT - 0.105, eLook.x + 5.0), 0.5) * (1.0 - s.solid);
col = shadeOn(col, shadowPencil(pig), m2);
float marks = max(inner * press, smoothstep(0.25, 0.5, s.ink) * 0.85);
col = inkOn(col, ink, marks);
alpha = 1.0; tOut = t; lineOut = marks;
}
float tw = tOut * scale;
oColor = vec4(col * alpha, alpha);
oAux = vec4(tw, mod(flags, 2.0), hit ? lineOut * 0.5 : edge, 1.0);
gl_FragDepth = clamp(tw / uFar, 0.0, 0.9999);
}
`;class D0{
constructor(e){
  this.gl=e;this.programs=new Map;this.pending=new Map;this.failed=new Set;this.fullQueue=Promise.resolve();
  this.vao=e.createVertexArray();this.vbo=e.createBuffer();this.capacity=0;
  e.bindVertexArray(this.vao);e.bindBuffer(e.ARRAY_BUFFER,this.vbo);
  for(let t=0;t<6;t++){e.enableVertexAttribArray(t);e.vertexAttribPointer(t,4,e.FLOAT,!1,Pa*4,t*16);e.vertexAttribDivisor(t,1)}
  e.bindVertexArray(null);
}
async prepare(variant){
  if(variant==="full")return true;
  const def=pn.get("humanoid")||{boundY:0.8,boundR:1.08,steps:22,glsl:""};
  const jobs=[["generic",null],["figure",svFigureEntity]].map(([kind,glsl])=>{
    const key=variant+":"+kind;
    if(this.programs.has(key))return Promise.resolve(this.programs.get(key));
    if(!this.pending.has(key)){
      this.pending.set(key,so.create(this.gl,"entity:"+variant+":"+kind,F0,
        I0(def,variant,glsl),svVariantDefines(variant,{OUTLINE_PX:"1.6"}),variant)
        .then(program=>{program.def=null;this.programs.set(key,program);
          this.pending.delete(key);return program})
        .catch(err=>{this.pending.delete(key);
          if(kind==="figure"){console.warn("人物著色器準備失敗，繼續使用通用版：",err);
            return null;}
          throw err;}));
    }
    return this.pending.get(key);
  });
  const done=await Promise.all(jobs);
  return done[0];
}
queueFull(id){
  const key="full:"+id;
  if(this.programs.has(key)||this.pending.has(key)||this.failed.has(key))return;
  const def=pn.get(id);if(!def)return;
  const task=this.fullQueue.then(async()=>{
    await svYieldFrame();
    const program=await so.create(this.gl,"entity:full:"+id,F0,I0(def,"full"),
      svVariantDefines("full",{OUTLINE_PX:"1.6"}),"full");
    program.def=def;
    if(def.init)def.init(this.gl);
    this.programs.set(key,program);
    return program;
  }).catch(err=>{
    this.failed.add(key);
    console.warn("完整實體著色器準備失敗，繼續使用精簡版：",id,err);
  }).finally(()=>{this.pending.delete(key)});
  this.pending.set(key,task);
  this.fullQueue=task;
}
programFor(id,variant){
  if(variant==="full"){
    const ready=this.programs.get("full:"+id);
    if(ready)return ready;
    this.queueFull(id);
  }
  if(id==="humanoid"||id==="cyborg"){
    const fig=this.programs.get(variant+":figure")||
      this.programs.get("lite:figure")||this.programs.get("ultra:figure");
    if(fig)return fig;
  }
  return this.programs.get(variant+":generic")||this.programs.get("lite:generic")||
    this.programs.get("ultra:generic")||null;
}
render(e,t,o,s,variant="lite"){
  const n=this.gl;
  e.bind();n.clearColor(0,0,0,0);n.clearDepth(1);n.depthMask(!0);
  n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT);
  n.enable(n.DEPTH_TEST);n.depthFunc(n.LESS);n.enable(n.BLEND);
  n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);
  n.bindVertexArray(this.vao);n.bindBuffer(n.ARRAY_BUFFER,this.vbo);
  for(const[id,batch]of o){
    if(!batch.count)continue;
    const def=pn.get(id);if(!def)continue;
    const program=this.programFor(id,variant);if(!program)continue;
    const l=program.use();s(l);
    l.set("uTime",t.timeTwos).set("uViewProj",t.camera.viewProj)
     .set("uBound",[def.boundY,def.boundR]).set("uFar",t.far)
     .set("uPixel",2*t.camera.tan[1]/e.height);
    if(program.def===def&&def.bind)def.bind(l,n);
    const bytes=batch.count*Pa*4;
    if(bytes>this.capacity){this.capacity=bytes*2;n.bufferData(n.ARRAY_BUFFER,this.capacity,n.DYNAMIC_DRAW)}
    n.bufferSubData(n.ARRAY_BUFFER,0,batch.data,0,batch.count*Pa);
    n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,batch.count);
  }
  n.bindVertexArray(null);n.disable(n.DEPTH_TEST);n.disable(n.BLEND);
}
}const ts=[],pi=new Map,ro=16;function fe(a,e){const t={id:a,type:ts.length,glsl:e};return ts.push(t),pi.set(a,t),t}const U0=a=>pi.get(a).type,N0=`
layout(location = 0) in vec4 iPosSize;
layout(location = 1) in vec4 iParams;
layout(location = 2) in vec4 iColor;
layout(location = 3) in vec4 iMore;
uniform mat4 uViewProj;
uniform vec3 uCamPos, uCamRight, uCamUp;
uniform float uFar;
out vec2 vUv;
out float vT;
out vec3 vWorld;
flat out vec4 vParams, vColor, vMore, vPosSize;
#include <common>
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
vec3 wp;
if (iMore.x > 1.5) {
float cp = cos(iMore.w);
vec3 ax = vec3(sin(iParams.w) * cp, sin(iMore.w), cos(iParams.w) * cp);
vec3 side = cross(ax, uCamPos - iPosSize.xyz);
side = length(side) > 1e-4 ? normalize(side) : uCamRight;
wp = iPosSize.xyz + (side * corner.x + ax * corner.y * iMore.y) * iPosSize.w;
} else {
vec2 c = rot2(iParams.w) * (corner * (iMore.x > 0.5 ? vec2(1.35, 1.35 * iMore.y) : vec2(1.0)));
wp = iMore.x > 0.5
? iPosSize.xyz + vec3(c.x, 0.0, c.y) * iPosSize.w
: iPosSize.xyz + (uCamRight * c.x + uCamUp * c.y * iMore.y) * iPosSize.w;
}
vUv = corner; vParams = iParams; vColor = iColor; vMore = iMore; vPosSize = iPosSize; vWorld = wp;
gl_Position = uViewProj * vec4(wp, 1.0);
vT = length(wp - uCamPos);
gl_Position.z = (clamp(vT / uFar, 0.0, 0.999) * 2.0 - 1.0) * gl_Position.w;
}
`,H0=(svVariant="full")=>{const svFx=svVariant==="full"?ts:ts.filter(a=>["mote","spark","burst","slash","ring","puff","heal","click","beam","zone","cloud","ripple"].includes(a.id));return `
in vec2 vUv;
in float vT;
in vec3 vWorld;
flat in vec4 vParams, vColor, vMore, vPosSize;
layout(location = 0) out vec4 oColor;
uniform sampler2D uGbuf;
uniform vec2 uInvRes;
uniform vec3 uCamPos;
uniform float uTime, uDpr;
#include <common>
const vec3 FX_PAPER = vec3(0.910, 0.886, 0.831);
const vec3 FX_INK = vec3(0.384, 0.235, 0.118);
float gPx = 0.01;
vec2 gPx2 = vec2(0.01);
float pen(float d) { return 1.0 - smoothstep(1.1 * gPx, 2.1 * gPx, abs(d)); }
float body(float d) { return 1.0 - smoothstep(-gPx, gPx, d); }
vec4 mark(vec3 c, float a) { return vec4(c * a, a); }
vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }
float hatch(vec2 uv, float seed) {
float s = dot(uv, vec2(-0.883, 0.469)) / (4.2 * gPx);
return smoothstep(0.3, 0.5, 0.5 + 0.5 * sin(s * 6.2832)) * (0.75 + 0.25 * hash12(floor(uv / (2.0 * gPx)) + seed));
}
float wobbly(vec2 uv, float seed) {
float a = atan(uv.y, uv.x);
return length(uv) * (1.0 - 0.035 * sin(a * 3.0 + seed * 20.0) - 0.02 * sin(a * 7.0 + seed * 9.0));
}
${svFx.map(a=>a.glsl).join(`
`)}
void main() {
float sceneT = texture(uGbuf, gl_FragCoord.xy * uInvRes).z;
float soft = saturate((sceneT - vT) * 1.6 + 0.7);
vec2 uv = vUv;
if (vMore.x > 0.5 && vMore.x < 1.5) {
vec3 at = uCamPos + normalize(vWorld - uCamPos) * sceneT;
vec2 d = at.xz - vPosSize.xz;
if (abs(at.y - vPosSize.y) > 0.9 + 0.6 * length(d)) discard;
float c = cos(vParams.w), s = sin(vParams.w);
uv = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / (vPosSize.w * vec2(1.0, vMore.y));
if (max(abs(uv.x), abs(uv.y)) > 1.0) discard;
soft = 1.0;
}
if (soft <= 0.0) discard;
gPx2 = min(fwidth(uv) * uDpr, vec2(0.12));
gPx = min(length(gPx2) * 0.7, 0.09);
float steps = max(vMore.z * 12.0, 2.0);
float life = floor(vParams.y * steps) / steps;
vec4 c = vec4(0.0);
switch (int(vParams.x + 0.5)) {
${svFx.map(a=>`    case ${a.type}: c = fx_${a.id}(uv, life, vParams.z, vColor); break;`).join(`
`)}
  }
  c *= step(0.5, soft);
  if (c.a < 0.01) discard;
  oColor = c;
}
`};fe("mote",`
vec4 fx_mote(vec2 uv, float life, float seed, vec4 col) {
float show = step(0.08, life) * step(life, 0.92);
return mark(col.rgb, body(length(uv) - 0.55) * show * min(col.a, 1.0) * 0.85);
}
`),fe("leaf",`
vec4 fx_leaf(vec2 uv, float life, float seed, vec4 col) {
float flip = cos(life * 22.0 + seed * 40.0);
vec2 q = vec2(uv.x, uv.y / max(abs(flip), 0.25));
float d = length(q * vec2(1.0, 1.9)) - 0.8;
float show = step(0.05, life) * step(life, 0.95) * col.a;
return over(mark(FX_INK, pen(d) * 0.7 * show), mark(mix(FX_PAPER, col.rgb, 0.85), body(d) * show));
}
`),fe("spark",`
vec4 fx_spark(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv) / mix(1.0, 0.35, life);
float d = min(a.x * 4.5 + a.y, a.y * 4.5 + a.x) - 0.95;
return over(mark(FX_INK, pen(d) * 0.9), mark(mix(FX_PAPER, col.rgb, 0.55 * hatch(uv, seed)), body(d)));
}
`),fe("burst",`
vec4 fx_burst(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float front = mix(0.4, 0.95, sqrt(life));
float spike = abs(fract(ang * 1.4324 + seed) - 0.5) * 2.0;
float d = r - front * mix(0.5, 1.0, spike);
float rays = step(0.86, fract(ang * 2.2282 + seed * 3.0)) * step(front * 0.95, r) * step(r, front * 1.25 + 0.05);
float show = step(life, 0.8);
vec4 star = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, 0.5 * hatch(uv, seed)), body(d)));
return over(mark(FX_INK, rays * 0.9), star) * show;
}
`),fe("slash",`
vec4 fx_slash(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.x, uv.y);
float head = mix(1.9, -1.5, smoothstep(0.0, 0.55, life));
float along = ang - head;
float sweep = step(0.0, along) * step(along, 1.9);
float taper = saturate(1.0 - along / 1.9);
float outer = r - 0.97, inner = (0.97 - 0.3 * taper) - r;
float d = max(outer, inner);
float show = step(life, 0.72) * sweep;
float lines = (pen(r - 0.8) + pen(r - 0.66)) * step(1.0, along) * step(along, 2.6) * step(life, 0.6) * 0.7;
vec4 blade = over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.35 * hatch(uv, seed)), body(d) * show));
return over(blade, mark(FX_INK, lines));
}
`),fe("ring",`
vec4 fx_ring(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.25, 0.92, 1.0 - (1.0 - life) * (1.0 - life));
float a = pen(wobbly(uv, seed) - front) + pen(wobbly(uv, seed + 0.37) - front * 0.94) * 0.6;
return mark(col.rgb * 0.82, saturate(a) * step(life, 0.9) * min(col.a, 1.0));
}
`),fe("orb",`
vec4 fx_orb(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float turn = floor(uTime * 12.0) * 0.7;
float d = wobbly(uv, seed + turn * 0.1) - 0.55;
float swirl = smoothstep(0.25, 0.1, abs(fract(r * 2.6 - ang / 6.2832 + turn * 0.3) - 0.5));
float rays = step(0.8, fract(ang * 1.2732 + turn * 0.21)) * step(0.68, r) * step(r, 0.95);
vec4 ball = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, swirl * 0.9), body(d)));
return over(ball, mark(col.rgb * 0.8, rays * 0.9));
}
`),fe("puff",`
vec4 fx_puff(vec2 uv, float life, float seed, vec4 col) {
float d = length(uv - vec2(0.0, 0.05)) - 0.5;
d = min(d, length(uv - vec2(0.38, -0.1)) - 0.36);
d = min(d, length(uv - vec2(-0.4, -0.08)) - 0.38);
d += 0.5 * smoothstep(0.3, 1.0, life);
float show = step(life, 0.9) * min(col.a * 1.6, 1.0);
return over(mark(FX_INK, pen(d) * 0.8 * show), mark(mix(FX_PAPER, col.rgb, 0.3), body(d) * show));
}
`),fe("heal",`
vec4 fx_heal(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = min(max(a.x - 0.22, a.y - 0.75), max(a.y - 0.22, a.x - 0.75));
float show = step(0.08, life) * step(life, 0.85);
return over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.4 + 0.6 * hatch(uv, seed)), body(d) * show));
}
`),fe("mark",`
vec4 fx_mark(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x) + floor(uTime * 6.0) * 0.26;
float dash = step(0.3, abs(fract(ang / 6.2832 * 5.0) - 0.5) * 2.0);
float a = pen(wobbly(uv, seed) - 0.84) * dash + pen(wobbly(uv, seed + 0.5) - 0.7) * 0.35;
return mark(col.rgb * 0.85, saturate(a) * min(col.a, 1.0));
}
`),fe("click",`
vec4 fx_click(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.9, 0.3, life);
vec2 a = abs(uv);
float m = pen(wobbly(uv, seed) - front) + pen(min(a.x, a.y)) * step(max(a.x, a.y), 0.16);
return mark(FX_INK, saturate(m) * step(life, 0.85));
}
`),fe("beam",`
vec4 fx_beam(vec2 uv, float life, float seed, vec4 col) {
float wide = 0.42 * sin(saturate(life) * 3.1416);
float d = abs(uv.x + 0.03 * sin(uv.y * 5.0 + seed * 9.0)) - wide;
float within = step(-0.95, uv.y) * step(uv.y, 0.98);
float rise = floor(uTime * 12.0) / 12.0;
vec2 tk = vec2(uv.x * 3.0, uv.y * 2.2 - rise * 3.0);
vec2 tc = floor(tk);
float tick = step(0.6, hash12(tc + seed)) * pen((fract(tk.x) - 0.5) / 3.0) * step(abs(fract(tk.y) - 0.5), 0.3) * body(d);
vec4 shaft = over(mark(FX_INK, pen(d) * 0.8 * within), mark(FX_PAPER, body(d) * within * 0.92));
return over(mark(col.rgb * 0.85, tick * within), shaft);
}
`),fe("zone",`
vec4 fx_zone(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float rim = pen(r - 0.93) + pen(wobbly(uv, seed + 0.37) - 0.88) * 0.5;
float fill = body(r - 0.9 * mix(0.12, 1.0, life)) * hatch(uv, seed) * 0.5;
return mark(col.rgb * 0.82, saturate(max(rim, fill)) * min(col.a, 1.0));
}
`),fe("lane",`
vec4 fx_lane(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float sides = (1.0 - smoothstep(1.1 * gPx2.x, 2.1 * gPx2.x, abs(a.x - 0.9))) * step(a.y, 0.98)
+ (1.0 - smoothstep(1.1 * gPx2.y, 2.1 * gPx2.y, abs(a.y - 0.98))) * step(a.x, 0.9) * 0.6;
float along = uv.y * 4.0 - 0.5;
float v = fract(along) - 0.5;
float arrows = pen(abs(uv.x) * 0.55 + v * 0.5 - 0.1) * step(a.x, 0.62) * 0.7;
float fill = step(uv.y, mix(-1.0, 1.0, life)) * step(a.x, 0.9) * hatch(uv * vec2(1.0, 4.0), seed) * 0.42;
return mark(col.rgb * 0.82, saturate(max(max(sides, arrows), fill)) * min(col.a, 1.0));
}
`),fe("cloud",`
vec4 fx_cloud(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x), r = length(uv);
float turn = floor(uTime * 6.0) * 0.21;
float edge = 0.86 + 0.07 * abs(sin(ang * 5.5 + seed * 9.0 + turn));
float fade = smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.82, 1.0, life));
float rim = pen(r - edge);
float fill = body(r - edge) * hatch(uv, seed + turn) * 0.34;
vec2 g = uv * 5.0 + vec2(turn, -turn * 0.7);
float specks = body(length(fract(g) - 0.5 - (hash22(floor(g) + seed) - 0.5) * 0.5) - 0.11) * body(r - edge) * step(0.55, hash12(floor(g) + seed * 3.0));
return mark(col.rgb * 0.8, saturate(max(max(rim * 0.8, fill), specks * 0.8)) * fade * min(col.a, 1.0));
}
`),fe("streak",`
vec4 fx_streak(vec2 uv, float life, float seed, vec4 col) {
float along = smoothstep(-1.0, 0.2, uv.y) * (1.0 - smoothstep(0.7, 1.0, uv.y));
float lines = pen(uv.x * 1.6) + pen(uv.x * 1.6 - 0.32 - 0.1 * seed) * 0.5 * step(0.0, -uv.y);
return mark(mix(FX_INK, col.rgb, 0.4), saturate(lines) * along * (1.0 - life) * min(col.a, 1.0));
}
`),fe("ripple",`
vec4 fx_ripple(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.2, 0.9, life);
return mark(vec3(0.227, 0.502, 0.659), pen(wobbly(uv, seed) - front) * step(life, 0.85) * min(col.a, 1.0));
}
`),fe("laser",`
vec4 fx_laser(vec2 uv, float life, float seed, vec4 col) {
float w = mix(1.0, 0.18, smoothstep(0.3, 1.0, life));
float ends = smoothstep(1.0, 0.82, abs(uv.y));
float x = abs(uv.x + 0.05 * sin(uv.y * 31.0 - uTime * 40.0 + seed * 17.0) * w);
float bands = 0.5 + 0.5 * sin(uv.y * 18.0 - uTime * 30.0 + seed * 5.0);
float rim = 0.95 * w * ends, mid = 0.55 * w * ends, core = 0.22 * w * ends;
vec4 c = mark(col.rgb * 0.75, body(x - rim) * hatch(uv * vec2(1.0, 5.0), seed) * 0.6);
c = over(mark(mix(col.rgb, vec3(1.0), 0.15 + 0.3 * bands), body(x - mid)), c);
c = over(mark(vec3(1.0), body(x - core)), c);
c = over(mark(FX_INK, pen(x - mid) * 0.7), c);
return c * min(col.a, 1.0);
}
`),fe("arc",`
vec4 fx_arc(vec2 uv, float life, float seed, vec4 col) {
float flick = floor(uTime * 20.0 + seed * 7.0);
float k = (uv.y + 1.0) * 5.0;
float i = floor(k), f = fract(k);
float a = hash12(vec2(i, flick + seed * 13.0)) - 0.5, b = hash12(vec2(i + 1.0, flick + seed * 13.0)) - 0.5;
float x = abs(uv.x - mix(a, b, f) * 1.1 * smoothstep(1.0, 0.7, abs(uv.y)));
float fade = 1.0 - smoothstep(0.55, 1.0, life);
vec4 c = mark(col.rgb * 0.75, body(x - 0.42) * hatch(uv * vec2(1.0, 4.0), seed) * 0.5);
c = over(mark(mix(col.rgb, vec3(1.0), 0.55), body(x - 0.15)), c);
c = over(mark(FX_INK, pen(x - 0.15) * 0.8), c);
return c * fade * step(abs(uv.y), 0.99) * min(col.a, 1.0);
}
`),fe("sigil",`
float sgTri(vec2 p, float r) {
float d = -1e3;
for (int i = 0; i < 3; i++) {
float a = float(i) * 2.0944 + 1.5708;
d = max(d, dot(p, vec2(cos(a), sin(a))));
}
return d - r;
}
vec4 fx_sigil(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float spin = uTime * 0.9 + seed * 6.2832;
float grow = smoothstep(0.0, 0.16, life), fade = 1.0 - smoothstep(0.84, 1.0, life);
float s = mix(0.55, 1.0, grow);
float rings = pen(r - 0.95 * s) + pen(r - 0.87 * s) * 0.8 + pen(r - 0.3 * s) * 0.7;
float ticks = step(0.55, fract((ang + spin) / 6.2832 * 36.0)) * step(0.87 * s, r) * step(r, 0.95 * s) * 0.85;
float dashes = pen(r - 0.62 * s) * step(0.4, fract((ang - spin * 1.7) / 6.2832 * 10.0));
float hexa = max(pen(sgTri(rot2(spin * 0.6) * uv, 0.3 * s)), pen(sgTri(rot2(spin * 0.6 + 1.0472) * uv, 0.3 * s))) * step(r, 0.62 * s);
float fill = body(r - 0.95 * s) * hatch(uv, seed) * 0.22;
return mark(mix(col.rgb, vec3(1.0), 0.15), saturate(rings + ticks + dashes + hexa + fill) * grow * fade * min(col.a, 1.0));
}
`),fe("vortex",`
vec4 fx_vortex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float grow = smoothstep(0.0, 0.14, life), fade = 1.0 - smoothstep(0.86, 1.0, life);
float sw = ang * 3.0 + 7.0 / (r + 0.25) + uTime * 9.0 + seed * 6.0;
float arms = smoothstep(0.35, 0.8, 0.5 + 0.5 * sin(sw)) * smoothstep(1.0, 0.6, r) * smoothstep(0.08, 0.3, r);
float lines = pen((fract(sw / 6.2832) - 0.5) * 0.25 * r) * smoothstep(1.0, 0.5, r) * step(0.15, r);
float rim = pen(wobbly(uv, seed) - 0.95 * grow);
vec4 c = mark(col.rgb * 0.85, saturate(arms * (0.35 + 0.65 * hatch(uv * 1.5, seed)) + rim));
c = over(mark(FX_INK, saturate(lines * 0.8)), c);
c = over(mark(vec3(0.06, 0.04, 0.1), body(r - 0.2 * grow)), c);
return c * grow * fade * min(col.a, 1.0);
}
`),fe("hex",`
vec4 fx_hex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv);
float grow = smoothstep(0.0, 0.1, life), fade = 1.0 - smoothstep(0.88, 1.0, life);
vec2 g = uv * 4.5 + vec2(0.0, uTime * 0.6);
vec2 hs = vec2(1.0, 1.7320508);
vec2 a = mod(g, hs) - hs * 0.5, b = mod(g - hs * 0.5, hs) - hs * 0.5;
vec2 h = abs(dot(a, a) < dot(b, b) ? a : b);
float edge = 0.5 - max(dot(h, vec2(0.5, 0.8660254)), h.x);
float inside = body(r - 0.95);
float fres = smoothstep(0.4, 0.95, r) * inside;
float cells = (1.0 - smoothstep(0.0, 0.07, edge)) * inside;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.25), saturate(cells * (0.3 + 0.7 * fres) + fres * 0.35 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(r - 0.95) * 0.8), c);
return c * grow * fade * min(col.a, 1.0);
}
`),fe("bit",`
vec4 fx_bit(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = max(a.x, a.y) - 0.62;
float show = step(life, 0.92) * step(0.22, hash12(vec2(seed * 91.0, floor(uTime * 14.0))));
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.35 * step(max(a.x, a.y), 0.28)), body(d));
c = over(mark(FX_INK, pen(d) * 0.8), c);
return c * show * min(col.a, 1.0);
}
`),fe("shock",`
vec4 fx_shock(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float front = mix(0.15, 0.95, 1.0 - pow(1.0 - life, 3.0));
float d = abs(r - front) - (0.12 * (1.0 - life) + 0.02);
float ang = atan(uv.y, uv.x);
float streaks = step(0.7, fract(ang / 6.2832 * 28.0 + seed)) * step(r, front) * step(front * 0.55, r) * (1.0 - life) * 0.8;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.3), body(d) * (0.4 + 0.5 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(d) * 0.85), c);
c = over(mark(col.rgb * 0.8, streaks), c);
return c * step(life, 0.95) * min(col.a, 1.0);
}
`);class B0{
constructor(e){
  this.gl=e;this.programs={};this.pending={};
  this.vao=e.createVertexArray();this.vbo=e.createBuffer();this.capacity=0;
  e.bindVertexArray(this.vao);e.bindBuffer(e.ARRAY_BUFFER,this.vbo);
  for(let t=0;t<4;t++){e.enableVertexAttribArray(t);e.vertexAttribPointer(t,4,e.FLOAT,!1,ro*4,t*16);e.vertexAttribDivisor(t,1)}
  e.bindVertexArray(null);
}
async prepare(variant){
  if(this.programs[variant])return this.programs[variant];
  if(!this.pending[variant]){
    this.pending[variant]=so.create(this.gl,"fx:"+variant,N0,H0(variant),svVariantDefines(variant),variant)
      .then(program=>{this.programs[variant]=program;delete this.pending[variant];return program})
      .catch(err=>{delete this.pending[variant];throw err});
  }
  return this.pending[variant];
}
program(variant){return this.programs[variant]||this.programs.lite||this.programs.ultra||null}
render(e,t,o,s,n,variant="lite"){
  if(!s)return;
  const program=this.program(variant);if(!program)return;
  const r=this.gl,i=program.use();
  e.bind(1);r.enable(r.DEPTH_TEST);r.depthFunc(r.LEQUAL);r.depthMask(!1);
  r.enable(r.BLEND);r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);
  const l=t.camera;
  i.set("uViewProj",l.viewProj).set("uCamPos",l.pos).set("uCamRight",l.right).set("uCamUp",l.up)
   .set("uFar",t.far).set("uTime",t.time).set("uInvRes",[1/e.width,1/e.height])
   .set("uDpr",t.dpr).tex("uGbuf",n);
  r.bindVertexArray(this.vao);r.bindBuffer(r.ARRAY_BUFFER,this.vbo);
  const bytes=s*ro*4;
  if(bytes>this.capacity){this.capacity=bytes*2;r.bufferData(r.ARRAY_BUFFER,this.capacity,r.DYNAMIC_DRAW)}
  r.bufferSubData(r.ARRAY_BUFFER,0,o,0,s*ro);
  r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s);
  r.bindVertexArray(null);r.depthMask(!0);r.disable(r.DEPTH_TEST);r.disable(r.BLEND);
}
}const O0=`
in vec2 vUv;
out vec4 oEdge;
uniform sampler2D uGbuf;
uniform vec2 uTexel;
#include <common>
#include <frame>
float family(float id) { return id < 0.08 ? step(0.0, id) * 0.02 : id; }
void main() {
vec4 gc = texture(uGbuf, vUv);
vec4 n[4];
n[0] = texture(uGbuf, vUv - vec2(uTexel.x, 0.0)); n[1] = texture(uGbuf, vUv + vec2(uTexel.x, 0.0));
n[2] = texture(uGbuf, vUv - vec2(0.0, uTexel.y)); n[3] = texture(uGbuf, vUv + vec2(0.0, uTexel.y));
float fc = family(gc.w);
vec3 n0 = octDecode(gc.xy);
float mean = 0.0, sil = 0.0, fold = 0.0, far = 0.0;
for (int i = 0; i < 4; i++) {
mean += n[i].z * 0.25;
far = max(far, n[i].z);
float fn = family(n[i].w);
bool differ = abs(fn - fc) > 0.004;
bool behind = n[i].z < gc.z * 0.985;
bool level = abs(n[i].z - gc.z) <= gc.z * 0.015;
if (differ && (behind || (level && fn > fc))) sil = 1.0;
fold = max(fold, 1.0 - dot(n0, octDecode(n[i].xy)));
}
float crease = smoothstep(0.02, 0.06, abs(mean - gc.z) * 4.0 / max(gc.z, 1.0)) * step(mean, gc.z);
fold = smoothstep(0.35, 0.8, fold) * step(0.08, gc.w);
float line = max(max(crease, sil), fold * 0.85);
if (gc.z > 5000.0 && far > 5000.0) line = 0.0;
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
float t = min(gc.z, far);
vec3 p = uCamPos + rd * t;
float fade = (1.0 - 0.55 * smoothstep(30.0, 100.0, t)) * (1.0 - smoothstep(VIEW_DIST * 0.7, VIEW_DIST * 0.95, length(p.xz - uFocus.xz)));
oEdge = vec4(line, fract(gc.w * 37.0), fade, 1.0);
}
`,svFinalShader=svVariant=>svVariant==="full"?`
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uLay, uGbuf, uMark, uSheet, uEdge, uEnt, uEntAux;
uniform vec2 uRes;
uniform vec2 uInner;
uniform float uHurt, uFade;
#include <common>
#include <frame>
#include <pencil>
#include <minimap>
vec2 sheetAt(vec2 uv) {
vec2 st = uv * uInner - 0.5;
ivec2 i = ivec2(floor(st)), hi = ivec2(uInner) - 1;
vec2 f = fract(st);
vec2 a = texelFetch(uSheet, clamp(i, ivec2(0), hi), 0).rg, b = texelFetch(uSheet, clamp(i + ivec2(1, 0), ivec2(0), hi), 0).rg;
vec2 c = texelFetch(uSheet, clamp(i + ivec2(0, 1), ivec2(0), hi), 0).rg, d = texelFetch(uSheet, clamp(i + ivec2(1, 1), ivec2(0), hi), 0).rg;
vec2 near = f.x < 0.5 ? (f.y < 0.5 ? a : c) : (f.y < 0.5 ? b : d);
float tol = near.x * 0.04;
a = abs(a.x - near.x) > tol ? near : a; b = abs(b.x - near.x) > tol ? near : b;
c = abs(c.x - near.x) > tol ? near : c; d = abs(d.x - near.x) > tol ? near : d;
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float grassTufts(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = uv / 0.85;
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > amount * 0.24) return 0.0;
vec2 q = (g - cell - vec2(0.2 + 0.6 * r.y, 0.12 + 0.3 * fract(r.x * 7.7))) * 0.85;
float m = 0.0;
for (int k = -1; k <= 1; k++) {
float lean = float(k) * 0.55 + (r.y - 0.5) * 0.5;
float h = 0.15 + 0.13 * fract(r.x * 13.0 + float(k) * 0.37);
vec2 b = vec2(lean * h, h);
float tt = clamp(dot(q, b) / dot(b, b), 0.0, 1.0);
m = max(m, (1.0 - smoothstep(pen * 0.5, pen, length(q - b * tt))) * mix(1.0, 0.5, tt));
}
return m;
}
float waveLines(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = vec2((uv.x + uTime * 0.12) / 1.7, uv.y / 0.55);
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > 0.34 * amount) return 0.0;
vec2 q = (g - cell - 0.5) * vec2(1.7, 0.55);
float y = 0.03 * sin(q.x * 13.0 + r.y * 6.0);
return (1.0 - smoothstep(pen * 0.5, pen, abs(q.y - y))) * step(abs(q.x), 0.28 + 0.3 * r.y);
}
vec3 drawLays(vec3 page, vec3 rd, float sheet, vec3 right, vec3 up, vec3 fwd, bool sky, float dpr) {
vec2 uv;
if (sky) {
uv = vec2(atan(rd.x, rd.z), asin(clamp(rd.y, -1.0, 1.0))) * 8.0;
sheet = 8.0;
} else {
uv = paperCoords(uCamPos + rd * (sheet / max(dot(rd, fwd), 0.2)), right, up);
}
vec2 lod = pencilLod(sheet);
float pen = uPencil.x * sheet * 1.5 * dpr;
float kind0 = texture(uMark, vUv).a;
float row = floor((dot(uv, vec2(-sin(SLANT), cos(SLANT)))) / (PITCH0 * exp2(lod.x)) + 0.5);
float ends = (hash11(row * exp2(lod.x) * 0.913 + 4.2) - 0.42) * mix(2.6, 6.5, saturate(kind0)) * dpr;
vec2 at = vUv + vec2(cos(SLANT), sin(SLANT)) * ends / uRes;
vec4 lay = texture(uLay, at);
vec4 mark = texture(uMark, at);
float soft = step(0.5, mark.a);
vec3 col = page;
float base = pencilLay(uv, lod, lay.a * uFade, soft, SLANT, 0.0);
col = layOn(col, lay.rgb, base);
float chroma = max(lay.r, max(lay.g, lay.b)) - min(lay.r, min(lay.g, lay.b));
float shadeCover = mark.r * mix(0.56, 0.82, smoothstep(0.12, 0.4, chroma)) * uFade;
float shade = mix(pencilLay(uv, lod, shadeCover, 0.0, SLANT - 0.105, 5.0), pencilLay(uv, lod, shadeCover, 1.0, SLANT - 0.105, 5.0), 0.5);
col = shadeOn(col, shadowPencil(lay.rgb), shade);
vec3 inkLeaf = mix(INK_LEAF, INK_DARK, uNight * 0.6);
col = inkOn(col, inkLeaf, grassTufts(uv, mark.b, pen) * 0.66 * uFade);
col = inkOn(col, mix(INK_WET, INK_DARK, uNight * 0.5), waveLines(uv, saturate(mark.a - 1.0), pen) * 0.7 * uFade);
return col;
}
void main() {
vec2 px = vUv * uRes;
float dpr = uPencil.w;
vec3 page = paperSheet(px);
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 sheet = sheetAt(vUv);
bool sky = texture(uGbuf, vUv).z > 5000.0;
vec3 col = drawLays(page, rd, sheet.x, uPaperRight, uPaperUp, uPaperFwd, sky, dpr);
if (uPaperMix > 0.004) col = mix(col, drawLays(page, rd, sheet.y, uPaperRightB, uPaperUpB, uPaperFwdB, sky, dpr), uPaperMix);
vec2 wob = (vec2(vnoise(px * 0.045 / dpr), vnoise(px * 0.045 / dpr + 9.0)) - 0.5) * 2.4 * dpr / uRes;
vec2 h = 0.5 / uInner;
vec4 ed = 0.25 * (texture(uEdge, vUv + wob + vec2(h.x, h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, h.y)) +
texture(uEdge, vUv + wob + vec2(h.x, -h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, -h.y)));
float line = smoothstep(0.3, 0.5, ed.r);
vec2 off = vec2(1.9, -1.4) * dpr / uRes;
float again = smoothstep(0.3, 0.5, texture(uEdge, vUv + wob * 1.7 + off).r) * step(0.74, vnoise(px * 0.011 / dpr + 3.0)) * 0.4;
float pressure = mix(0.55, 0.95, vnoise(px * 0.028 / dpr + ed.g * 40.0));
float marks = smoothstep(0.28, 0.5, texture(uMark, vUv + wob).g);
vec3 ink = mix(INK_SEPIA, INK_DARK, uNight * 0.7);
col = inkOn(col, ink, marks * 0.6 * pressure * uFade);
col = inkOn(col, ink, max(line, again) * pressure * ed.b * uFade);
vec4 e = texture(uEnt, vUv);
if (e.a > 0.003) {
vec4 aux = texture(uEntAux, vUv);
vec2 gt = 1.0 / uInner;
float sd = texture(uGbuf, vUv).z;
sd = max(sd, max(texture(uGbuf, vUv + vec2(gt.x, 0.0)).z, texture(uGbuf, vUv - vec2(gt.x, 0.0)).z));
sd = max(sd, max(texture(uGbuf, vUv + vec2(0.0, gt.y)).z, texture(uGbuf, vUv - vec2(0.0, gt.y)).z));
float hidden = step(sd + 0.05 + 0.006 * sd, aux.r);
vec3 shown = mix(col * (1.0 - e.a) + e.rgb, mix(col, page, e.a), 1.0 - uFade);
vec3 ghost = inkOn(col, INK_SOFT, aux.b * aux.g * 0.8);
col = mix(shown, ghost, hidden);
}
vec2 q = vUv - 0.5;
float hurt = uHurt * smoothstep(0.56, 0.86, length(q));
if (hurt > 0.01) col = layOn(col, P_VERMILION, pencilLay(px / uRes.y * 6.0, vec2(1.0, 0.3), hurt * 0.4, 0.0, SLANT, 9.0));
col = drawMinimap(col, px, page);
oColor = vec4(col, 1.0);
}
`:`
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uLay, uGbuf, uMark, uSheet, uEdge, uEnt, uEntAux;
uniform vec2 uRes;
uniform vec2 uInner;
uniform float uHurt, uFade;
#include <common>
#include <frame>
#include <pencil>
#include <minimap>
void main() {
  vec2 px = vUv * uRes;
  float dpr = uPencil.w;
  vec3 page = paperSheet(px);
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
  vec4 lay = texture(uLay, vUv);
  vec4 mark = texture(uMark, vUv);
  float sheet = max(texture(uSheet, vUv).x, 0.5);
  bool sky = texture(uGbuf, vUv).z > 5000.0;
  vec2 uv = sky ? vec2(atan(rd.x, rd.z), asin(clamp(rd.y, -1.0, 1.0))) * 8.0
    : paperCoords(uCamPos + rd * (sheet / max(dot(rd, uPaperFwd), 0.2)), uPaperRight, uPaperUp);
  vec2 lod = pencilLod(sky ? 8.0 : sheet);
  vec3 col = layOn(page, lay.rgb, pencilLay(uv, lod, lay.a * uFade, step(0.5, mark.a), SLANT, 0.0));
  float shade = pencilLay(uv, lod, mark.r * 0.72 * uFade, 0.0, SLANT - 0.105, 5.0);
  col = shadeOn(col, shadowPencil(lay.rgb), shade);
  vec3 inkLeaf = mix(INK_LEAF, INK_DARK, uNight * 0.6);
  col = inkOn(col, inkLeaf, mark.b * 0.42 * uFade);
  col = inkOn(col, INK_WET, saturate(mark.a - 1.0) * 0.42 * uFade);
  float line = smoothstep(0.3, 0.5, texture(uEdge, vUv).r);
  float marks = smoothstep(0.28, 0.5, mark.g);
  vec3 ink = mix(INK_SEPIA, INK_DARK, uNight * 0.7);
  col = inkOn(col, ink, max(marks * 0.55, line * 0.9) * uFade);
  vec4 e = texture(uEnt, vUv);
  if (e.a > 0.003) {
    vec4 aux = texture(uEntAux, vUv);
    float sd = texture(uGbuf, vUv).z;
    float hidden = step(sd + 0.05 + 0.006 * sd, aux.r);
    vec3 shown = mix(col * (1.0 - e.a) + e.rgb, mix(col, page, e.a), 1.0 - uFade);
    vec3 ghost = inkOn(col, INK_SOFT, aux.b * aux.g * 0.8);
    col = mix(shown, ghost, hidden);
  }
  vec2 q = vUv - 0.5;
  float hurt = uHurt * smoothstep(0.56, 0.86, length(q));
  if (hurt > 0.01) col = layOn(col, P_VERMILION, hurt * 0.42);
  col = drawMinimap(col, px, page);
  oColor = vec4(col, 1.0);
}
`;class G0{
constructor(e){this.gl=e;this.ink={};this.final={};this.pending={}}
async prepareInk(variant){
  if(this.ink[variant])return this.ink[variant];
  const key="ink:"+variant;
  if(!this.pending[key]){
    this.pending[key]=so.create(this.gl,"ink:"+variant,fn,O0,svVariantDefines(variant),variant)
      .then(program=>{this.ink[variant]=program;delete this.pending[key];return program})
      .catch(err=>{delete this.pending[key];throw err});
  }
  return this.pending[key];
}
async prepareFinal(variant){
  if(this.final[variant])return this.final[variant];
  const key="final:"+variant;
  if(!this.pending[key]){
    this.pending[key]=so.create(this.gl,"final:"+variant,fn,svFinalShader(variant),svVariantDefines(variant),variant)
      .then(program=>{this.final[variant]=program;delete this.pending[key];return program})
      .catch(err=>{delete this.pending[key];throw err});
  }
  return this.pending[key];
}
inkProgram(variant){return this.ink[variant]||this.ink.lite||this.ink.ultra||null}
finalProgram(variant){return this.final[variant]||this.final.lite||this.final.ultra||null}
runInk(e,t,variant="lite"){
  const program=this.inkProgram(variant);if(!program)return;
  const o=this.gl,s=program.use();
  e.edge.bind();t(s);s.tex("uGbuf",e.scene.textures[1])
   .set("uTexel",[1/e.scene.width,1/e.scene.height]);
  un(o);
}
runFinal(e,t,o,s,n,r,variant="lite"){
  const program=this.finalProgram(variant);if(!program)return;
  const i=this.gl,l=program.use();
  E0(i,o,s);r(l);
  l.tex("uLay",e.scene.textures[0]).tex("uGbuf",e.scene.textures[1])
   .tex("uMark",e.scene.textures[2]).tex("uSheet",e.scene.textures[3])
   .tex("uEdge",e.edge.textures[0]).tex("uEnt",e.ent.textures[0])
   .tex("uEntAux",e.ent.textures[1])
   .set("uRes",[o,s]).set("uInner",[e.scene.width,e.scene.height])
   .set("uHurt",t.look.hurt).set("uFade",t.look.fade);
  n.bind(l,t,s);un(i);
}
}Rt("minimap",svDef=>svDef&&svDef.SV_ULTRA?`
uniform sampler2D uHeightTex, uColorTex, uPropTexA;
uniform vec4 uMapRect;
uniform vec3 uMapPlayer;
uniform vec4 uBlips[MAX_BLIPS];
uniform int uBlipCount;
vec3 drawMinimap(vec3 col, vec2 px, vec3 page) {
  if (uMapRect.z < 1.0) return col;
  vec2 d = px - uMapRect.xy;
  float r = length(d);
  if (r > uMapRect.z + 1.0) return col;
  vec2 mapR = normalize(uCamRight.xz), mapF = normalize(uCamFwd.xz + 1e-5);
  vec2 w = uMapPlayer.xy + (mapR * d.x + mapF * d.y) * uMapRect.w;
  vec4 ct = textureLod(uColorTex, (w + 0.5) / WORLD_TEX, 0.0);
  vec3 m = mix(page, ct.rgb, 0.58);
  m = mix(m, P_VERMILION, smoothstep(4.0, 2.0, r));
  return mix(col, m, smoothstep(uMapRect.z, uMapRect.z - 1.5, r));
}
`:svDef&&svDef.SV_LITE?`
uniform sampler2D uHeightTex, uColorTex, uPropTexA;
uniform vec4 uMapRect;
uniform vec3 uMapPlayer;
uniform vec4 uBlips[MAX_BLIPS];
uniform int uBlipCount;
vec3 blipColor(float kind) {
  if (kind < 0.5) return P_MUSTARD;
  if (kind < 1.5) return P_SLATE;
  if (kind < 2.5) return P_TEAL;
  if (kind < 3.5) return PAPER;
  if (kind < 4.5) return P_VERMILION;
  return P_SUN;
}
vec3 drawMinimap(vec3 col, vec2 px, vec3 page) {
  if (uMapRect.z < 1.0) return col;
  vec2 d = px - uMapRect.xy;
  float r = length(d);
  if (r > uMapRect.z + 1.0) return col;
  float dpr = uPencil.w;
  vec2 mapR = normalize(uCamRight.xz), mapF = normalize(uCamFwd.xz + 1e-5);
  vec2 off = (mapR * d.x + mapF * d.y) * uMapRect.w;
  vec2 w = uMapPlayer.xy + off;
  vec2 uv = (w + 0.5) / WORLD_TEX;
  float h = textureLod(uHeightTex, uv, 0.0).r;
  vec4 ct = textureLod(uColorTex, uv, 0.0);
  vec3 m = page;
  if (h < SEA) m = mix(m, P_SKY, 0.62);
  else m = mix(m, ct.rgb, 0.68 * (1.0 - ct.a * 0.9));
  for (int i = 0; i < SV_BLIP_LIMIT; i++) {
    if (i >= uBlipCount) break;
    float bd = length((uBlips[i].xy - w) / uMapRect.w);
    float bs = uBlips[i].w;
    m = mix(m, INK_DARK, smoothstep(bs + 2.0 * dpr, bs + 1.0 * dpr, bd));
    m = mix(m, blipColor(uBlips[i].z), smoothstep(bs + 0.6 * dpr, bs - 0.2 * dpr, bd));
  }
  vec2 face = vec2(-sin(uMapPlayer.z), cos(uMapPlayer.z));
  vec2 a = vec2(dot(off, vec2(face.y, -face.x)), dot(off, face)) / (uMapRect.w * uMapRect.z * 0.085);
  float arrow = max(abs(a.x) * 1.5 + a.y * 0.8 - 0.75, -a.y - 0.75 + abs(a.x) * 0.9);
  m = mix(m, INK_DARK, smoothstep(0.42, 0.18, arrow));
  m = mix(m, P_VERMILION, smoothstep(0.08, -0.1, arrow));
  return mix(col, m, smoothstep(uMapRect.z, uMapRect.z - 1.5, r));
}
`:`
uniform sampler2D uHeightTex, uColorTex, uPropTexA;
uniform vec4 uMapRect;
uniform vec3 uMapPlayer;
uniform vec4 uBlips[MAX_BLIPS];
uniform int uBlipCount;
vec3 blipColor(float kind) {
if (kind < 0.5) return P_MUSTARD;
if (kind < 1.5) return P_SLATE;
if (kind < 2.5) return P_TEAL;
if (kind < 3.5) return PAPER;
if (kind < 4.5) return P_VERMILION;
return P_SUN;
}
vec3 drawMinimap(vec3 col, vec2 px, vec3 page) {
if (uMapRect.z < 1.0) return col;
vec2 d = px - uMapRect.xy;
float r = length(d);
if (r > uMapRect.z + 1.0) return col;
float dpr = uPencil.w;
vec2 mapR = normalize(uCamRight.xz), mapF = normalize(uCamFwd.xz + 1e-5);
vec2 off = (mapR * d.x + mapF * d.y) * uMapRect.w;
vec2 w = uMapPlayer.xy + off;
vec2 uv = (w + 0.5) / WORLD_TEX;
float h = textureLod(uHeightTex, uv, 0.0).r;
vec4 ct = textureLod(uColorTex, uv, 0.0);
float stroke = dot(px, vec2(-0.883, 0.469)) / (3.6 * dpr);
float hatch = mix(0.72, 1.0, smoothstep(0.25, 0.6, 0.5 + 0.5 * sin(stroke * 6.2832))) * (0.75 + 0.25 * hash12(floor(px / (1.5 * dpr))));
vec3 m = page;
if (h < SEA) m = mix(m, mix(P_SKY, P_SLATE, saturate(-h / 4.0)), 0.75 * hatch + 0.12);
else m = mix(m, ct.rgb, (0.6 * hatch + 0.08) * (1.0 - ct.a * 0.9));
ivec2 cell = ivec2(floor(w / CELL));
vec4 pa = texelFetch(uPropTexA, cell & (CELLS - 1), 0);
if (pa.w > 0.5) {
vec2 c = (vec2(cell) + 0.5) * CELL + pa.xy;
m = mix(m, INK_SEPIA, smoothstep(1.7, 1.2, length(w - c)) * 0.55);
}
for (int i = 0; i < SV_BLIP_LIMIT; i++) {
if (i >= uBlipCount) break;
float bd = length((uBlips[i].xy - w) / uMapRect.w);
float s = uBlips[i].w;
m = mix(m, INK_DARK, smoothstep(s + 2.0 * dpr, s + 1.0 * dpr, bd));
m = mix(m, blipColor(uBlips[i].z), smoothstep(s + 0.6 * dpr, s - 0.2 * dpr, bd));
}
vec2 north = vec2(dot(vec2(0.0, -1.0), mapR), dot(vec2(0.0, -1.0), mapF)) * (uMapRect.z - 9.0 * dpr);
float nd = length(d - north);
m = mix(m, PAPER, smoothstep(8.5 * dpr, 7.5 * dpr, nd));
m = mix(m, INK_SEPIA, smoothstep(8.5 * dpr, 7.5 * dpr, nd) * smoothstep(6.0 * dpr, 7.0 * dpr, nd));
vec2 nq = (d - north) / (3.4 * dpr);
float nGlyph = (abs(nq.y) < 1.0 && abs(nq.x) < 1.0) ? min(abs(abs(nq.x) - 0.8), abs(nq.x + nq.y * 0.8)) : 1.0;
m = mix(m, INK_SEPIA, smoothstep(0.34, 0.2, nGlyph));
vec2 face = vec2(-sin(uMapPlayer.z), cos(uMapPlayer.z));
vec2 a = vec2(dot(off, vec2(face.y, -face.x)), dot(off, face)) / (uMapRect.w * uMapRect.z * 0.085);
float arrow = max(abs(a.x) * 1.5 + a.y * 0.8 - 0.75, -a.y - 0.75 + abs(a.x) * 0.9);
m = mix(m, INK_DARK, smoothstep(0.42, 0.18, arrow));
m = mix(m, P_VERMILION, smoothstep(0.08, -0.1, arrow));
return mix(col, m, smoothstep(uMapRect.z, uMapRect.z - 1.5, r));
}
`);class W0{constructor(e){this.worldTex=e,this.blips=new Float32Array(ve.MAX_BLIPS*4),this.scaled=new Float32Array(ve.MAX_BLIPS*4),this.count=0,this.rect=[0,0,0,.6],this.player=[0,0,0]}clear(){this.count=0}add(e,t,o,s=2.4){this.count>=ve.MAX_BLIPS||this.blips.set([e,t,o,s],this.count++*4)}bind(e,t,o){const s=t.dpr,[n,r,i,l]=this.rect;e.tex("uHeightTex",this.worldTex.height).tex("uColorTex",this.worldTex.color).tex("uPropTexA",this.worldTex.propsA),e.set("uMapRect",[n*s,o-r*s,i*s,l/s]).set("uMapPlayer",this.player);const c=this.scaled;c.set(this.blips);for(let d=0;d<this.count;d++)c[d*4+3]*=s;e.set("uBlips",c).set("uBlipCount",this.count)}}const mi=`
vec3 hHip, hChest, hHead, hHandL, hHandR, hFootL, hFootR, hBlade;
float hDraw;
bool gCannon = false;
float gearBit(float b) { return mod(floor(eSpare / b + 0.01), 2.0); }
float faceOf() { return floor(eSpare / 8.0 + 0.01); }
bool robed() { return eExtra > 1.5 && eExtra < 2.5; }
float hemY() { return robed() ? hHip.y - 0.3 : hHip.y - 0.11; }
vec3 kneeOf(float side) { return hHip + vec3(0.09 * side, -0.04, 0.0); }
float sdFrustum(vec3 p, float h, float r1, float r2) {
vec2 q = vec2(length(p.xz), p.y);
vec2 k1 = vec2(r2, h), k2 = vec2(r2 - r1, 2.0 * h);
vec2 ca = vec2(q.x - min(q.x, q.y < 0.0 ? r1 : r2), abs(q.y) - h);
vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
float s = cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0;
return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}
float sdBoot(vec3 p, vec3 foot, vec3 knee, float tall) {
vec3 up = normalize(knee - foot);
float shaft = sdTaper(p, foot + vec3(0.0, -0.02, 0.0), foot + up * tall, 0.066, 0.07);
float toe = max(sdEllipsoid(p - foot - vec3(0.0, -0.018, 0.055), vec3(0.074, 0.052, 0.118)), foot.y - 0.068 - p.y);
float cuff = sdTaper(p, foot + up * (tall - 0.012), foot + up * (tall + 0.03), 0.08, 0.084);
return min(smin(shaft, toe, 0.05), cuff);
}
void basePose() {
float w = ePose.x, act = ePose.y, at = ePose.z, mv = ePose.w;
float s = sin(w), c = cos(w);
hDraw = 0.0;
float idle = sin(uTime * 2.0 + eLook.x * 6.28);
float run = smoothstep(0.8, 1.0, mv);
float apart = s * s;
float bob = mix(abs(c) * 0.05, apart * 0.15 - 0.04, run) * mv + 0.01 * idle * (1.0 - mv);
float lean = mv * mix(0.05, 0.14, run);
hHip = vec3(0.0, 0.47 + bob, 0.0);
hChest = hHip + vec3(0.0, 0.27 - 0.015 * run, lean);
hHead = hChest + vec3(0.0, 0.43 - 0.01 * run, lean * 0.6 - 0.02 * run * apart);
float reach = 0.4 * mv;
float lift = mix(0.1, 0.25, run) * min(1.0, mv * 1.5);
float air = run * mv * apart * 0.11;
float early = 0.6 * run;
hFootL = vec3(-0.12, 0.07 + max(cos(w - early), 0.0) * lift + air, s * reach - 0.05 * run);
hFootR = vec3(0.12, 0.07 + max(-cos(w - early), 0.0) * lift + air, -s * reach - 0.05 * run);
float pump = mix(0.2, 0.32, run) * mv;
float rise = 0.09 * run * mv;
hHandL = hChest + vec3(-0.3 + 0.04 * run, -0.24 + 0.01 * idle + rise * max(-s, 0.0), -s * pump + 0.02);
hHandR = hChest + vec3(0.3 - 0.03 * run, -0.24 + 0.01 * idle + rise * max(s, 0.0), s * pump * 0.7 + 0.02);
hBlade = normalize(vec3(0.25, 0.85 - 0.2 * run, 0.45 - 0.5 * run));
if (act > 0.5 && act < 1.5) {
float wind = smoothstep(0.0, 0.22, at), cut = smoothstep(0.22, 0.5, at), rec = smoothstep(0.62, 1.0, at);
float ang = mix(mix(0.4, 2.2, wind), -1.1, cut);
float lift = wind * (1.0 - cut);
vec3 strike = hChest + vec3(sin(ang) * 0.46, 0.12 + 0.28 * lift, cos(ang) * 0.46);
hBlade = normalize(mix(normalize(vec3(sin(ang), 0.25 + 0.6 * lift, cos(ang))), hBlade, rec));
hHandR = mix(strike, hHandR, rec);
hChest.x += 0.04 * (cut - rec);
hHead.z += 0.04 * cut * (1.0 - rec);
} else if (act > 1.5 && act < 2.5) {
float gather = smoothstep(0.0, 0.38, at) * (1.0 - smoothstep(0.42, 0.52, at));
float push = smoothstep(0.38, 0.5, at) * (1.0 - smoothstep(0.72, 1.0, at));
vec3 gL = hChest + vec3(-0.2, 0.16, 0.1), gR = hChest + vec3(0.2, 0.2, 0.08);
vec3 pL = hChest + vec3(-0.14, 0.1, 0.44), pR = hChest + vec3(0.14, 0.13, 0.44);
hHandL = mix(mix(hHandL, gL, gather), pL, push);
hHandR = mix(mix(hHandR, gR, gather), pR, push);
hChest.z += 0.05 * push - 0.03 * gather;
hHead.z += 0.04 * push - 0.02 * gather;
hBlade = normalize(mix(hBlade, vec3(0.0, 0.5, 0.86), max(gather, push)));
} else if (act > 2.5 && act < 3.5) {
float k = 1.0 - at;
hChest.z -= 0.08 * k; hHead.z -= 0.14 * k;
hHandL.y += 0.1 * k; hHandR.y += 0.1 * k;
} else if (act > 3.5 && act < 4.5) {
hHip = vec3(0.0, 0.4, 0.0);
hChest = hHip + vec3(0.0, 0.24, 0.17);
hHead = hChest + vec3(0.0, 0.4, 0.13);
hFootL = vec3(-0.11, 0.09, 0.46);
hFootR = vec3(0.11, 0.24, -0.5);
hHandL = hChest + vec3(-0.27, -0.08, -0.34);
hHandR = hChest + vec3(0.3, -0.14, -0.3);
hBlade = normalize(vec3(0.2, 0.22, -0.95));
} else if (act > 4.5 && act < 5.5 && gCannon) {
float raise = smoothstep(0.0, 0.14, at) * (1.0 - smoothstep(0.72, 1.0, at));
float kick = smoothstep(0.3, 0.36, at) * (1.0 - smoothstep(0.36, 0.6, at));
hHandR = mix(hHandR, hChest + vec3(0.14, 0.12 + 0.03 * kick, 0.42 - 0.07 * kick), raise);
hHandL = mix(hHandL, hChest + vec3(-0.02, 0.02, 0.3), raise * 0.85);
hChest.z -= 0.025 * kick;
hHead.z -= 0.02 * kick;
hDraw = raise;
} else if (act > 4.5 && act < 5.5) {
float raise = smoothstep(0.0, 0.18, at), rec = smoothstep(0.7, 1.0, at);
float pull = smoothstep(0.1, 0.5, at) * (1.0 - smoothstep(0.52, 0.58, at));
float loose = smoothstep(0.52, 0.6, at) * (1.0 - rec);
hChest.x -= 0.04 * raise * (1.0 - rec);
hHead.x -= 0.03 * raise * (1.0 - rec);
vec3 bowHand = hChest + vec3(-0.06, 0.16, 0.46);
vec3 nock = hChest + vec3(-0.02, 0.17, 0.28);
vec3 cheek = hChest + vec3(0.1, 0.24, -0.04);
vec3 flick = hChest + vec3(0.3, 0.26, -0.12);
hHandL = mix(hHandL, bowHand, raise * (1.0 - rec));
hHandR = mix(hHandR, mix(mix(nock, cheek, pull), flick, loose), raise * (1.0 - rec));
hDraw = pull;
}
}
`;zt({id:"humanoid",boundY:.8,boundR:1.08,steps:60,glsl:`
${mi}
void entPose() { basePose(); }
float entMap(vec3 p, out float mat) {
vec3 hp = p - hHead;
float d = length(hp) - 0.33;
mat = 0.0;
float hair = length(hp - vec3(0.0, 0.035, -0.035)) - 0.365;
hair = max(hair, hp.z * 0.85 - hp.y * 0.55 - 0.17 - 0.025 * sin(hp.x * 24.0));
hair = smin(hair, length(hp - vec3(0.02, 0.33, -0.1)) - 0.09, 0.1);
float accent = 1e3, wood = 1e3, metal = 1e3, glow = 1e3, shield = 1e3;
if (eExtra < 0.5) {
hair = smin(hair, sdCapsule(hp, vec3(0.0, 0.05, -0.3), vec3(0.0, -0.2, -0.42 - 0.05 * ePose.w), 0.07), 0.08);
vec3 neck = hChest + vec3(0.0, 0.15, 0.0);
accent = sdTorusY(p - neck, 0.13, 0.06);
float sway = sin(uTime * 3.0 + eLook.x * 9.0);
vec3 ta = neck + vec3(0.06, 0.0, -0.13);
vec3 tb = ta + vec3(0.05 + 0.05 * sway, -0.14 + 0.1 * ePose.w, -0.26 - 0.14 * ePose.w);
accent = smin(accent, sdTaper(p, ta, tb, 0.055, 0.035), 0.05);
float big = gearBit(2.0);
metal = sdTaper(p, hHandR + hBlade * 0.1, hHandR + hBlade * mix(0.82, 1.16, big), mix(0.042, 0.056, big), 0.014);
vec3 side = normalize(cross(hBlade, vec3(0.0, 0.0, 1.0)) + 1e-3);
wood = min(sdCapsule(p, hHandR - hBlade * mix(0.07, 0.2, big), hHandR + hBlade * 0.08, 0.03),
sdCapsule(p, hHandR + hBlade * 0.1 - side * 0.1, hHandR + hBlade * 0.1 + side * 0.1, 0.028));
if (gearBit(1.0) > 0.5) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
shield = max(length(sq.xy * vec2(1.0, 0.86)) - 0.23, abs(sq.z) - 0.028) - 0.008;
}
} else if (eExtra < 1.5) {
accent = min(sdCylinder(hp - vec3(0.0, 0.2, 0.0), 0.52, 0.045), sdConeUp(hp - vec3(0.0, 0.2, 0.0), 0.27, 0.3) - 0.02);
accent = min(accent, sdRoundBox(p - hChest - vec3(0.0, -0.2, 0.15), vec3(0.14, 0.2, 0.035), 0.03));
} else if (eExtra < 2.5) {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hHip + vec3(0.0, -0.2, -0.16), 0.2, 0.26), 0.1);
vec3 st = hHandR + vec3(0.02, 0.0, 0.05);
wood = sdCapsule(p, st - vec3(0.0, 0.62, 0.0), st + vec3(0.0, 0.85, 0.0), 0.03);
glow = length(p - st - vec3(0.0, 0.95, 0.0)) - 0.09;
} else {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hChest + vec3(0.0, -0.16, -0.22), 0.17, 0.12), 0.08);
if (gearBit(4.0) > 0.5) {
metal = sdTaper(p, hHandR + hBlade * 0.08, hHandR + hBlade * 0.44, 0.032, 0.008);
wood = sdCapsule(p, hHandR - hBlade * 0.05, hHandR + hBlade * 0.07, 0.028);
} else {
vec3 b = p - hHandL;
float bend = 0.55 - 0.08 * hDraw;
float arc = length(vec2(length(b.yz - vec2(0.0, -bend)) - bend, b.x)) - 0.028;
wood = max(arc, -(b.z + 0.3));
vec3 top = hHandL + vec3(0.0, 0.49, -0.3), low = hHandL + vec3(0.0, -0.49, -0.3);
vec3 pullTo = mix((top + low) * 0.5, hHandR, hDraw);
metal = min(sdCapsule(p, top, pullTo, 0.007), sdCapsule(p, pullTo, low, 0.007));
if (hDraw > 0.05) metal = min(metal, sdCapsule(p, hHandR, hHandL + normalize(hHandL - hHandR) * 0.18, 0.011));
}
}
if (hair < d) { d = hair; mat = 1.0; }
float torso = sdTaper(p, hHip + vec3(0.0, 0.1, 0.0), hChest + vec3(0.0, 0.04, 0.0), 0.162, 0.15);
float hemTop = hHip.y + 0.06, hemBot = hemY(), hh = (hemTop - hemBot) * 0.5;
vec3 sp = p - vec3(hHip.x, hemBot + hh, hHip.z);
float wave = 0.011 * sin(atan(sp.x, sp.z) * 5.0 + eLook.x * 6.28 + 2.0 * ePose.x) * smoothstep(hh, -hh, sp.y);
float skirt = sdFrustum(sp, hh, robed() ? 0.24 : 0.19, 0.152) - 0.012 - wave;
float tunic = smin(torso, skirt, 0.04);
tunic = min(tunic, sdTaper(p, hChest + vec3(-0.17, 0.05, 0.0), hHandL, 0.068, 0.055));
tunic = min(tunic, sdTaper(p, hChest + vec3(0.17, 0.05, 0.0), hHandR, 0.068, 0.055));
if (tunic < d) { d = tunic; mat = 2.0; }
float hands = min(length(p - hHandL), length(p - hHandR)) - 0.072;
if (hands < d) { d = hands; mat = 0.0; }
vec3 kneeL = kneeOf(-1.0), kneeR = kneeOf(1.0);
float legs = min(sdTaper(p, kneeL, hFootL + vec3(0.0, 0.06, 0.0), 0.07, 0.056),
sdTaper(p, kneeR, hFootR + vec3(0.0, 0.06, 0.0), 0.07, 0.056));
if (legs < d) { d = legs; mat = 3.0; }
float tall = eExtra > 2.5 ? 0.24 : 0.19;
float boots = min(sdBoot(p, hFootL, kneeL, tall), sdBoot(p, hFootR, kneeR, tall));
if (boots < d) { d = boots; mat = 4.0; }
if (accent < d) { d = accent; mat = 5.0; }
if (metal < d) { d = metal; mat = 6.0; }
if (wood < d) { d = wood; mat = 7.0; }
if (glow < d) { d = glow; mat = 8.0; }
if (shield < d) { d = shield; mat = 9.0; }
return d;
}
vec3 browShape(float face) {
if (face < 0.5) return vec3(0.125, -0.15, 4.0);
if (face < 1.5) return vec3(0.105, 0.42, 1.5);
if (face < 2.5) return vec3(0.12, -0.6, 0.0);
if (face < 3.5) return vec3(0.14, -0.1, 6.0);
if (face < 4.5) return vec3(0.128, -0.55, 1.0);
if (face < 5.5) return vec3(0.16, 0.0, 8.0);
return vec3(0.12, -0.2, 0.0);
}
float browInk(vec3 f) {
if (f.z < 0.05) return 0.0;
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
vec3 b = browShape(faceOf());
return penLine((e.y - (b.x + b.y * e.x * side - b.z * e.x * e.x)) * 0.75) * step(abs(e.x), 0.05);
}
void entFace(vec3 f, inout Surf s) {
float face = faceOf();
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
float u = e.x * side;
vec2 mo = vec2(f.x, f.y + 0.118);
float open = face < 1.5 || (face > 3.5 && face < 5.5) ? 1.0 : 0.0;
float blink = step(0.965, fract(uTime * 0.27 + eLook.x)) * open;
vec2 sz = vec2(0.05, 0.08) * (face > 4.5 && face < 5.5 ? 1.2 : 1.0) * (1.0 + 0.06 * side);
float eye = open * (1.0 - blink) * smoothstep(1.0, 0.85, length(e / sz));
float glint = smoothstep(0.024, 0.014, length(e - vec2(-0.016, 0.03))) + smoothstep(0.011, 0.006, length(e - vec2(0.016, -0.03)));
float ink = blink * penLine(e.y + 0.004 - 5.0 * e.x * e.x) * step(abs(e.x), 0.048);
float mouth = 0.0, fill = 0.0, rim = 0.0, tongue = 0.0;
if (face < 0.5) {
mouth = penLine(mo.y - 0.002 - 8.0 * mo.x * mo.x) * step(abs(mo.x), 0.042);
} else if (face < 1.5) {
mouth = penLine(mo.y + 3.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 2.5) {
float cu = u + 0.032;
ink = max(ink, penLine(abs(e.y) - 0.7 * cu) * step(0.0, cu) * step(cu, 0.075));
vec2 r = vec2(0.046, 0.024);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.y);
} else if (face < 3.5) {
ink = max(ink, penLine(e.y - 0.012 + 10.0 * e.x * e.x) * step(abs(e.x), 0.046));
vec2 dm = (mo - vec2(0.0, 0.012)) / vec2(0.052, 0.05);
fill = step(length(dm), 1.0) * step(mo.y, 0.012);
rim = max(penLine((length(dm) - 1.0) * 0.05) * step(mo.y, 0.012), penLine(mo.y - 0.012) * step(abs(mo.x), 0.052));
tongue = step(length((mo - vec2(0.0, -0.026)) / vec2(0.026, 0.014)), 1.0);
} else if (face < 4.5) {
mouth = penLine(mo.y + 0.004 + 7.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 5.5) {
vec2 r = vec2(0.019, 0.026);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.x);
} else {
ink = max(ink, (penLine(e.y - e.x) + penLine(e.y + e.x)) * step(abs(e.x), 0.034) * step(abs(e.y), 0.034));
mouth = penLine(mo.y) * step(abs(mo.x), 0.03);
}
s.ink = max(ink, max(max(browInk(f), mouth), rim));
vec2 c = vec2(abs(f.x) - 0.205, f.y + 0.095);
float ticks = smoothstep(0.3, 0.1, abs(fract((c.x * 0.9 + c.y * 0.45) * 46.0) - 0.5)) * step(length(c * vec2(1.0, 1.7)), 0.055);
if (ticks > 0.1) { s.albedo = P_ROSE; s.cover = ticks * 0.85; }
if (fill > 0.5) { s.albedo = tongue > 0.5 ? P_ROSE : P_UMBER * 0.6; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; }
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - min(glint, 1.0); s.solid = 1.0; s.ink = 0.0; }
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
s.albedo = P_APRICOT; s.cover = 0.1; s.wrap = 0.35;
vec3 f = p - hHead;
if (f.z > 0.05 && length(f) < 0.36) entFace(f, s);
} else if (m == 1) {
float streak = vnoise(vec2(atan(p.x - hHead.x, p.z - hHead.z) * 5.0, p.y * 3.0));
s.albedo = eColC; s.cover = mix(0.78, 0.95, streak);
s.ink = max(smoothstep(0.12, 0.0, abs(fract(streak * 3.0) - 0.5)) * 0.55, browInk(p - hHead));
} else if (m == 2) {
s.albedo = eColA; s.cover = 0.84;
float belt = abs(p.y - hHip.y - 0.1) - 0.03;
if (belt < 0.0) {
bool buckle = abs(p.x - hHip.x) < 0.04 && p.z > hHip.z;
s.albedo = buckle ? P_MUSTARD : P_UMBER; s.cover = 0.95;
}
s.ink = penLine(belt) * 0.9;
float low = step(p.y, hHip.y + 0.06);
float trim = p.y - hemY() - 0.04;
if (trim < 0.0 && low > 0.5) { s.albedo = eColB; s.cover = 0.9; }
s.ink = max(s.ink, penLine(trim) * low * 0.8);
float fold = penLine(sin(atan(p.x - hHip.x, p.z - hHip.z) * 3.0 + 1.3) * 0.05);
s.ink = max(s.ink, fold * low * smoothstep(hemY() + 0.12, hemY() + 0.05, p.y) * step(0.0, trim) * 0.4);
} else if (m == 3) { s.albedo = P_STONE; s.cover = 0.72; }
else if (m == 4) {
vec3 foot = length(p - hFootL) < length(p - hFootR) ? hFootL : hFootR;
float along = dot(p - foot, normalize(kneeOf(sign(foot.x)) - foot));
float tall = eExtra > 2.5 ? 0.24 : 0.19;
s.albedo = P_UMBER; s.cover = 0.86;
if (along > tall - 0.014) { s.albedo = P_BARK; s.cover = 0.8; }
s.ink = penLine(along - tall + 0.014) * 0.8;
float sole = p.y - (foot.y - 0.05);
if (sole < 0.0) { s.albedo = INK_DARK; s.cover = 0.9; }
s.ink = max(s.ink, penLine(sole) * 0.9);
if (eExtra > 2.5 && along > 0.06 && along < tall - 0.03 && p.z > foot.z && abs(p.x - foot.x) < 0.035) s.ink = max(s.ink, penLine((fract(along * 30.0) - 0.5) * 0.033) * 0.7);
}
else if (m == 5) {
s.albedo = eColB; s.cover = 0.86;
if (eExtra > 0.5 && eExtra < 1.5 && p.y < hChest.y) { s.albedo = P_CREAM; s.cover = 0.14; }
} else if (m == 6) { s.albedo = P_SLATE; s.cover = 0.1; s.ink = 0.0; }
else if (m == 7) { s.albedo = P_BARK; s.cover = 0.8; }
else if (m == 9) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
float r = length(sq.xy * vec2(1.0, 0.86));
s.albedo = r < 0.06 ? P_SLATE : eColB;
s.cover = r < 0.06 ? 0.2 : 0.86;
s.ink = max(penLine(r - 0.2) * 0.9, penLine(r - 0.06) * 0.7);
}
else { s.albedo = P_SKY; s.cover = 0.1; s.glow = 1.0; }
}
`});const mn=`
void paintEyes(inout Surf s, vec3 f, float spread, vec2 size, float seed) {
float blink = step(0.96, fract(uTime * 0.21 + seed));
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 sz = size * (1.0 + 0.07 * side);
vec2 e = vec2(f.x - side * spread, f.y);
float eye = smoothstep(1.0, 0.85, length(e / vec2(sz.x, mix(sz.y, sz.y * 0.12, blink))));
float glint = smoothstep(sz.x * 0.42, sz.x * 0.26, length(e - vec2(-sz.x * 0.33, sz.y * 0.36))) * (1.0 - blink);
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - glint; s.solid = 1.0; s.ink = 0.0; }
}
`;zt({id:"sproutling",boundY:.42,boundR:.82,steps:44,glsl:mn+`
float sHop, sSq, sLunge, sAir;
void entPose() {
float mv = ePose.w, at = ePose.z;
float ht = fract(ePose.x / TAU);
sAir = sin(ht * PI) * mv;
sHop = sAir * 0.24;
sSq = 1.0 - 0.15 * cos(ht * TAU) * mv + 0.03 * sin(uTime * 2.4 + eLook.x * 6.0);
sLunge = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { sLunge = sin(saturate(at) * PI) * 0.34; sSq += 0.2 * sin(saturate(at) * PI); }
if (ePose.y > 2.5) sSq -= 0.25 * (1.0 - at);
}
float entMap(vec3 p, out float mat) {
p.z -= sLunge; p.y -= sHop;
vec3 r = vec3(0.33 * (1.0 + (1.0 - sSq) * 0.55), 0.3 * sSq, 0.33 * (1.0 + (1.0 - sSq) * 0.55));
vec3 b = p - vec3(0.0, r.y + 0.03, 0.0);
float d = sdEllipsoid(b, r);
mat = 0.0;
float feet = min(length(p - vec3(-0.14, 0.05 - sAir * 0.03, 0.06)), length(p - vec3(0.14, 0.05 - sAir * 0.03, 0.06))) - 0.085;
if (feet < d) { d = feet; mat = 2.0; }
vec3 top = vec3(0.0, r.y * 2.0 + 0.02, 0.0);
float stem = sdCapsule(p, top, top + vec3(0.0, 0.15, 0.0), 0.028);
vec3 l = p - top - vec3(0.0, 0.15, 0.0);
l.x = abs(l.x);
l.xy = rot2(0.55 - sAir * 0.5 + 0.08 * sin(uTime * 3.0 + eLook.x * 5.0)) * l.xy;
vec3 lr = vec3(0.17, 0.035, 0.095);
float leaf = sdEllipsoid(l - vec3(0.15, 0.0, 0.0), lr);
leaf = min(leaf, stem);
if (leaf < d) { d = leaf; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
p.z -= sLunge; p.y -= sHop;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.88; return; }
if (mat > 0.5) {
s.albedo = eColB; s.cover = 0.84; s.wrap = 0.4;
s.ink = penLine(p.z) * 0.7;
return;
}
vec3 f = p - vec3(0.0, 0.33 * sSq + 0.03, 0.0);
float belly = smoothstep(0.02, -0.16, f.y) * step(0.0, f.z);
s.albedo = eColA; s.cover = mix(0.82, 0.12, belly); s.wrap = 0.35;
if (f.z > 0.0) {
paintEyes(s, f - vec3(0.0, 0.05, 0.0), 0.115, vec2(0.042, 0.06), eLook.x);
if (s.solid < 0.5) {
float lid = penLine(f.y - 0.115) * step(abs(abs(f.x) - 0.115), 0.06);
float mouth = penLine(f.y + 0.03) * step(abs(f.x), 0.03);
s.ink = max(lid, mouth);
}
}
}
`}),zt({id:"puffcap",boundY:.48,boundR:.85,steps:44,glsl:mn+`
float pTilt, pLean, pBob;
vec3 puffLocal(vec3 p) {
p.y -= pBob;
p.xy = rot2(pTilt) * p.xy;
p.zy = rot2(pLean) * p.zy;
return p;
}
void entPose() {
float mv = ePose.w;
pTilt = sin(ePose.x) * 0.13 * mv;
pBob = abs(cos(ePose.x)) * 0.04 * mv + 0.012 * sin(uTime * 2.0 + eLook.x * 6.0);
pLean = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) pLean = sin(saturate(ePose.z) * PI) * 0.75;
if (ePose.y > 2.5) pLean = -0.35 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
float up = cos(ePose.x) * ePose.w;
float feet = min(length(p - vec3(-0.12, 0.06 + max(up, 0.0) * 0.09, 0.04 + s * 0.12)),
length(p - vec3(0.12, 0.06 + max(-up, 0.0) * 0.09, 0.04 - s * 0.12))) - 0.085;
vec3 q = puffLocal(p);
float body = sdTaper(q, vec3(0.0, 0.14, 0.0), vec3(0.0, 0.42, 0.0), 0.2, 0.165);
vec3 c = q - vec3(0.0, 0.5, 0.0);
float cap = max(length(c * vec3(1.0, 1.4, 1.0)) - 0.46, -c.y - 0.03) * 0.68;
cap = smin(cap, sdTorusY(c, 0.43, 0.05), 0.05);
float arms = min(sdCapsule(q, vec3(-0.19, 0.33, 0.02), vec3(-0.3, 0.24 + 0.05 * s, 0.08), 0.04),
sdCapsule(q, vec3(0.19, 0.33, 0.02), vec3(0.3, 0.24 - 0.05 * s, 0.08), 0.04));
float d = min(body, arms);
mat = 0.0;
if (cap < d) { d = cap; mat = 1.0; }
if (feet < d) { d = feet; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 1.5) { s.albedo = P_TAN; s.cover = 0.7; return; }
vec3 q = puffLocal(p);
if (mat > 0.5) {
vec3 c = q - vec3(0.0, 0.5, 0.0);
float under = step(c.y, 0.005);
float rim = step(c.y, 0.07) * step(0.36, length(c.xz)) * (1.0 - under);
vec2 v = voronoi(c.xz * 4.2 + eLook.x * 20.0);
float spot = smoothstep(0.24, 0.18, v.x) * (1.0 - under) * (1.0 - rim);
s.albedo = mix(eColA, eColB, rim);
s.cover = mix(0.86, 0.0, spot);
s.ink = penLine((v.x - 0.21) / 4.2) * (1.0 - under) * (1.0 - rim) * 0.6;
if (under > 0.5) {
s.albedo = P_TAN; s.cover = 0.4;
s.ink = smoothstep(0.2, 0.0, abs(fract(atan(c.z, c.x) * 3.5) - 0.5)) * 0.5;
}
return;
}
s.albedo = eColC; s.cover = 0.22; s.wrap = 0.3;
vec3 f = q - vec3(0.0, 0.31, 0.0);
if (f.z > 0.0) {
paintEyes(s, f, 0.085, vec2(0.034, 0.05), eLook.x);
if (s.solid < 0.5) {
float brow = penLine(f.y - 0.075 - 0.3 * (abs(f.x) - 0.085)) * step(abs(abs(f.x) - 0.085), 0.055);
float mouth = penLine(f.y + 0.085 + f.x * f.x * 3.0) * step(abs(f.x), 0.04);
s.ink = max(brow, mouth);
}
}
}
`}),zt({id:"bristlehog",boundY:.4,boundR:.95,steps:48,glsl:`
float bBob, bCharge, bNod;
void entPose() {
float mv = ePose.w;
bBob = abs(cos(ePose.x)) * 0.06 * mv + 0.01 * sin(uTime * 2.2 + eLook.x * 6.0);
bCharge = 0.0; bNod = 0.06 * sin(uTime * 1.3 + eLook.x * 9.0) * (1.0 - mv) + 0.09 * sin(ePose.x * 2.0) * mv;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); bCharge = k * 0.3; bNod = -k * 0.25; }
if (ePose.y > 2.5) bCharge = -0.1 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
vec3 lp = p; lp.z -= bCharge * 0.4;
float sx = sign(lp.x), sz = sign(lp.z);
float ph = s * sx * sz;
vec3 hipJ = vec3(0.15 * sx, 0.26 + bBob, 0.2 * sz);
float lifted = max(cos(ePose.x) * sx * sz, 0.0) * ePose.w;
vec3 foot = vec3(0.16 * sx, 0.05 + lifted * 0.13, 0.21 * sz + ph * 0.2);
float legs = sdTaper(lp, hipJ, foot, 0.07, 0.055);
p.z -= bCharge; p.y -= bBob;
vec3 br = vec3(0.25, 0.225, 0.37);
float body = sdEllipsoid(p - vec3(0.0, 0.38, -0.03), br);
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
float head = length(h) - 0.2;
head = smin(head, sdTaper(h, vec3(0.0, -0.03, 0.1), vec3(0.0, -0.06, 0.3), 0.12, 0.085), 0.08);
float ears = length(vec3(abs(h.x) - 0.14, h.y - 0.17, h.z + 0.02)) - 0.06;
float d = smin(body, head, 0.08);
d = min(d, ears);
mat = 0.0;
if (legs < d) { d = legs; mat = 0.0; }
float tusk = sdTaper(vec3(abs(h.x), h.y, h.z), vec3(0.09, -0.1, 0.22), vec3(0.14, 0.0, 0.3), 0.03, 0.01);
if (tusk < d) { d = tusk; mat = 2.0; }
vec3 q = p - vec3(0.0, 0.57, -0.03);
if (abs(q.z) < 0.34) {
float qz = mod(q.z + 0.055, 0.11) - 0.055;
float lift = 0.03 * (1.0 - abs(q.z) / 0.34) - q.z * q.z * 0.5;
vec3 sp = vec3(q.x, q.y - lift + 0.03, qz);
sp.zy = rot2(-0.5) * sp.zy;
float spike = sdConeUp(sp, 0.05, 0.17) * 0.8;
if (spike < d) { d = spike; mat = 1.0; }
}
float tail = sdCapsule(p, vec3(0.0, 0.42, -0.38), vec3(0.0, 0.52 + 0.03 * sin(uTime * 6.0), -0.47), 0.025);
if (tail < d) { d = tail; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.9; return; }
p.z -= bCharge; p.y -= bBob;
float belly = smoothstep(0.34, 0.2, p.y);
float stripe = smoothstep(0.1, 0.04, abs(p.x)) * smoothstep(0.4, 0.5, p.y);
s.albedo = eColA;
s.cover = mix(mix(0.82, 0.98, stripe), 0.12, belly);
s.ink = step(0.72, vnoise(p.xz * 26.0 + p.y * 17.0)) * (1.0 - belly) * 0.5;
s.wrap = 0.25;
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
if (h.z > 0.02) {
float snout = smoothstep(0.1, 0.085, length(vec2(h.x, h.y + 0.06))) * step(0.26, h.z);
if (snout > 0.5) { s.albedo = eColC; s.cover = 0.6; s.ink = 0.0; }
float nostril = smoothstep(0.02, 0.012, length(vec2(abs(h.x) - 0.035, h.y + 0.055))) * step(0.3, h.z);
vec2 e = vec2(abs(h.x) - 0.105, h.y - 0.055);
float eye = smoothstep(0.034, 0.026, length(e));
float glint = smoothstep(0.014, 0.008, length(vec2(h.x - sign(h.x) * 0.105 + 0.01, e.y - 0.012)));
if (max(eye, nostril) > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0 - glint * eye; s.solid = 1.0; s.ink = 0.0; }
else s.ink = max(s.ink, penLine(e.y - 0.045 + e.x * 0.5) * step(abs(e.x), 0.055));
}
}
`}),zt({id:"wisp",boundY:.85,boundR:.75,steps:40,glsl:mn+`
vec3 wCore; float wFlap, wPuff;
void entPose() {
float t = uTime * 2.0 + eLook.x * 6.28;
wCore = vec3(0.04 * sin(t * 0.7), 0.88 + 0.1 * sin(t), 0.0);
wFlap = sin(t * 2.4) * 0.35;
wPuff = 1.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); wCore.z += k * 0.3; wPuff += k * 0.3; }
if (ePose.y > 2.5) wPuff -= 0.25 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 c = p - wCore;
float d = length(c) - 0.22 * wPuff;
float t = uTime * 3.0 + eLook.x * 6.28;
vec3 a = vec3(0.0);
for (int i = 1; i <= 4; i++) {
float fi = float(i);
vec3 b = vec3(0.07 * sin(t - fi * 0.9), -0.15 * fi, -0.06 * fi - 0.08 * ePose.w * fi);
d = smin(d, length(c - b) - (0.17 - 0.036 * fi) * wPuff, 0.12);
}
mat = 0.0;
vec3 f = c; f.x = abs(f.x);
f.xy = rot2(-0.3 + wFlap) * (f.xy - vec2(0.18, 0.0));
vec3 fr = vec3(0.17, 0.035, 0.085);
float fin = sdEllipsoid(f - vec3(0.14, 0.0, 0.0), fr);
if (fin < d) { d = fin; mat = 1.0; }
float halo = sdTorusY(c - vec3(0.0, 0.34 + 0.02 * sin(t), 0.0), 0.15, 0.018);
if (halo < d) { d = halo; mat = 2.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 c = p - wCore;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.9; return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.72; s.wrap = 0.6; s.ink = penLine(c.z) * 0.5; return; }
float fall = smoothstep(-0.6, 0.15, c.y);
s.albedo = mix(eColB, eColA, fall);
s.cover = mix(0.7, 0.06, fall);
s.glow = fall * 0.6;
s.wrap = 0.8;
if (c.z > 0.0 && length(c) < 0.3) paintEyes(s, c - vec3(0.0, 0.02, 0.0), 0.085, vec2(0.032, 0.055), eLook.x);
}
`}),zt({id:"cragling",boundY:.65,boundR:1.05,steps:52,glsl:`
const vec3 CRAG_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, -0.9, 0.31));
float lump(vec3 c, float r, float seed) {
float d = length(c) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, CRAG_N[i]) - r * (0.66 + 0.22 * fract(seed * (5.0 + float(i) * 2.7))));
return d - 0.03;
}
vec3 cFistL, cFistR; float cBob, cStomp;
void entPose() {
float s = sin(ePose.x) * ePose.w;
cBob = abs(cos(ePose.x)) * 0.05 * ePose.w + 0.012 * sin(uTime * 1.6 + eLook.x * 6.0);
cStomp = s;
cFistL = vec3(-0.5, 0.4 + cBob, 0.08 - s * 0.2);
cFistR = vec3(0.5, 0.4 + cBob, 0.08 + s * 0.2);
if (ePose.y > 0.5 && ePose.y < 1.5) {
float up = smoothstep(0.0, 0.4, ePose.z), down = smoothstep(0.4, 0.58, ePose.z), rec = smoothstep(0.7, 1.0, ePose.z);
vec3 hi = vec3(0.3, 1.25, 0.1), lo = vec3(0.26, 0.2, 0.62);
vec3 tgt = mix(mix(cFistR, hi, up), lo, down);
tgt = mix(tgt, cFistR, rec);
cFistR = tgt; cFistL = tgt * vec3(-1.0, 1.0, 1.0);
}
if (ePose.y > 2.5) cBob -= 0.06 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
mat = 0.0;
float d = lump(p - vec3(0.0, 0.55 + cBob, 0.0), 0.44, eLook.x);
d = min(d, lump(p - vec3(0.0, 1.02 + cBob, 0.06), 0.25, eLook.x + 0.31));
vec3 fl = p - cFistL; fl.xz = fl.zx;
d = min(d, lump(fl, 0.21, eLook.x + 0.53));
d = min(d, lump(p - cFistR, 0.21, eLook.x + 0.71));
vec3 lg = vec3(abs(p.x) - 0.17, p.y - 0.12 - max(cStomp * sign(p.x), 0.0) * 0.08, p.z - cStomp * sign(p.x) * 0.1);
d = min(d, sdRoundBox(lg, vec3(0.11, 0.12, 0.13), 0.04));
return d * 0.92;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec2 pv = pavers(p.xy * 3.4 + p.z * 2.3 + eLook.x * 20.0);
s.albedo = eColA;
s.cover = mix(0.5, 0.82, pv.y);
s.ink = penLine(0.5 * pv.x / 3.4) * 0.8;
float fist = step(min(length(p - cFistL), length(p - cFistR)), 0.3);
if (fist > 0.5) { s.albedo = eColB; s.cover = mix(0.7, 0.92, pv.y); }
float moss = smoothstep(0.75, 0.85, p.y - cBob) * step(p.y - cBob, 0.92) * step(0.45, vnoise(p.xz * 9.0));
if (moss > 0.5 && fist < 0.5) { s.albedo = P_SAGE; s.cover = 0.8; s.ink *= 0.4; }
vec3 f = p - vec3(0.0, 1.03 + cBob, 0.06);
if (f.z > 0.1) {
vec2 e = vec2(abs(f.x) - 0.09, f.y - 0.02);
float socket = smoothstep(0.055, 0.045, length(e * vec2(1.0, 1.4)));
float pupil = smoothstep(0.024, 0.016, length(e));
if (socket > 0.5) { s.albedo = eColB; s.cover = 0.9; s.ink = 0.0; }
if (pupil > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
}
}
`}),zt({id:"shellsnap",boundY:.25,boundR:.85,steps:48,glsl:`
float cSway, cSnap, cBob;
void entPose() {
cSway = sin(ePose.x * 2.0) * 0.03 * ePose.w;
cBob = 0.012 * sin(uTime * 2.6 + eLook.x * 6.0) + abs(sin(ePose.x * 2.0)) * 0.02 * ePose.w;
cSnap = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) cSnap = sin(saturate(ePose.z) * PI);
if (ePose.y > 2.5) cBob -= 0.05 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(cSway, cBob, 0.0);
vec3 sr = vec3(0.37, 0.17, 0.29);
float shell = sdEllipsoid(q - vec3(0.0, 0.24, 0.0), sr);
shell = max(shell, 0.17 - q.y) ;
float under = sdEllipsoid(q - vec3(0.0, 0.2, 0.0), vec3(0.33, 0.1, 0.25));
float d = min(shell, under);
mat = shell < under ? 0.0 : 2.0;
vec3 a = vec3(abs(q.x), q.y, q.z);
float sgn = sign(q.x);
float legs = 1e3;
for (int i = 0; i < 3; i++) {
float z = -0.16 + 0.14 * float(i);
float ph = sin(ePose.x * 2.0 + float(i) * 2.1 + sgn * 1.2) * ePose.w;
vec3 knee = vec3(0.44, 0.24 + max(ph, 0.0) * 0.06, z * 1.3);
vec3 tip = vec3(0.56, 0.0 + max(ph, 0.0) * 0.07 - cBob, z * 1.6 + ph * 0.05);
legs = min(legs, min(sdCapsule(a, vec3(0.28, 0.2, z), knee, 0.035), sdTaper(a, knee, tip, 0.032, 0.015)));
}
if (legs < d) { d = legs; mat = 2.0; }
vec3 cl = vec3(0.38 - 0.1 * cSnap, 0.24 + 0.14 * cSnap, 0.3 + 0.22 * cSnap);
float arm = sdCapsule(a, vec3(0.26, 0.2, 0.18), cl, 0.045);
vec3 cq = a - cl;
float claw = length(cq * vec3(1.0, 1.15, 0.85)) - 0.13;
claw = max(claw, -sdBox(cq - vec3(0.0, 0.0, 0.12), vec3(0.2, 0.02 + 0.03 * (1.0 - cSnap), 0.1)));
claw = min(claw, arm);
if (claw < d) { d = claw; mat = 1.0; }
float stalk = sdCapsule(a, vec3(0.09, 0.3, 0.22), vec3(0.1, 0.46, 0.26), 0.022);
float eye = length(a - vec3(0.1, 0.48, 0.26)) - 0.055;
if (stalk < d) { d = stalk; mat = 2.0; }
if (eye < d) { d = eye; mat = 3.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(cSway, cBob, 0.0);
if (mat > 2.5) {
s.albedo = P_CREAM; s.cover = 0.06;
vec3 e = vec3(abs(q.x), q.y, q.z) - vec3(0.1, 0.48, 0.26);
if (length(e.xy - vec2(0.0, 0.005)) < 0.03 && e.z > 0.0) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
return;
}
if (mat > 1.5) { s.albedo = eColC; s.cover = mix(0.7, 0.15, step(q.y, 0.2) * step(length(q.xz), 0.3)); return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.88; return; }
float r = length(q.xz / vec2(0.37, 0.29));
vec2 v = voronoi(q.xz * 9.0 + eLook.x * 20.0);
float freckle = smoothstep(0.16, 0.1, v.x) * step(0.5, v.y);
s.albedo = eColA;
s.cover = mix(mix(0.78, 0.92, smoothstep(0.5, 1.0, r)), 0.0, freckle);
s.ink = penLine((abs(fract(r * 2.5) - 0.5)) / 2.5 * 0.3) * 0.6;
}
`}),zt({id:"drop",boundY:.32,boundR:.42,steps:36,glsl:`
float dBob; mat2 dSpin;
void entPose() {
dBob = 0.2 + 0.05 * sin(uTime * 2.6 + eLook.x * 6.28) + ePose.w;
dSpin = rot2(uTime * 1.8 + eLook.x * 6.28);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
mat = 0.0;
if (eExtra < 0.5) {
float c1 = max(length(q.xy) - 0.14, abs(q.z) - 0.025);
float c2 = max(length(q.xy - vec2(0.12, -0.06)) - 0.11, abs(q.z + 0.07) - 0.022);
return min(c1, c2) - 0.008;
}
if (eExtra < 1.5) {
float sack = length(q * vec3(1.0, 1.15, 1.0) + vec3(0.0, 0.02, 0.0)) - 0.15;
float neck = sdCapsule(q, vec3(0.0, 0.1, 0.0), vec3(0.0, 0.19, 0.0), 0.05);
float tie = sdTorusY(q - vec3(0.0, 0.13, 0.0), 0.055, 0.016);
float d = smin(sack, neck, 0.05);
if (tie < d) { d = tie; mat = 1.0; }
return d;
}
if (eExtra < 2.5) {
float flask = length(q + vec3(0.0, 0.03, 0.0)) - 0.13;
float neck = sdCylinder(q - vec3(0.0, 0.06, 0.0), 0.045, 0.1);
float cork = sdCylinder(q - vec3(0.0, 0.16, 0.0), 0.05, 0.04);
float d = smin(flask, neck, 0.03);
if (cork < d) { d = cork; mat = 1.0; }
return d;
}
if (eExtra > 3.5) {
if (eExtra < 4.5) {
float blade = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.034, 0.19, 0.011)) - 0.006;
blade = max(blade, q.y - 0.27 + abs(q.x) * 1.4);
float guard = sdBox(q - vec3(0.0, -0.12, 0.0), vec3(0.1, 0.018, 0.025));
float grip = sdCapsule(q, vec3(0.0, -0.14, 0.0), vec3(0.0, -0.24, 0.0), 0.022);
float pommel = length(q - vec3(0.0, -0.26, 0.0)) - 0.032;
float hilt = min(min(guard, grip), pommel);
if (hilt < blade) mat = 1.0;
return min(blade, hilt);
}
if (eExtra < 5.5) {
float shaft = sdCapsule(q, vec3(-0.06, -0.26, 0.0), vec3(0.05, 0.22, 0.0), 0.024);
float head = length(q - vec3(0.06, 0.26, 0.0)) - 0.06;
if (head < shaft) mat = 1.0;
return min(shaft, head);
}
if (eExtra < 6.5) {
float body = sdRoundBox(q - vec3(0.0, -0.01, 0.0), vec3(0.11, 0.15, 0.04), 0.03);
float arms = min(sdCapsule(q, vec3(-0.1, 0.1, 0.0), vec3(-0.19, -0.03, 0.0), 0.04), sdCapsule(q, vec3(0.1, 0.1, 0.0), vec3(0.19, -0.03, 0.0), 0.04));
float collar = sdTorusY(q - vec3(0.0, 0.14, 0.0), 0.05, 0.018);
if (collar < min(body, arms)) mat = 1.0;
return min(min(body, arms), collar);
}
if (eExtra < 7.5) {
float band = length(vec2(length(q.xy) - 0.1, q.z)) - 0.022;
float stone = length(q - vec3(0.0, 0.12, 0.0)) - 0.045;
if (stone < band) mat = 1.0;
return min(band, stone);
}
float disc = max(length(q.xy) - 0.17, abs(q.z) - 0.025) - 0.01;
float boss = length(q - vec3(0.0, 0.0, 0.03)) - 0.045;
if (boss < disc) mat = 1.0;
return min(disc, boss);
}
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
return max(hx - 0.12 + abs(q.y) * 0.7, abs(q.y) - 0.17) * 0.8;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
if (eExtra < 0.5) {
s.albedo = P_SUN; s.cover = 0.85;
s.ink = penLine(length(q.xy) - 0.095) * 0.6;
} else if (eExtra < 1.5) {
s.albedo = mat > 0.5 ? P_BRICK : P_TAN; s.cover = mat > 0.5 ? 0.9 : 0.7;
} else if (eExtra < 2.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : mix(0.06, 0.88, step(q.y, 0.0));
s.ink = mat > 0.5 ? 0.0 : penLine(q.y) * 0.7;
} else if (eExtra > 3.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : 0.7;
if (eExtra < 4.5 && mat < 0.5) { s.albedo = mix(P_SLATE, eColA, 0.6); s.cover = 0.35; }
if (eExtra > 6.5 && eExtra < 7.5 && mat > 0.5) { s.albedo = eColA; s.cover = 0.9; s.glow = 0.3; }
} else {
s.albedo = eColA; s.cover = mix(0.85, 0.15, step(0.0, q.x * 0.6 + q.y));
s.glow = 0.25;
}
}
`}),zt({id:"arrow",boundY:0,boundR:.4,steps:40,glsl:`
mat2 aTilt;
void entPose() { aTilt = rot2(-ePose.x); }
float entMap(vec3 p, out float mat) {
vec3 q = p;
q.yz = aTilt * q.yz;
float shaft = sdCapsule(q, vec3(0.0, 0.0, -0.3), vec3(0.0, 0.0, 0.2), 0.017);
vec3 h = q - vec3(0.0, 0.0, 0.18);
float head = max(length(h.xy) - 0.052 * (1.0 - h.z / 0.15), max(-h.z, h.z - 0.15)) * 0.8;
vec3 f = q - vec3(0.0, 0.0, -0.24);
float sweep = 0.5 * clamp(f.z + 0.07, 0.0, 0.14);
float fl = min(sdBox(f, vec3(0.05 - sweep, 0.004, 0.07)), sdBox(f, vec3(0.004, 0.05 - sweep, 0.07)));
mat = 0.0;
float d = shaft;
if (head < d) { d = head; mat = 1.0; }
if (fl < d) { d = fl; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.75; }
else if (mat < 1.5) { s.albedo = P_SLATE; s.cover = 0.25; }
else { s.albedo = eColA; s.cover = 0.9; }
}
`});const as={dims:[90,97,91],cube:384,file:"assets/static/cyborg-head"};let $t=null;const K0=a=>new Promise((e,t)=>{const o=new Image;o.onload=()=>e(o),o.onerror=()=>t(new Error(`無法載入${a}`)),o.src=a});async function V0(a){const[t,o]=await Promise.all([fetch(`./${as.file}.bin`).then(d=>{if(!d.ok)throw new Error(`head ${d.status}`);return d.arrayBuffer()}),K0(`./${as.file}.jpg`)]),[s,n,r]=as.dims;if(t.byteLength!==s*n*r)throw new Error("頭部體積大小錯誤");a.bindTexture(a.TEXTURE_3D,$t.sdf),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage3D(a.TEXTURE_3D,0,a.R8,s,n,r,0,a.RED,a.UNSIGNED_BYTE,new Uint8Array(t)),a.pixelStorei(a.UNPACK_ALIGNMENT,4);const i=as.cube,l=document.createElement("canvas");l.width=i*6,l.height=i;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),a.bindTexture(a.TEXTURE_CUBE_MAP,$t.col);for(let d=0;d<6;d++){const p=new Uint8Array(c.getImageData(d*i,0,i,i).data.buffer);a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+d,0,a.RGBA,i,i,0,a.RGBA,a.UNSIGNED_BYTE,p)}a.generateMipmap(a.TEXTURE_CUBE_MAP),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),$t.ready=1}function Y0(a){if($t)return;const e=a.createTexture();a.bindTexture(a.TEXTURE_3D,e),a.texParameteri(a.TEXTURE_3D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_3D,a.TEXTURE_MAG_FILTER,a.LINEAR);for(const o of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T,a.TEXTURE_WRAP_R])a.texParameteri(a.TEXTURE_3D,o,a.CLAMP_TO_EDGE);a.texImage3D(a.TEXTURE_3D,0,a.R8,1,1,1,0,a.RED,a.UNSIGNED_BYTE,new Uint8Array([255]));const t=a.createTexture();a.bindTexture(a.TEXTURE_CUBE_MAP,t);for(let o=0;o<6;o++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+o,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array([70,56,50,255]));a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAG_FILTER,a.LINEAR),$t={sdf:e,col:t,ready:0},V0(a).catch(o=>console.warn("生化人頭部不可用：",o))}function X0(a,e){$t&&(a.tex("uHeadSdf",$t.sdf,e.TEXTURE_3D).tex("uHeadCol",$t.col,e.TEXTURE_CUBE_MAP),a.set("uHeadReady",$t.ready))}zt({id:"cyborg",boundY:.82,boundR:1.12,steps:84,again:0,init:Y0,bind:X0,glsl:`
${mi}
uniform highp sampler3D uHeadSdf;
uniform samplerCube uHeadCol;
uniform float uHeadReady;
const vec3 HEAD_LO = vec3(-0.41336, -0.44391, -0.42063);
const vec3 HEAD_HI = vec3(0.42364, 0.45819, 0.42567);
const vec3 HEAD_LENS = vec3(0.1157, -0.0279, 0.289);
const vec3 HEAD_EYE = vec3(0.0, 0.02, -0.02);
const float HEAD_RANGE = 0.06;
const float HEAD_K = 0.88;
const vec3 CY_GLOW = vec3(0.36, 0.92, 1.0);
const vec3 CY_PLATE = vec3(0.9, 0.91, 0.94);
const vec3 CY_SUIT = vec3(0.19, 0.2, 0.26);
const vec3 CY_METAL = vec3(0.34, 0.36, 0.44);
vec3 cShL, cShR, cElL, cElR, cHipL, cHipR, cKnL, cKnR, cAim, cMuzzle, cHeadAt, cBadge;
float cGlow;
vec3 joint(vec3 a, vec3 b, float la, float lb, vec3 pole) {
vec3 ab = b - a;
float len = max(length(ab), 1e-3);
vec3 dir = ab / len;
float d = min(len, la + lb - 1e-3);
float x = (la * la - lb * lb + d * d) / (2.0 * d);
float h = sqrt(max(la * la - x * x, 0.0));
return a + dir * x + normalize(pole - dir * dot(pole, dir) + 1e-4) * h;
}
void entPose() {
gCannon = true;
basePose();
cShL = hChest + vec3(-0.25, 0.06, -0.01);
cShR = hChest + vec3(0.25, 0.06, -0.01);
cElL = joint(cShL, hHandL, 0.17, 0.18, vec3(-0.35, -0.2, -1.0));
cElR = joint(cShR, hHandR, 0.17, 0.18, vec3(0.35, -0.2, -1.0));
cHipL = hHip + vec3(-0.1, -0.03, 0.0);
cHipR = hHip + vec3(0.1, -0.03, 0.0);
cKnL = joint(cHipL, hFootL + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cKnR = joint(cHipR, hFootR + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cAim = normalize(hHandR - cElR);
cMuzzle = hHandR + cAim * 0.14;
cHeadAt = hHead + vec3(0.0, 0.03, 0.0);
cBadge = hChest + vec3(0.0, 0.0, 0.152);
cGlow = 0.6 + 0.4 * hDraw;
}
float headMap(vec3 p) {
vec3 q = (p - cHeadAt) / HEAD_K;
if (uHeadReady < 0.5) return (length(q - vec3(0.0, 0.0, 0.03)) - 0.31) * HEAD_K;
float box = sdBox(q - (HEAD_LO + HEAD_HI) * 0.5, (HEAD_HI - HEAD_LO) * 0.5);
if (box > 0.0) return (box + 0.036) * HEAD_K;
float s = texture(uHeadSdf, (q - HEAD_LO) / (HEAD_HI - HEAD_LO)).r;
return (s - 0.5) * 2.0 * HEAD_RANGE * HEAD_K;
}
float entMap(vec3 p, out float mat) {
float d = headMap(p);
mat = 0.0;
float suit = sdCapsule(p, hChest + vec3(0.0, 0.06, -0.01), cHeadAt + vec3(0.0, -0.22, -0.05), 0.072);
suit = min(suit, sdTaper(p, hHip + vec3(0.0, 0.06, 0.0), hChest + vec3(0.0, -0.1, 0.0), 0.125, 0.15));
suit = min(suit, min(sdCapsule(p, cShL, cElL, 0.05), sdCapsule(p, cShR, cElR, 0.05)));
suit = min(suit, min(length(p - cElL) - 0.058, length(p - cElR) - 0.058));
suit = min(suit, min(sdCapsule(p, cHipL, cKnL, 0.058), sdCapsule(p, cHipR, cKnR, 0.058)));
if (suit < d) { d = suit; mat = 2.0; }
float plate = sdEllipsoid(p - hChest - vec3(0.0, -0.005, 0.005), vec3(0.235, 0.18, 0.158));
plate = min(plate, sdEllipsoid(p - hHip - vec3(0.0, 0.02, 0.0), vec3(0.168, 0.092, 0.132)));
vec3 pl = p - cShL - vec3(-0.035, 0.035, 0.0), pr = p - cShR - vec3(0.035, 0.035, 0.0);
plate = min(plate, max(min(sdEllipsoid(pl, vec3(0.125, 0.092, 0.125)), sdEllipsoid(pr, vec3(0.125, 0.092, 0.125))), hChest.y - 0.05 - p.y));
vec3 fl = normalize(hHandL - cElL);
plate = min(plate, sdTaper(p, cElL + fl * 0.03, hHandL - fl * 0.02, 0.06, 0.068));
plate = min(plate, min(sdTaper(p, cHipL + vec3(0.0, -0.03, 0.012), cKnL, 0.076, 0.064), sdTaper(p, cHipR + vec3(0.0, -0.03, 0.012), cKnR, 0.076, 0.064)));
plate = min(plate, min(sdTaper(p, cKnL, hFootL + vec3(0.0, 0.1, 0.0), 0.064, 0.058), sdTaper(p, cKnR, hFootR + vec3(0.0, 0.1, 0.0), 0.064, 0.058)));
if (plate < d) { d = plate; mat = 1.0; }
vec3 e = p - cBadge;
float badge = max(length(e.xy) - 0.098, abs(e.z) - 0.026) - 0.008;
if (badge < d) { d = badge; mat = 3.0; }
float metal = sdTaper(p, cElR - cAim * 0.02, cMuzzle, 0.082, 0.075);
metal = max(metal, -sdCapsule(p, cMuzzle - cAim * 0.06, cMuzzle + cAim * 0.06, 0.042));
metal = min(metal, length(p - hHandL) - 0.066);
metal = min(metal, min(sdBoot(p, hFootL, cKnL, 0.17), sdBoot(p, hFootR, cKnR, 0.17)));
metal = min(metal, sdTorusY(p - hHip - vec3(0.0, 0.08, 0.0), 0.15, 0.026));
vec3 bp = p - hChest - vec3(0.0, -0.02, -0.17);
metal = min(metal, sdRoundBox(bp, vec3(0.13, 0.15, 0.06), 0.035));
vec2 nz = vec2(abs(bp.x) - 0.075, bp.z);
metal = min(metal, max(length(nz) - 0.038, abs(bp.y + 0.19) - 0.05));
if (metal < d) { d = metal; mat = 5.0; }
float accent = sdTorusY(p - hChest - vec3(0.0, 0.135, -0.005), 0.112, 0.038);
accent = min(accent, min(length(p - cKnL - vec3(0.0, 0.01, 0.05)) - 0.046, length(p - cKnR - vec3(0.0, 0.01, 0.05)) - 0.046));
if (accent < d) { d = accent; mat = 6.0; }
float glow = length(p - cMuzzle + cAim * 0.03) - 0.036;
glow = min(glow, length(p - hHip - vec3(0.0, 0.08, 0.162)) - 0.03);
float burn = 0.05 + 0.16 * eMove + 0.05 * sin(uTime * 37.0 + eLook.x * 11.0);
vec3 fq = vec3(nz.x, bp.y + 0.24, nz.y);
glow = min(glow, sdTaper(fq, vec3(0.0), vec3(0.0, -burn, 0.0), 0.03, 0.006));
if (glow < d) { d = glow; mat = 4.0; }
float lens = length(p - cHeadAt - HEAD_LENS * HEAD_K) - 0.042 * HEAD_K;
if (lens < d) { d = lens; mat = 7.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
vec3 dq = (p - cHeadAt) / HEAD_K - HEAD_EYE;
vec3 d = normalize(dq);
vec3 c = uHeadReady > 0.5 ? texture(uHeadCol, d).rgb : P_TAN;
vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
vec3 t2 = cross(d, t1);
float e = gPen * 0.55 / (HEAD_K * max(length(dq), 0.05));
vec3 gx = texture(uHeadCol, normalize(d + t1 * e)).rgb - texture(uHeadCol, normalize(d - t1 * e)).rgb;
vec3 gy = texture(uHeadCol, normalize(d + t2 * e)).rgb - texture(uHeadCol, normalize(d - t2 * e)).rgb;
float lum = dot(c, vec3(0.3, 0.55, 0.15));
s.albedo = c;
s.cover = mix(0.96, 0.8, smoothstep(0.3, 0.75, lum));
s.solid = 0.62; s.wrap = 0.3; s.occ = 0.4;
s.ink = uHeadReady > 0.5 ? smoothstep(0.42, 0.7, length(gx) + length(gy)) * 0.65 : 0.0;
float lens = smoothstep(0.12, 0.3, min(c.g, c.b) - c.r) * step(0.5, c.b);
if (lens > 0.5) { s.albedo = mix(CY_GLOW, vec3(1.0), 0.3 + 0.3 * cGlow); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0; s.ink *= 0.4; }
} else if (m == 1) {
s.albedo = CY_PLATE; s.cover = 0.2; s.wrap = 0.25;
vec3 c = p - hChest;
bool torso = abs(c.y) < 0.19 && length(c.xz) < 0.26;
if (torso) {
float seam = abs(c.y + 0.115) - 0.006;
if (seam < 0.0 && c.z > 0.04) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = max(penLine(c.y - 0.07) * step(abs(c.x), 0.2) * 0.6, penLine(abs(c.x) - 0.13) * step(0.03, c.z) * step(c.y, 0.07) * 0.5);
}
if (p.y > hChest.y + 0.02 && abs(c.x) > 0.17) {
s.albedo = eColA; s.cover = 0.85;
s.ink = penLine(p.y - hChest.y - 0.1) * 0.7;
}
if (p.y < hHip.y - 0.04) {
vec3 kn = length(p - cKnL) < length(p - cKnR) ? cKnL : cKnR;
float stripe = abs(p.x - kn.x) - 0.011;
if (stripe < 0.0 && p.z > kn.z + 0.03) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = penLine(p.y - kn.y + 0.01) * 0.6;
}
float fore = dot(p - cElL, normalize(hHandL - cElL));
if (length(p - hHandL) < 0.22 && abs(fore - 0.1) < 0.008) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
} else if (m == 2) {
s.albedo = CY_SUIT; s.cover = 0.9;
s.ink = penLine(sin((p.y + p.x * 0.3) * 120.0) * 0.004) * 0.25;
} else if (m == 3) {
vec3 e = p - cBadge;
float r = length(e.xy), ang = atan(e.y, e.x);
vec2 h = abs(rot2(uTime * 0.6) * e.xy);
float hexa = smoothstep(0.007, 0.003, abs(max(dot(h, vec2(0.5, 0.8660254)), h.x) - 0.046));
float ring = smoothstep(0.009, 0.004, abs(r - 0.088));
float ticks = step(0.5, fract(ang / 6.2832 * 12.0 - uTime * 0.4)) * smoothstep(0.006, 0.002, abs(r - 0.069));
float core = smoothstep(0.026, 0.018, r);
float lit = max(max(ring, hexa), max(ticks, core)) * step(0.0, e.z);
s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0;
if (lit > 0.4) { s.albedo = mix(CY_GLOW, vec3(1.0), core * 0.7); s.glow = 0.8 + 0.2 * sin(uTime * 4.0); }
s.ink = penLine(r - 0.104) * 0.9;
} else if (m == 4) {
s.albedo = mix(CY_GLOW, vec3(1.0), 0.3); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
} else if (m == 7) {
vec3 l = p - cHeadAt - HEAD_LENS * HEAD_K;
float r = length(l.xy) / (0.042 * HEAD_K);
s.albedo = mix(vec3(1.0), CY_GLOW, smoothstep(0.2, 0.5, r * (1.1 - 0.25 * cGlow)));
if (r > 0.78) s.albedo = CY_GLOW * 0.8;
s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
s.ink = smoothstep(0.86, 0.94, r) * 0.7;
} else if (m == 5) {
s.albedo = CY_METAL; s.cover = 0.72; s.wrap = 0.2;
float along = dot(p - cElR, cAim);
if (length(p - hHandR) < 0.3) {
s.ink = penLine((fract(along * 12.0) - 0.5) * 0.08) * 0.7;
if (along > length(cMuzzle - cElR) - 0.05) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; s.ink = 0.0; }
}
} else {
s.albedo = eColA; s.cover = 0.86;
}
}
`});const gi=.3;class Z0{constructor(e,t,o={}){if(window.__svBootCaps&&window.__svBootCaps.software&&window.__svCreateSoftwareRenderer)return window.__svCreateSoftwareRenderer(e,t,window.__svBootCaps);this.canvas=e;const{gl:s}=A0(e);this.gl=s,this.worldTex=new q0(s,t),this.minimap=new W0(this.worldTex),this.worldPass=new $0(s);const n=s.getExtension("WEBGL_debug_renderer_info"),r=n?String(s.getParameter(n.UNMASKED_RENDERER_WEBGL)||""):"";this.software=/swiftshader|llvmpipe|software|warp|microsoft basic render|basic render driver|angle \(microsoft/i.test(r),this.rendererInfo=r,this.shaderVariant=(window.__svBootCaps&&window.__svBootCaps.variant)||"lite",this.quality=this.shaderVariant==="full"&&!this.software?"high":"low",this.toWarm=null,this.entityPass=new D0(s),this.fxPass=new B0(s),this.post=new G0(s),this.targets={scene:new hn(s,[{},{filter:"nearest",precise:!0},{},{filter:"nearest",precise:!0}]),edge:new hn(s,[{}]),ent:new hn(s,[{},{filter:"nearest"}],!0)},this.vao=s.createVertexArray(),this.leafPal=new Float32Array(x0.flat()),this.pencil=new Float32Array(4),this.paperAnchor=new Float32Array(3),this.paper={a:null,b:null,mix:0,fade:0,still:0,last:null},this.scale=this.software?.07:window.__svBootCaps?window.__svBootCaps.sceneScale:o.lite?ve.SCALE_LITE:ve.SCALE_START,this.perf={ema:16.7,gpu:0,timer:0,calm:0,futile:0,lastDown:0,hold:0},this.gpuTimer=s.getExtension("EXT_disjoint_timer_query_webgl2"),this.query=null,this.timing=!1,this.size={cssW:1,cssH:1,dpr:1,width:1,height:1},this.frameFn=i=>this.applyFrame(i),this.steady=!1}setWorld(e){this.worldTex.setWorld(e)}resize(e,t,o){const s=this.size;s.cssW=e,s.cssH=t,s.dpr=this.software?Math.min(o,.25):o,s.width=Math.round(e*s.dpr),s.height=Math.round(t*s.dpr),(this.canvas.width!==s.width||this.canvas.height!==s.height)&&(this.canvas.width=s.width,this.canvas.height=s.height);const n=Math.round(e*this.scale),r=Math.round(t*this.scale);this.targets.scene.resize(n,r),this.targets.edge.resize(n,r);const i=Math.min(o,this.software?.25:this.quality==="low"?1:ve.ENTITY_DPR_MAX);this.targets.ent.resize(Math.round(e*i),Math.round(t*i))}adapt(e){const t=this.perf;if(this.software)return;if(e>100){this.quality="low",this.scale>ve.SCALE_MIN&&(this.scale=ve.SCALE_MIN,this.resize(this.size.cssW,this.size.cssH,this.size.dpr));return}if(t.ema+=(e-t.ema)*.08,t.timer+=e,t.timer<700)return;t.timer=0;let o=this.scale;this.gpuTimer?(t.gpu>19&&this.scale<=ve.SCALE_MIN+.001&&(this.quality="low"),t.gpu>13?o-=t.gpu>20?.12:.05:t.gpu>0&&t.gpu<8.5&&(o+=.05)):t.ema>21.5?(t.ema>30&&this.scale<=ve.SCALE_MIN+.001&&(this.quality="low"),t.lastDown&&t.lastDown-t.ema<1?++t.futile>=2&&(o=ve.SCALE_START,t.hold=30):(t.futile=0,o-=.06),t.lastDown=t.ema):t.ema<17.6&&++t.calm>=5&&(o+=.05,t.calm=0,t.lastDown=0),t.hold>0&&(t.hold--,o=this.scale),o=Le(o,this.shaderVariant==="ultra"?.18:this.shaderVariant==="lite"?.24:ve.SCALE_MIN,window.__svBootCaps?window.__svBootCaps.sceneScale:ve.SCALE_MAX),Math.abs(o-this.scale)>.001&&(this.scale=o,this.resize(this.size.cssW,this.size.cssH,this.size.dpr))}async prepareStage(stage,variant=this.shaderVariant){
  if(stage===0)return this.worldPass.prepare(variant);
  if(stage===1)return this.post.prepareInk(variant);
  if(stage===2)return this.post.prepareFinal(variant);
  if(stage===3)return this.entityPass.prepare(variant);
  if(stage===4)return this.fxPass.prepare(variant);
  return null;
}
async prepareVariant(variant,onStage){
  if(this.softwareCanvas||variant==="canvas2d")return true;
  const stages=["world","ink","final","entity","fx"];
  for(let i=0;i<stages.length;i++){
    if(onStage)onStage(stages[i],i,stages.length);
    await this.prepareStage(i,variant);
    await svYieldFrame();
  }
  return true;
}
async setShaderVariant(variant,onStage){
  if(this.softwareCanvas)return "canvas2d";
  await this.prepareVariant(variant,onStage);
  this.shaderVariant=variant;
  this.quality=variant==="full"&&!this.software?"high":"low";
  this.svRenderStage=99;
  return variant;
}
warmStage(){return true}
warm(){return true}beginTiming(){const e=this.gl,t=this.gpuTimer;if(t){if(this.query){if(!e.getQueryParameter(this.query,e.QUERY_RESULT_AVAILABLE))return;if(!e.getParameter(t.GPU_DISJOINT_EXT)){const o=e.getQueryParameter(this.query,e.QUERY_RESULT)/1e6;this.perf.gpu+=(o-this.perf.gpu)*(this.perf.gpu?.15:1)}e.deleteQuery(this.query),this.query=null}this.query=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,this.query),this.timing=!0}}endTiming(){this.timing&&(this.gl.endQuery(this.gpuTimer.TIME_ELAPSED_EXT),this.timing=!1)}applyFrame(e){const t=this.frame,o=t.camera,s=t.env;e.set("uCamPos",o.pos).set("uCamRight",o.right).set("uCamUp",o.up).set("uCamFwd",o.fwd).set("uTanFov",o.tan),e.set("uFocus",t.focus).set("uTime",t.time).set("uReveal",t.reveal),e.set("uSunDir",s.keyDir).set("uSunDisk",s.sunDir).set("uMoonDisk",s.moonDir),e.set("uNight",s.night).set("uGold",s.gold).set("uCloud",s.cloud).set("uWind",s.wind),e.set("uRockCol",s.rockCol).set("uLeafPal",this.leafPal),e.set("uLightPos",t.lightPos).set("uLightCol",t.lightCol).set("uLightCount",t.lightCount),e.set("uPencil",this.pencil).set("uPaperAnchor",this.paperAnchor);const n=this.paper.a,r=this.paper.b||this.paper.a;e.set("uPaperRight",n.right).set("uPaperUp",n.up).set("uPaperFwd",n.fwd),e.set("uPaperRightB",r.right).set("uPaperUpB",r.up).set("uPaperFwdB",r.fwd).set("uPaperMix",this.paper.mix)}holdPaper(e,t){const o=this.paper,s=c=>({right:[...c.right],up:[...c.up],fwd:[...c.fwd]});if(!o.a){o.a=s(e),o.last=[...e.fwd];return}const n=(c,d)=>c[0]*d[0]+c[1]*d[1]+c[2]*d[2],r=(c,d)=>Math.acos(Math.min(1,Math.max(-1,n(c,d)))),i=r(e.fwd,o.last)/Math.max(t,1e-4);if(o.last=[...e.fwd],o.still=i<.03?o.still+t:0,o.b){o.mix+=t/o.fade,o.mix>=1&&(o.a=o.b,o.b=null,o.mix=0);return}const l=Math.max(r(e.fwd,o.a.fwd),r(e.right,o.a.right));if(l>gi){const c=Math.min(gi*.6,i*.3),d=l>1e-4?c/l:0,p={right:[0,0,0],up:[0,0,0],fwd:[0,0,0]};for(const v of["right","fwd"]){let y=0;for(let g=0;g<3;g++)p[v][g]=e[v][g]+(e[v][g]-o.a[v][g])*d,y+=p[v][g]**2;y=Math.sqrt(y);for(let g=0;g<3;g++)p[v][g]/=y}const f=p.right,u=p.fwd,m=n(f,u);let x=0;for(let v=0;v<3;v++)f[v]-=u[v]*m,x+=f[v]**2;x=Math.sqrt(x);for(let v=0;v<3;v++)f[v]/=x;p.up=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],o.b=p,o.mix=0,o.fade=.2}else l>.012&&o.still>.3&&(o.b=s(e),o.mix=0,o.fade=.45)}render(e){const t=this.gl,o=this.targets,s=this.size;this.holdPaper(e.camera,Math.max(0,e.time-(this.lastTime??e.time))),this.lastTime=e.time,this.frame=e,e.dpr=s.dpr,this.pencil[0]=2*e.camera.tan[1]/s.height,this.pencil[1]=4.6*s.dpr,this.pencil[2]=this.steady?0:Math.floor(e.time*6),this.pencil[3]=s.dpr,this.paperAnchor[0]=Math.floor(e.focus[0]/64)*64,this.paperAnchor[2]=Math.floor(e.focus[2]/64)*64,this.beginTiming(),t.bindVertexArray(this.vao);const svStage=window.__svBootCaps&&window.__svBootCaps.low&&!window.__svBootCaps.userLifted?(this.svRenderStage=(this.svRenderStage||0)+1):99;(svStage===1||svStage>12)&&this.worldPass.render(o.scene,e,this.worldTex,this.frameFn,this.shaderVariant),(svStage===2||svStage>12)&&this.post.runInk(o,this.frameFn,this.shaderVariant),(svStage===3||svStage>12)&&this.entityPass.render(o.ent,e,e.batches,this.frameFn,this.shaderVariant),(svStage===4||svStage>12)&&this.fxPass.render(o.ent,e,e.fx.data,e.fx.count,o.scene.textures[1],this.shaderVariant),t.bindVertexArray(this.vao);if(svStage>=5&&svStage<=12){const svStrip=svStage-5,svH=Math.ceil(s.height/8);t.enable(t.SCISSOR_TEST),t.scissor(0,svStrip*svH,s.width,svH),this.post.runFinal(o,e,s.width,s.height,this.minimap,this.frameFn,this.shaderVariant),t.disable(t.SCISSOR_TEST)}else if(svStage>12)this.post.runFinal(o,e,s.width,s.height,this.minimap,this.frameFn,this.shaderVariant);this.endTiming()}}const Q0=1.5;class J0{constructor(){this.target=[0,0,0],this.yaw=Math.PI*.25,this.pitch=.8,this.distance=15.5,this.goal={yaw:this.yaw,pitch:this.pitch,distance:this.distance},this.fov=ve.FOV*Math.PI/180,this.aspect=1,this.pos=[0,10,10],this.right=[1,0,0],this.up=[0,1,0],this.fwd=[0,0,-1],this.tan=[1,1],this.view=new Float32Array(16),this.proj=new Float32Array(16),this.viewProj=new Float32Array(16),this.shake=0,this.still=!1,this.shift=0,this.portrait=!1}rotate(e,t){this.goal.yaw+=e,this.goal.pitch=Le(this.goal.pitch+t,.2,1.35)}zoom(e){this.goal.distance=Le(this.goal.distance*e,7,42)}update(e,t,o,s){this.aspect=o,this.yaw=to(this.yaw,this.goal.yaw,12,e),this.pitch=Wt(this.pitch,this.goal.pitch,12,e),this.distance=Wt(this.distance,this.goal.distance,8,e);for(let f=0;f<3;f++)this.target[f]=Wt(this.target[f],t[f],9,e);const n=Math.cos(this.pitch),r=Math.sin(this.pitch),i=[Math.sin(this.yaw)*n,r,Math.cos(this.yaw)*n];let l=this.distance;const c=this.portrait?-.25:Q0*(1-j(.24,.62,this.pitch)),d=[this.target[0]-this.right[0]*this.shift,this.target[1]+c,this.target[2]-this.right[2]*this.shift];if(this.pos=Be.add(d,Be.scale(i,l)),s){const f=s(this.pos[0],this.pos[2])+1.2;this.pos[1]<f&&(this.pos[1]=f)}if(this.shake>0&&!this.still){const f=this.shake*this.shake*.35;this.pos[0]+=(Math.random()-.5)*f,this.pos[1]+=(Math.random()-.5)*f,this.shake=Math.max(0,this.shake-e*2.5)}this.fwd=Be.norm(Be.sub(d,this.pos)),this.right=Be.norm(Be.cross(this.fwd,[0,1,0])),this.up=Be.cross(this.right,this.fwd);const p=Math.tan(this.fov/2);this.tan=[p*o,p],ln.view(this.view,this.pos,this.right,this.up,this.fwd),ln.perspective(this.proj,this.fov,o,.2,600),ln.mul(this.viewProj,this.proj,this.view)}ray(e,t){const o=this.right,s=this.up,n=this.fwd;return{origin:this.pos,dir:Be.norm([n[0]+o[0]*e*this.tan[0]+s[0]*t*this.tan[1],n[1]+o[1]*e*this.tan[0]+s[1]*t*this.tan[1],n[2]+o[2]*e*this.tan[0]+s[2]*t*this.tan[1]])}}project(e,t,o){const s=this.viewProj,n=s[3]*e+s[7]*t+s[11]*o+s[15];return n<=.05?null:{x:(s[0]*e+s[4]*t+s[8]*o+s[12])/n*.5+.5,y:.5-(s[1]*e+s[5]*t+s[9]*o+s[13])/n*.5,w:n}}}class ed{handlers=new Map;on(e,t){let o=this.handlers.get(e);return o||this.handlers.set(e,o=[]),o.push(t),()=>{const s=o.indexOf(t);s>=0&&o.splice(s,1)}}emit(e,...t){const o=this.handlers.get(e);if(!o||!o.length)return;const s=t[0],n=o.length===1?o:o.slice();for(let r=0;r<n.length;r++)try{n[r](s)}catch(i){console.error(`「${e}」監聽失敗：`,i)}}}const vi=["A","B","X","Y","LB","RB","LT","RT","Back","Start","LS","RS","Up","Down","Left","Right"],Zt={moveUp:{label:"向前走",group:"移動"},moveDown:{label:"向後走",group:"移動"},moveLeft:{label:"向左走",group:"移動"},moveRight:{label:"向右走",group:"移動"},evade:{label:"閃避",group:"移動"},interact:{label:"攻擊最近敵人／交談／使用",group:"移動"},slot1:{label:"技能欄 1（主要）",group:"戰鬥",mouse:!0},slot2:{label:"技能欄 2",group:"戰鬥",mouse:!0},slot3:{label:"技能欄 3",group:"戰鬥",mouse:!0},slot4:{label:"技能欄 4",group:"戰鬥",mouse:!0},slot5:{label:"技能欄 5",group:"戰鬥",mouse:!0},slot6:{label:"技能欄 6",group:"戰鬥",mouse:!0},potion:{label:"喝藥劑",group:"戰鬥"},nextTarget:{label:"下一個目標",group:"戰鬥"},standStill:{label:"站定（原地攻擊）",group:"戰鬥"},camLeft:{label:"向左轉視角",group:"鏡頭"},camRight:{label:"向右轉視角",group:"鏡頭"},camUp:{label:"向上俯仰視角",group:"鏡頭"},camDown:{label:"向下俯仰視角",group:"鏡頭"},zoomIn:{label:"放大",group:"鏡頭"},zoomOut:{label:"縮小",group:"鏡頭"},inventory:{label:"背包",group:"介面"},character:{label:"角色",group:"介面"},skills:{label:"技能樹",group:"介面"},map:{label:"地圖與路石",group:"介面"},journal:{label:"任務日誌",group:"介面"},view:{label:"視角控制",group:"介面"},showLabels:{label:"顯示所有物品標籤（按住）",group:"介面"},menu:{label:"選單／關閉",group:"介面"}},gn=Object.keys(Zt),vn={moveUp:["KeyW","ArrowUp"],moveDown:["KeyS","ArrowDown"],moveLeft:["KeyA","ArrowLeft"],moveRight:["KeyD","ArrowRight"],evade:["Space",null],interact:["KeyF",null],slot1:["Mouse0",null],slot2:["Mouse2",null],slot3:["Digit1",null],slot4:["Digit2",null],slot5:["Digit3",null],slot6:["Digit4",null],potion:["KeyR",null],nextTarget:["Tab",null],standStill:["ShiftLeft",null],camLeft:["KeyQ",null],camRight:["KeyE",null],camUp:[null,null],camDown:[null,null],zoomIn:["Equal",null],zoomOut:["Minus",null],inventory:["KeyI","KeyB"],character:["KeyC",null],skills:["KeyK",null],map:["KeyM","KeyT"],journal:["KeyJ",null],view:["KeyV",null],showLabels:["AltLeft",null],menu:["Escape",null]},bn={moveUp:null,moveDown:null,moveLeft:null,moveRight:null,evade:"LT",interact:"A",slot1:null,slot2:"X",slot3:"Y",slot4:"B",slot5:"RB",slot6:"RT",potion:"LB",nextTarget:"Right",standStill:null,camLeft:null,camRight:null,camUp:null,camDown:null,zoomIn:"Up",zoomOut:"Down",inventory:"Back",character:null,skills:"Left",map:null,journal:null,view:null,showLabels:"RS",menu:"Start"},bi={Mouse0:"滑鼠左鍵",Mouse1:"滑鼠中鍵",Mouse2:"滑鼠右鍵",Space:"Space",Escape:"Esc",Tab:"Tab",Enter:"Enter",Backquote:"`",ShiftLeft:"Shift",ShiftRight:"右 Shift 鍵",ControlLeft:"Ctrl",ControlRight:"右 Ctrl 鍵",AltLeft:"Alt",AltRight:"右 Alt 鍵",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",CapsLock:"Caps Lock 鍵"};function io(a){return a?bi[a]?bi[a]:a.startsWith("Key")?a.slice(3):a.startsWith("Digit")?a.slice(5):a.startsWith("Numpad")?"Num "+a.slice(6):a:""}function os(a){return a?{Up:"方向鍵 ↑",Down:"方向鍵 ↓",Left:"方向鍵 ←",Right:"方向鍵 →",Back:"視角",Start:"選單"}[a]??a:""}const xi=10,td=7,xn=.2,ad=new Set(["Tab","Enter","NumpadEnter","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class od{canvas;keys=new Set;pressed=new Set;mouse={x:0,y:0,nx:0,ny:0,inside:!1,left:!1,right:!1};clicks=[];wheel=0;dragX=0;dragY=0;any=!1;down=null;stick={x:0,y:0};acting=!1;pinch=1;touches=new Map;padConnected=!1;padHeld=new Set;padPressed=new Set;padLeft={x:0,y:0};padRight={x:0,y:0};lastDevice="mouse";keyBindings;padBindings;capture=null;constructor(e,t,o){this.canvas=e,this.keyBindings=t,this.padBindings=o;const s=l=>l.target instanceof HTMLElement&&/INPUT|TEXTAREA|SELECT/.test(l.target.tagName)&&l.target.type!=="range"&&l.target.type!=="checkbox",n=l=>{if(!ad.has(l.code))return!1;const c=document.activeElement;return!!c&&c!==document.body&&c!==e&&!!c.closest("#ui, #app")};addEventListener("keydown",l=>{if(this.capture){l.preventDefault();const c=this.capture;this.capture=null,c(l.code,"key");return}s(l)||l.metaKey||l.ctrlKey||n(l)||(this.keys.has(l.code)||this.pressed.add(l.code),this.keys.add(l.code),this.any=!0,this.lastDevice="mouse",/^(Space|Tab|Arrow|Digit|Key|Alt)/.test(l.code)&&l.preventDefault())}),addEventListener("keyup",l=>this.keys.delete(l.code)),addEventListener("blur",()=>this.release());const r=l=>{const c=e.getBoundingClientRect(),d=this.mouse;d.x=l.clientX-c.left,d.y=l.clientY-c.top,d.nx=d.x/c.width*2-1,d.ny=1-d.y/c.height*2};e.addEventListener("pointerdown",l=>{if(this.capture&&l.pointerType!=="touch"){const c=this.capture;this.capture=null,c("Mouse"+l.button,"key");return}r(l);try{e.setPointerCapture(l.pointerId)}catch{}if(this.any=!0,l.pointerType==="touch"){if(this.lastDevice="touch",this.mouse.inside=!1,this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,moved:0,multi:!1}),this.touches.size>1)for(const c of this.touches.values())c.multi=!0;return}this.lastDevice="mouse",this.down={x:l.clientX,y:l.clientY,button:l.button,moved:0,lx:l.clientX,ly:l.clientY},l.button===0?this.mouse.left=!0:this.mouse.right=!0}),e.addEventListener("pointermove",l=>{if(l.pointerType==="touch"){const d=this.touches.get(l.pointerId);if(!d)return;if(this.touches.size===1)d.moved+=Math.abs(l.clientX-d.x)+Math.abs(l.clientY-d.y),d.moved>xi&&(this.dragX+=l.clientX-d.x,this.dragY+=l.clientY-d.y);else if(this.touches.size===2){let p=null;for(const[f,u]of this.touches)f!==l.pointerId&&(p=u);if(p){const f=Math.hypot(d.x-p.x,d.y-p.y),u=Math.hypot(l.clientX-p.x,l.clientY-p.y);f>24&&u>24&&(this.pinch*=f/u)}}d.x=l.clientX,d.y=l.clientY;return}r(l),this.mouse.inside=!0;const c=this.down;c&&(c.moved+=Math.abs(l.clientX-c.lx)+Math.abs(l.clientY-c.ly),c.button!==0&&(this.dragX+=l.clientX-c.lx,this.dragY+=l.clientY-c.ly),c.lx=l.clientX,c.ly=l.clientY)});const i=l=>{if(l.pointerType==="touch"){const d=this.touches.get(l.pointerId);this.touches.delete(l.pointerId),d&&!d.multi&&d.moved<=xi&&l.type==="pointerup"&&(r(l),this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:0,touch:!0}));return}r(l);const c=this.down;c&&c.moved<td&&(this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:c.button}),c.button!==0&&this.pressed.add("Mouse"+c.button)),this.down=null,this.mouse.left=this.mouse.right=!1};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("pointerleave",()=>this.mouse.inside=!1),e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("wheel",l=>{this.wheel+=Math.sign(l.deltaY),l.preventDefault()},{passive:!1}),addEventListener("gamepadconnected",()=>{this.padConnected=!0}),addEventListener("gamepaddisconnected",()=>{this.padConnected=!!navigator.getGamepads?.().some(Boolean)})}release(){this.keys.clear(),this.touches.clear(),this.mouse.left=this.mouse.right=!1,this.down=null,this.stick.x=this.stick.y=0,this.acting=!1}captureNext(e){this.capture=e}get capturing(){return!!this.capture}held(e){return this.keys.has(e)}steering(){return this.mouse.left&&!!this.down&&this.down.button===0}actionHeld(e){const[t,o]=this.keyBindings[e];if(t&&this.keys.has(t)||o&&this.keys.has(o))return!0;const s=this.padBindings[e];return!!s&&this.padHeld.has(s)}actionHit(e){const[t,o]=this.keyBindings[e];if(t&&this.pressed.has(t)||o&&this.pressed.has(o))return!0;const s=this.padBindings[e];return!!s&&this.padPressed.has(s)}mouseButtonOf(e){for(const t of this.keyBindings[e])if(t&&t.startsWith("Mouse"))return+t.slice(5);return-1}poll(){const e=navigator.getGamepads?navigator.getGamepads():[];let t=null;for(const s of e)if(s&&s.connected&&s.mapping==="standard"){t=s;break}if(!t){for(const s of e)if(s&&s.connected){t=s;break}}if(this.padPressed.clear(),!t){this.padHeld.clear(),this.padLeft.x=this.padLeft.y=this.padRight.x=this.padRight.y=0;return}this.padConnected=!0;for(let s=0;s<vi.length;s++){const n=t.buttons[s],r=vi[s],i=!!n&&(n.pressed||n.value>.5);if(i&&!this.padHeld.has(r)&&(this.padPressed.add(r),this.any=!0,this.lastDevice="pad",this.capture)){const l=this.capture;this.capture=null,l(r,"pad"),this.padPressed.delete(r)}i?this.padHeld.add(r):this.padHeld.delete(r)}const o=(s,n,r)=>{const i=Math.hypot(n,r);if(i<xn){s.x=s.y=0;return}const l=Math.min(1,(i-xn)/(1-xn))/i;s.x=n*l,s.y=-r*l,this.lastDevice="pad"};o(this.padLeft,t.axes[0]??0,t.axes[1]??0),o(this.padRight,t.axes[2]??0,t.axes[3]??0)}rumble(e,t){const o=navigator.getGamepads?navigator.getGamepads():[];for(const s of o){const n=s?.vibrationActuator;n?.playEffect&&n.playEffect("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6}).catch(()=>{})}}endFrame(){this.pressed.clear(),this.clicks.length=0,this.wheel=0,this.dragX=0,this.dragY=0,this.pinch=1,this.any=!1}}class lo{s;constructor(e){this.s=e>>>0||2654435769}static hash(e,t=0){let o=(2166136261^t)>>>0;for(let s=0;s<e.length;s++)o^=e.charCodeAt(s),o=Math.imul(o,16777619)>>>0;return o>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}angle(){return this.next()*Math.PI*2}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(const s of e)t+=Math.max(0,s[1]);let o=this.next()*t;for(const s of e)if(o-=Math.max(0,s[1]),o<0)return s[0];return e[e.length-1][0]}shuffle(e){for(let t=e.length-1;t>0;t--){const o=Math.floor(this.next()*(t+1));[e[t],e[o]]=[e[o],e[t]]}return e}uid(e=""){const t=Math.floor(this.next()*4294967295).toString(36),o=Math.floor(this.next()*4294967295).toString(36);return e+t+o}}const yn={version:1,autoPickup:!0,pauseOnMenu:!0,confirmValuable:!0,damageNumbers:"all",damageNumberScale:1,enemyBars:"combat",lootLabels:"magic",aimAssist:.6,uiScale:1,textScale:1,font:"hand",highContrast:!1,colorVision:"none",dangerColor:"mustard",telegraphScale:1,hudOpacity:1,reducedMotion:"system",screenShake:1,hitStop:!0,flashes:!0,steadyLines:!1,smoothFigures:!1,captions:!1,threatIndicators:!0,monoAudio:!1,gameSpeed:1,toastSeconds:1,volMaster:.9,volMusic:.7,volSfx:1,volAmbience:.8,volUi:.8,muteUnfocused:!0,keys:vn,pad:bn,camSensitivity:1,invertCamX:!1,invertCamY:!1,vibration:!0,autoAttack:!0,quality:"auto",fpsCap:0,showFps:!1},yi="brushwild.settings.v1";function sd(a=globalThis.localStorage??null){let e={};try{e=JSON.parse(a?.getItem(yi)??"{}")??{}}catch{e={}}const t={...yn};for(const o of Object.keys(yn)){const s=e[o];s!==void 0&&typeof s==typeof yn[o]&&(t[o]=s)}return t.keys={...vn,...e.keys??{}},t.pad={...bn,...e.pad??{}},t}function nd(a,e=globalThis.localStorage??null){try{e?.setItem(yi,JSON.stringify(a))}catch{}}function wi(a){return a.reducedMotion==="on"?!0:a.reducedMotion==="off"?!1:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}const ha={none:{common:"#7a5f48",magic:"#3f64b3",rare:"#b8860b",legendary:"#c8561a",unique:"#8a5a2b"},protanopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#b89b0b",legendary:"#e07b00",unique:"#6b5aa8"},deuteranopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#c2a10f",legendary:"#d26a00",unique:"#7a52b0"},tritanopia:{common:"#7a5f48",magic:"#0f7f8a",rare:"#c2185b",legendary:"#d84315",unique:"#5d4037"}},ki={mustard:[226/255,176/255,52/255],magenta:[.86,.2,.62],white:[.97,.96,.92]},ot=(a,e)=>Math.atan2(-a,e),ss=a=>[-Math.sin(a),Math.cos(a)],Mi=a=>a.map(e=>e.map(t=>t/255));let wn=1;const rd=()=>(wn=wn*16807%2147483647,wn/2147483647);function co(a,e){return{id:0,kind:a,archetype:e,x:0,y:0,z:0,yaw:0,scale:1,grow:1,radius:.4,height:1.4,move:0,walk:0,action:0,actionT:0,actionDur:.4,flash:0,shade:1,seed:rd(),colors:[[1,1,1],[1,1,1],[1,1,1]],extra:0,lift:0,ghost:!1,hover:!1,dead:!1,gone:!1,name:"",level:1}}class id{list=[];byId=new Map;nextId=1;add(e){return e.id=this.nextId++,this.list.push(e),this.byId.set(e.id,e),e}sweep(){const e=this.list;let t=0;for(let o=0;o<e.length;o++){const s=e[o];s.gone?this.byId.delete(s.id):e[t++]=s}e.length=t}clear(e){for(const t of this.list)e(t)||(t.gone=!0);this.sweep()}nearest(e,t,o,s,n){let r=null,i=s;for(const l of this.list){if(l.kind!==e||l.dead)continue;const c=l;if(n&&!n(c))continue;const d=Math.hypot(l.x-t,l.z-o);d<i&&(i=d,r=c)}return r}}function ld(){return{hour:12,night:0,gold:0,cloud:.36,wind:[.8,.45],keyDir:[.4,.8,.3],sunDir:[.4,.8,.3],moonDir:[-.4,.6,-.3],rockCol:[.59,.56,.52]}}function cd(a,e,t){a.hour=e;const o=(e-5.5)/15,s=o*Math.PI,n=o>=0&&o<=1;a.sunDir=Be.norm([Math.cos(s)*.9,n?Math.sin(s)*1.05:-.3,n?.42*Math.cos(s*.5)+.2:.4]);const r=n?a.sunDir[1]:-.3,i=(e+24-20.5)%24/9;a.moonDir=Be.norm([-Math.cos(i*Math.PI)*.8,Math.max(.08,Math.sin(i*Math.PI))*.9+.2,-.45]),a.night=1-j(-.08,.12,r),a.gold=(1-j(.1,.5,r))*(1-a.night);const l=a.night>.5?a.moonDir:a.sunDir;return a.keyDir=Be.norm([l[0],Math.max(l[1],.34),l[2]]),a.rockCol=t,a}const kn=900,Pe=(a,e,t)=>[a/255,e/255,t/255],X={GOLD:Pe(244,190,62),WHITE:Pe(232,226,212),DUST:Pe(226,188,130),SKY:Pe(136,180,216),LEAFY:Pe(116,168,90),RED:Pe(214,70,52),FLAME:Pe(240,158,74),FROST:Pe(150,196,226),INK:Pe(74,77,94),POISON:Pe(132,170,80)},{GOLD:gt,WHITE:Se,DUST:ns,SKY:ht,LEAFY:Mn,RED:_n,FLAME:zn,FROST:dd,INK:rs,POISON:hd}=X,ae={CYAN:Pe(92,226,255),MAGENTA:Pe(236,96,214),VOID:Pe(150,104,255),WHITE:Pe(244,250,255)},{CYAN:Ge,MAGENTA:ua,VOID:Ea}=ae,_i={rally:gt,laststand:_n,bloodrage:_n,haste:Se,hawkeye:ht,unstoppable:gt,thorns:ns,overflow:ht,ambush:rs,poised:Se,mending:Mn},We={physical:Se,fire:zn,frost:dd,storm:gt,poison:hd,shadow:rs},ud=a=>[parseInt(a.slice(1,3),16)/255,parseInt(a.slice(3,5),16)/255,parseInt(a.slice(5,7),16)/255];class fd{data=new Float32Array(kn*ro);count=0;pool=[];live=[];lights=[];ambientTimer=0;auraTimer=0;barrierMark=null;T;game;constructor(e){this.game=e;const t=["mote","leaf","spark","burst","slash","ring","orb","puff","heal","mark","click","beam","zone","lane","cloud","ripple","streak","laser","arc","sigil","vortex","hex","bit","shock"];this.T=Object.fromEntries(t.map(o=>[o,U0(o)])),this.wire()}get danger(){return ki[this.game.settings.dangerColor]}rarityPencil(e){return ud(ha[this.game.settings.colorVision][e])}spawn(e,t,o,s,n={}){if(this.live.length>=kn)return null;const r=this.pool.pop()??{};return r.type=this.T[e],r.x=t,r.y=o,r.z=s,r.vx=n.vx??0,r.vy=n.vy??0,r.vz=n.vz??0,r.size=n.size??.3,r.grow=n.grow??0,r.life=0,r.max=n.life??.5,r.color=n.color??Se,r.alpha=n.alpha??1,r.gravity=n.gravity??0,r.drag=n.drag??0,r.rot=n.rot??0,r.spin=n.spin??0,r.ground=n.axial?2:n.ground?1:0,r.aspect=n.aspect??1,r.tilt=n.tilt??0,r.follow=n.follow??null,r.dy=n.dy??0,r.hold=n.hold??!1,r.seed=Math.random(),r.sway=n.sway??0,this.live.push(r),r}release(e){e&&(e.hold=!1,e.life=Math.max(e.life,.6))}light(e,t,o,s,n=.25){this.lights.push({x:e,y:t,z:o,r:s,life:n,max:n})}update(e){const t=this.live;let o=0;for(let n=0;n<t.length;n++){const r=t[n];if(r.hold||(r.life+=e/r.max),r.life>=1||r.follow&&r.follow.gone){this.pool.push(r);continue}if(r.follow)r.x=r.follow.x,r.y=r.follow.y+r.dy,r.z=r.follow.z;else{if(r.vy-=r.gravity*e,r.drag){const i=Math.exp(-r.drag*e);r.vx*=i,r.vy*=i,r.vz*=i}r.x+=(r.vx+Math.sin(r.life*9+r.seed*30)*r.sway)*e,r.y+=r.vy*e,r.z+=r.vz*e}r.size+=r.grow*e,r.rot+=r.spin*e,t[o++]=r}t.length=o;let s=0;for(const n of this.lights)n.life-=e,n.life>0&&(this.lights[s++]=n);this.lights.length=s,this.ambient(e),this.hero(e)}hero(e){const t=this.game,o=t.player;if(o){if(o.barrier>0&&!o.dead?this.barrierMark||(this.barrierMark=this.spawn("mark",o.x,o.y+.1,o.z,{size:1.45,color:ht,ground:!0,hold:!0,follow:o,dy:.1,alpha:1.2})):this.barrierMark&&(this.release(this.barrierMark),this.barrierMark=null),(this.auraTimer-=e)<=0&&!o.dead){this.auraTimer=.75;const s=o.statuses.find(n=>_i[n.id]);s&&this.spawn("ring",o.x,o.y+.08,o.z,{size:1.35,life:.6,color:_i[s.id],ground:!0,alpha:.9})}if(!o.dead&&o.statuses.some(s=>s.id==="brand")&&Math.random()<e*16){const[s,n]=[-Math.sin(o.yaw),Math.cos(o.yaw)];this.spawn("spark",o.x+s*.35+n*.25,o.y+.9+Math.random()*.5,o.z+n*.35-s*.25,{size:.15,life:.45,color:zn,vy:1.4,drag:1})}if(o.dash){const s=t.skills.heading(o.x-o.dash.x,o.y+.9,o.z-o.dash.z,o.x,o.y+.9,o.z);this.spawn("streak",o.x-o.dash.x*.5,o.y+.75,o.z-o.dash.z*.5,{size:.75,life:.16,color:Se,alpha:.85,rot:s}),this.spawn("streak",o.x-o.dash.x*.6,o.y+.35,o.z-o.dash.z*.6,{size:.55,life:.14,color:Se,alpha:.7,rot:s})}}}clear(){for(const e of this.live)this.pool.push(e);this.live.length=0,this.lights.length=0,this.barrierMark=null}write(){const e=this.data,t=this.live;for(let o=0;o<t.length;o++){const s=t[o],n=o*ro;e[n]=s.x,e[n+1]=s.y,e[n+2]=s.z,e[n+3]=s.size,e[n+4]=s.type,e[n+5]=s.life,e[n+6]=s.seed,e[n+7]=s.rot,e[n+8]=s.color[0],e[n+9]=s.color[1],e[n+10]=s.color[2],e[n+11]=s.alpha,e[n+12]=s.ground,e[n+13]=s.aspect,e[n+14]=s.hold?0:s.max,e[n+15]=s.tilt}this.count=t.length}hit(e,t,o,s=Se,n=!1){this.spawn("burst",e,t,o,{size:n?1.1:.7,life:.22,color:s,rot:Math.random()*6});const r=n?9:5;for(let i=0;i<r;i++){const l=Math.random()*6.283,c=2.5+Math.random()*3.5;this.spawn("spark",e,t,o,{size:.16+Math.random()*.14,life:.25+Math.random()*.2,color:s,vx:Math.cos(l)*c,vy:1+Math.random()*3,vz:Math.sin(l)*c,gravity:9,drag:2,rot:l})}this.light(e,t,o,n?5:3.5,.14)}slash(e,t,o=Se){this.spawn("slash",e.x,e.y+.8*e.scale,e.z,{size:t,life:.3,color:o,ground:!0,rot:-e.yaw})}dust(e,t,o,s=2,n=ns){for(let r=0;r<s;r++)this.spawn("puff",e+(Math.random()-.5)*.3,t+.1,o+(Math.random()-.5)*.3,{size:.14+Math.random()*.1,grow:.5,life:.45,color:n,alpha:.55,vx:(Math.random()-.5)*.6,vy:.5+Math.random()*.4,vz:(Math.random()-.5)*.6,drag:2})}poof(e,t=Se){for(let o=0;o<9;o++){const s=Math.random()*6.283,n=1+Math.random()*1.6;this.spawn("puff",e.x,e.y+e.height*.4,e.z,{size:.3+Math.random()*.25,grow:.8,life:.55,color:t,alpha:.85,vx:Math.cos(s)*n,vy:.6+Math.random()*1.6,vz:Math.sin(s)*n,drag:2.5})}this.spawn("ring",e.x,e.y+.08,e.z,{size:1.5,life:.4,color:t,ground:!0})}levelUp(e){this.spawn("beam",e.x,e.y+2.4,e.z,{size:.42,aspect:5.5,life:1,color:gt,alpha:1.3,follow:e,dy:2.4});for(let t=0;t<3;t++)setTimeout(()=>this.spawn("ring",e.x,e.y+.08,e.z,{size:2.6,life:.7,color:gt,ground:!0}),t*160);for(let t=0;t<26;t++){const o=Math.random()*6.283,s=.3+Math.random()*.8;this.spawn("spark",e.x+Math.cos(o)*s,e.y+Math.random()*.5,e.z+Math.sin(o)*s,{size:.2,life:.8+Math.random()*.7,color:gt,vy:1.5+Math.random()*2.5,drag:.6})}this.light(e.x,e.y+1.5,e.z,9,.9)}heal(e,t=Mn){for(let o=0;o<7;o++)this.spawn("heal",e.x+(Math.random()-.5)*.9,e.y+.3+Math.random()*.8,e.z+(Math.random()-.5)*.9,{size:.16,life:.8+Math.random()*.4,color:t,vy:.9+Math.random()*.6});this.spawn("ring",e.x,e.y+.08,e.z,{size:1.6,life:.5,color:t,ground:!0})}sparkle(e,t,o,s=gt,n=6){for(let r=0;r<n;r++){const i=Math.random()*6.283;this.spawn("spark",e,t,o,{size:.14+Math.random()*.1,life:.4+Math.random()*.3,color:s,vx:Math.cos(i)*1.4,vy:1.5+Math.random()*1.5,vz:Math.sin(i)*1.4,gravity:3,drag:1.5})}}click(e,t,o){this.spawn("click",e,t+.1,o,{size:.75,life:.5,color:Se,ground:!0})}splash(e,t){this.spawn("ripple",e,.04,t,{size:.9,life:.7,color:ht,alpha:1,ground:!0})}blast(e,t,o,s,n,r=!1){const i=We[n];this.spawn("ring",e,t+.08,o,{size:s,life:.42,color:i,ground:!0}),this.spawn("burst",e,t+.6,o,{size:Math.min(2.2,.6+s*.35),life:.26,color:i,rot:Math.random()*6});const l=Math.round(6+s*3);for(let c=0;c<l;c++){const d=Math.random()*6.283,p=1.5+Math.random()*s*1.2;n==="fire"?this.spawn("spark",e,t+.3,o,{size:.2,life:.5,color:zn,vx:Math.cos(d)*p,vy:2+Math.random()*3,vz:Math.sin(d)*p,gravity:6,drag:1.5}):n==="frost"?this.spawn("mote",e+Math.cos(d)*s*.6,t+.3,o+Math.sin(d)*s*.6,{size:.08,life:.9,color:Se,vy:1.4+Math.random(),sway:.6}):this.spawn("puff",e+Math.cos(d)*s*.4,t+.1,o+Math.sin(d)*s*.4,{size:.25,grow:.7,life:.5,color:n==="physical"?ns:i,alpha:.7,vx:Math.cos(d)*p*.6,vy:.8,vz:Math.sin(d)*p*.6,drag:2})}n==="storm"&&this.spawn("beam",e,t+2.5,o,{size:.35,aspect:6,life:.35,color:gt}),this.light(e,t+1,o,Math.max(4,s*1.6),.25),r&&this.game.shake(.35)}chain(e,t,o,s,n,r,i){const l=We[i],c=Math.max(3,Math.round(Math.hypot(s-e,r-o)*1.4));for(let d=0;d<=c;d++){const p=d/c,f=(Math.random()-.5)*.35;this.spawn("spark",e+(s-e)*p+f,t+(n-t)*p+Math.abs(f),o+(r-o)*p-f,{size:.18,life:.22,color:l,rot:Math.random()*6})}this.spawn("burst",s,n,r,{size:.6,life:.2,color:l,rot:Math.random()*6}),this.light(s,n,r,4,.12)}nova(e,t,o,s,n){this.spawn("ring",e,t+.08,o,{size:s,life:.45,color:n,ground:!0}),this.spawn("ring",e,t+.08,o,{size:s*.7,life:.35,color:n,ground:!0});for(let r=0;r<14;r++){const i=r/14*6.283;this.spawn("spark",e,t+.5,o,{size:.16,life:.35,color:n,vx:Math.cos(i)*s*2.4,vy:.4,vz:Math.sin(i)*s*2.4,drag:3})}}lootBeam(e,t){const o=t==="unique"||t==="legendary";return this.spawn("beam",e.x,e.y+(o?2.6:1.4),e.z,{size:o?.36:.22,aspect:o?6.5:3.5,life:1,color:this.rarityPencil(t),hold:!0,follow:e,dy:o?2.6:1.4,alpha:1.2})}laser(e,t,o,s,n,r,i=Ge,l=.3,c=.3,d="laser"){const p=s-e,f=n-t,u=r-o,m=Math.max(Math.hypot(p,f,u),.001);return this.spawn(d,e+p/2,t+f/2,o+u/2,{size:l,aspect:m/2/l,rot:Math.atan2(p,u),tilt:Math.asin(Math.max(-1,Math.min(1,f/m))),axial:!0,life:c,color:i})}muzzleOf(e){const t=Math.cos(e.yaw),o=Math.sin(e.yaw),s=e.scale;return[e.x+(t*.15-o*.6)*s,e.y+.9*s,e.z+(o*.15+t*.6)*s]}dronePos(e,t,o){const s=this.game.time,n=s*2.2+e/t*Math.PI*2;return[o.x+Math.cos(n)*1.2,o.y+1.9+.14*Math.sin(s*5+e*1.7),o.z+Math.sin(n)*1.2]}bits(e,t,o,s,n=Ge,r=4){for(let i=0;i<s;i++){const l=Math.random()*6.283,c=r*(.4+Math.random()*.8);this.spawn("bit",e,t,o,{size:.07+Math.random()*.08,life:.35+Math.random()*.45,color:Math.random()<.25?ua:n,vx:Math.cos(l)*c,vy:1+Math.random()*r*.6,vz:Math.sin(l)*c,gravity:5,drag:1.6})}}muzzle(e,t=Ge,o=!1){const s=this.muzzleOf(e);return this.spawn("burst",s[0],s[1],s[2],{size:o?.75:.45,life:.16,color:t,rot:Math.random()*6}),this.spawn("ring",s[0],s[1],s[2],{size:o?.6:.35,life:.18,color:t,alpha:.9}),this.bits(s[0],s[1],s[2],o?6:3,t,3),this.light(s[0],s[1],s[2],o?7:4.5,.12),s}shock(e,t,o,s,n=Ge,r=.45){this.spawn("shock",e,t+.09,o,{size:s,life:r,color:n,ground:!0,rot:Math.random()*6})}pillar(e,t,o,s,n=Ge,r=!1){const i=Math.max(.35,s*(r?.42:.3));if(this.laser(e,t+(r?26:16),o,e,t-.2,o,n,i,r?.9:.42),this.laser(e,t+(r?26:16),o,e,t-.2,o,ae.WHITE,i*.45,r?.75:.32),this.shock(e,t,o,s*1.15,n,r?.8:.45),r){for(let l=1;l<4;l++)setTimeout(()=>this.shock(e,t,o,s*(1+l*.35),l%2?ua:n,.7),l*140);this.spawn("burst",e,t+1.2,o,{size:s*.5,life:.4,color:n,rot:Math.random()*6}),this.spawn("sigil",e,t+.1,o,{size:s*1.05,life:1.2,color:n,ground:!0})}this.bits(e,t+.4,o,r?40:10,n,r?9:5);for(let l=0;l<(r?24:8);l++){const c=Math.random()*6.283,d=(r?8:4)*(.5+Math.random());this.spawn("spark",e,t+.3,o,{size:.2,life:.5,color:n,vx:Math.cos(c)*d,vy:2+Math.random()*4,vz:Math.sin(c)*d,gravity:8,drag:1.2})}this.light(e,t+2,o,r?22:8,r?.9:.3),this.game.shake(r?1:.35),r&&this.game.rumble(1,400)}glitch(e,t,o,s){this.spawn("sigil",e,t+.1,o,{size:s,life:.9,color:ua,ground:!0}),this.shock(e,t,o,s,ua,.55),setTimeout(()=>this.shock(e,t,o,s*.7,Ge,.45),90);for(let n=0;n<30;n++){const r=Math.random()*6.283,i=s*Math.sqrt(Math.random());this.spawn("bit",e+Math.cos(r)*i,t+.3+Math.random()*2.2,o+Math.sin(r)*i,{size:.08+Math.random()*.14,life:.5+Math.random()*.6,color:Math.random()<.5?ua:Ge,vy:.6,sway:1.5})}this.light(e,t+1,o,s*1.6,.35)}hexShield(e,t){this.spawn("hex",e.x,e.y+.95*e.scale,e.z,{size:1.3*e.scale,life:t,color:Ge,follow:e,dy:.95*e.scale,alpha:.9}),this.shock(e.x,e.y,e.z,2.2,Ge,.4),this.bits(e.x,e.y+1,e.z,12,Ge,4)}vortex(e,t,o,s,n){return this.spawn("sigil",e,t+.1,o,{size:s*1.08,life:n,color:Ea,ground:!0}),this.spawn("vortex",e,t+.12,o,{size:s,life:n,color:Ea,ground:!0})}suck(e,t,o,s){for(let n=0;n<4;n++){const r=Math.random()*6.283,i=s*(.6+Math.random()*.4),l=.3+Math.random()*1.6;this.spawn(Math.random()<.5?"bit":"spark",e+Math.cos(r)*i,t+l,o+Math.sin(r)*i,{size:.1+Math.random()*.08,life:.45,color:Math.random()<.6?Ea:ua,vx:-Math.cos(r)*i*2.1,vy:-l*1.4,vz:-Math.sin(r)*i*2.1})}}implode(e,t,o,s){this.spawn("burst",e,t+1,o,{size:Math.min(3.5,s*.45),life:.35,color:Ea,rot:Math.random()*6}),this.pillar(e,t,o,s*.6,Ea,!1),this.shock(e,t,o,s*1.3,ua,.6),this.bits(e,t+1,o,26,Ea,8),this.game.shake(.7)}overclock(e,t){this.spawn("sigil",e.x,e.y+.1,e.z,{size:1.7,life:t,color:Ge,ground:!0,follow:e,dy:.1}),this.shock(e.x,e.y,e.z,3.4,Ge,.5);for(let o=0;o<6;o++){const s=o/6*6.283;this.laser(e.x+Math.cos(s)*1.4,e.y+.2,e.z+Math.sin(s)*1.4,e.x+Math.cos(s)*.3,e.y+2.6,e.z+Math.sin(s)*.3,Ge,.16,.35,"arc")}this.bits(e.x,e.y+1,e.z,16,Ge,5),this.light(e.x,e.y+1.5,e.z,9,.5)}ambient(e){const t=this.game,o=t.player;if(this.ambientTimer-=e,this.ambientTimer>0||this.live.length>kn-120||!o)return;this.ambientTimer=.09;const s=t.world!==t.overworld,n=s?"dust":t.env.night>.6?"fireflies":t.biome.particles,r=Math.random()*6.283,i=3+Math.random()*22,l=o.x+Math.cos(r)*i,c=o.z+Math.sin(r)*i,d=t.world.surface(l,c),[p,f]=t.env.wind;if(n==="fireflies")this.spawn("mote",l,d+.4+Math.random()*1.6,c,{size:.09,life:3+Math.random()*2,color:Se,alpha:1,vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5,sway:.5});else if(n==="petals"||n==="leaves"){const u=n==="petals"?Pe(232,150,150):Math.random()<.5?Pe(232,164,48):Pe(224,92,70);this.spawn("leaf",l,d+3+Math.random()*3,c,{size:.09,life:5,color:u,vx:p*.9,vy:-.75,vz:f*.9,sway:.7,rot:Math.random()*6,spin:1.5})}else n==="snow"?this.spawn("mote",l,d+2+Math.random()*5,c,{size:.06,life:5,color:Se,alpha:1,vx:p*.6,vy:-.9,vz:f*.6,sway:.4}):Math.random()<.6&&this.spawn("mote",l,d+.3+Math.random()*2.2,c,{size:.045,life:4,color:ns,alpha:.7,vx:p*(s?.05:.35),vy:.08,vz:f*(s?.05:.35),sway:.3})}wire(){const e=this.game.bus;e.on("damage",t=>{if(t.dot)return;const o=t.target,s=o.kind==="player"?_n:t.crit?gt:We[t.element]??Se;this.hit(o.x,o.y+o.height*.5,o.z,s,t.crit)}),e.on("swing",t=>this.slash(t.entity,t.radius,t.color??Se)),e.on("cast",t=>{if(t.behavior==="melee"||t.behavior==="dash"||t.behavior==="leap")return;const o=this.game.player,s=We[t.element]??Se,n=-Math.sin(o.yaw),r=Math.cos(o.yaw),i=o.x+n*.45,l=o.y+1.35,c=o.z+r*.45;this.spawn("burst",i,l,c,{size:.42,life:.18,color:s,rot:Math.random()*6});for(let d=0;d<5;d++){const p=Math.random()*6.283;this.spawn("spark",i,l,c,{size:.12,life:.3,color:s,vx:Math.cos(p)*1.6+n*1.5,vy:.8+Math.random(),vz:Math.sin(p)*1.6+r*1.5,drag:3})}this.light(i,l,c,3.5,.12)}),e.on("monster:died",t=>this.poof(t,[t.colors[0][0],t.colors[0][1],t.colors[0][2]])),e.on("levelup",()=>this.levelUp(this.game.player)),e.on("heal",t=>this.heal(t.entity,t.focus?ht:void 0)),e.on("pickup",t=>this.sparkle(t.x,t.y+.4,t.z,t.rare?ht:gt,t.rare?12:5)),e.on("step",t=>{t.water?this.splash(t.entity.x,t.entity.z):t.entity.kind==="player"&&this.dust(t.entity.x,t.entity.y,t.entity.z,1)}),e.on("moveclick",t=>this.click(t.x,t.y,t.z)),e.on("attune",t=>{this.heal(this.game.player,ht),this.spawn("beam",t.x,t.y+3,t.z,{size:.5,aspect:6,life:1.2,color:ht})}),e.on("dash",t=>{this.dust(t.x,t.y,t.z,5,Mn),this.spawn("ring",t.x,t.y+.08,t.z,{size:1.4,life:.35,color:Se,ground:!0})}),e.on("evade",t=>{this.dust(t.x,t.y,t.z,4)}),e.on("bolt:hit",t=>{this.hit(t.x,t.y,t.z,We[t.element],!!t.big),t.big&&this.spawn("ring",t.x,t.y,t.z,{size:1.6,life:.35,color:We[t.element]})}),e.on("blast",t=>this.blast(t.x,t.y,t.z,t.r,t.element,t.heavy)),e.on("chain",t=>this.chain(t.from.x,t.from.y,t.from.z,t.to.x,t.to.y,t.to.z,t.element)),e.on("telegraph",t=>{const o=t.color??this.danger;t.lane?this.spawn("lane",t.x,t.y+.1,t.z,{size:t.w/2,aspect:t.len/t.w,rot:Math.atan2(t.dirx,t.dirz),life:t.t,color:o,ground:!0}):this.spawn(t.fill?"zone":"ring",t.x,t.y+.08,t.z,{size:t.r,life:t.t,color:o,alpha:1,ground:!0})}),e.on("hazard:cloud",t=>this.spawn("cloud",t.x,t.y+.12,t.z,{size:t.r,life:t.life,color:t.color??this.danger,ground:!0})),e.on("slam",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:t.r,life:.4,color:t.color??Se,ground:!0}),this.dust(t.x,t.y,t.z,t.heavy?9:4),t.heavy&&this.game.shake(.45)}),e.on("shot:hit",t=>{this.hit(t.x,t.y,t.z,this.danger,!1)}),e.on("found",t=>{t.x!==void 0&&this.sparkle(t.x,(t.y??0)+.6,t.z,gt,10)}),e.on("boon",t=>this.heal(t.entity,ht)),e.on("travel:arrive",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:2.2,life:.6,color:ht,ground:!0}),this.sparkle(t.x,t.y+1,t.z,ht,8)}),e.on("charge:dust",t=>this.dust(t.x,t.y,t.z,2)),e.on("guard",t=>this.spawn("mark",t.entity.x,t.entity.y+.1,t.entity.z,{size:t.entity.radius*2.8,life:t.t,color:ht,ground:!0,follow:t.entity,dy:.1})),e.on("boss:spawn",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:4,life:.8,color:rs,ground:!0}),this.dust(t.x,t.y,t.z,12,rs)})}}const M=(a,e,t,o)=>({kind:"param",skill:a,key:e,op:t,value:o}),D=(a,e,t=!1)=>({kind:"stat",stat:a,value:e,more:t}),ce=(a,...e)=>({kind:"trigger",on:"cast",skill:a,actions:e}),pd=(a,e,...t)=>({kind:"trigger",on:"cast",tag:a,chance:e,actions:t}),zi=(a,...e)=>({kind:"trigger",on:"hit",skill:a,actions:e}),Si=(...a)=>({kind:"trigger",on:"kill",actions:a}),Ce=(a,e,t=0,o=1)=>({do:"status",status:a,duration:e,potency:t,stacks:o,to:"self"}),qa=a=>({do:"heal",pct:a}),Ra=a=>({do:"resource",amount:a}),Ci=(a,e)=>({do:"barrier",pct:a,duration:e}),Sn=[{id:"sword",name:"劍",kind:"weapon",slot:"weapon",type:"sword",hands:1,dmg:[10,14],speed:1.25,shape:4},{id:"axe",name:"斧",kind:"weapon",slot:"weapon",type:"axe",hands:1,dmg:[11,16],speed:1.15,shape:4,implicit:[{stat:"critDamage",value:.08}]},{id:"mace",name:"錘",kind:"weapon",slot:"weapon",type:"mace",hands:1,dmg:[12,17],speed:1.05,shape:4,implicit:[{stat:"dmgVsCC",value:.1}]},{id:"greatsword",name:"巨劍",kind:"weapon",slot:"weapon",type:"greatsword",hands:2,dmg:[18,26],speed:.95,shape:4},{id:"greataxe",name:"巨斧",kind:"weapon",slot:"weapon",type:"greataxe",hands:2,dmg:[20,28],speed:.9,shape:4,implicit:[{stat:"critDamage",value:.12}]},{id:"staff",name:"法杖",kind:"weapon",slot:"weapon",type:"staff",hands:2,dmg:[15,21],speed:1,shape:5,implicit:[{stat:"resourceMax",value:10}]},{id:"wand",name:"魔杖",kind:"weapon",slot:"weapon",type:"wand",hands:1,dmg:[9,13],speed:1.3,shape:5,implicit:[{stat:"critChance",value:.03}]},{id:"shortbow",name:"弓",kind:"weapon",slot:"weapon",type:"bow",hands:2,dmg:[13,19],speed:1.1,shape:5},{id:"armcannon",name:"臂炮",kind:"weapon",slot:"weapon",type:"cannon",hands:2,dmg:[120,160],speed:1.5,shape:5,special:!0,implicit:[{stat:"critChance",value:.15},{stat:"attackSpeed",value:.25}]},{id:"dagger",name:"匕首",kind:"weapon",slot:"weapon",type:"dagger",hands:1,dmg:[8,12],speed:1.45,shape:4,implicit:[{stat:"critChance",value:.04}]},{id:"shield",name:"盾",kind:"offhand",slot:"offhand",type:"shield",armor:10,shape:8,implicit:[{stat:"block",value:.15}]},{id:"focus",name:"專注法器",kind:"offhand",slot:"offhand",type:"focus",shape:7,implicit:[{stat:"resourceRegen",value:.1},{stat:"critChance",value:.02}]},{id:"quiver",name:"箭袋",kind:"offhand",slot:"offhand",type:"quiver",shape:6,implicit:[{stat:"dmgRanged",value:.08},{stat:"attackSpeed",value:.03}]},{id:"hood",name:"兜帽",kind:"armor",slot:"helm",armor:6,shape:6},{id:"jerkin",name:"皮甲",kind:"armor",slot:"chest",armor:12,shape:6},{id:"plating",name:"生化裝甲",kind:"armor",slot:"chest",armor:160,shape:6,special:!0,implicit:[{stat:"resistAll",value:.25},{stat:"lifePct",value:.5}]},{id:"robe",name:"長袍",kind:"armor",slot:"chest",armor:9,shape:6,implicit:[{stat:"resistAll",value:.03}]},{id:"gloves",name:"手套",kind:"armor",slot:"gloves",armor:5,shape:6},{id:"breeches",name:"長褲",kind:"armor",slot:"legs",armor:8,shape:6},{id:"boots",name:"靴子",kind:"armor",slot:"boots",armor:5,shape:6,implicit:[{stat:"moveSpeed",value:.04}]},{id:"amulet",name:"護符",kind:"jewelry",slot:"amulet",shape:7,implicit:[{stat:"resistAll",value:.04}]},{id:"ring",name:"戒指",kind:"jewelry",slot:"ring",shape:7,implicit:[{stat:"critChance",value:.02}]}],xe=Object.fromEntries(Sn.map(a=>[a.id,a])),Ti=[[1,"粗糙"],[10,"精良"],[22,"大師之作"],[36,"星鍛"],[55,"墨縛"]],md=a=>{let e=Ti[0][1];for(const[t,o]of Ti)a>=t&&(e=o);return e};function is(a){return a.slot==="ring"?["ring1","ring2"]:a.slot==="weapon"?["mainhand"]:[a.slot]}const Ai=["helm","chest","gloves","legs","boots"],N=a=>a,ls=[N({id:"might",stat:"might",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 力量",adj:"強力",whole:!0}),N({id:"grace",stat:"grace",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 靈巧",adj:"靈巧",whole:!0}),N({id:"vigor",stat:"vigor",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 體魄",adj:"健壯",whole:!0}),N({id:"mind",stat:"mind",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 心智",adj:"睿智",whole:!0}),N({id:"allAttrs",stat:"allAttrs",range:[2,3],scale:"attr",slots:["amulet"],weight:3,text:"+{v} 全屬性",adj:"天賦",whole:!0}),N({id:"life",stat:"life",range:[10,20],scale:"flat",slots:["armor","jewelry","offhand"],weight:10,text:"+{v} 生命上限",adj:"結實",whole:!0}),N({id:"lifePct",stat:"lifePct",range:[.04,.08],scale:"pct",slots:["helm","chest","amulet"],weight:5,text:"+{v} 生命上限",adj:"旺盛"}),N({id:"lifeRegen",stat:"lifeRegen",range:[.6,1.2],scale:"flat",slots:["armor","amulet"],weight:5,text:"+{v} 生命／秒",adj:"療癒"}),N({id:"lifeOnHit",stat:"lifeOnHit",range:[1,3],scale:"flat",slots:["weapon","gloves","ring"],weight:5,text:"+{v} 生命／命中",adj:"嗜血",whole:!0}),N({id:"lifeOnKill",stat:"lifeOnKill",range:[3,6],scale:"flat",slots:["weapon","ring"],weight:4,text:"+{v} 生命／擊殺",adj:"饗宴",whole:!0}),N({id:"armor",stat:"armor",range:[6,12],scale:"flat",slots:["armor","offhand"],weight:8,text:"+{v} 護甲",adj:"鑲釘",whole:!0}),N({id:"armorPct",stat:"armorPct",range:[.06,.12],scale:"pct",slots:["armor","offhand"],weight:5,text:"+{v} 護甲",adj:"鍍甲"}),N({id:"resistAll",stat:"resistAll",range:[.03,.06],scale:"pct",slots:["jewelry","chest","helm","legs"],weight:4,text:"+{v} 全元素抗性",adj:"守護",group:"resist"}),N({id:"resistFire",stat:"resistFire",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 火焰抗性",adj:"防火",group:"resist"}),N({id:"resistFrost",stat:"resistFrost",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 冰霜抗性",adj:"毛皮襯裡",group:"resist"}),N({id:"resistStorm",stat:"resistStorm",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 風暴抗性",adj:"接地",group:"resist"}),N({id:"resistPoison",stat:"resistPoison",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 毒素抗性",adj:"解毒",group:"resist"}),N({id:"resistShadow",stat:"resistShadow",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:3,text:"+{v} 暗影抗性",adj:"燈照",group:"resist"}),N({id:"dodge",stat:"dodge",range:[.02,.04],scale:"pct",slots:["boots","legs","amulet"],weight:3,text:"+{v} 閃躲機率",adj:"敏捷"}),N({id:"block",stat:"block",range:[.05,.1],scale:"pct",slots:["offhand"],weight:3,text:"+{v} 格擋機率",adj:"穩固",classes:["warden"]}),N({id:"thorns",stat:"thorns",range:[4,8],scale:"flat",slots:["chest","legs","offhand"],weight:3,text:"+{v} 荊棘",adj:"荊棘",whole:!0}),N({id:"damage",stat:"damage",range:[.05,.1],scale:"pct",slots:["weapon","amulet","ring"],weight:6,text:"+{v} 傷害",adj:"兇猛"}),N({id:"dmgPhysical",stat:"dmgPhysical",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 物理傷害",adj:"磨利",classes:["warden","strider"]}),N({id:"dmgFire",stat:"dmgFire",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 火焰傷害",adj:"悶燃",classes:["emberwright","warden"]}),N({id:"dmgFrost",stat:"dmgFrost",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 冰霜傷害",adj:"結霜",classes:["emberwright"]}),N({id:"dmgStorm",stat:"dmgStorm",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 風暴傷害",adj:"劈啪",classes:["emberwright"]}),N({id:"dmgPoison",stat:"dmgPoison",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 毒素傷害",adj:"劇毒",classes:["strider"]}),N({id:"dmgShadow",stat:"dmgShadow",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:3,text:"+{v} 暗影傷害",adj:"昏暗",classes:["strider"]}),N({id:"dmgBasic",stat:"dmgBasic",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 基礎技能傷害",adj:"熟練"}),N({id:"dmgCore",stat:"dmgCore",range:[.1,.18],scale:"pct",slots:["weapon","amulet","gloves"],weight:3,text:"+{v} 核心技能傷害",adj:"虔誠"}),N({id:"dmgMastery",stat:"dmgMastery",range:[.1,.18],scale:"pct",slots:["weapon","amulet","helm"],weight:3,text:"+{v} 精通技能傷害",adj:"精通"}),N({id:"dmgDot",stat:"dmgDot",range:[.1,.18],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 持續傷害",adj:"潰爛"}),N({id:"dmgVsElite",stat:"dmgVsElite",range:[.08,.15],scale:"pct",slots:["weapon","amulet","ring"],weight:4,text:"+{v} 對精英傷害",adj:"長老剋星"}),N({id:"dmgVsVulnerable",stat:"dmgVsVulnerable",range:[.1,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:3,text:"+{v} 對易傷敵人傷害",adj:"殘酷"}),N({id:"dmgVsCC",stat:"dmgVsCC",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 對暈眩或凍結敵人傷害",adj:"無情"}),N({id:"dmgVsClose",stat:"dmgVsClose",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 對近身敵人傷害",adj:"鬥毆"}),N({id:"dmgVsDistant",stat:"dmgVsDistant",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 對遠處敵人傷害",adj:"遠視"}),N({id:"dmgVsInjured",stat:"dmgVsInjured",range:[.1,.18],scale:"pct",slots:["weapon","ring"],weight:3,text:"+{v} 對受傷敵人傷害",adj:"終結"}),N({id:"critChance",stat:"critChance",range:[.02,.05],scale:"pct",slots:["gloves","ring","amulet","weapon"],weight:6,text:"+{v} 暴擊機率",adj:"銳利"}),N({id:"critDamage",stat:"critDamage",range:[.08,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:6,text:"+{v} 暴擊傷害",adj:"兇殘"}),N({id:"attackSpeed",stat:"attackSpeed",range:[.03,.07],scale:"pct",slots:["gloves","ring","weapon","amulet"],weight:6,text:"+{v} 攻擊速度",adj:"迅捷"}),N({id:"moveSpeed",stat:"moveSpeed",range:[.04,.09],scale:"pct",slots:["boots","amulet"],weight:6,text:"+{v} 移動速度",adj:"疾速"}),N({id:"cdr",stat:"cdr",range:[.03,.06],scale:"pct",slots:["helm","amulet","ring"],weight:5,text:"冷卻縮短 {v}",adj:"備戰"}),N({id:"costReduction",stat:"costReduction",range:[.04,.08],scale:"pct",slots:["amulet","helm","offhand"],weight:4,text:"技能消耗減少 {v}",adj:"節儉"}),N({id:"resourceGen",stat:"resourceGen",range:[.05,.1],scale:"pct",slots:["ring","amulet","weapon"],weight:4,text:"+{v} 資源產生",adj:"振奮"}),N({id:"resourceMax",stat:"resourceMax",range:[5,12],scale:"none",slots:["helm","amulet","offhand"],weight:3,text:"+{v} 資源上限",adj:"深邃",whole:!0}),N({id:"resourceOnKill",stat:"resourceOnKill",range:[2,4],scale:"none",slots:["weapon","ring"],weight:3,text:"+{v} 資源／擊殺",adj:"收割",whole:!0}),N({id:"potionHeal",stat:"potionHeal",range:[.08,.15],scale:"pct",slots:["chest","legs","amulet"],weight:3,text:"藥劑回復提高 {v}",adj:"釀造師"}),N({id:"potionCharges",stat:"potionCharges",range:[1,1],scale:"none",slots:["legs"],weight:1,text:"藥劑攜帶量 +{v}",adj:"多袋",whole:!0,minIlvl:15}),N({id:"goldFind",stat:"goldFind",range:[.1,.2],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"+{v} 閃金獲得",adj:"喜鵲"}),N({id:"magicFind",stat:"magicFind",range:[.08,.15],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"+{v} 精良收穫機率",adj:"幸運"}),N({id:"xpPct",stat:"xpPct",range:[.04,.08],scale:"pct",slots:["helm","amulet"],weight:2,text:"+{v} 經驗",adj:"勤學"}),N({id:"statusDuration",stat:"statusDuration",range:[.06,.12],scale:"pct",slots:["weapon","gloves","amulet"],weight:2,text:"你造成的效果持續延長 {v}",adj:"餘留"}),N({id:"rank",stat:"ranks",range:[1,2],scale:"none",slots:["helm","amulet","gloves","weapon"],weight:5,text:"{skill} +{v}",adj:"博學",whole:!0}),N({id:"rankCore",stat:"ranks",range:[1,1],scale:"none",slots:["amulet"],weight:2,text:"核心技能 +{v}",adj:"學者",whole:!0,category:"core",minIlvl:20}),N({id:"rankBasic",stat:"ranks",range:[1,1],scale:"none",slots:["amulet","gloves"],weight:2,text:"基礎技能 +{v}",adj:"訓練有素",whole:!0,category:"basic",minIlvl:10})],fa=Object.fromEntries(ls.map(a=>[a.id,a]));function ho(a,e,t){const[o,s]=a.range;let n=o+(s-o)*e;const r=Math.max(0,t-1);return a.scale==="flat"?n*=1+.2*r:a.scale==="attr"?n*=1+.12*r:a.scale==="pct"&&(n*=1+.008*r),a.whole&&(n=Math.max(1,Math.round(n))),n}const La=["any"],Cn=[{id:"bulwark",name:"壁壘",desc:"持有護盾時，你造成的傷害增加 {v}（×）。",range:[.1,.2],format:"pct",slots:["chest","offhand","amulet","helm"],effects:a=>[{kind:"stat",stat:"damage",value:a,more:!0,when:"barrier"}]},{id:"wayfarer",name:"旅人",desc:"+{v} 移動速度。",range:[.1,.18],format:"pct",slots:["boots","amulet","legs"],effects:a=>[D("moveSpeed",a)]},{id:"hearthward",name:"爐心守護",desc:"令你生命降至 35% 以下的一擊，會給予相當於生命 {v} 的護盾。每 30 秒一次。",range:[.2,.35],format:"pct",slots:Ai,effects:a=>[{kind:"trigger",on:"hurt",when:"injured",icd:30,actions:[{do:"barrier",pct:a,duration:6}]}]},{id:"thirsting",name:"嗜血",desc:"暴擊回復生命的 {v}。",range:[.01,.02],format:"pct",slots:["weapon","gloves","ring"],effects:a=>[{kind:"trigger",on:"crit",icd:.3,actions:[{do:"heal",pct:a}]}]},{id:"elderbane",name:"長老剋星",desc:"你對精英傷害增加 {v}（×）。",range:[.15,.3],format:"pct",slots:["weapon","amulet","ring","gloves"],effects:a=>[D("dmgVsElite",a,!0)]},{id:"magpie",name:"喜鵲",desc:"+{v} 閃金獲得與精良收穫機率。",range:[.2,.4],format:"pct",slots:["helm","ring","amulet"],effects:a=>[D("goldFind",a),D("magicFind",a*.6)]},{id:"stormcall",name:"喚風暴者",desc:"暴擊召喚閃電擊中目標，造成 {v} 武器傷害。",range:[.6,1.2],format:"pct",slots:["weapon","gloves","amulet"],effects:a=>[{kind:"trigger",on:"crit",icd:.5,actions:[{do:"explode",radius:1.6,coef:a,element:"storm"}]}]},{id:"frostbitten",name:"凍傷",desc:"你的命中令敵人冰緩 {v}。",range:[.08,.15],format:"pct",slots:["weapon","gloves","ring","boots"],effects:a=>[{kind:"onHit",status:"chill",duration:3,potency:a}]},{id:"kindled",name:"點燃",desc:"你的命中 有 20% 機率令敵人燃燒，3 秒內造成該擊 {v} 傷害。",range:[.5,1],format:"pct",slots:["weapon","gloves","ring"],effects:a=>[{kind:"onHit",status:"burn",chance:.2,duration:3,potency:a}]},{id:"twinblade",name:"雙刃",classes:["warden"],desc:"橫掃第二次打擊，造成 {v} 傷害。",range:[.4,.7],format:"pct",slots:["weapon","gloves","amulet"],effects:a=>[M("cleave","echo","set",a)]},{id:"earthwake",name:"裂地尾跡",classes:["warden"],desc:"躍擊留下燃燒地面 3 秒，每秒兩次造成 {v} 武器傷害。",range:[.3,.6],format:"pct",slots:["boots","legs","weapon"],effects:a=>[M("leap","zoneDur","set",3),M("leap","zoneCoef","set",a),M("leap","zoneFire","set",1)]},{id:"unending",name:"無盡旋風",classes:["warden"],desc:"旋風斬旋轉兩次，消耗減少 {v}。",range:[.1,.25],format:"pct",slots:["weapon","amulet","chest"],effects:a=>[M("whirl","echo","set",1),M("whirl","cost","mul",1-a)]},{id:"ironbound",name:"鐵縛",classes:["warden"],desc:"鐵皮的護盾強度提高 {v}，並令你振奮。",range:[.2,.4],format:"pct",slots:Ai,effects:a=>[M("ironhide","pct","mul",1+a),ce("ironhide",Ce("rally",5,.2))]},{id:"trefoil",name:"三葉草",classes:["emberwright"],desc:"燼火彈多擲出 {v} 團火焰。",range:[1,2],format:"int",slots:["weapon","amulet","gloves"],effects:a=>[M("emberbolt","count","add",Math.round(a))]},{id:"glacier",name:"冰川之心",classes:["emberwright"],desc:"冰槍凍結敵人 {v}。",range:[.8,1.5],format:"sec",slots:["weapon","amulet","helm"],effects:a=>[M("icelance","freeze","set",a)]},{id:"tempest",name:"風暴",classes:["emberwright"],desc:"連鎖閃電多跳躍 {v} 次。",range:[2,4],format:"int",slots:["weapon","gloves","ring"],effects:a=>[M("chainlightning","jumps","add",Math.round(a))]},{id:"inkwell",name:"墨井",classes:["emberwright"],desc:"墨落在第一團周圍多落下 {v} 團墨。",range:[1,2],format:"int",slots:["weapon","amulet","chest"],effects:a=>[M("inkfall","count","add",Math.round(a)),M("inkfall","scatter","set",2.6)]},{id:"splitting",name:"分裂",classes:["strider"],desc:"速射多射出 {v} 支箭。",range:[1,2],format:"int",slots:["weapon","gloves","offhand"],effects:a=>[M("quickshot","count","add",Math.round(a)),M("quickshot","spread","set",.12)]},{id:"hailstorm",name:"冰雹風暴",classes:["strider"],desc:"箭扇多射出 {v} 支箭，且箭會穿透一名敵人。",range:[2,3],format:"int",slots:["weapon","offhand","amulet"],effects:a=>[M("arrowfan","count","add",Math.round(a)),M("arrowfan","pierce","add",1)]},{id:"nightstep",name:"夜步",classes:["strider"],desc:"翻滾給予加速：3 秒內速度提高 {v}。",range:[.2,.4],format:"pct",slots:["boots","legs","chest"],effects:a=>[ce("tumble",Ce("haste",3,a))]},{id:"viper",name:"毒蛇",classes:["strider"],desc:"你造成的毒素傷害增加 {v}（×）。",range:[.2,.4],format:"pct",slots:["weapon","gloves","ring"],effects:a=>[D("dmgPoison",a,!0)]}],Pi=Object.fromEntries(Cn.map(a=>[a.id,a])),Ei=[{id:"hearthkeeper",name:"守爐人守護",base:"shield",classes:["warden"],minIlvl:8,affixes:["might","life","armorPct"],flavor:"在爐心鎮一扇門上掛了一百個冬天。",power:{id:"u_hearthkeeper",name:"",desc:"盾擊打擊兩次，暈眩機率提高 {v}。",range:[.15,.3],format:"pct",slots:La,effects:a=>[M("bash","hits","set",2),M("bash","stunChance","add",a)]}},{id:"ashenstaff",name:"灰燼法杖",base:"staff",classes:["emberwright"],minIlvl:8,affixes:["mind","dmgFire","critChance"],flavor:"握在手中溫暖，即使在雪中。",power:{id:"u_ashenstaff",name:"",desc:"你擊殺的敵人爆成餘燼，造成 {v} 武器傷害。",range:[.8,1.4],format:"pct",slots:La,effects:a=>[{kind:"trigger",on:"kill",actions:[{do:"explode",radius:2.4,coef:a,element:"fire"}]}]}},{id:"wayboots",name:"長路之靴",base:"boots",minIlvl:5,affixes:["vigor","moveSpeed","dodge"],flavor:"換鞋底的次數多得數不清。",power:{id:"u_wayboots",name:"",desc:"閃避後，你的下一次攻擊傷害增加 {v}（×）。",range:[.4,.7],format:"pct",slots:La,effects:a=>[ce("evade",Ce("ambush",3,a,1))]}},{id:"starglass",name:"星玻璃戒指",base:"ring",minIlvl:12,affixes:["critChance","critDamage","grace"],flavor:"一小片鑲在黃銅中的夜空。",power:{id:"u_starglass",name:"",desc:"暴擊令你的冷卻減少 {v}。",range:[.2,.4],format:"sec",slots:La,effects:a=>[{kind:"trigger",on:"crit",icd:.4,actions:[{do:"cooldowns",seconds:a}]}]}},{id:"bottomless",name:"無底箭袋",base:"quiver",classes:["strider"],minIlvl:10,affixes:["grace","attackSpeed","dmgVsDistant"],flavor:"無人見過底部。也無人認真找過。",power:{id:"u_bottomless",name:"",desc:"你的箭與弩箭多穿透 {v} 名敵人。",range:[1,2],format:"int",slots:La,effects:a=>[{kind:"param",tag:"projectile",key:"pierce",op:"add",value:Math.round(a)}]}},{id:"longwalk",name:"長途跋涉之冠",base:"hood",minIlvl:20,affixes:["allAttrs","xpPct","lifePct"],flavor:"以每個地區的一根線織成。",power:{id:"u_longwalk",name:"",desc:"你所知的每個技能 +{v}。",range:[1,1],format:"int",slots:La,effects:a=>[{kind:"ranks",value:Math.round(a)}]}}],qi=Object.fromEntries(Ei.map(a=>[a.id,a])),uo={common:{name:"普通",affixes:[0,0],sell:1},magic:{name:"魔法",affixes:[1,2],sell:2},rare:{name:"稀有",affixes:[3,4],sell:4},legendary:{name:"傳奇",affixes:[3,3],sell:8},unique:{name:"獨特",affixes:[3,3],sell:10}},Ft=Object.fromEntries([{id:"sprout_leaf",name:"芽葉",desc:"仍有點扭動。",value:4,color:[116,168,90]},{id:"puff_spore",name:"噴孢",desc:"別在它附近打噴嚏。",value:6,color:[224,92,70]},{id:"hog_bristle",name:"豬鬃",desc:"硬如釘子。",value:9,color:[176,128,84]},{id:"wisp_ember",name:"靈火餘燼",desc:"觸手冰涼。",value:12,color:[136,180,216]},{id:"crag_shard",name:"岩片",desc:"敲擊時會嗡鳴。",value:18,color:[150,142,132]},{id:"snap_claw",name:"咬合爪",desc:"小心手指。",value:8,color:[226,176,52]},{id:"scrap",name:"鐵屑",desc:"普通與魔法裝備的殘餘。鐵匠需要它。",value:2,color:[150,142,132]},{id:"thread",name:"鍍金線",desc:"從稀有裝備中取出。用於附魔。",value:6,color:[226,176,52]},{id:"inkstone",name:"墨石",desc:"一滴凝固的黑暗。傳奇裝備遺留之物。",value:20,color:[74,77,94]}].map(a=>[a.id,a])),gd=["荊棘","幽暗","爐心","灰","棘","黃昏","餘燼","霜","風暴","苔","鐵","空洞","鷦鷯","野薔薇","墨","燈籠","灰燼","牛脂","渡鴉","蕨","羽筆","鹽沼","落葉松","紅隼"],vd={weapon:["咬","刃","獠牙","歌","劫掠者","低語","印記","怨恨","棘"],offhand:["守護","壁壘","牆","眼","燈","守護者"],helm:["冠","兜帽","眉","面容","兜帽"],chest:["外衣","披風","殼","獸皮","甲殼"],gloves:["握柄","抓握","觸摸","指節","拳"],legs:["步伐","護腿","裹布","脛甲"],boots:["踏步","步","路","小徑","鞋跟"],amulet:["護符","吊墜盒","心","信物","護身符"],ring:["環","帶","盤繞","圓","印章"]},bd=78;class xd{game;batches=new Map;frame;lights=[];mark=null;markFollow=null;tick=-1;smooth=!1;constructor(e){this.game=e,this.frame={camera:e.camera,env:e.env,focus:[0,0,0],time:0,timeTwos:0,far:600,dpr:1,look:e.look,casters:new Float32Array(ve.MAX_CASTERS*4),casterCount:0,lightPos:new Float32Array(ve.MAX_LIGHTS*4),lightCol:new Float32Array(ve.MAX_LIGHTS*3),lightCount:0,batches:this.batches,fx:e.fx,reveal:[0,0,0,0]}}batch(e){let t=this.batches.get(e);return t||this.batches.set(e,t={data:new Float32Array(Pa*16),count:0}),t}build(e){const t=this.game,o=t.player,s=this.frame,n=t.camera;for(const f of this.batches.values())f.count=0;const r=t.entities.list,i=[],l=Math.floor(e*12),c=this.smooth||l!==this.tick;this.tick=l,s.timeTwos=this.smooth?e:l/12;const d=t.settings.flashes&&!t.reducedMotion;for(let f=0;f<r.length;f++){const u=r[f],m=Math.hypot(u.x-o.x,u.z-o.z);if(m>bd||u.grow<=.01)continue;const x=t.world.chunk(Math.floor(u.x/le.CHUNK),Math.floor(u.z/le.CHUNK)).height[((Math.floor(u.z)&le.CHUNK-1)*le.CHUNK+(Math.floor(u.x)&le.CHUNK-1))*4+1];u.shade+=(1-x*.75-u.shade)*.12;const v=this.batch(u.archetype);if((v.count+1)*Pa>v.data.length){const S=new Float32Array(v.data.length*2);S.set(v.data),v.data=S}const y=v.data,g=v.count++*Pa,b=u.colors,w=u.scale*u.grow;y[g]=u.x,y[g+1]=u.y+u.lift,y[g+2]=u.z,y[g+3]=w,(c||u.pose===void 0)&&(u.pose=[u.yaw,u.walk,u.action,u.actionT]),y[g+4]=u.pose[0],y[g+5]=u.pose[1],y[g+6]=u.pose[2],y[g+7]=u.pose[3],y[g+8]=u.seed,y[g+9]=d?u.flash:u.flash*.3,y[g+10]=u.shade,y[g+11]=(u.ghost?1:0)+(u.hover||u===o.target?2:0);const k=u.tint,_=k?.45:0;y[g+12]=b[0][0]+(k?(k[0]-b[0][0])*_:0),y[g+13]=b[0][1]+(k?(k[1]-b[0][1])*_:0),y[g+14]=b[0][2]+(k?(k[2]-b[0][2])*_:0),y[g+15]=u.kind==="drop"?0:u.move,y[g+16]=b[1][0],y[g+17]=b[1][1],y[g+18]=b[1][2],y[g+19]=u.extra,y[g+20]=b[2][0],y[g+21]=b[2][1],y[g+22]=b[2][2],y[g+23]=(u.kind==="player"?yd(u):0)+8*(u.face??0),u.kind!=="drop"&&u.kind!=="missile"&&m<45&&i.push({e:u,dist:m})}i.sort((f,u)=>f.dist-u.dist),s.casterCount=Math.min(i.length,ve.MAX_CASTERS);for(let f=0;f<s.casterCount;f++){const u=i[f].e,m=Math.max(u.radius,u.height*.33)*u.scale*u.grow;s.casters.set([u.x,u.y+m*1.05+u.lift+(u.archetype==="wisp"?.6:0),u.z,m],f*4)}(e-(this._lightsAt??-1)>=.12&&(this._lightsAt=e,this.collectLights())),this.markTarget();const p=n.project(o.x,o.y+.8,o.z);return p&&!t.paused&&!o.dead?(s.reveal[0]=p.x*2-1,s.reveal[1]=1-p.y*2,s.reveal[2]=.3,s.reveal[3]=Math.hypot(n.pos[0]-o.x,n.pos[1]-o.y-.8,n.pos[2]-o.z)):s.reveal[2]=0,s.time=e,s.focus=n.target,t.fx.write(),(e-(this._miniAt??-1)>=.25&&(this._miniAt=e,this.minimap())),s}minimap(){const e=this.game,t=e.player,o=e.renderer.minimap,s=t.char.journey;o.clear(),o.player=[t.x,t.z,t.yaw];const n=Math.max(8,o.rect[2]*o.rect[3]-7),r=(l,c,d,p)=>{const f=l-t.x,u=c-t.z,m=Math.hypot(f,u),x=m>n?n/m:1;o.add(t.x+f*x,t.z+u*x,d,p)};if(e.world===e.overworld){for(const d in s.known)r(s.known[d][0],s.known[d][1],5,2.8);const l=s.bounty;l&&l.x!==void 0&&l.have<l.need&&r(l.x,l.z,4,3.4),s.satchel&&r(s.satchel.x,s.satchel.z,3,3.2);for(const d of t.char.survival.campfires)r(d.x,d.z,3,3.4);const c=e.discover.lead;c&&!s.known[c.key]&&r(c.x,c.z,5,2.2);for(const d of e.world.sites.inRange(t.x,t.z,110))o.add(d.x,d.z,d.kind==="dungeon"?4:2,d.kind==="town"||d.kind==="dungeon"?4:3.2)}else{const l=e.zones.goal();l&&r(l.x,l.z,4,3.4)}for(const l of e.entities.list)if(l.kind==="npc")o.add(l.x,l.z,1,2.6);else if(l.kind==="monster"&&!l.dead){const c=l,d=s.bounty&&s.bounty.monster===c.defId;o.add(c.x,c.z,d||c.boss?4:0,c.boss?4:c.elite?3:2)}else l.kind==="drop"&&o.add(l.x,l.z,3,l.rarity==="legendary"||l.rarity==="unique"?2.4:1.4)}collectLights(){const e=this.game,t=e.player,o=this.frame,s=e.env.night,n=this.lights;n.length=0,e.world.forEachProp(t.x,t.z,44,r=>{const i=r.def.light;if(!i)return;const l=i.always?.3+.7*s:s;if(l<.05)return;const c=-Math.sin(r.rot),d=Math.cos(r.rot),p=i.forward||0;n.push({x:r.x+c*p,y:r.y+i.y*r.scale,z:r.z+d*p,r:i.radius,k:l*(i.always?.55:1)})});for(const r of e.monsters)r.def.glow&&!r.dead&&s>.05&&n.push({x:r.x,y:r.y+1,z:r.z,r:4.5,k:s*.7});for(const r of t.char.survival.campfires){const i=Math.max(.25,Math.min(1,r.left/90));n.push({x:r.x,y:e.world.surface(r.x,r.z)+.9,z:r.z,r:5+6*i,k:i*(.6+1.1*s)})}for(const r of e.fx.lights)n.push({x:r.x,y:r.y,z:r.z,r:r.r,k:r.life/r.max*(.25+.75*s)});for(const r of n)r.d=Math.hypot(r.x-t.x,r.z-t.z);n.sort((r,i)=>r.d-i.d),o.lightCount=Math.min(n.length,ve.MAX_LIGHTS);for(let r=0;r<o.lightCount;r++){const i=n[r];o.lightPos.set([i.x,i.y,i.z,i.r],r*4),o.lightCol.set([i.k,0,0],r*3)}}markTarget(){const e=this.game,t=e.player.target;if(this.mark&&(!t||this.markFollow!==t)&&(e.fx.release(this.mark),this.mark=null,this.markFollow=null),t&&!this.mark&&t.kind!=="drop"){const o=t.kind==="monster"?[.84,.28,.2]:[.33,.42,.61];this.mark=e.fx.spawn("mark",t.x,t.y,t.z,{size:t.radius*2.1+.25,color:o,ground:!0,hold:!0,follow:t,dy:.1,alpha:1.2}),this.markFollow=t}}}function yd(a){const e=a.char.equipment.mainhand?xe[a.char.equipment.mainhand.base]:null,t=a.char.equipment.offhand?xe[a.char.equipment.offhand.base]:null;let o=0;return t?.type==="shield"&&(o+=1),e?.hands===2&&(e.type==="greatsword"||e.type==="greataxe")&&(o+=2),a.char.classId==="strider"&&e?.type==="dagger"&&(o+=4),o}const Tn=["might","grace","vigor","mind"],wd=["common","magic","rare","legendary","unique"],Ri=["helm","chest","gloves","legs","boots","amulet","ring1","ring2","mainhand","offhand"],Li={id:"warden",name:"守望者",tagline:"爐心的盾",about:"鋼鐵與固執。守望者近身作戰，每次揮擊或受擊都獲得決意，再以決意施展橫掃群敵的斬擊。",primary:"might",resource:{name:"決意",max:100,regen:0,startFull:!1,onHurt:1.2,decay:[6,4],color:"#b3341f"},weapons:["sword","axe","mace","greatsword","greataxe"],offhands:["shield"],kit:0,pencils:[[214/255,70/255,52/255],[84/255,108/255,156/255],[122/255,62/255,44/255]],start:["strike","cleave"],gear:["sword","jerkin"],skills:[{id:"strike",name:"打擊",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"slash",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.95,generate:12,castTime:.42,reach:1.9,arc:.3,targets:1,hits:1},desc:"樸實快速的一擊，造成 {coef} 武器傷害。產生 {generate} 決意。",enhance:{desc:"多產生 4 決意，每次命中回復 1% 生命。",effects:[M("strike","generate","add",4),zi("strike",qa(.01))]},upgrades:[{name:"破甲打擊",desc:"打擊令敵人易傷 2 秒。",effects:[M("strike","vuln","set",2)]},{name:"掃擊",desc:"打擊擊中你前方寬弧內的每名敵人。",effects:[M("strike","targets","set",8),M("strike","arc","set",-.2)]}]},{id:"bash",name:"盾擊",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"shield",behavior:"melee",anim:"swing",targeting:"enemy",range:1.6,params:{coef:.75,generate:10,castTime:.46,reach:1.8,arc:.3,targets:1,hits:1,stun:1,stunChance:.25,knock:1.5},desc:"猛擊敵人造成 {coef} 武器傷害，有 {stunChance} 機率暈眩 {stun} 秒。產生 {generate} 決意。",enhance:{desc:"暈眩機率提高 20%。",effects:[M("bash","stunChance","add",.2)]},upgrades:[{name:"踉蹌盾擊",desc:"盾擊將敵人遠遠擊退。",effects:[M("bash","knock","set",7)]},{name:"穩固盾擊",desc:"每次盾擊給予相當於生命 4% 的護盾，持續 3 秒。",effects:[ce("bash",Ci(.04,3))]}]},{id:"cleave",name:"橫掃",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"cleave",behavior:"melee",anim:"swing",targeting:"direction",range:2.6,params:{coef:1.6,cost:30,castTime:.48,hitAt:.5,reach:3,arc:0,targets:12,hits:1,knock:1.8,heavy:1},desc:"橫斬前方一切，造成 {coef} 武器傷害。",enhance:{desc:"橫掃範圍增加五分之一。",effects:[M("cleave","reach","mul",1.2)]},upgrades:[{name:"撕裂橫掃",desc:"被擊中的敵人流血，4 秒內承受該擊 60% 傷害。",effects:[M("cleave","bleed","set",.6),M("cleave","bleedDur","set",4)]},{name:"圓滿橫掃",desc:"橫掃斬遍你周圍一圈，傷害減少 10%。",effects:[M("cleave","arc","set",-1),M("cleave","coef","mul",.9)]}]},{id:"whirl",name:"旋風斬",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"spiral",behavior:"nova",anim:"swing",targeting:"self",range:0,params:{coef:1.25,cost:32,castTime:.5,hitAt:.5,radius:2.7,knock:1},desc:"揮舞武器旋轉，擊中周圍一切，造成 {coef} 武器傷害。",enhance:{desc:"旋風斬範圍增加四分之一。",effects:[M("whirl","radius","mul",1.25)]},upgrades:[{name:"風暴之眼",desc:"旋風斬將敵人拉向你。",effects:[M("whirl","pull","set",1),M("whirl","knock","set",0)]},{name:"回氣",desc:"旋風斬每擊中一名敵人，回復 4 決意。",effects:[M("whirl","genPerHit","add",4)]}]},{id:"rally",name:"振奮吶喊",category:"defensive",tags:["defensive","shout","buff"],element:"physical",icon:"horn",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"rally",params:{cooldown:18,castTime:.4,duration:6,potency:.2},desc:"一聲吶喊令你堅定：{duration} 秒內承受傷害減少 {potency}，決意獲得量增加 40%。",enhance:{desc:"冷卻縮短 4 秒。",effects:[M("rally","cooldown","add",-4)]},upgrades:[{name:"激昂吶喊",desc:"同時回復 15% 生命。",effects:[ce("rally",qa(.15))]},{name:"疾行吶喊",desc:"同時獲得加速：6 秒內速度提高 20%。",effects:[ce("rally",Ce("haste",6,.2))]}]},{id:"ironhide",name:"鐵皮",category:"defensive",tags:["defensive","buff"],element:"physical",icon:"armor",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.35,pct:.25,duration:5},desc:"如古樹皮般硬化：獲得相當於生命 {pct} 的護盾，持續 {duration} 秒。",enhance:{desc:"護盾強度增加生命的 10%。",effects:[M("ironhide","pct","add",.1)]},upgrades:[{name:"鐵倒鉤",desc:"護盾存在期間，攻擊者承受每次打擊一半的反傷。",effects:[ce("ironhide",Ce("thorns",5,.5))]},{name:"不屈",desc:"你不可阻擋 5 秒。",effects:[ce("ironhide",Ce("unstoppable",5))]}]},{id:"leap",name:"躍擊",category:"mobility",tags:["mobility","movement","area","physical"],element:"physical",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:8,params:{cooldown:12,castTime:.55,distance:8,radius:2.6,coef:1.1,knock:2},desc:"躍至最多 {distance} 步外，落地對周圍造成 {coef} 武器傷害。",enhance:{desc:"冷卻縮短 3 秒。",effects:[M("leap","cooldown","add",-3)]},upgrades:[{name:"撼地者",desc:"落地暈眩 1.5 秒。",effects:[M("leap","stun","set",1.5)]},{name:"重壓落地",desc:"落地令敵人易傷 3 秒。",effects:[M("leap","vuln","set",3)]}]},{id:"charge",name:"衝鋒",category:"mobility",tags:["mobility","movement","physical"],element:"physical",icon:"charge",behavior:"dash",anim:"lunge",targeting:"direction",range:9,params:{cooldown:10,distance:9,speed:24,width:1.3,coef:.8,knock:4,invuln:.3},desc:"向前衝鋒 {distance} 步，撞開沿途一切，造成 {coef} 武器傷害。",enhance:{desc:"冷卻縮短 2 秒。",effects:[M("charge","cooldown","add",-2)]},upgrades:[{name:"一往無前",desc:"衝鋒給予 20 決意。",effects:[M("charge","generate","add",20)]},{name:"攻城槌",desc:"衝鋒傷害加倍。",effects:[M("charge","coef","mul",2)]}]},{id:"earthsplitter",name:"裂地擊",category:"mastery",tags:["mastery","area","physical"],element:"physical",icon:"quake",behavior:"blast",anim:"swing",targeting:"ground",range:7,params:{cooldown:9,castTime:.5,radius:3,delay:.45,coef:2.4,knock:2,heavy:1},desc:"劈開瞄準處的地面；片刻後爆裂，造成 {coef} 武器傷害。",enhance:{desc:"爆裂範圍擴大五分之一。",effects:[M("earthsplitter","radius","mul",1.2)]},upgrades:[{name:"碎地",desc:"地面保持碎裂 4 秒，令敵人緩速 40%。",effects:[M("earthsplitter","zoneDur","set",4),M("earthsplitter","zoneSlow","set",.4)]},{name:"餘震",desc:"地面第二次爆裂，造成 60% 傷害。",effects:[M("earthsplitter","echo","set",.6)]}]},{id:"brand",name:"爐火印記",category:"mastery",tags:["mastery","buff","fire"],element:"fire",icon:"flame",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"brand",params:{cooldown:20,castTime:.4,duration:8,potency:.2},desc:"點燃武器 {duration} 秒：攻擊速度提高 {potency} 並令敵人燃燒。",enhance:{desc:"持續時間延長 4 秒。",effects:[M("brand","duration","add",4)]},upgrades:[{name:"灼印",desc:"你對燃燒敵人傷害增加 15%（×）。",effects:[D("dmgVsBurning",.15,!0)]},{name:"銳印",desc:"印記同時給予鷹眼：10 秒內暴擊機率 +10%。",effects:[ce("brand",Ce("hawkeye",10,.1))]}]},{id:"laststand",name:"背水一戰",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"banner",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"laststand",params:{cooldown:60,castTime:.5,duration:10,potency:1},desc:"站穩腳步。{duration} 秒內造成傷害增加 50%（×），承受傷害減少 30%。",enhance:{desc:"冷卻縮短 15 秒。",effects:[M("laststand","cooldown","add",-15)]},upgrades:[{name:"不死",desc:"同時回復 30% 生命。",effects:[ce("laststand",qa(.3))]},{name:"無盡",desc:"持續時間延長 5 秒。",effects:[M("laststand","duration","add",5)]}]},{id:"avalanche",name:"雪崩",category:"ultimate",tags:["ultimate","area","physical"],element:"physical",icon:"meteor",behavior:"blast",anim:"swing",targeting:"self",range:0,params:{cooldown:50,castTime:.55,radius:2.5,delay:.5,coef:2.6,count:6,scatter:5,stagger:.22,knock:2,heavy:1},desc:"令山坡崩落：{count} 塊巨石落在你周圍，各造成 {coef} 武器傷害。",enhance:{desc:"巨石 +2。",effects:[M("avalanche","count","add",2)]},upgrades:[{name:"暈眩石",desc:"每塊巨石暈眩 2 秒。",effects:[M("avalanche","stun","set",2)]},{name:"磨刀石",desc:"每塊巨石令敵人易傷 4 秒。",effects:[M("avalanche","vuln","set",4)]}]}],passives:[{id:"toughskin",name:"堅韌皮膚",cluster:"basic",max:3,effects:[D("lifePct",.04)],desc:"每階生命上限 +4%。",icon:"heart"},{id:"quickhands",name:"快手",cluster:"basic",max:3,effects:[D("attackSpeed",.04)],desc:"每階攻擊速度 +4%。",icon:"hands"},{id:"heavyhand",name:"重手",cluster:"core",max:3,effects:[D("dmgPhysical",.08)],desc:"每階物理傷害 +8%。",icon:"fist"},{id:"bloodletter",name:"放血者",cluster:"core",max:3,effects:[D("dmgVsBleeding",.1)],desc:"每階對流血敵人的傷害 +10%。",icon:"drop"},{id:"ironwill",name:"鐵意志",cluster:"defensive",max:3,effects:[D("armorPct",.1)],desc:"每階護甲 +10%。",icon:"armor"},{id:"stalwart",name:"堅毅",cluster:"defensive",max:3,effects:[D("resistAll",.04)],desc:"每階全元素抗性 +4%。",icon:"shield"},{id:"momentum",name:"勢頭",cluster:"mobility",max:3,effects:[D("moveSpeed",.04)],desc:"每階移動速度 +4%。",icon:"boot"},{id:"executioner",name:"處決者",cluster:"mastery",max:3,effects:[D("dmgVsInjured",.12)],desc:"每階對生命低於 35% 敵人的傷害 +12%。",icon:"skull"},{id:"brute",name:"蠻力",cluster:"mastery",max:3,effects:[D("critDamage",.12)],desc:"每階暴擊傷害 +12%。",icon:"burst"},{id:"warhorn",name:"舊戰號",cluster:"ultimate",max:3,effects:[D("cdr",.04)],desc:"每階冷卻時間縮短 4%。",icon:"horn"}],keys:[{id:"unbroken",name:"不破",effects:[{kind:"stat",stat:"damageTaken",value:-.15,more:!0,when:"resourceHigh"}],desc:"當你保留至少一半決意時，承受傷害減少 15%（×）。",icon:"shield"},{id:"bloodrage",name:"血怒",effects:[Si(Ce("bloodrage",6,0,1))],desc:"每次擊殺獲得血怒 6 秒：傷害增加 5%（×），可疊加 5 次。",icon:"drop"},{id:"wrath",name:"爐心之怒",effects:[Si(Ra(6)),D("dmgCore",.2,!0)],desc:"核心技能傷害增加 20%（×），每次擊殺給予 6 決意。",icon:"flame"}]},$i={id:"emberwright",name:"燼火術士",tagline:"古火守護者",about:"火焰、冰霜與風暴，皆從空氣中汲取。燼火術士保持距離，消耗自行回復的專注，一次燒灼、凍結並電擊整群敵人。",primary:"mind",resource:{name:"專注",max:100,regen:8,startFull:!0,color:"#48608f"},weapons:["staff","wand"],offhands:["focus"],kit:2,pencils:[[84/255,108/255,156/255],[214/255,70/255,52/255],[226/255,188/255,130/255]],start:["spark","emberbolt"],gear:["staff","robe"],skills:[{id:"spark",name:"火花",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1,generate:10,castTime:.6,speed:24,radius:.35,life:.7,count:1,spread:.18,pierce:0},desc:"彈出一點火花，咬住第一個敵人造成 {coef} 武器傷害。產生 {generate} 專注。",enhance:{desc:"火花多穿透一名敵人。",effects:[M("spark","pierce","add",1)]},upgrades:[{name:"分叉火花",desc:"三點火花扇形射出，各造成 60% 傷害。",effects:[M("spark","count","set",3),M("spark","coef","mul",.6)]},{name:"弧光火花",desc:"火花跳向附近另外 2 名敵人。",effects:[M("spark","chain","set",2)]}]},{id:"frostshard",name:"霜片",category:"basic",tags:["basic","ranged","projectile","frost"],element:"frost",icon:"shard",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1.02,generate:10,castTime:.64,speed:18,radius:.4,life:.8,count:1,spread:.15,pierce:0,chill:.22},desc:"一枚冰片造成 {coef} 武器傷害並冰緩 {chill}。冰緩足夠便會凍結。產生 {generate} 專注。",enhance:{desc:"冰緩效果提高 15%。",effects:[M("frostshard","chill","add",.15)]},upgrades:[{name:"碎裂",desc:"對凍結或暈眩敵人傷害增加 40%（×）。",effects:[M("frostshard","moreVsCC","set",.4)]},{name:"碎片",desc:"命中時爆裂，擊中附近敵人造成 40% 傷害。",effects:[M("frostshard","explode","set",1.5),M("frostshard","explodeCoef","set",.4)]}]},{id:"emberbolt",name:"燼火彈",category:"core",tags:["core","ranged","projectile","fire"],element:"fire",icon:"bolt",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:2.3,cost:26,castTime:.72,speed:17,radius:.5,life:.85,count:1,spread:.13,pierce:0,explode:1.6,explodeCoef:.5,burn:.4,burnDur:3},desc:"擲出一團火焰，在第一個敵人身上爆裂造成 {coef} 武器傷害，濺射周圍 {explodeCoef} 並令敵人燃燒。",enhance:{desc:"爆裂範圍擴大 30%。",effects:[M("emberbolt","explode","mul",1.3)]},upgrades:[{name:"雙燼",desc:"擲出兩團相隔稍遠的火焰。",effects:[M("emberbolt","count","set",2)]},{name:"餘焰",desc:"燃燒威力加倍，持續時間延長 2 秒。",effects:[M("emberbolt","burn","mul",2),M("emberbolt","burnDur","add",2)]}]},{id:"icelance",name:"冰槍",category:"core",tags:["core","ranged","projectile","frost"],element:"frost",icon:"lance",behavior:"projectile",anim:"cast",targeting:"direction",range:16,params:{coef:2.15,cost:28,castTime:.74,speed:26,radius:.45,life:.9,count:1,spread:.2,pierce:99,chill:.3},desc:"一柄冰槍貫穿直線上每名敵人，造成 {coef} 武器傷害並冰緩 {chill}。",enhance:{desc:"對冰緩敵人傷害增加 30%（×）。",effects:[M("icelance","moreVsChilled","set",.3)]},upgrades:[{name:"槍雨",desc:"三柄冰槍扇形射出，各造成 70% 傷害。",effects:[M("icelance","count","set",3),M("icelance","coef","mul",.7)]},{name:"霜槍",desc:"凍結已冰緩的敵人 1.2 秒。",effects:[M("icelance","freezeChilled","set",1.2)]}]},{id:"chainlightning",name:"連鎖閃電",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:11,params:{coef:1.75,cost:30,castTime:.7,jumps:4,jumpRange:6,falloff:.9},desc:"閃電擊中敵人造成 {coef} 武器傷害，再跳向另外 {jumps} 名敵人。",enhance:{desc:"跳向另外 2 名敵人。",effects:[M("chainlightning","jumps","add",2)]},upgrades:[{name:"聚風暴",desc:"每次躍擊比上一次強 15%，而非減弱。",effects:[M("chainlightning","falloff","set",1.15)]},{name:"過載",desc:"令敵人易傷 2 秒。",effects:[M("chainlightning","vuln","set",2)]}]},{id:"mend",name:"療癒",category:"defensive",tags:["defensive","heal"],element:"poison",icon:"heart",behavior:"heal",anim:"cast",targeting:"self",range:0,params:{cooldown:14,cost:16,castTime:.5,pct:.34,duration:3},desc:"縫合傷口：{duration} 秒內回復生命的 {pct}。",enhance:{desc:"多回復三分之一。",effects:[M("mend","pct","mul",1.33)]},upgrades:[{name:"白紙",desc:"同時令你不可阻擋 2 秒，掙脫一切束縛。",effects:[ce("mend",Ce("unstoppable",2))]},{name:"清明心智",desc:"同時回復 30 專注。",effects:[ce("mend",Ra(30))]}]},{id:"frostward",name:"霜盾",category:"defensive",tags:["defensive","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.4,radius:3.2,coef:.7,freeze:1.2,barrierPct:.2,barrierDur:5},desc:"一圈寒霜：{radius} 步內敵人承受 {coef} 武器傷害並凍結 {freeze} 秒，你獲得相當於生命 {barrierPct} 的護盾。",enhance:{desc:"圓環擴大四分之一。",effects:[M("frostward","radius","mul",1.25)]},upgrades:[{name:"厚霜",desc:"護盾強度增加生命的 15%。",effects:[M("frostward","barrierPct","add",.15)]},{name:"脆弱",desc:"被捕獲的敵人易傷 3 秒。",effects:[M("frostward","vuln","set",3)]}]},{id:"galestep",name:"疾風步",category:"mobility",tags:["mobility","movement","storm"],element:"storm",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:6,params:{cooldown:6,distance:6,speed:30,width:1.3,coef:0,invuln:.35},desc:"乘風移動 {distance} 步，期間不可觸及：可穿過衝鋒或逃離重擊。",enhance:{desc:"帶你前進距離增加四分之一。",effects:[M("galestep","distance","mul",1.25)]},upgrades:[{name:"離別陣風",desc:"切割所經一切，造成 120% 武器傷害。",effects:[M("galestep","coef","set",1.2)]},{name:"二息",desc:"回復 15 專注。",effects:[ce("galestep",Ra(15))]}]},{id:"inkfall",name:"墨落",category:"mastery",tags:["mastery","area","fire"],element:"fire",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.45,radius:3,delay:.9,coef:3,burn:.5,burnDur:3,zoneDur:3,zoneCoef:.25,heavy:1},desc:"召喚一團燃燒的墨，片刻後落下造成 {coef} 武器傷害，並令地面燃燒。",enhance:{desc:"提早 0.3 秒落下。",effects:[M("inkfall","delay","add",-.3)]},upgrades:[{name:"墨雨",desc:"三團較小的墨，各造成 55% 傷害。",effects:[M("inkfall","count","set",3),M("inkfall","scatter","set",2.5),M("inkfall","radius","mul",.7),M("inkfall","coef","mul",.55)]},{name:"焦土",desc:"燃燒地面持續延長 3 秒，燃燒威力提高 50%。",effects:[M("inkfall","zoneDur","add",3),M("inkfall","zoneCoef","mul",1.5)]}]},{id:"blizzard",name:"暴雪",category:"mastery",tags:["mastery","area","frost"],element:"frost",icon:"cloud",behavior:"zone",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.4,radius:4,duration:6,tick:.5,coef:.3,chill:.12},desc:"{radius} 步範圍內雨夾雪持續 {duration} 秒：每秒兩次造成 {coef} 武器傷害並冰緩。",enhance:{desc:"持續時間延長 2 秒。",effects:[M("blizzard","duration","add",2)]},upgrades:[{name:"移動風暴",desc:"風暴跟隨你。",effects:[M("blizzard","follow","set",1)]},{name:"深寒",desc:"冰緩效果加倍。",effects:[M("blizzard","chill","mul",2)]}]},{id:"firestorm",name:"火風暴",category:"ultimate",tags:["ultimate","area","fire"],element:"fire",icon:"flame",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:60,castTime:.5,radius:5.5,duration:8,tick:.5,coef:.55,burn:.3,burnDur:2,follow:1},desc:"火焰纏身 {duration} 秒：{radius} 步內一切每秒兩次承受 {coef} 武器傷害並燃燒。",enhance:{desc:"冷卻縮短 15 秒。",effects:[M("firestorm","cooldown","add",-15)]},upgrades:[{name:"廣焰",desc:"火焰範圍增加 30%。",effects:[M("firestorm","radius","mul",1.3)]},{name:"煉獄",desc:"火焰傷害增加 40%（×）。",effects:[M("firestorm","more","add",.4)]}]},{id:"deepfreeze",name:"深凍",category:"ultimate",tags:["ultimate","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:55,castTime:.55,radius:7,coef:3.2,freeze:2.5,heavy:1},desc:"令周圍世界停滯：{radius} 步內一切承受 {coef} 武器傷害並凍結 {freeze} 秒。",enhance:{desc:"冷卻縮短 12 秒。",effects:[M("deepfreeze","cooldown","add",-12)]},upgrades:[{name:"冰殼",desc:"同時獲得相當於生命 40% 的護盾，持續 6 秒。",effects:[ce("deepfreeze",Ci(.4,6))]},{name:"碎裂點",desc:"被捕獲的一切易傷 6 秒。",effects:[M("deepfreeze","vuln","set",6)]}]}],passives:[{id:"kindling",name:"引火",cluster:"basic",max:3,effects:[D("dmgFire",.08)],desc:"每階火焰傷害 +8%。",icon:"flame"},{id:"rimecraft",name:"霜藝",cluster:"basic",max:3,effects:[D("dmgFrost",.08)],desc:"每階冰霜傷害 +8%。",icon:"snow"},{id:"stormcraft",name:"風暴藝",cluster:"core",max:3,effects:[D("dmgStorm",.08)],desc:"每階風暴傷害 +8%。",icon:"spark"},{id:"deepwell",name:"深井",cluster:"core",max:3,effects:[D("resourceMax",10)],desc:"每階專注上限 +10。",icon:"orb"},{id:"warding",name:"守護",cluster:"defensive",max:3,effects:[D("resistAll",.04)],desc:"每階全元素抗性 +4%。",icon:"shield"},{id:"innerfire",name:"內火",cluster:"defensive",max:3,effects:[D("barrierGen",.15)],desc:"每階你製造的護盾強度 +15%。",icon:"armor"},{id:"quickening",name:"加速",cluster:"mobility",max:3,effects:[D("cdr",.04)],desc:"每階冷卻時間縮短 4%。",icon:"hourglass"},{id:"glassmind",name:"玻璃心智",cluster:"mastery",max:3,effects:[D("critDamage",.12)],desc:"每階暴擊傷害 +12%。",icon:"burst"},{id:"conduit",name:"導體",cluster:"mastery",max:3,effects:[D("resourceRegen",.1)],desc:"每階專注回復速度提高 10%。",icon:"orb"},{id:"elementalist",name:"元素師",cluster:"ultimate",max:3,effects:[D("damage",.05)],desc:"每階傷害 +5%。",icon:"star"}],keys:[{id:"conflagration",name:"大火",effects:[D("dmgVsBurning",.2,!0)],desc:"燃燒中的敵人承受你造成的傷害增加 20%（×）。",icon:"flame"},{id:"overflow",name:"溢流",effects:[pd("core",.25,{do:"refund"},Ce("overflow",8))],desc:"核心技能有 25% 機率不消耗資源，並令下一個核心技能傷害增加 30%（×）。",icon:"orb"},{id:"shatter",name:"永凍",effects:[D("dmgVsCC",.25,!0)],desc:"凍結與暈眩敵人承受你造成的傷害增加 25%（×）。",icon:"snow"}]},Fi={id:"strider",name:"疾行者",tagline:"守護道路之人",about:"弓、短刀與敏捷步伐。疾行者可遠射或近割，消耗回復迅速的氣息，並翻滾躲開每一次攻擊。",primary:"grace",resource:{name:"氣息",max:100,regen:12,startFull:!0,color:"#3d7332"},weapons:["bow","dagger"],offhands:["quiver"],kit:3,pencils:[[94/255,140/255,78/255],[214/255,70/255,52/255],[74/255,77/255,94/255]],start:["quickshot","arrowfan"],gear:["shortbow","jerkin"],skills:[{id:"quickshot",name:"速射",category:"basic",tags:["basic","ranged","projectile","physical"],element:"physical",icon:"arrow",behavior:"projectile",anim:"shoot",targeting:"direction",range:15,params:{coef:.95,generate:10,castTime:.62,speed:28,radius:.35,life:.75,count:1,spread:.07,pierce:0},desc:"射出一箭，造成 {coef} 武器傷害。產生 {generate} 氣息。",enhance:{desc:"箭多穿透一名敵人。",effects:[M("quickshot","pierce","add",1)]},upgrades:[{name:"雙箭上弦",desc:"一次兩支箭。",effects:[M("quickshot","count","set",2)]},{name:"銳尖",desc:"速射暴擊機率 +25%。",effects:[M("quickshot","crit","add",.25)]}]},{id:"twincut",name:"雙切",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.52,generate:12,castTime:.4,reach:1.9,arc:.3,targets:1,hits:2},desc:"兩次快速切割，各造成 {coef} 武器傷害。產生 {generate} 氣息。",enhance:{desc:"多產生 6 氣息。",effects:[M("twincut","generate","add",6)]},upgrades:[{name:"毒刃",desc:"每次切割令敵人中毒，4 秒內造成其傷害的 50%。",effects:[M("twincut","poison","set",.5),M("twincut","poisonDur","set",4)]},{name:"突刺",desc:"雙切先突進至最多 5 步外的敵人。",effects:[M("twincut","lunge","set",5)]}]},{id:"arrowfan",name:"箭扇",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"fan",behavior:"projectile",anim:"shoot",targeting:"direction",range:13,params:{coef:.62,cost:26,castTime:.7,speed:24,radius:.35,life:.62,count:5,spread:.16,pierce:0},desc:"扇形射出 {count} 支箭，各造成 {coef} 武器傷害。",enhance:{desc:"箭數 +2。",effects:[M("arrowfan","count","add",2)]},upgrades:[{name:"穿透箭扇",desc:"箭穿透兩名敵人。",effects:[M("arrowfan","pierce","set",2)]},{name:"倒鉤箭扇",desc:"箭令敵人緩速 30%，持續 2 秒。",effects:[M("arrowfan","slow","set",.3),M("arrowfan","slowDur","set",2)]}]},{id:"piercingshot",name:"穿透射擊",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"lance",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:1.8,cost:26,castTime:.76,speed:32,radius:.5,life:.8,count:1,spread:.1,pierce:99},desc:"一支重箭貫穿直線上每名敵人，造成 {coef} 武器傷害。",enhance:{desc:"對易傷敵人傷害增加 30%（×）。",effects:[M("piercingshot","moreVsVulnerable","set",.3)]},upgrades:[{name:"破綻射擊",desc:"令敵人易傷 3 秒。",effects:[M("piercingshot","vuln","set",3)]},{name:"回聲射擊",desc:"片刻後第二支箭跟隨而至，造成 60% 傷害。",effects:[M("piercingshot","echo","set",.6)]}]},{id:"flurry",name:"疾風連擊",category:"core",tags:["core","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:2,params:{coef:.38,cost:24,castTime:.6,reach:2.3,arc:.1,targets:4,hits:4},desc:"切割風暴：對前方最多 {targets} 名敵人打擊 {hits} 次，各造成 {coef} 武器傷害。",enhance:{desc:"多一次打擊。",effects:[M("flurry","hits","add",1)]},upgrades:[{name:"劇毒疾擊",desc:"每次切割令敵人中毒，4 秒內造成其傷害的 25%。",effects:[M("flurry","poison","set",.25),M("flurry","poisonDur","set",4)]},{name:"流血疾擊",desc:"每次切割令敵人流血，4 秒內造成其傷害的 40%。",effects:[M("flurry","bleed","set",.4),M("flurry","bleedDur","set",4)]}]},{id:"smokepouch",name:"煙霧袋",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"smoke",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:14,castTime:.3,radius:3.2,coef:0,stun:1.5,invuln:.8,hasteSelf:.25,hasteDur:3},desc:"爆開煙霧袋：{radius} 步內敵人暈眩 {stun} 秒，你趁機不可觸及地迅速脫身。",enhance:{desc:"冷卻縮短 3 秒。",effects:[M("smokepouch","cooldown","add",-3)]},upgrades:[{name:"嗆煙",desc:"被捕獲的敵人易傷 3 秒。",effects:[M("smokepouch","vuln","set",3)]},{name:"療癒草藥",desc:"煙霧回復 12% 生命。",effects:[ce("smokepouch",qa(.12))]}]},{id:"snaretrap",name:"陷阱",category:"defensive",tags:["defensive","trap","area","physical"],element:"physical",icon:"trap",behavior:"trap",anim:"cast",targeting:"ground",range:9,params:{cooldown:10,castTime:.35,radius:2.4,arm:.6,duration:15,coef:1.2,stun:2},desc:"設置陷阱。第一個靠近的敵人會觸發它：{radius} 步內一切承受 {coef} 武器傷害並被定身 {stun} 秒。",enhance:{desc:"陷阱捕獲範圍擴大四分之一。",effects:[M("snaretrap","radius","mul",1.25)]},upgrades:[{name:"毒刺",desc:"中毒，5 秒內造成 80% 傷害。",effects:[M("snaretrap","poison","set",.8),M("snaretrap","poisonDur","set",5)]},{name:"快速裝配",desc:"冷卻縮短 4 秒。",effects:[M("snaretrap","cooldown","add",-4)]}]},{id:"tumble",name:"翻滾",category:"mobility",tags:["mobility","movement"],element:"physical",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:5.5,params:{cooldown:5,distance:5.5,speed:28,width:1,coef:0,invuln:.3},desc:"翻滾 {distance} 步，期間不可觸及。",enhance:{desc:"冷卻縮短 1 秒。",effects:[M("tumble","cooldown","add",-1)]},upgrades:[{name:"蓄勢翻滾",desc:"翻滾後下一個基礎技能必定暴擊。",effects:[ce("tumble",Ce("poised",4))]},{name:"鐵蒺藜",desc:"在起始處留下鐵蒺藜，令敵人緩速 40%，持續 3 秒。",effects:[M("tumble","zoneDur","set",3),M("tumble","zoneSlow","set",.4),M("tumble","radius","set",2.2)]}]},{id:"rainofarrows",name:"箭雨",category:"mastery",tags:["mastery","ranged","area","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"ground",range:13,params:{cost:40,castTime:.4,radius:3.4,duration:3,tick:.25,coef:.32},desc:"箭雨覆蓋 {radius} 步範圍持續 {duration} 秒：每秒四次造成 {coef} 武器傷害。",enhance:{desc:"持續時間延長 1 秒。",effects:[M("rainofarrows","duration","add",1)]},upgrades:[{name:"廣雨",desc:"覆蓋範圍增加 30%。",effects:[M("rainofarrows","radius","mul",1.3)]},{name:"火箭",desc:"箭令敵人燃燒。",effects:[M("rainofarrows","burn","set",.3),M("rainofarrows","burnDur","set",2)]}]},{id:"huntersmark",name:"獵人印記",category:"mastery",tags:["mastery","shadow"],element:"shadow",icon:"eye",behavior:"mark",anim:"cast",targeting:"enemy",range:14,status:"marked",params:{cooldown:14,castTime:.3,duration:8,potency:.3,radius:0},desc:"標記敵人 {duration} 秒：它承受你造成的傷害增加 {potency}（×）。",enhance:{desc:"標記持續延長 4 秒。",effects:[M("huntersmark","duration","add",4)]},upgrades:[{name:"群獵",desc:"標記目標 4 步內每名敵人。",effects:[M("huntersmark","radius","set",4)]},{name:"撕傷",desc:"被標記敵人再多承受 15% 傷害。",effects:[M("huntersmark","potency","add",.15)]}]},{id:"hundredarrows",name:"百箭",category:"ultimate",tags:["ultimate","ranged","projectile","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:50,castTime:.4,radius:10,duration:3,tick:.12,coef:.5,follow:1,volley:1},desc:"{duration} 秒內，以最快速度向 {radius} 步內每名敵人射箭，各造成 {coef} 武器傷害。",enhance:{desc:"持續時間延長 1 秒。",effects:[M("hundredarrows","duration","add",1)]},upgrades:[{name:"冰雹",desc:"箭的威力提高 30%。",effects:[M("hundredarrows","coef","mul",1.3)]},{name:"再戰",desc:"冷卻縮短 12 秒。",effects:[M("hundredarrows","cooldown","add",-12)]}]},{id:"hawkseye",name:"鷹眼",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"eye",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:45,castTime:.3,duration:8,potency:.35},desc:"看穿每道防禦缺口：{duration} 秒內暴擊機率 +{potency}。",enhance:{desc:"持續時間延長 3 秒。",effects:[M("hawkseye","duration","add",3)]},upgrades:[{name:"掠食者",desc:"你接下來 3 次攻擊同時傷害增加 60%（×）。",effects:[ce("hawkseye",Ce("ambush",8,0,3))]},{name:"穩息",desc:"同時回復 50 氣息。",effects:[ce("hawkseye",Ra(50))]}]}],passives:[{id:"fleetfoot",name:"疾足",cluster:"basic",max:3,effects:[D("moveSpeed",.04)],desc:"每階移動速度 +4%。",icon:"boot"},{id:"keeneye",name:"銳眼",cluster:"basic",max:3,effects:[D("critChance",.03)],desc:"每階暴擊機率 +3%。",icon:"eye"},{id:"sharpened",name:"鋒利",cluster:"core",max:3,effects:[D("critDamage",.12)],desc:"每階暴擊傷害 +12%。",icon:"burst"},{id:"toxicology",name:"毒理",cluster:"core",max:3,effects:[D("dmgPoison",.1),D("dmgDot",.05)],desc:"每階毒素傷害 +10%，持續傷害 +5%。",icon:"drop"},{id:"lightfeet",name:"步履輕盈",cluster:"defensive",max:3,effects:[D("dodge",.03)],desc:"每階閃躲機率 +3%。",icon:"step"},{id:"secondwind",name:"回氣",cluster:"defensive",max:3,effects:[D("resourceOnKill",5)],desc:"每階每次擊殺回復 5 氣息。",icon:"orb"},{id:"closequarters",name:"近身戰",cluster:"mobility",max:3,effects:[D("dmgVsClose",.08)],desc:"每階對近身敵人的傷害 +8%。",icon:"fist"},{id:"steadyaim",name:"穩瞄",cluster:"mastery",max:3,effects:[D("dmgVsDistant",.08)],desc:"每階對遠處敵人的傷害 +8%。",icon:"arrow"},{id:"exploit",name:"乘虛而入",cluster:"mastery",max:3,effects:[D("dmgVsVulnerable",.1)],desc:"每階對易傷敵人的傷害 +10%。",icon:"skull"},{id:"roadwise",name:"識途",cluster:"ultimate",max:3,effects:[D("damage",.05)],desc:"每階傷害 +5%。",icon:"star"}],keys:[{id:"precision",name:"精準",effects:[D("dmgVsVulnerable",.2,!0),D("critChance",.05)],desc:"你對易傷敵人傷害增加 20%（×），暴擊機率 +5%。",icon:"eye"},{id:"ambusher",name:"伏擊者",effects:[ce("tumble",Ce("ambush",6,0,3)),ce("smokepouch",Ce("ambush",6,0,3))],desc:"翻滾或煙霧袋之後，接下來 3 次攻擊傷害增加 60%（×）。",icon:"smoke"},{id:"venomous",name:"劇毒",effects:[{kind:"onHit",status:"poison",duration:4,potency:.15},kd()],desc:"每次命中令敵人中毒，4 秒內造成其傷害的 15%；擊殺給予 3 氣息。",icon:"drop"}]};function kd(){return{kind:"trigger",on:"kill",actions:[Ra(3)]}}const Ii={id:"cyborg",name:"生化人",tagline:"以萬物訓練而成者",about:"來自地圖邊緣之外，等級 99，所有技能滿階。雷射、軌道打擊與袖珍奇點，皆靠回復速度無人能及的算力運作。",primary:"mind",resource:{name:"算力",max:400,regen:80,startFull:!0,color:"#2fa8c8"},weapons:["cannon"],offhands:[],kit:4,pencils:[[70/255,150/255,150/255],[74/255,77/255,94/255],[54/255,52/255,60/255]],start:["pulselaser","attentionbeam"],gear:["armcannon","plating"],archetype:"cyborg",heroName:"塔里克",startLevel:99,bar:["pulselaser","attentionbeam","gradientdescent","firewall","phaseshift","scalinglaw"],skills:[{id:"pulselaser",name:"脈衝雷射",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:2.2,generate:30,castTime:.32,hitAt:.34,speed:62,radius:.5,life:.36,count:3,spread:.06,pierce:99,laser:1},desc:"發射 {count} 道穿透一切的脈衝雷射，各造成 {coef} 武器傷害。產生 {generate} 算力。",enhance:{desc:"雷射 +2。",effects:[M("pulselaser","count","add",2)]},upgrades:[{name:"過充電池",desc:"雷射命中時爆裂，對周圍造成 120% 武器傷害。",effects:[M("pulselaser","explode","set",2.2),M("pulselaser","explodeCoef","set",1.2)]},{name:"分支邏輯",desc:"雷射弧跳至另外 3 名敵人。",effects:[M("pulselaser","chain","set",3)]}]},{id:"rocketfist",name:"火箭拳",category:"basic",tags:["basic","melee","area","physical"],element:"physical",icon:"fist",behavior:"melee",anim:"swing",targeting:"enemy",range:3,params:{coef:3.5,generate:40,castTime:.36,reach:3.4,arc:-1,targets:12,hits:2,heavy:1,shock:1},desc:"火箭推進的一拳震裂地面：對 {reach} 步內每名敵人打擊 {hits} 次，各造成 {coef} 武器傷害。產生 {generate} 算力。",enhance:{desc:"暈眩 1 秒。",effects:[M("rocketfist","stun","set",1)]},upgrades:[{name:"活塞連擊",desc:"多一擊。",effects:[M("rocketfist","hits","add",1)]},{name:"動能汲取",desc:"每一擊回復 2% 生命。",effects:[zi("rocketfist",qa(.02))]}]},{id:"attentionbeam",name:"注意力光束",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"lance",behavior:"beam",anim:"shoot",targeting:"direction",range:22,params:{coef:9,cost:40,castTime:.55,hitAt:.34,length:22,width:1.1,ticks:4,gap:.08},desc:"專注於一線：{length} 步長的光束擊中其中一切 {ticks} 次，各造成 {coef} 武器傷害。",enhance:{desc:"光束寬度加倍。",effects:[M("attentionbeam","width","mul",2)]},upgrades:[{name:"多頭注意力",desc:"第一道旁再扇出兩道光束。",effects:[M("attentionbeam","heads","set",3)]},{name:"自注意力",desc:"令敵人易傷 6 秒。",effects:[M("attentionbeam","vuln","set",6)]}]},{id:"gradientdescent",name:"梯度下降",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"rain",behavior:"blast",anim:"cast",targeting:"ground",range:16,params:{coef:7,cost:45,castTime:.42,radius:2.6,delay:.35,count:9,scatter:5.5,stagger:.06,orbital:1},desc:"雷射自軌道降下：目標周圍 {count} 次打擊，各擊中 {radius} 步內一切，造成 {coef} 武器傷害。",enhance:{desc:"打擊次數 +4。",effects:[M("gradientdescent","count","add",4)]},upgrades:[{name:"學習率",desc:"打擊速度加倍。",effects:[M("gradientdescent","delay","mul",.5),M("gradientdescent","stagger","mul",.5)]},{name:"局部最小值",desc:"每次打擊留下燃燒坑洞 3 秒。",effects:[M("gradientdescent","zoneDur","set",3),M("gradientdescent","zoneFire","set",1)]}]},{id:"tokenstorm",name:"詞元風暴",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:16,params:{coef:6,cost:35,castTime:.38,jumps:16,jumpRange:9,falloff:1,arcs:1},desc:"純詞元構成的閃電在最多 {jumps} 名敵人間跳躍，各造成 {coef} 武器傷害且威力不減。",enhance:{desc:"跳躍次數 +8。",effects:[M("tokenstorm","jumps","add",8)]},upgrades:[{name:"串流",desc:"暈眩每名被擊中的敵人 1 秒。",effects:[M("tokenstorm","stun","set",1)]},{name:"長上下文",desc:"跳躍距離加倍。",effects:[M("tokenstorm","jumpRange","mul",2)]}]},{id:"firewall",name:"防火牆",category:"defensive",tags:["defensive","area","physical"],element:"physical",icon:"shield",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:6,castTime:.25,pct:1,duration:8,coef:3,radius:4.5,hex:1},desc:"升起六角防火牆：獲得相當於全部生命的護盾持續 {duration} 秒，並發出脈衝擊中 {radius} 步內一切，造成 {coef} 武器傷害。",enhance:{desc:"冷卻縮短 2 秒。",effects:[M("firewall","cooldown","add",-2)]},upgrades:[{name:"零信任",desc:"你同時不可阻擋 8 秒。",effects:[ce("firewall",Ce("unstoppable",8))]},{name:"自動修復",desc:"同時回復 30% 生命。",effects:[ce("firewall",qa(.3))]}]},{id:"hallucination",name:"幻覺",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"eye",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:8,castTime:.3,radius:9,coef:2.5,stun:3,vuln:6,glitch:1},desc:"以自信的胡言淹沒 {radius} 步內每個心智：敵人承受 {coef} 武器傷害，暈眩 {stun} 秒並易傷 {vuln}。",enhance:{desc:"範圍增加 4 步。",effects:[M("hallucination","radius","add",4)]},upgrades:[{name:"虛構",desc:"第二波以完整威力跟隨。",effects:[M("hallucination","echo","set",1)]},{name:"提示注入",desc:"回復 100 算力。",effects:[ce("hallucination",Ra(100))]}]},{id:"phaseshift",name:"相位轉移",category:"mobility",tags:["mobility","movement","area","storm"],element:"storm",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:14,params:{cooldown:2.5,distance:14,air:.24,radius:4.5,coef:6,pillar:1},desc:"相位穿越至最多 {distance} 步外，如閃電般落下擊中 {radius} 步內一切，造成 {coef} 武器傷害。",enhance:{desc:"冷卻縮短 1 秒。",effects:[M("phaseshift","cooldown","add",-1)]},upgrades:[{name:"曲速核心",desc:"給予加速：4 秒內速度提高 50%。",effects:[ce("phaseshift",Ce("haste",4,.5))]},{name:"量子穿隧",desc:"落地威力提高 50%。",effects:[M("phaseshift","coef","mul",1.5)]}]},{id:"droneswarm",name:"無人機群",category:"mastery",tags:["mastery","ranged","projectile","storm"],element:"storm",icon:"orb",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:12,castTime:.3,radius:14,duration:8,tick:.07,coef:1.8,follow:1,volley:1,laser:1,drones:4,speed:55,life:.45,pierce:2},desc:"部署 {drones} 架戰鬥無人機持續 {duration} 秒。它們向 {radius} 步內每名敵人發射雷射，各造成 {coef} 武器傷害。",enhance:{desc:"無人機停留延長 4 秒。",effects:[M("droneswarm","duration","add",4)]},upgrades:[{name:"群體智能",desc:"無人機射擊頻率加倍。",effects:[M("droneswarm","tick","mul",.5)]},{name:"爆炸載荷",desc:"無人機雷射爆裂，對周圍造成 80% 武器傷害。",effects:[M("droneswarm","explode","set",1.8),M("droneswarm","explodeCoef","set",.8)]}]},{id:"overclock",name:"超頻",category:"mastery",tags:["mastery","buff","storm"],element:"storm",icon:"charge",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:15,castTime:.25,duration:10,potency:.5,sigil:1},desc:"令每個核心突破極限：{duration} 秒內暴擊機率 +{potency}。",enhance:{desc:"同時獲得加速：10 秒內速度提高 40%。",effects:[ce("overclock",Ce("haste",10,.4))]},upgrades:[{name:"液冷",desc:"重置你所有冷卻。",effects:[ce("overclock",{do:"cooldowns",seconds:99})]},{name:"渦輪加速",desc:"你接下來 3 次攻擊傷害增加 60%（×）。",effects:[ce("overclock",Ce("ambush",10,0,3))]}]},{id:"singularity",name:"奇點",category:"mastery",tags:["mastery","area","shadow"],element:"shadow",icon:"spiral",behavior:"zone",anim:"cast",targeting:"ground",range:14,params:{cooldown:10,castTime:.4,radius:7,duration:3.5,tick:.15,coef:1.6,pull:7,implode:1,implodeCoef:30},desc:"開啟袖珍奇點持續 {duration} 秒。它拖入 {radius} 步內每名敵人並碾磨造成 {coef} 武器傷害，隨後坍縮造成 {implodeCoef} 武器傷害。",enhance:{desc:"從遠 3 步處拉扯。",effects:[M("singularity","radius","add",3)]},upgrades:[{name:"事件視界",desc:"範圍內敵人被定身。",effects:[M("singularity","stun","set",.3)]},{name:"霍金輻射",desc:"坍縮威力加倍。",effects:[M("singularity","implodeCoef","mul",2)]}]},{id:"scalinglaw",name:"縮放定律",category:"ultimate",tags:["ultimate","ranged","area","storm"],element:"storm",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:18,params:{cooldown:12,castTime:.5,radius:11,delay:1.1,count:1,coef:80,heavy:1,orbital:2},desc:"算力越多，打擊越大。召喚 {radius} 步寬的軌道雷射，對其下方一切造成 {coef} 武器傷害。",enhance:{desc:"冷卻縮短 4 秒。",effects:[M("scalinglaw","cooldown","add",-4)]},upgrades:[{name:"湧現能力",desc:"第二次打擊以一半威力跟隨。",effects:[M("scalinglaw","echo","set",.5)]},{name:"苦澀的教訓",desc:"打擊威力提高 50%。",effects:[M("scalinglaw","coef","mul",1.5)]}]}],passives:[{id:"titanium",name:"鈦合金框架",cluster:"basic",max:3,effects:[D("armorPct",.2)],desc:"每階護甲 +20%。",icon:"armor"},{id:"uplink",name:"神經上行鏈路",cluster:"basic",max:3,effects:[D("critChance",.05)],desc:"每階暴擊機率 +5%。",icon:"eye"},{id:"overvolt",name:"過壓",cluster:"core",max:3,effects:[D("critDamage",.3)],desc:"每階暴擊傷害 +30%。",icon:"burst"},{id:"pretrained",name:"預訓練權重",cluster:"core",max:3,effects:[D("damage",.15)],desc:"每階傷害 +15%。",icon:"star"},{id:"selfrepair",name:"自我修復",cluster:"defensive",max:3,effects:[D("lifePct",.15)],desc:"每階生命上限 +15%。",icon:"heart"},{id:"heatsinks",name:"散熱片",cluster:"defensive",max:3,effects:[D("cdr",.08)],desc:"每階冷卻回復速度提高 8%。",icon:"hourglass"},{id:"servos",name:"伺服雙腿",cluster:"mobility",max:3,effects:[D("moveSpeed",.08)],desc:"每階移動速度 +8%。",icon:"boot"},{id:"fusion",name:"融合核心",cluster:"mastery",max:3,effects:[D("resourceMax",50)],desc:"每階算力上限 +50。",icon:"orb"},{id:"zeroday",name:"零日漏洞",cluster:"mastery",max:3,effects:[D("dmgVsVulnerable",.2)],desc:"每階對易傷敵人的傷害 +20%。",icon:"skull"},{id:"alignment",name:"對齊",cluster:"ultimate",max:3,effects:[D("dmgUltimate",.25)],desc:"每階終極技能傷害 +25%。",icon:"spark"}],keys:[{id:"emergent",name:"湧現行為",effects:[D("damage",.5,!0)],desc:"你造成的傷害增加 50%（×）。",icon:"star"},{id:"experts",name:"專家混合",effects:[D("critChance",.15),D("critDamage",1)],desc:"暴擊機率 +15%，暴擊傷害 +100%。",icon:"burst"},{id:"context",name:"無限上下文",effects:[D("cdr",.3),D("resourceMax",200)],desc:"冷卻回復速度提高 30%，算力上限 +200。",icon:"hourglass"}]},Ie={warden:Li,emberwright:$i,strider:Fi,cyborg:Ii},Di=[Li,$i,Fi,Ii],An=new Map;for(const a of Di)for(const e of a.skills){if(An.has(e.id))throw new Error(`技能編號「${e.id}」重複使用`);An.set(e.id,e)}const Qt=a=>An.get(a),Md=["might","grace","vigor","mind","allAttrs","life","lifePct","lifeRegen","lifeOnHit","lifeOnKill","healing","potionHeal","potionCharges","armor","armorPct","resistAll","resistFire","resistFrost","resistStorm","resistPoison","resistShadow","dodge","block","damageTaken","thorns","barrierGen","ccDuration","damage","dmgPhysical","dmgFire","dmgFrost","dmgStorm","dmgPoison","dmgShadow","dmgBasic","dmgCore","dmgDefensive","dmgMobility","dmgMastery","dmgUltimate","dmgMelee","dmgRanged","dmgArea","dmgDot","dmgVsElite","dmgVsVulnerable","dmgVsCC","dmgVsBurning","dmgVsChilled","dmgVsPoisoned","dmgVsBleeding","dmgVsClose","dmgVsDistant","dmgVsInjured","dmgWhileHealthy","dmgVsMarked","critChance","critDamage","attackSpeed","moveSpeed","cdr","resourceMax","resourceRegen","resourceGen","costReduction","resourceOnKill","goldFind","magicFind","xpPct","statusDuration"];class _d{add={};more={};constructor(){for(const e of Md)this.add[e]=0,this.more[e]=1}apply(e,t=1){e.more?this.more[e.stat]*=1+e.value*t:this.add[e.stat]+=e.value*t}}const cs={might:{name:"力量",hint:"護甲。守望者憑它打得更重。"},grace:{name:"靈巧",hint:"閃躲與暴擊。疾行者憑它打得更重。"},vigor:{name:"體魄",hint:"生命及其回復，人人適用。"},mind:{name:"心智",hint:"元素抗性。燼火術士憑它打得更重。"}};function zd(a,e){const t={};for(const o of Tn)t[o]=7+(o===a?3:0)+(e-1)*(o===a?2:1);return t}const Jt=99,ds=a=>Math.round(36*Math.pow(a,1.55)),Sd=(a,e)=>Math.max(.1,Math.min(1.2,1-(a-e-2)*.2)),fo=a=>1+Math.floor(Math.max(0,a-60)/95),Ui={fire:"resistFire",frost:"resistFrost",storm:"resistStorm",poison:"resistPoison",shadow:"resistShadow"},Ni=.7;function Cd(a,e,t,o){const s=a.add,n=a.more,r=zd(e.primary,t),i={};for(const d of Tn)i[d]=Math.round((r[d]+s[d]+s.allAttrs)*n[d]);const l={physical:0};for(const d of Object.keys(Ui))l[d]=Math.min(Ni,s.resistAll+s[Ui[d]]+i.mind*.0015);const c=o??{min:2,max:4,speed:1.2};return{attrs:i,maxLife:Math.round((60+t*10+i.vigor*9+s.life)*(1+s.lifePct)*n.life*n.lifePct),lifeRegen:(.5+i.vigor*.08+s.lifeRegen)*n.lifeRegen,armor:(s.armor+i.might*.5+t)*(1+s.armorPct)*n.armor,resist:l,dodge:Math.min(.3,i.grace*.002+s.dodge),block:Math.min(.5,s.block),taken:Math.max(.2,n.damageTaken*(1+s.damageTaken)),thorns:s.thorns,weapon:{min:c.min,max:c.max,speed:c.speed},critChance:Math.min(.75,.05+i.grace*8e-4+s.critChance),critMult:1.5+s.critDamage,attackSpeed:Math.min(2.5,(1+s.attackSpeed)*n.attackSpeed),moveSpeed:Math.max(.35,Math.min(1.75,(1+s.moveSpeed)*n.moveSpeed)),cdr:Math.min(.5,s.cdr),costMul:Math.max(.4,1-s.costReduction),genMul:(1+s.resourceGen)*n.resourceGen,maxResource:Math.round(e.resource.max+s.resourceMax),resourceRegen:e.resource.regen*(1+s.resourceRegen),mainMult:1+i[e.primary]*.01,potionHeal:.45*(1+s.potionHeal),potionCharges:4+Math.round(s.potionCharges),goldFind:1+s.goldFind,magicFind:1+s.magicFind,xpMul:1+s.xpPct,lifeOnHit:s.lifeOnHit,lifeOnKill:s.lifeOnKill,resourceOnKill:s.resourceOnKill,statusDuration:1+s.statusDuration,ccTaken:Math.max(.2,1+s.ccDuration),healing:(1+s.healing)*n.healing,barrierGen:1+s.barrierGen}}const Td={physical:"dmgPhysical",fire:"dmgFire",frost:"dmgFrost",storm:"dmgStorm",poison:"dmgPoison",shadow:"dmgShadow"},Ad={basic:"dmgBasic",core:"dmgCore",defensive:"dmgDefensive",mobility:"dmgMobility",mastery:"dmgMastery",ultimate:"dmgUltimate",melee:"dmgMelee",ranged:"dmgRanged",area:"dmgArea"};function Pd(a,e,t){const o=["damage",Td[a]];for(const s of e){const n=Ad[s];n&&!o.includes(n)&&o.push(n)}return t.dot&&o.push("dmgDot"),t.vsElite&&o.push("dmgVsElite"),t.vulnerable&&o.push("dmgVsVulnerable"),t.cc&&o.push("dmgVsCC"),t.burning&&o.push("dmgVsBurning"),t.chilled&&o.push("dmgVsChilled"),t.poisoned&&o.push("dmgVsPoisoned"),t.bleeding&&o.push("dmgVsBleeding"),t.marked&&o.push("dmgVsMarked"),t.close&&o.push("dmgVsClose"),t.distant&&o.push("dmgVsDistant"),t.injured&&o.push("dmgVsInjured"),t.healthy&&o.push("dmgWhileHealthy"),o}function Ed(a,e){let t=0,o=1;for(const s of e)t+=a.add[s],o*=a.more[s];return{inc:t,more:o}}const qd={common:0,magic:5,rare:10,legendary:20,unique:25},$a=a=>a.ilvl*10+qd[a.rarity],Hi=a=>Math.max(1,Math.min(Jt,a.ilvl-2)),Bi=(a,e)=>1+e*Math.max(0,a-1);function Oi(a){if(!a)return null;const e=xe[a.base];if(!e?.dmg)return null;const t=Bi(a.ilvl,.28);return{min:Math.round(e.dmg[0]*t),max:Math.round(e.dmg[1]*t),speed:e.speed??1.2}}function ji(a){const e=xe[a.base];return e?.armor?Math.round(e.armor*Bi(a.ilvl,.22)):0}function Gi(a,e,t){const[o,s]=a.range,n=o+(s-o)*e;return a.format==="int"?Math.round(n):n*(1+.004*Math.max(0,t-1))}function Wi(a){if(a.unique){const e=qi[a.unique];return e?{def:e.power,value:Gi(e.power,a.aspect?.roll??.5,a.ilvl)}:null}if(a.aspect){const e=Pi[a.aspect.id];return e?{def:e,value:Gi(e,a.aspect.roll,a.ilvl)}:null}return null}function Rd(a){const e=[],t=xe[a.base];if(!t)return e;for(const n of t.implicit??[])e.push({kind:"stat",stat:n.stat,value:n.value});const o=ji(a);o&&e.push({kind:"stat",stat:"armor",value:o});for(const n of a.affixes){const r=fa[n.id];if(!r)continue;const i=ho(r,n.roll,a.ilvl);r.stat==="ranks"?e.push({kind:"ranks",value:i,skill:n.skill,category:r.category}):e.push({kind:"stat",stat:r.stat,value:i})}const s=Wi(a);return s&&e.push(...s.def.effects(s.value)),e}const Pn=a=>`${+(a*100).toFixed(a<.1?1:0)}%`;function Ld(a,e){return e==="pct"?Pn(a):e==="int"||e==="whole"?String(Math.round(a)):e==="sec"?`${+a.toFixed(1)} 秒`:String(+a.toFixed(1))}function En(a,e,t){const o=a.whole||a.scale==="flat"||a.scale==="attr"?String(Math.round(e)):a.stat==="lifeRegen"?e.toFixed(1):Pn(e);return a.text.replace("{v}",o).replace("{skill}",t?Qt(t)?.name??t:"一個技能")}function $d(a){const e=xe[a.base],t=[];for(const o of e?.implicit??[]){const s=ls.find(n=>n.stat===o.stat);t.push({text:s?En(s,o.value):`${o.stat} ${o.value}`,implicit:!0})}for(const o of a.affixes){const s=fa[o.id];if(!s)continue;const n=ho(s,o.roll,a.ilvl),r=ho(s,0,a.ilvl),i=ho(s,1,a.ilvl),l=c=>s.whole||s.scale==="flat"||s.scale==="attr"?String(Math.round(c)):Pn(c);t.push({text:En(s,n,o.skill),range:r!==i?`${l(r)}–${l(i)}`:void 0,greater:o.roll>=.9})}return t}function Fd(a){const e=Wi(a);return e?e.def.desc.replace("{v}",Ld(e.value,e.def.format)):null}function qn(a){const e=xe[a.base];return`${md(a.ilvl)} ${e?.name??a.base}`}function vt(a){if(a.name)return a.name;const e=xe[a.base];return a.rarity==="magic"&&a.affixes.length?`${fa[a.affixes[0].id]?.adj??""} ${qn(a)}`.trim():a.rarity==="legendary"&&a.aspect?`${Pi[a.aspect.id]?.name??""} ${e?.name??""}`.trim():qn(a)}function po(a){return Math.round((4+a.ilvl*2.2)*uo[a.rarity].sell)}function Rn(a){const e=1+Math.floor(a.ilvl/15);switch(a.rarity){case"common":return[{id:"scrap",n:e}];case"magic":return[{id:"scrap",n:e+1}];case"rare":return[{id:"scrap",n:e+1},{id:"thread",n:e}];default:return[{id:"thread",n:e+1},{id:"inkstone",n:1}]}}function Ki(a,e,t){const o=xe[e.base];if(!o)return{ok:!1,reason:"未知物品。"};if(o.kind==="weapon"&&!a.weapons.includes(o.type))return{ok:!1,reason:`${a.name}無法裝備${o.name.toLowerCase()}。`};if(o.kind==="offhand"&&!a.offhands.includes(o.type))return{ok:!1,reason:`${a.name}無法使用${o.name.toLowerCase()}。`};const s=Hi(e);return t<s?{ok:!1,reason:`需要等級 ${s}。`}:{ok:!0}}const Vi=(a,e)=>(!e.special||a.gear.includes(e.id))&&(e.kind==="weapon"?a.weapons.includes(e.type):e.kind==="offhand"?a.offhands.includes(e.type):!0),Yi=(a,e)=>a.some(t=>t==="any"||t===e.slot||t==="armor"&&e.kind==="armor"||t==="jewelry"&&e.kind==="jewelry"||t==="offhand"&&e.kind==="offhand");function Xi(a,e){const t=e.magicFind*(e.rank==="boss"?3:e.rank==="elite"?1.8:e.rank==="chest"?2:1),o=[["common",e.rank==="normal"?50:18],["magic",34],["rare",13*t],["legendary",(e.ilvl>=5?2.2:.8)*t],["unique",e.ilvl>=5?.35*t:0]];return a.weighted(o)}function mo(a,e){const t=Math.max(1,Math.round(e.ilvl)),o=e.classId?Ie[e.classId]:null;let s=e.rarity??"magic";if(s==="unique"||e.unique){const f=Ei.filter(m=>e.unique?m.id===e.unique:m.minIlvl<=t&&(!o||!m.classes||m.classes.includes(o.id))),u=f.length?a.pick(f):null;if(u)return{uid:a.uid("i"),base:u.base,rarity:"unique",ilvl:t,name:u.name,unique:u.id,classId:o?.id,affixes:u.affixes.map(m=>({id:m,roll:a.range(.25,1)})),aspect:{id:u.power.id,roll:a.next()},fresh:!0};s="legendary"}let n;if(e.base&&xe[e.base])n=xe[e.base];else{const f=Sn.filter(x=>!x.special),u=o?f.filter(x=>Vi(o,x)):f,m=o&&u.length&&a.chance(.75)?u:f;n=a.weighted(m.map(x=>[x,x.kind==="weapon"?.7:x.kind==="offhand"?.6:1]))}const r={uid:a.uid("i"),base:n.id,rarity:s,ilvl:t,affixes:[],classId:o?.id,fresh:!0},[i,l]=uo[s].affixes,c=s==="rare"&&t>=30?4:a.int(i,l),d=new Set,p=new Set;for(let f=0;f<c;f++){const u=ls.filter(v=>!d.has(v.id)&&(!v.group||!p.has(v.group))&&Yi(v.slots,n)&&(v.minIlvl??0)<=t&&(!v.classes||!o||v.classes.includes(o.id))&&(v.id!=="rank"||!!o));if(!u.length)break;const m=a.weighted(u.map(v=>[v,v.weight]));d.add(m.id),m.group&&p.add(m.group);const x={id:m.id,roll:a.next()};m.id==="rank"&&o&&(x.skill=a.pick(o.skills.filter(v=>v.category!=="ultimate")).id),r.affixes.push(x)}if(s==="legendary"){const f=Cn.filter(m=>Yi(m.slots,n)&&(!m.classes||!o||m.classes.includes(o.id))&&(!m.classes||!!o)),u=f.length?a.pick(f):a.pick(Cn.filter(m=>!m.classes));r.aspect={id:u.id,roll:a.next()}}return s==="rare"&&(r.name=`${a.pick(gd)} ${a.pick(vd[n.slot])}`),r}function Id(a,e,t){return{uid:a.uid("i"),base:e,rarity:"common",ilvl:1,affixes:[],classId:t}}const Zi=a=>wd.indexOf(a),go=[{id:"basic",name:"基礎",req:0},{id:"core",name:"核心",req:1},{id:"defensive",name:"防禦",req:4},{id:"mobility",name:"機動",req:7},{id:"mastery",name:"精通",req:11},{id:"ultimate",name:"終極",req:16},{id:"key",name:"關鍵被動",req:22}],Qi=5,Dd=.1,Ud=2,hs=new Map(go.map((a,e)=>[a.id,e])),Ji=new Map;function pa(a){const e=Ji.get(a.id);if(e)return e;const t=new Map,o=new Map(go.map(r=>[r.id,[]])),s=r=>{t.set(r.id,r),o.get(r.cluster).push(r.id)};for(const r of a.skills)s({id:r.id,kind:"skill",cluster:r.category,max:Qi,skill:r.id,name:r.name,desc:r.desc,effects:[],icon:r.icon,exclusive:r.category==="ultimate"?"ultimate":void 0}),s({id:`${r.id}+`,kind:"enhance",cluster:r.category,max:1,requires:r.id,skill:r.id,name:`強化${r.name}`,desc:r.enhance.desc,effects:r.enhance.effects,icon:r.icon}),r.upgrades.forEach((i,l)=>s({id:`${r.id}:${l?"b":"a"}`,kind:"upgrade",cluster:r.category,max:1,requires:`${r.id}+`,exclusive:`${r.id}:up`,skill:r.id,name:i.name,desc:i.desc,effects:i.effects,icon:r.icon}));for(const r of a.passives)s({id:r.id,kind:"passive",cluster:r.cluster,max:r.max,name:r.name,desc:r.desc,effects:r.effects,icon:r.icon});for(const r of a.keys)s({id:r.id,kind:"key",cluster:"key",max:1,exclusive:"key",name:r.name,desc:r.desc,effects:r.effects,icon:r.icon});const n={classId:a.id,nodes:t,byCluster:o};return Ji.set(a.id,n),n}const st=(a,e)=>a[e]??0,vo=a=>Object.values(a).reduce((e,t)=>e+t,0),bo=(a,e)=>a-1+Ud+e;function Ln(a,e,t){const o=hs.get(t);let s=0;for(const[n,r]of Object.entries(e)){const i=a.nodes.get(n);i&&hs.get(i.cluster)<o&&(s+=r)}return s}function $n(a,e,t){return Ln(a,e,t)>=go[hs.get(t)].req}function Fn(a,e,t,o){const s=a.nodes.get(t);if(!s)return{ok:!1,reason:"沒有該技能。"};if(o<=0)return{ok:!1,reason:"沒有技能點可用。提升等級吧。"};if(st(e,t)>=s.max)return{ok:!1,reason:"已達最高階級。"};if(!$n(a,e,s.cluster)){const n=go[hs.get(s.cluster)];return{ok:!1,reason:`在上方分支再投入 ${n.req-Ln(a,e,s.cluster)} 點以開啟${n.name}。`}}if(s.requires&&st(e,s.requires)<1)return{ok:!1,reason:`需要${a.nodes.get(s.requires).name}。`};if(s.exclusive){for(const n of a.nodes.values())if(n.id!==t&&n.exclusive===s.exclusive&&st(e,n.id)>0)return{ok:!1,reason:`你已選擇${n.name}。退回它才能改選這個。`}}return{ok:!0}}function el(a,e,t,o=[]){if(!a.nodes.get(t)||st(e,t)<=0)return{ok:!1,reason:"沒有點數可退回。"};const n={...e,[t]:st(e,t)-1};if(n[t]===0){delete n[t];for(const r of a.nodes.values())if(r.requires===t&&st(n,r.id)>0)return{ok:!1,reason:`先退回${r.name}。`};if(o.includes(t))return{ok:!1,reason:"至少保留一個基礎技能。"}}for(const[r,i]of Object.entries(n)){if(i<=0)continue;const l=a.nodes.get(r);if(l&&!$n(a,n,l.cluster))return{ok:!1,reason:`${l.name}上方將沒有足夠點數支撐。`}}return{ok:!0}}function tl(a,e){const t=[...a.nodes.values()].filter(o=>o.kind==="skill"&&o.cluster==="basic"&&st(e,o.id)>0);return t.length===1?[t[0].id]:[]}const In=a=>a<8?0:Math.round(4+a*2.5),xo=33,ma=6,al=50;function ol(){return{hunger:100,wood:0,stone:0,berry:3,roasted:0,meat:0,cooked:0,monsterMeat:0,fruit:0,days:1,nextHound:3,warnedDay:0,attackDay:0,torch:0,torchLeft:0,armor:0,armorDur:0,armorOn:!1,healPotion:0,meatball:0,sanity:100,temp:100,heat:0,nightmareFuel:0,mushroom:0,goldOre:0,gear:0,reed:0,fish:0,warmCoat:0,coolCharm:0,goldTool:0,nodeCd:{},suspChests:null,portal:null,portalOn:!1,merchantDay:0,monsterDish:0,feast:0,mushroomSoup:0,jam:0,stew:0,jerky:0,charcoal:0,spoiled:0,freshness:{},weaponType:"basic",weaponOwned:{basic:!0},weaponDurability:{basic:120,heavy:160,light:90},goldToolDurability:80,armorMaxDurability:100,buildings:[],bid:1,chests:[],campfires:[],harvested:{}}}const sl={x:0,z:0,name:"爐心鎮"};function nl(){return{found:{},known:{},ways:[{...sl}],waystone:{...sl},lands:{},boon:null,satchel:null,tips:{},bounty:null,bountiesDone:0,dungeons:{}}}function Fa(a,e,t=Date.now()){const o=Ie[a],s=new lo(t),n=o.startLevel??1,r=o.startLevel?Nd(a):{};if(!o.startLevel)for(const c of o.start)r[c]=1;const i={};for(const c of o.gear){const d=is(xe[c])[0];i[d]=o.startLevel?{...mo(s,{ilvl:n,rarity:"legendary",base:c,classId:a}),fresh:!1}:Id(s,c,a)}const l=new Array(ma).fill(null);return(o.bar??o.start).slice(0,ma).forEach((c,d)=>l[d]=c),{version:2,id:s.uid("c"),name:e.trim()||o.heroName||o.name,classId:a,created:Date.now(),played:0,level:n,xp:0,gold:o.startLevel?99999:20,tree:r,bonusPoints:Math.max(0,vo(r)-bo(n,0)),bar:l,equipment:i,bag:new Array(xo).fill(null),materials:{},potions:4,potionTier:0,difficulty:"normal",journey:nl(),quests:{},zone:{kind:"overworld"},pos:{x:3.5,z:6.5},hour:9.5,view:null,hp:1e9,resource:o.resource.startFull?1e9:0,survival:ol(),tally:{kills:0,deaths:0,elites:0,bosses:0,dungeons:0,legendaries:0}}}function Nd(a){const e=Ie[a],t={},o=new Set;for(const s of pa(e).nodes.values())s.kind==="key"&&s.id!==e.keys[0]?.id||s.exclusive&&o.has(s.exclusive)||(s.exclusive&&o.add(s.exclusive),t[s.id]=s.max);return t}const Dn=["slot1","slot2","slot3","slot4","slot5","slot6"],Hd=[["inventory","inventory"],["character","character"],["skills","skills"],["map","map"],["journal","journal"],["view","view"]];let Bd=class{game;hover=null;ground=null;steerTime=0;showLabels=!1;constructor(e){this.game=e}reset(){this.hover=null,this.ground=null,this.steerTime=0}menuKeys(){const e=this.game,t=e.input;if(!t.capturing){for(const[o,s]of Hd)t.actionHit(o)&&e.bus.emit("ui:toggle",s);t.actionHit("menu")&&e.bus.emit("ui:toggle","menu"),this.showLabels=t.actionHeld("showLabels")}}update(e){const t=this.game,o=t.input,s=t.camera,n=t.player,r=t.settings,i=r.camSensitivity,l=r.invertCamX?-1:1,c=r.invertCamY?-1:1;(o.dragX||o.dragY)&&s.rotate(-o.dragX*.006*i*l,o.dragY*.005*i*c),o.wheel&&s.zoom(o.wheel>0?1.12:.89),o.pinch!==1&&s.zoom(o.pinch),o.actionHeld("camLeft")&&s.rotate(1.9*e*i*l,0),o.actionHeld("camRight")&&s.rotate(-1.9*e*i*l,0),o.actionHeld("camUp")&&s.rotate(0,1.2*e*i*c),o.actionHeld("camDown")&&s.rotate(0,-1.2*e*i*c),o.actionHit("zoomIn")&&s.zoom(.85),o.actionHit("zoomOut")&&s.zoom(1.18);const d=o.padRight;(d.x||d.y)&&s.rotate(-d.x*2.4*e*i*l,d.y*1.4*e*i*c);const p=s.ray(o.mouse.nx,o.mouse.ny);this.hover&&(this.hover.hover=!1),this.hover=o.mouse.inside&&!t.paused?this.pick(p):null,this.hover&&(this.hover.hover=!0),this.ground=o.mouse.inside?t.world.raycast(p.origin,p.dir):null,t.canvas.style.cursor=this.hover?"pointer":"default";const f=n.intent;if(f.moveX=0,f.moveZ=0,this.menuKeys(),t.paused||o.capturing)return;let u=o.stick.y+o.padLeft.y,m=o.stick.x+o.padLeft.x;if(o.actionHeld("moveUp")&&(u+=1),o.actionHeld("moveDown")&&(u-=1),o.actionHeld("moveRight")&&(m+=1),o.actionHeld("moveLeft")&&(m-=1),u||m){const v=-Math.sin(s.yaw),y=-Math.cos(s.yaw),g=v*u-y*m,b=y*u+v*m,w=Math.hypot(g,b),k=Math.min(1,w)/w;f.moveX=g*k,f.moveZ=b*k}n.standStill=o.actionHeld("standStill");let x=0;for(let v=0;v<ma;v++)if(o.mouseButtonOf(Dn[v])===0){x=v;break}for(const v of o.clicks){if(v.button!==0)continue;const y=s.ray(v.nx,v.ny),g=this.pick(y,v.touch?1.8:1);if(g&&g.kind==="monster")this.engage(g,x);else if(g)this.setTarget(g,!0);else if(!t.zones.clickInteract(y)){const b=t.world.raycast(s.pos,y.dir);if(!b||t.survival.clickGather(b.x,b.z))continue;if(n.standStill){t.skills.useSlot(x);continue}n.moveTo={x:b.x,z:b.z},n.pursue=!1,n.queued=null,t.bus.emit("moveclick",{x:b.x,y:t.world.surface(b.x,b.z),z:b.z})}}o.steering()&&!this.hover?(this.steerTime+=e,this.steerTime>.22&&this.ground&&(n.standStill?t.skills.useSlot(x,{quiet:!0}):(n.moveTo={x:this.ground.x,z:this.ground.z},n.pursue=!1,n.queued=null))):this.steerTime=0;for(let v=0;v<ma;v++)v===x&&o.mouseButtonOf(Dn[v])===0||o.actionHit(Dn[v])&&this.useSlot(v);if(o.actionHit("potion")&&t.playerSystem.drink(),o.actionHit("evade")){const v=f.moveX||f.moveZ?[f.moveX,f.moveZ]:this.ground?[this.ground.x-n.x,this.ground.z-n.z]:null;t.skills.evade(v?.[0],v?.[1])}if(o.actionHit("nextTarget")&&this.cycleTarget(),o.actionHit("interact")&&this.act(),o.acting||o.actionHeld("interact")){const v=n.target;if(v&&v.kind==="monster"&&!v.dead)n.pursue=!0,n.queued??={slot:0};else if(!v||v.dead){const y=t.skills.assistTarget(9);y&&this.engage(y,0)}}}useSlot(e){const t=this.game,o=t.player,s=t.skills.skillInSlot(e);if(!s)return;const n=o.target&&o.target.kind==="monster"&&!o.target.dead?o.target:null;if(s.def.targeting==="enemy"&&n&&Math.hypot(n.x-o.x,n.z-o.z)>s.def.range+n.radius+.3){o.queued={slot:e},o.pursue=!0;return}t.skills.useSlot(e)}engage(e,t){const o=this.game.player;o.target=e,o.pursue=!0,o.moveTo=null,o.queued={slot:t},this.game.bus.emit("target",e)}actTarget(){const e=this.game,t=e.player,o=t.target;return o&&o.kind==="monster"&&!o.dead?o:e.skills.assistTarget(9)??e.entities.nearest("npc",t.x,t.z,7)}act(){const e=this.game;if(e.zones.interact())return null;const t=this.actTarget();if(t&&t.kind==="monster")this.engage(t,0);else{if(e.survival.nearNode&&e.survival.gather())return null;t&&this.setTarget(t,!0)}return t}setTarget(e,t){const o=this.game.player;o.target=e,o.pursue=t,o.moveTo=null,o.queued=null,this.game.bus.emit("target",e)}cycleTarget(){const e=this.game,t=e.player,o=e.monsters.filter(n=>!n.dead&&Math.hypot(n.x-t.x,n.z-t.z)<18).sort((n,r)=>Math.hypot(n.x-t.x,n.z-t.z)-Math.hypot(r.x-t.x,r.z-t.z));if(!o.length)return;const s=o.indexOf(t.target);this.setTarget(o[(s+1)%o.length],!1)}pick(e,t=1){const o=e.origin,s=e.dir;let n=null,r=1e9;for(const i of this.game.entities.list){if(i.kind==="player"||i.kind==="missile"||i.dead||i.gone)continue;const l=Math.max(i.radius*1.35,i.height*.5)*(i.kind==="drop"?1.3:1)*t,c=i.x-o[0],d=i.y+i.height*.5+i.lift-o[1],p=i.z-o[2],f=c*s[0]+d*s[1]+p*s[2];if(f<0)continue;const u=c*c+d*d+p*p-f*f,m=t>1?u/(l*l):f;u<l*l&&m<r&&(r=m,n=i)}return n}};const Un=[{name:"朱紅",rgb:[214,70,52]},{name:"石板灰",rgb:[84,108,156]},{name:"苔",rgb:[94,140,78]},{name:"赭黃",rgb:[196,148,52]},{name:"梅紫",rgb:[136,84,120]},{name:"青綠",rgb:[70,150,150]},{name:"炭黑",rgb:[74,77,94]}],Nn=[{name:"棕褐",rgb:[122,62,44]},{name:"麥黃",rgb:[226,188,130]},{name:"墨",rgb:[54,52,60]},{name:"赤褐",rgb:[168,76,46]},{name:"銀",rgb:[196,196,204]},{name:"蜜黃",rgb:[214,154,70]}],rl=a=>[a.rgb[0]/255,a.rgb[1]/255,a.rgb[2]/255],us=(a,e,t)=>[a/255,e/255,t/255],yo={frost:us(150,196,226),fire:us(240,158,74),poison:us(116,168,90),shadow:us(74,77,94)},Od=[{id:"burn",name:"燃燒",kind:"debuff",stacking:"refresh",dot:"fire",tint:yo.fire,desc:"持續承受火焰傷害。"},{id:"bleed",name:"流血",kind:"debuff",stacking:"refresh",dot:"physical",desc:"持續承受物理傷害。"},{id:"poison",name:"中毒",kind:"debuff",stacking:"stack",maxStacks:5,dot:"poison",tint:yo.poison,desc:"持續承受毒素傷害。可疊加。"},{id:"chill",name:"冰緩",kind:"debuff",stacking:"stack",maxStacks:99,cc:"slow",tint:yo.frost,mods:a=>[{stat:"moveSpeed",value:-Math.min(.6,a),more:!0},{stat:"attackSpeed",value:-Math.min(.3,a/2),more:!0}],desc:"被寒冷緩速。寒冷足夠便會凍結。"},{id:"freeze",name:"凍結",kind:"debuff",stacking:"refresh",cc:"stop",tint:yo.frost,desc:"無法移動或行動。"},{id:"stun",name:"暈眩",kind:"debuff",stacking:"refresh",cc:"stop",desc:"無法移動或行動。"},{id:"slow",name:"緩速",kind:"debuff",stacking:"refresh",cc:"slow",mods:a=>[{stat:"moveSpeed",value:-Math.min(.7,a),more:!0}],desc:"移動更慢。"},{id:"vulnerable",name:"易傷",kind:"debuff",stacking:"refresh",desc:"承受傷害增加 20%。"},{id:"marked",name:"標記",kind:"debuff",stacking:"refresh",tint:yo.shadow,desc:"承受標記它的英雄造成的更多傷害。"},{id:"rally",name:"振奮",kind:"buff",stacking:"refresh",mods:a=>[{stat:"damageTaken",value:-a,more:!0},{stat:"resourceGen",value:.4}],desc:"承受更少傷害，獲得更多決意。"},{id:"haste",name:"加速",kind:"buff",stacking:"refresh",mods:a=>[{stat:"moveSpeed",value:a},{stat:"attackSpeed",value:a/2}],desc:"移動與攻擊更快。"},{id:"unstoppable",name:"不可阻擋",kind:"buff",stacking:"refresh",desc:"無法被暈眩、凍結、冰緩或緩速。"},{id:"thorns",name:"鐵倒鉤",kind:"buff",stacking:"refresh",mods:a=>[{stat:"thorns",value:a}],desc:"攻擊者會反受傷害。"},{id:"brand",name:"爐火印記",kind:"buff",stacking:"refresh",mods:a=>[{stat:"attackSpeed",value:a}],desc:"攻擊令敵人燃燒，且速度更快。"},{id:"laststand",name:"背水一戰",kind:"buff",stacking:"refresh",mods:()=>[{stat:"damage",value:.5,more:!0},{stat:"damageTaken",value:-.3,more:!0}],desc:"造成更多傷害，承受更少。"},{id:"bloodrage",name:"血怒",kind:"buff",stacking:"stack",maxStacks:5,mods:(a,e)=>[{stat:"damage",value:.05*e,more:!0}],desc:"每層：傷害增加 5%。"},{id:"hawkeye",name:"鷹眼",kind:"buff",stacking:"refresh",mods:a=>[{stat:"critChance",value:a}],desc:"暴擊大幅增加。"},{id:"mending",name:"療癒",kind:"buff",stacking:"refresh",desc:"正在回復生命。"},{id:"warded",name:"護盾",kind:"buff",stacking:"refresh",desc:"護盾會在生命之前吸收傷害。"},{id:"overflow",name:"溢流",kind:"buff",stacking:"refresh",castBonus:{tag:"core",more:.3,consume:!0},desc:"你的下一個核心技能傷害增加 30%。"},{id:"ambush",name:"伏擊",kind:"buff",stacking:"stack",maxStacks:3,castBonus:{more:.6,consume:!0},desc:"你接下來的攻擊傷害增加 60%。"},{id:"poised",name:"蓄勢",kind:"buff",stacking:"refresh",castBonus:{tag:"basic",crit:1,consume:!0},desc:"你的下一個基礎技能必定暴擊。"}],wo=Object.fromEntries(Od.map(a=>[a.id,a])),jd=1,Gd=.2,It={kindled:{id:"kindled",name:"點燃",desc:"你造成的傷害增加 20%。",seconds:240,effects:[{kind:"stat",stat:"damage",value:.2,more:!0}]},fleet:{id:"fleet",name:"疾足",desc:"你奔跑速度提高五分之一。",seconds:240,effects:[{kind:"stat",stat:"moveSpeed",value:.2}]},hale:{id:"hale",name:"健壯",desc:"生命增加四分之一。",seconds:240,effects:[{kind:"stat",stat:"lifePct",value:.25}]}},Wd={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};function Kd(a,e=[]){const t=Ie[a.classId],o=pa(t),s=[];for(const[r,i]of Object.entries(a.tree)){const l=o.nodes.get(r);if(!(!l||i<=0))for(const c of l.effects)s.push([c,l.kind==="passive"&&c.kind==="stat"?i:1])}for(const r of Ri){const i=a.equipment[r];if(i)for(const l of Rd(i))s.push([l,1])}const n=a.journey.boon&&It[a.journey.boon.id];if(n)for(const r of n.effects)s.push([r,1]);for(const r of e){const i=wo[r.id];if(i?.mods)for(const l of i.mods(r.potency,r.stacks))s.push([{kind:"stat",stat:l.stat,value:l.value,more:l.more},1])}return s}const Vd=(a,e,t)=>(e===void 0||e===a.id)&&(t===void 0||a.tags.includes(t));function fs(a){const{char:e}=a,t=Ie[e.classId],o=pa(t),s={...Wd,...a.when},n=Kd(e,a.statuses),r=new _d,i=new Set,l=[],c=[],d=[],p=[];for(const[m,x]of n)switch(m.kind){case"stat":if(m.when&&(i.add(m.when),!s[m.when]))break;r.apply(m,x);break;case"param":d.push(m);break;case"ranks":p.push(m);break;case"onHit":l.push({skill:m.skill,tag:m.tag,status:m.status,chance:m.chance??1,duration:m.duration,potency:m.potency??0,stacks:m.stacks??1});break;case"trigger":m.when&&i.add(m.when),c.push({id:c.length,on:m.on,skill:m.skill,tag:m.tag,chance:m.chance??1,icd:m.icd??0,when:m.when,actions:m.actions});break}const f=Cd(r,t,e.level,Oi(e.equipment.mainhand)),u=new Map;for(const m of t.skills){const x=st(e.tree,m.id);if(x<=0||!o.nodes.has(m.id))continue;let v=x;for(const b of p)(b.skill===void 0||b.skill===m.id)&&(b.category===void 0||b.category===m.category)&&(v+=b.value);const y={...m.params};for(const b of["set","add","mul"])for(const w of d){if(w.op!==b||!Vd(m,w.skill,w.tag))continue;const k=y[w.key]??(b==="mul"?1:0);y[w.key]=b==="set"?w.value:b==="add"?k+w.value:k*w.value}const g=1+Dd*(v-1);for(const b of Object.keys(y))(b.startsWith("coef")||b==="zoneCoef"||b==="explodeCoef")&&(y[b]*=g);y.cooldown&&(y.cooldown=Math.max(.5,y.cooldown*(1-f.cdr))),y.cost&&(y.cost=Math.round(y.cost*f.costMul)),u.set(m.id,{def:m,rank:v,params:y})}return{cls:t,totals:r,derived:f,skills:u,onHit:l,triggers:c,conds:i,when:s}}function Yd(a,e){for(const t of a.conds)if(a.when[t]!==e[t])return!0;return!1}const Xd=10.4,Hn={x:0,z:0};function Zd(a,e){const t=Ie[e.classId],o=fs({char:e}),s=e.pos.x,n=e.pos.z,r={...co("player",t.archetype??"humanoid"),kind:"player",x:s,z:n,y:a.world.surface(s,n),yaw:2.6,radius:.36,height:1.6,ghost:!0,colors:[e.look&&Un[e.look.tunic]?rl(Un[e.look.tunic]):[...t.pencils[0]],[...t.pencils[1]],e.look&&Nn[e.look.hair]?rl(Nn[e.look.hair]):[...t.pencils[2]]],extra:t.kit,name:e.name,level:e.level,char:e,build:o,hp:1,maxHp:1,statuses:[],barrier:0,invuln:0,resource:0,intent:{moveX:0,moveZ:0},target:null,pursue:!1,moveTo:null,queued:null,cast:null,cooldowns:{},dash:null,calm:10,potionCd:0,evadeCd:0,safe:!0,respawn:0,dirty:!1,standStill:!1};return r.maxHp=o.derived.maxLife,r.hp=Math.min(r.maxHp,e.hp),r.resource=Math.min(o.derived.maxResource,Math.max(0,e.resource)),r}class Qd{game;stuck=0;siteName="";when={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};constructor(e){this.game=e}reset(){this.stuck=0,this.siteName=""}recompile(e=!1){const t=this.game.player,o=this.when,s=t.build.derived.maxResource;if(o.resourceHigh=t.resource>=s*.5,o.resourceLow=t.resource<s*.25,o.healthy=t.hp>t.maxHp*.8,o.injured=t.hp<t.maxHp*.35,o.barrier=t.barrier>0,!e&&!t.dirty&&!Yd(t.build,o))return;const n=t.maxHp>1?t.hp/t.maxHp:1;t.build=fs({char:t.char,statuses:t.statuses,when:{...o}}),t.dirty=!1,t.level=t.char.level;const r=t.maxHp;t.maxHp=t.build.derived.maxLife,t.hp=r>1&&t.maxHp>r?Math.min(t.maxHp,t.hp+(t.maxHp-r)):Math.min(t.maxHp,Math.max(t.hp,r<=1?t.maxHp*n:t.hp)),t.resource=Math.min(t.resource,t.build.derived.maxResource),this.game.bus.emit("build:changed")}drink(){const e=this.game,t=e.player,o=t.char;if(t.dead||t.potionCd>0)return!1;if(o.potions<=0)return e.bus.emit("log",{text:"沒有藥劑了。路石可補充。"}),e.bus.emit("deny"),!1;if(t.hp>=t.maxHp)return!1;o.potions--,t.potionCd=1.2;const s=1+o.potionTier*.25;return e.combat.healHero(t.maxHp*t.build.derived.potionHeal*s,!0),e.status.apply(t,"mending",3,t.maxHp*.1*s/3),e.bus.emit("heal",{entity:t}),e.bus.emit("drink",{item:"tonic"}),!0}update(e){const t=this.game,o=t.player,s=t.world,n=o.intent;if(o.flash=Math.max(0,o.flash-e*5),o.invuln=Math.max(0,o.invuln-e),o.dead)return this.updateDead(e);this.recompile(),o.action&&(o.actionT+=e/o.actionDur,o.actionT>=1&&(o.action=0,o.actionT=0));const r=o.build.derived,i=s.waterDepth(o.x,o.z)>.18,l=Mt.PLAYER_SPEED*r.moveSpeed*(i?.62:1),c=t.status.stopped(o);let d=0,p=0,f=!1;const u=o.target&&!o.target.gone&&!o.target.dead?o.target:o.target=null;if(o.dash){const b=o.dash;b.t-=e,d=b.x*b.speed,p=b.z*b.speed,f=!0,b.leap&&b.total&&(o.lift=Math.sin(Math.max(0,1-b.t/b.total)*Math.PI)*1.8),b.t<=0&&(o.dash=null,o.lift=0,t.skills.dashEnded())}else if(!c){if((n.moveX||n.moveZ)&&!o.standStill)d=n.moveX*l,p=n.moveZ*l,f=!0,o.moveTo=null,o.pursue=!1,o.queued=null;else if(u&&o.pursue){const b=Math.hypot(u.x-o.x,u.z-o.z);let w=.7;if(u.kind==="monster"){const k=t.skills.skillInSlot(o.queued?.slot??0);w=(k?Math.max(1.4,k.def.range):1.6)+u.radius-.2}else u.kind==="npc"&&(w=2.3);b>w&&!o.standStill&&(d=(u.x-o.x)/b*l,p=(u.z-o.z)/b*l,f=!0)}else if(o.moveTo&&!o.standStill){const b=Math.hypot(o.moveTo.x-o.x,o.moveTo.z-o.z);if(b<.25)o.moveTo=null;else{const w=Math.min(l,b/Math.max(e,1e-4));d=(o.moveTo.x-o.x)/b*w,p=(o.moveTo.z-o.z)/b*w,f=!0}}}o.cast&&!o.dash&&o.cast.t<o.cast.hitAt+.08&&(d*=.2,p*=.2);const m=o.x,x=o.z;if(f&&e>0){s.moveCircle(o.x,o.z,d*e,p*e,o.radius,Hn),o.x=Hn.x,o.z=Hn.z;const b=Math.hypot(o.x-m,o.z-x);if(!o.dash&&b<Math.hypot(d,p)*e*.25?(this.stuck+=e,this.stuck>.6&&(o.moveTo=null,this.stuck=0)):this.stuck=0,b>1e-4&&!o.cast&&(o.yaw=to(o.yaw,ot(o.x-m,o.z-x),16,e)),!o.dash){const w=b/Math.max(e,1e-4),k=o.walk;o.walk+=b*Math.min(4.5,Math.max(1.9,Xd/Math.max(w,.1))),Math.floor(k/Math.PI)!==Math.floor(o.walk/Math.PI)&&t.bus.emit("step",{entity:o,water:i})}}const v=Math.hypot(o.x-m,o.z-x)/Math.max(e,1e-4);if(o.move=Wt(o.move,Math.min(1,v/(Mt.PLAYER_SPEED*.8)),14,e),o.dash?.leap||(o.y=Wt(o.y,s.surface(o.x,o.z)-(i?.12:0),22,e)),u&&!c){const b=Math.hypot(u.x-o.x,u.z-o.z);if(u.kind==="monster"){const w=o.queued?.slot??0,k=t.skills.skillInSlot(w),_=(k?Math.max(1.4,k.def.range):1.6)+u.radius+.15;if(b<=_&&(o.pursue||!f)&&(o.cast||(o.yaw=to(o.yaw,ot(u.x-o.x,u.z-o.z),18,e)),o.queued&&!o.cast&&!o.dash)){const S=t.skills.useSlot(w,{target:u,quiet:!0});S&&!t.settings.autoAttack&&(o.queued=null,o.pursue=!1),!S&&k&&!t.skills.canAfford(k)&&w!==0&&(o.queued={slot:0})}}else u.kind==="npc"&&b<=2.6?(o.yaw=ot(u.x-o.x,u.z-o.z),u.yaw=ot(o.x-u.x,o.z-u.z),o.target=null,o.pursue=!1,t.bus.emit("npc:talk",u)):u.kind==="drop"&&b<=1&&(o.target=null,o.pursue=!1)}o.calm+=e;const y=o.calm>5?4:1;o.hp=Math.min(o.maxHp,o.hp+r.lifeRegen*y*e);const g=o.build.cls.resource;g.regen&&(o.resource=Math.min(r.maxResource,o.resource+r.resourceRegen*(o.calm>5?1.6:1)*e)),g.decay&&o.calm>g.decay[0]&&(o.resource=Math.max(0,o.resource-g.decay[1]*e)),this.visitSites()}visitSites(){const e=this.game,t=e.player,o=t.char.journey;if(e.world!==e.overworld){t.safe=!1;return}const s=e.world.sites.near(t.x,t.z),n=s?Math.hypot(s.x-t.x,s.z-t.z):1e9,r=s&&n<s.clear+6?s.name:"";if(r!==this.siteName&&(this.siteName=r,r&&e.bus.emit("site:enter",{name:s.name,kind:s.kind})),s&&s.waystone&&n<3.2){const i=o.waystone;i.x!==s.x||i.z!==s.z?(o.waystone={x:s.x,z:s.z,name:s.name},t.hp=t.maxHp,t.char.potions=Math.max(t.char.potions,t.build.derived.potionCharges),e.bus.emit("attune",{x:s.x,y:e.world.surface(s.x,s.z),z:s.z,name:s.name})):t.char.potions<t.build.derived.potionCharges&&t.calm>2&&(t.char.potions=t.build.derived.potionCharges,e.bus.emit("log",{text:"你的藥劑已補滿。"}))}t.safe=!!(s&&s.safe&&n<s.safe)}updateDead(e){const t=this.game,o=t.player;if(o.grow=Math.max(0,o.grow-e*3),o.move=0,o.respawn-=e,t.look.fadeGoal=o.respawn<1.2?0:1,o.respawn<=0){t.world!==t.overworld&&t.zones.leave(!0);const s=o.char.journey.waystone;o.x=s.x+2.4,o.z=s.z+2.4,o.y=t.world.surface(o.x,o.z),o.statuses=[],o.barrier=0,o.dirty=!0,this.recompile(!0),o.hp=o.maxHp,o.resource=o.build.cls.resource.startFull?o.build.derived.maxResource*.5:0,o.char.potions=Math.max(o.char.potions,o.build.derived.potionCharges),o.dead=!1,o.grow=1,o.invuln=2,o.calm=10,t.look.fadeGoal=1,t.camera.target=[o.x,o.y+1,o.z],t.fillWorld(),t.bus.emit("player:respawn",{name:s.name})}}}const Ia={sproutling:{id:"sproutling",name:"芽靈",archetype:"sproutling",scale:1,radius:.36,height:.95,hp:26,atk:5,speed:2.5,range:1.15,attackTime:.8,cooldown:1.7,aggro:0,xp:9,stride:2,special:{kind:"leap",every:5.5,min:2.2,max:6.5,windup:.6,air:.42,r:1.3,mult:1.3},colors:[[150,178,120],[116,168,90],[226,176,52]],gold:[1,4],mats:[["sprout_leaf",.55,[1,2]]],potion:.05},puffcap:{id:"puffcap",name:"噴菇",archetype:"puffcap",scale:1.05,radius:.4,height:1.05,hp:40,atk:7,speed:2,range:1.2,attackTime:.9,cooldown:1.9,aggro:5.5,xp:14,stride:5.5,special:{kind:"cloud",every:9,min:0,max:3.2,windup:.75,r:2.5,life:4.2,mult:.45,tick:.55,element:"poison"},colors:[[224,92,70],[226,176,52],[248,232,190]],gold:[2,6],mats:[["puff_spore",.5,[1,2]]],potion:.06,resist:{poison:.5}},bristlehog:{id:"bristlehog",name:"鬃豬",archetype:"bristlehog",scale:1.1,radius:.48,height:1,hp:68,atk:10,speed:3.5,range:1.35,attackTime:.7,cooldown:1.8,aggro:7.5,xp:23,stride:3.1,special:{kind:"charge",every:7,min:3.5,max:10,windup:.8,speed:13,dist:11,mult:1.9,winded:1.4},colors:[[74,77,94],[226,176,52],[226,188,130]],gold:[4,9],mats:[["hog_bristle",.5,[1,2]]],potion:.08},wisp:{id:"wisp",name:"微光靈",archetype:"wisp",scale:1,radius:.36,height:1.45,hp:32,atk:9,speed:3,range:1.5,attackTime:.7,cooldown:1.6,aggro:7,xp:18,stride:1,glow:!0,keep:[4.2,7],special:{kind:"shot",every:2.6,min:2.5,max:10.5,windup:.6,speed:8.5,r:.4,life:1.7,mult:1,element:"storm"},colors:[[136,180,216],[70,150,150],[226,176,52]],gold:[3,8],mats:[["wisp_ember",.5,[1,1]]],potion:.08,resist:{storm:.5}},cragling:{id:"cragling",name:"岩靈",archetype:"cragling",scale:1,radius:.55,height:1.5,hp:125,atk:15,speed:1.9,range:1.5,attackTime:1.15,cooldown:2.4,aggro:6,xp:40,stride:5,special:{kind:"slam",every:6.5,min:0,max:3.2,windup:1.1,r:3.3,mult:1.7,recover:1},colors:[[150,142,132],[226,176,52],[84,108,156]],gold:[8,16],mats:[["crag_shard",.55,[1,2]]],potion:.12,resist:{physical:0}},shellsnap:{id:"shellsnap",name:"咬殼獸",archetype:"shellsnap",scale:1.05,radius:.48,height:.75,hp:50,atk:8,speed:2.9,range:1.25,attackTime:.6,cooldown:1.5,aggro:5,xp:17,stride:2.2,special:{kind:"guard",every:8,min:0,max:2.4,below:.8,hold:1.5,windup:.55,r:2.3,mult:1.4},colors:[[188,84,60],[226,176,52],[226,188,130]],gold:[3,7],mats:[["snap_claw",.5,[1,1]]],potion:.07,resist:{frost:.3}},critter:{id:"critter",name:"野生小獸",archetype:"sproutling",scale:.85,radius:.34,height:.8,hp:18,atk:2,speed:4.4,range:1,attackTime:.8,cooldown:2,aggro:0,xp:6,stride:2.4,colors:[[222,188,130],[176,128,84],[248,232,190]],gold:[0,2],mats:[],potion:0},treant:{id:"treant",name:"狂暴樹精",archetype:"cragling",scale:1.5,radius:.8,height:2.6,hp:340,atk:24,speed:1.55,range:2,attackTime:1.35,cooldown:2.6,aggro:14,xp:90,stride:4,special:{kind:"slam",every:7,min:0,max:3.6,windup:1.2,r:3.6,mult:1.8,recover:1.1},colors:[[90,120,70],[70,90,55],[120,90,60]],gold:[6,14],mats:[],potion:.15},hound:{id:"hound",name:"夜襲野狼",archetype:"bristlehog",scale:1.05,radius:.46,height:.95,hp:58,atk:13,speed:4.7,range:1.35,attackTime:.6,cooldown:1.5,aggro:34,xp:34,stride:3.4,special:{kind:"charge",every:4.5,min:3,max:9.5,windup:.55,speed:14.5,dist:10.5,mult:1.7,winded:1.1},colors:[[45,42,60],[150,50,60],[200,190,210]],gold:[3,8],mats:[],potion:.06}},ps={swift:{id:"swift",name:"疾速",desc:"移動與打擊更快。",speedMul:1.35,cdMul:.75},stonehide:{id:"stonehide",name:"石皮",desc:"承受傷害減少三分之一，且無法被擊退。",taken:.65},blazing:{id:"blazing",name:"熾燃",desc:"身後留下燃燒地面。"},frostbound:{id:"frostbound",name:"霜縛",desc:"其打擊附帶冰緩。"},vampiric:{id:"vampiric",name:"吸血",desc:"從其造成的打擊中回復生命。"},warded:{id:"warded",name:"守護",desc:"受護盾保護；若不受干擾，護盾會回復。"}},Jd=Object.keys(ps),il={normal:{hp:1,atk:1,xp:1,size:1},elite:{hp:2.8,atk:1.45,xp:4,size:1.45},boss:{hp:6.5,atk:1.7,xp:14,size:1.9}},bt={story:{name:"劇情",hp:.6,atk:.5,xp:.8,find:.8,telegraph:1.35,desc:"為故事與漫遊而設。生物弱得多，預警時間更長。"},normal:{name:"普通",hp:1,atk:1,xp:1,find:1,telegraph:1,desc:"道路本應如此行走。"},veteran:{name:"老練",hp:1.6,atk:1.45,xp:1.3,find:1.3,telegraph:1,desc:"生物更強，經驗更多，收穫更精良。"},nightmare:{name:"噩夢",hp:2.8,atk:2.1,xp:1.7,find:1.8,telegraph:.9,desc:"墨色深沉。一切都更多，預警更少。"}};function eh(a,e,t,o){const s=e-1,n=il[t],r=bt[o];return{maxHp:Math.round(a.hp*(1+.32*s)*n.hp*r.hp),atk:a.atk*(1+.21*s)*n.atk*r.atk,xp:Math.round(a.xp*(1+.38*s)*n.xp*r.xp),armor:e*1.5}}const ko=a=>a.boss?1.4:a.elite?1.25:1,Da=(a,e,t)=>t*(e.elite?.85:1)*a.settings.telegraphScale*bt[a.player.char.difficulty].telegraph,Ke={dx:0,dz:0,done:!1},ga={dx:0,dz:0,done:!0},Ve=(a,e=0)=>typeof a=="number"?a:e,nt=(a,e)=>{a.action=1,a.actionDur=1e3,a.actionT=e},va=a=>{a.action=0},ms=(a,e,t)=>{a.yaw=ot(e-a.x,t-a.z)},gs=(a,e,t,o,s)=>a.bus.emit("telegraph",{x:e,y:a.world.surface(e,t),z:t,r:o,t:s,fill:!0}),ll={leap:{begin(a,e,t){const o=a.player,s=Ve(t.r)*ko(e),n=Da(a,e,t.windup),r=Ve(t.air,.42);return ms(e,o.x,o.z),gs(a,o.x,o.z,s,n+r),{phase:0,t:0,wind:n,r:s,vx:(o.x-e.x)/r,vz:(o.z-e.z)/r}},update(a,e,t,o,s){o.t+=s;const n=Ve(t.air,.42);if(o.phase===0)return nt(e,.18*Math.min(1,o.t/o.wind)),o.t>=o.wind&&(o.phase=1,o.t=0),Ke;if(o.phase===1){const r=Math.min(1,o.t/n);return e.lift=Math.sin(r*Math.PI)*1.5,nt(e,.3+.2*r),r<1?{dx:o.vx,dz:o.vz,done:!1}:(e.lift=0,a.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:o.r}),Math.hypot(a.player.x-e.x,a.player.z-e.z)<o.r+.2?a.combat.hurtHero(e,t.mult,!1,t.element):a.bus.emit("miss",{target:a.player,text:"已閃躲"}),o.phase=2,o.t=0,Ke)}return nt(e,.5+.5*Math.min(1,o.t/.35)),o.t<.35?Ke:(va(e),ga)}},charge:{begin(a,e,t){const o=a.player,s=Math.hypot(o.x-e.x,o.z-e.z)||1,n=(o.x-e.x)/s,r=(o.z-e.z)/s,i=Ve(t.dist,11)*ko(e),l=e.radius*2+.7,c=Da(a,e,t.windup);return ms(e,o.x,o.z),a.bus.emit("telegraph",{lane:!0,x:e.x+n*i/2,y:e.y,z:e.z+r*i/2,dirx:n,dirz:r,len:i,w:l,t:c}),{phase:0,t:0,wind:c,dirx:n,dirz:r,left:i,lx:e.x,lz:e.z,stuck:0}},update(a,e,t,o,s){const n=a.player,r=Ve(t.speed,13);if(o.t+=s,o.phase===0)return nt(e,.16*Math.min(1,o.t/o.wind)),o.t>=o.wind&&(o.phase=1,o.t=0,o.lx=e.x,o.lz=e.z),Ke;if(o.phase===1){nt(e,.5);const i=Math.hypot(e.x-o.lx,e.z-o.lz);return o.t>s*1.5&&i<r*s*.35?o.stuck+=s:o.stuck=0,o.lx=e.x,o.lz=e.z,o.left-=r*s,!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<e.radius+n.radius+.3?(a.combat.hurtHero(e,t.mult,!1,t.element),o.phase=2,o.t=0,Ke):o.left<=0||o.stuck>.08?(a.bus.emit("miss",{target:e,text:"氣喘"}),e.ai.stun=Ve(t.winded,1.4),va(e),ga):((o.dust=(o.dust??0)-s)<=0&&(o.dust=.07,a.bus.emit("charge:dust",{x:e.x,y:e.y,z:e.z})),{dx:o.dirx*r,dz:o.dirz*r,done:!1})}return nt(e,.5+.5*Math.min(1,o.t/.4)),o.t<.4?Ke:(va(e),ga)}},cloud:{begin(a,e,t){const o=Ve(t.r)*ko(e),s=Da(a,e,t.windup);return gs(a,e.x,e.z,o,s),{t:0,wind:s,r:o,done:!1}},update(a,e,t,o,s){return o.t+=s,o.done?(nt(e,.5+.5*Math.min(1,o.t/.4)),o.t<.4?Ke:(va(e),ga)):(nt(e,.45*Math.min(1,o.t/o.wind)),o.t>=o.wind&&(o.done=!0,o.t=0,a.hazards.cloud(e,o.r,Ve(t.life,4),t.mult,Ve(t.tick,.55),t.element??"poison")),Ke)}},shot:{begin(a,e,t){const o=Da(a,e,t.windup);return ms(e,a.player.x,a.player.z),a.bus.emit("telegraph",{x:e.x,y:e.y+.05,z:e.z,r:.9,t:o}),{t:0,wind:o,r:0,done:!1}},update(a,e,t,o,s){const n=a.player;if(o.t+=s,!o.done){if(ms(e,n.x,n.z),nt(e,.4*Math.min(1,o.t/o.wind)),o.t>=o.wind){o.done=!0,o.t=0;const r=Math.hypot(n.x-e.x,n.z-e.z)||1;if(a.hazards.shot(e,(n.x-e.x)/r,(n.z-e.z)/r,t),e.boss)for(const i of[-.3,.3]){const l=(n.x-e.x)/r,c=(n.z-e.z)/r,d=Math.cos(i),p=Math.sin(i);a.hazards.shot(e,l*d-c*p,c*d+l*p,t)}}return Ke}return nt(e,.5+.5*Math.min(1,o.t/.3)),o.t<.3?Ke:(va(e),ga)}},slam:{begin(a,e,t){const o=Ve(t.r)*ko(e),s=Da(a,e,t.windup);return gs(a,e.x,e.z,o,s),{t:0,wind:s,r:o,done:!1}},update(a,e,t,o,s){const n=a.player,r=Ve(t.recover,1);return o.t+=s,o.done?(nt(e,Math.min(1,.45+.55*o.t/r)),o.t<r?Ke:(va(e),ga)):(nt(e,.4*Math.min(1,o.t/o.wind)),o.t>=o.wind&&(o.done=!0,o.t=0,a.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:o.r,heavy:!0}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<o.r?a.combat.hurtHero(e,t.mult,!1,t.element):!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<o.r+3&&a.bus.emit("miss",{target:n,text:"已閃躲"})),Ke)}},guard:{begin(a,e,t){e.guard=!0;const o=Ve(t.hold,1.5)*a.settings.telegraphScale;return a.bus.emit("miss",{target:e,text:"守衛"}),a.bus.emit("guard",{entity:e,t:o}),{t:0,warned:!1,r:Ve(t.r)*ko(e),snapped:!1}},update(a,e,t,o,s){const n=a.player,r=Ve(t.hold,1.5)*a.settings.telegraphScale,i=Da(a,e,t.windup);return o.t+=s,o.snapped?(nt(e,.5+.5*Math.min(1,o.t/.45)),o.t<.45?Ke:(va(e),ga)):(e.action=3,e.actionDur=1e3,e.actionT=.2,!o.warned&&o.t>=r-i&&(o.warned=!0,gs(a,e.x,e.z,o.r,i)),o.t>=r&&(o.snapped=!0,o.t=0,e.guard=!1,a.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:o.r}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<o.r&&a.combat.hurtHero(e,t.mult,!1,t.element)),Ke)}}},th=.8,ah=.6,oh=3.5,sh=6,Dt=(a,e)=>a.some(t=>t.id===e);function nh(a,e,t=!1){const o=e.statuses;return{vsElite:e.elite,vulnerable:Dt(o,"vulnerable"),cc:Dt(o,"stun")||Dt(o,"freeze"),burning:Dt(o,"burn"),chilled:Dt(o,"chill")||Dt(o,"freeze"),poisoned:Dt(o,"poison"),bleeding:Dt(o,"bleed"),marked:Dt(o,"marked"),close:e.distance<=oh,distant:e.distance>=sh,injured:e.hpFrac<.35,healthy:a.hpFrac>.8,dot:t}}const rh=(a,e)=>Math.min(th,Math.max(0,a/(a+40+9*e)));function cl(a,e,t,o){const s=t.element,n=nh(a,e,!!t.dot);if(e.isPlayer&&!t.dot&&e.dodge>0&&o.chance(e.dodge))return{amount:0,crit:!1,dodged:!0,blocked:!1,element:s};let r=t.base*a.mainMult*(1+(t.more??0));if(a.totals){const{inc:d,more:p}=Ed(a.totals,Pd(s,t.tags,n));r*=(1+d)*p}if(n.vulnerable&&(r*=1+Gd),a.isPlayer&&n.marked){const d=e.statuses.find(p=>p.id==="marked");r*=1+(d?.potency??.3)}const i=!t.dot&&t.canCrit&&o.chance(a.critChance+(t.critBonus??0));i&&(r*=a.critMult);const l=s==="physical"?rh(e.armor,a.level):Math.min(.7,e.resist[s]??0);r*=(1-l)*e.taken;const c=!t.dot&&e.block>0&&o.chance(e.block);return c&&(r*=ah),{amount:Math.max(1,Math.round(r)),crit:i,dodged:!1,blocked:c,element:s}}const dl={gold:.6,xp:.3},ih={normal:.1},lh={normal:1,elite:4,boss:12,chest:6};function hl(a,e){const t=[],o=bt[e.difficulty],s=e.magicFind*o.find,n=e.def?.gold??[6,12],r=a.int(n[0],n[1])*(1+(e.level-1)*.3)*lh[e.rank]*e.goldFind*(1+dl.gold*e.night);r>=1&&t.push({type:"gold",n:Math.round(r)});let i=0;e.rank==="normal"?i=a.chance(ih.normal*(.7+.3*s))?1:0:e.rank==="elite"?i=1+(a.chance(.5)?1:0):e.rank==="boss"?i=3+(a.chance(.5)?1:0):i=2+(a.chance(.35)?1:0);for(let c=0;c<i;c++){let d=Xi(a,{magicFind:s,rank:e.rank,ilvl:e.level});e.rank==="boss"&&c===0&&(d=a.chance(.15)?"unique":"legendary"),(e.rank==="chest"||e.rank==="boss")&&d==="common"&&(d="magic"),t.push({type:"item",item:mo(a,{ilvl:e.level,rarity:d,classId:a.chance(.85)?e.classId:void 0})})}for(const[c,d,[p,f]]of e.def?.mats??[])a.chance(Math.min(1,d*(e.rank==="normal"?1:2.5)))&&t.push({type:"material",id:c,n:a.int(p,f)});const l=e.rank==="boss"?1:e.rank==="elite"||e.rank==="chest"?.5:e.def?.potion??.05;return a.chance(l)&&t.push({type:"potion",n:1}),t}const Mo={hit:.03,crit:.06,kill:.07,elder:.13,taken:.05};class Bn{game;constructor(e){this.game=e}heroAttacker(){const e=this.game.player,t=e.build.derived;return{level:e.level,totals:e.build.totals,mainMult:t.mainMult,critChance:t.critChance,critMult:t.critMult,hpFrac:e.hp/e.maxHp,isPlayer:!0}}monsterDefender(e,t){return{level:e.level,armor:e.armor,resist:e.def.resist??{},taken:1-e.dr,dodge:0,block:0,statuses:e.statuses,hpFrac:e.hp/e.maxHp,elite:e.elite,isPlayer:!1,distance:t}}monsterAttacker(e){return{level:e.level,totals:null,mainMult:1,critChance:0,critMult:1,hpFrac:e.hp/e.maxHp,isPlayer:!1}}heroDefender(e){const t=this.game.player,o=t.build.derived;return{level:t.level,armor:o.armor,resist:o.resist,taken:o.taken,dodge:o.dodge,block:o.block,statuses:t.statuses,hpFrac:t.hp/t.maxHp,elite:!1,isPlayer:!0,distance:e}}weaponRoll(){const e=this.game.player.build.derived.weapon;return this.game.rng.range(e.min,e.max+1)}heroHit(e,t){const o=this.game,s=o.player;if(!e||e.dead)return null;const n=Math.hypot(e.x-s.x,e.z-s.z),r=t.params;let i=t.more??0;if(r){const u=m=>e.statuses.some(x=>x.id===m);r.moreVsCC&&(u("stun")||u("freeze"))&&(i+=r.moreVsCC),r.moreVsChilled&&(u("chill")||u("freeze"))&&(i+=r.moreVsChilled),r.moreVsVulnerable&&u("vulnerable")&&(i+=r.moreVsVulnerable),r.moreVsBurning&&u("burn")&&(i+=r.moreVsBurning),r.more&&(i+=r.more)}const l=cl(this.heroAttacker(),this.monsterDefender(e,n),{base:t.base,element:t.element,tags:t.tags,canCrit:!0,critBonus:(t.critBonus??0)+(r?.crit??0),more:i},o.rng),c=e.statuses.some(u=>u.id==="chill");this.damage(e,l.amount,s,l.crit,t.element,l.blocked),r&&this.leaveStatuses(e,r,l.amount,c),this.applyOnHitRules(e,t,l.amount);const d=r?.knock??0,p=r?.pull??0;if((d||p)&&!e.dead&&e.ai.state!=="special"&&!e.guard&&!e.affixes.includes("stonehide")&&!e.boss){const u=e.x-t.fromX,m=e.z-t.fromZ,x=Math.hypot(u,m)||1,v=p?-Math.min(6,x*3):d*(l.crit?1.6:1);e.ai.pushX=u/x*v,e.ai.pushZ=m/x*v}const f=s.build.derived;return f.lifeOnHit&&this.healHero(f.lifeOnHit,!0),r?.genPerHit&&this.gain(r.genPerHit),t.noTriggers||(o.skills.fireTriggers("hit",t.skill?.def??null,e,l.amount),l.crit&&o.skills.fireTriggers("crit",t.skill?.def??null,e,l.amount)),e.dead&&!t.noTriggers&&o.skills.fireTriggers("kill",t.skill?.def??null,e,l.amount),l}touch(e,t){e.dead||(e.ai.target=this.game.player,e.ai.provoked=!0,this.leaveStatuses(e,t,0,e.statuses.some(o=>o.id==="chill")))}leaveStatuses(e,t,o,s){if(e.dead)return;const n=this.game.status,r=this.game.rng,i=this.game.player.build.derived.statusDuration;t.stun&&r.chance(t.stunChance??1)&&n.apply(e,"stun",t.stun*i),t.freeze&&n.apply(e,"freeze",t.freeze*i),t.freezeChilled&&s&&n.apply(e,"freeze",t.freezeChilled*i),t.vuln&&r.chance(t.vulnChance??1)&&n.apply(e,"vulnerable",t.vuln*i),t.burn&&n.applyDot(e,"burn",o,t.burn,(t.burnDur??3)*i),t.bleed&&n.applyDot(e,"bleed",o,t.bleed,(t.bleedDur??4)*i),t.poison&&n.applyDot(e,"poison",o,t.poison,(t.poisonDur??4)*i),t.chill&&n.apply(e,"chill",3*i,t.chill),t.slow&&n.apply(e,"slow",(t.slowDur??2)*i,t.slow)}applyOnHitRules(e,t,o){if(e.dead)return;const s=this.game,n=s.player,r=s.status,i=n.build.derived.statusDuration,l=t.skill?.def;for(const c of n.build.onHit)c.skill&&c.skill!==l?.id||c.tag&&!t.tags.includes(c.tag)||s.rng.chance(c.chance)&&(c.status==="burn"||c.status==="bleed"||c.status==="poison"?r.applyDot(e,c.status,o,c.potency,c.duration*i):r.apply(e,c.status,c.duration*i,c.potency,c.stacks));t.tags.includes("melee")&&n.statuses.some(c=>c.id==="brand")&&r.applyDot(e,"burn",o,.5,3*i)}maul(e){const t=this.game,o=t.player;if(!(o.dead||o.invuln>0)){if(Math.hypot(o.x-e.x,o.z-e.z)>e.def.range+e.radius+.55){t.bus.emit("miss",{target:o,text:"已閃躲"});return}this.hurtHero(e,1)}}hurtHero(e,t=1,o=!1,s="physical"){const n=this.game,r=n.player;if(r.dead)return!1;if(r.invuln>0)return o||n.bus.emit("miss",{target:r,text:"未受傷"}),!1;const i=1+.2*n.stakes.night(),l=cl(this.monsterAttacker(e),this.heroDefender(Math.hypot(r.x-e.x,r.z-e.z)),{base:e.atk*t*i*(.85+n.rng.next()*.3),element:s,tags:[],canCrit:!1},n.rng);if(l.dodged)return o||n.bus.emit("miss",{target:r,text:"已閃躲"}),!1;this.damage(r,l.amount,e,!1,s,l.blocked),e.affixes.includes("frostbound")&&n.status.apply(r,"chill",2,.3),e.affixes.includes("vampiric")&&(e.hp=Math.min(e.maxHp,e.hp+l.amount*1.5));const c=r.statuses.find(p=>p.id==="thorns"),d=r.build.derived.thorns+(c?l.amount*c.potency:0);return d>0&&!e.dead&&Math.hypot(r.x-e.x,r.z-e.z)<4&&this.damage(e,Math.round(d),r,!1,"physical"),n.skills.fireTriggers("hurt",null,e,l.amount),!0}damage(e,t,o,s,n,r=!1,i=!1){const l=this.game;if(!e.dead){if(e.kind==="player"&&!i&&t>0){const a=l.player.char.survival;if(a&&a.armorOn&&a.armorDur>0){t=Math.max(1,Math.round(t*.6)),a.armorDur=Math.max(0,a.armorDur-Math.max(1,Math.round(t*.08))),a.armorDur<=0&&(a.armorOn=!1,l.survival&&l.survival.say("木片護甲耐久耗盡，已損壞。請再合成一件木片護甲。"))}}if(e.guard&&(t=Math.max(1,Math.round(t*.2))),e.barrier>0){const c=Math.min(e.barrier,t);e.barrier-=c,t-=c,e.barrier<=0&&(e.statuses=e.statuses.filter(d=>d.id!=="warded"))}if(e.hp=Math.max(0,e.hp-t),i||(e.flash=1),!i&&e.action!==1&&!(e.kind==="monster"&&e.ai.state==="special")&&(e.action=3,e.actionT=0,e.actionDur=.22),l.bus.emit("damage",{target:e,amount:t,crit:s,source:o,element:n,blocked:r,dot:i}),e.kind==="monster"){const c=e.ai;c.target=l.player,c.provoked=!0,e.calmT=0;const d=e.hp<=0;!i&&!e.guard&&l.hold(d?e.elite?Mo.elder:Mo.kill:s?Mo.crit:Mo.hit),!i&&(s||d&&e.elite)&&(l.shake(d&&e.elite?.55:.32),l.rumble(d&&e.elite?.6:.3,90)),d&&this.slay(e)}else{const c=e;if(c.calm=0,i)return void(c.hp<=0&&this.fall(c));const d=t>=c.maxHp*.08;d&&l.hold(Mo.taken),l.shake(d?.5:.25),l.rumble(d?.7:.35,d?160:80),l.look.hurt=1;const p=c.build.cls.resource.onHurt;p&&this.gain(t/c.maxHp*100*p,!1),c.hp<=0&&this.fall(c)}}}healHero(e,t=!1){const o=this.game.player;if(o.dead||e<=0)return;const s=o.hp;o.hp=Math.min(o.maxHp,o.hp+e*o.build.derived.healing),!t&&o.hp>s&&this.game.bus.emit("heal",{entity:o,amount:o.hp-s})}gain(e,t=!0){const o=this.game.player;o.resource=Math.min(o.build.derived.maxResource,o.resource+e*(t?o.build.derived.genMul:1))}barrierHero(e,t){const o=this.game.player;o.barrier=Math.max(o.barrier,o.maxHp*e*o.build.derived.barrierGen),this.game.status.apply(o,"warded",t,o.barrier)}slay(e){const t=this.game,o=t.player,s=o.char;e.dead=!0,e.deathT=0,o.target===e&&(o.target=null);const n=Math.max(1,Math.round(e.xp*Sd(o.level,e.level)*(1+dl.xp*t.stakes.night())*o.build.derived.xpMul));s.tally.kills++,e.rank==="elite"&&s.tally.elites++,e.rank==="boss"&&s.tally.bosses++,t.bus.emit("monster:died",e);const r=o.build.derived;r.lifeOnKill&&this.healHero(r.lifeOnKill,!0),r.resourceOnKill&&this.gain(r.resourceOnKill,!1),e.practice||t.loot.dropFrom(e),this.grantXp(n),t.bounties.onKill(e),t.zones.onKill(e),e.affixes.includes("blazing")&&t.hazards.patch(e,2.2,3,.35,"fire")}grantXp(e){const t=this.game,o=t.player.char;if(!(o.level>=Jt)){for(o.xp+=e,t.bus.emit("xp",{amount:e});o.level<Jt&&o.xp>=ds(o.level);)o.xp-=ds(o.level),o.level++,t.playerSystem.recompile(!0),t.player.hp=t.player.maxHp,t.player.resource=Math.max(t.player.resource,t.player.build.cls.resource.startFull?t.player.build.derived.maxResource:0),t.bus.emit("levelup",{level:o.level});o.level>=Jt&&(o.xp=0)}}fall(e){const t=this.game;e.dead||(e.dead=!0,e.respawn=3.2,e.target=null,e.moveTo=null,e.cast=null,e.dash=null,e.char.tally.deaths++,t.bus.emit("player:died"))}static affixNumbers(e){let t=1,o=1,s=1;for(const n of e){const r=ps[n];r&&(t*=r.speedMul??1,o*=r.cdMul??1,s*=r.taken??1)}return{speed:t,cd:o,taken:s}}}const ch=24,ul=.5,On={x:0,z:0},dh=.45;class hh{game;constructor(e){this.game=e}update(e){const t=this.game,o=t.player,s=t.monsters,n=t.stakes.night(),r=t.world===t.overworld?ch:60,i=t.settings.telegraphScale*bt[o.char.difficulty].telegraph;for(let l=0;l<s.length;l++){const c=s[l];if(c.flash=Math.max(0,c.flash-e*5),c.dead){c.deathT+=e,c.grow=Math.max(0,1-c.deathT*3.2),c.deathT>.4&&(c.gone=!0);continue}c.grow=Math.min(1,c.grow+e*3);const d=c.ai,p=c.def,f=p.special,u=t.status.stopped(c);c.action&&!u&&(c.actionT+=e/c.actionDur,c.actionT>=1&&(c.action=0));const m=Bn.affixNumbers(c.affixes),x=p.speed*m.speed*t.status.speedMul(c)*(d.phase===2?1.25:1);d.cd-=e,d.scd=(d.scd??1+t.rng.next()*2.5)-e;let v=0,y=0;const g=Math.hypot(o.x-c.x,o.z-c.z),b=Math.hypot(c.x-d.hx,c.z-d.hz),w=!o.dead&&!o.safe;if(this.affixes(c,e,g),u)(d.state==="special"||d.state==="attack")&&(d.state="chase",d.sp=void 0,c.guard=!1,c.lift=0,c.action=0);else if(d.stun>0)d.stun-=e;else if(d.state==="idle"){if(d.timer-=e,d.timer<=0&&(d.timer=2+t.rng.next()*5,t.rng.chance(.7))){const I=t.rng.angle(),U=1.5+t.rng.next()*5;d.gx=d.hx+Math.cos(I)*U,d.gz=d.hz+Math.sin(I)*U,d.going=!0}if(d.going){const I=Math.hypot(d.gx-c.x,d.gz-c.z);I<.3?d.going=!1:(v=(d.gx-c.x)/I*x*.4,y=(d.gz-c.z)/I*x*.4)}const $=p.aggro>0&&g<p.aggro*(c.elite?1.3:1)*(1+dh*n)*(c.resident?1.6:1);w&&($||d.provoked)&&(d.state="chase",d.target=o,t.bus.emit("monster:alert",c))}else if(d.state==="chase"){const $=p.range+c.radius*.5;if(!w||b>r)d.state="home",d.provoked=!1;else if(p.keep&&g<p.keep[1]){const I=g<p.keep[0]?-.75:0,U=(c.id%2?1:-1)*.35;v=((o.x-c.x)*I-(o.z-c.z)*U)/g*x,y=((o.z-c.z)*I+(o.x-c.x)*U)/g*x}else g>$*.9&&(v=(o.x-c.x)/g*x,y=(o.z-c.z)/g*x);f&&d.state==="chase"&&d.scd<=0&&g>=f.min&&g<=f.max&&(!f.below||c.hp<c.maxHp*f.below)?(d.state="special",d.sp=ll[f.kind].begin(t,c,f),t.bus.emit("monster:special",c)):g<=$&&d.cd<=0&&d.state==="chase"&&(d.state="attack",d.struck=!1,c.action=1,c.actionT=0,c.actionDur=p.attackTime*i,t.bus.emit("telegraph",{x:c.x,y:c.y,z:c.z,r:p.range+c.radius+.4,t:p.attackTime*i*ul})),c.yaw=to(c.yaw,ot(o.x-c.x,o.z-c.z),9,e)}else if(d.state==="attack")!d.struck&&c.actionT>=ul&&(d.struck=!0,t.combat.maul(c),t.bus.emit("monster:strike",c)),c.action!==1&&(d.state="chase",d.cd=p.cooldown*m.cd*(.8+t.rng.next()*.4));else if(d.state==="special"&&f){const $=ll[f.kind].update(t,c,f,d.sp,e);v=$.dx,y=$.dz,$.done&&(d.state="chase",d.sp=void 0,d.scd=f.every*(c.boss?.45:c.elite?.6:1)*(d.phase===2?.7:1)*(.85+t.rng.next()*.3),d.cd=Math.max(d.cd,.6))}else d.state==="home"&&(c.hp=Math.min(c.maxHp,c.hp+c.maxHp*.25*e),b<1.2?(d.state="idle",d.timer=1):(v=(d.hx-c.x)/b*x,y=(d.hz-c.z)/b*x));if(d.pushX||d.pushZ){v+=d.pushX,y+=d.pushZ;const $=Math.exp(-9*e);d.pushX*=$,d.pushZ*=$,Math.abs(d.pushX)+Math.abs(d.pushZ)<.05&&(d.pushX=d.pushZ=0)}for(let $=0;$<s.length;$++){const I=s[$];if(I===c||I.dead)continue;const U=c.x-I.x,V=c.z-I.z,oe=Math.hypot(U,V),G=c.radius+I.radius;oe<G&&oe>.001&&(v+=U/oe*(G-oe)*4,y+=V/oe*(G-oe)*4)}const k=c.radius+o.radius;g<k&&g>.001&&!o.dead&&(v+=(c.x-o.x)/g*(k-g)*6,y+=(c.z-o.z)/g*(k-g)*6);const _=c.x,S=c.z;(v||y)&&(t.world.moveCircle(c.x,c.z,v*e,y*e,c.radius,On),c.x=On.x,c.z=On.z);const L=Math.hypot(c.x-_,c.z-S);d.state!=="chase"&&d.state!=="attack"&&d.state!=="special"&&L>1e-4&&!d.pushX&&(c.yaw=to(c.yaw,ot(c.x-_,c.z-S),8,e)),c.walk+=L*p.stride,c.move=Wt(c.move,Math.min(1,L/Math.max(e,1e-4)/(p.speed*.5)),10,e),c.lift||(c.y=Wt(c.y,t.world.surface(c.x,c.z),18,e))}}affixes(e,t,o){const s=this.game,n=e.ai;if(e.affixes.length){if(n.affixT=(n.affixT??2)-t,n.affixT<=0){n.affixT=3.5;const r=n.state==="chase"||n.state==="attack"||n.state==="special";e.affixes.includes("blazing")&&r&&o<14&&s.hazards.patch(e,1.6,4,.3,"fire"),e.affixes.includes("warded")&&e.barrier<=0&&e.calmT!==void 0&&e.calmT>6&&(e.barrier=e.maxHp*.3)}e.calmT=(e.calmT??0)+t}e.boss&&n.phase!==2&&e.hp<e.maxHp*.5&&(n.phase=2,s.bus.emit("miss",{target:e,text:"狂怒"}),s.bus.emit("log",{text:`<em>${e.name}</em>呼救！`}),s.shake(.6),s.spawner.summonAround(e,3))}}const ut=(a,e,t,o)=>a.game.monsters.filter(s=>!s.dead&&Math.hypot(s.x-e,s.z-t)<o+s.radius);function jn(a,e,t){const o=a.game,s=o.player,n=e.P,r=e.aim,i=n.reach??1.9,l=n.arc??.3,c=Math.max(1,Math.round(n.targets??1)),d=[];for(const p of o.monsters){if(p.dead)continue;const f=p.x-s.x,u=p.z-s.z,m=Math.hypot(f,u);m>i+p.radius||m>.6&&(f*r.dirX+u*r.dirZ)/m<l||d.push({m:p,d:p===r.target?-1:m})}d.sort((p,f)=>p.d-f.d);for(const p of d.slice(0,c))a.hit(e,p.m,"coef",t)}const Ua={melee:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=s.shock?ae.CYAN:e.def.element==="physical"?s.heavy?X.GOLD:X.WHITE:We[e.def.element];o.yaw=ot(e.aim.dirX,e.aim.dirZ),s.shock&&(t.fx.shock(o.x,o.y,o.z,s.reach??3,ae.CYAN,.4),t.fx.muzzle(o,ae.CYAN,!0),t.fx.bits(o.x,o.y+.6,o.z,12,ae.CYAN,6),t.bus.emit("slam",{x:o.x,y:o.y,z:o.z,r:s.reach??3,heavy:!0,color:ae.CYAN})),t.bus.emit("swing",{entity:o,radius:(s.reach??1.9)*(s.arc!==void 0&&s.arc<-.5?1.05:1),color:n,heavy:!!s.heavy}),s.heavy&&t.shake(.3);const r=Math.max(1,Math.round(s.hits??1));jn(a,e,1);for(let i=1;i<r;i++)a.later(.09*i,()=>{t.bus.emit("swing",{entity:o,radius:(s.reach??1.9)*.9,color:n}),jn(a,e,1)});s.echo&&a.later(.22,()=>{t.bus.emit("swing",{entity:o,radius:s.reach??1.9,color:X.GOLD,heavy:!0}),jn(a,e,s.echo)})}},projectile:{fire(a,e){const t=a.game.player,o=e.P,s=Math.max(1,Math.round(o.count??1)),n=o.spread??.13,r=i=>{const l=o.laser?a.game.fx.muzzle(t,ae.CYAN,s>3):null;for(let c=0;c<s;c++){const d=(c-(s-1)/2)*n,p=Math.cos(d),f=Math.sin(d),u=e.aim.dirX*p-e.aim.dirZ*f,m=e.aim.dirZ*p+e.aim.dirX*f;l?a.launch(e,l[0],l[2],u,m,{mult:i,y:l[1]}):a.launch(e,t.x+u*.6,t.z+m*.6,u,m,{mult:i})}};r(1),o.echo&&a.later(.25,()=>r(o.echo))},onShotHit(a,e,t){const o=a.game,s=e.ctx,n=s.P;if(a.hit(s,t,"coef",e.mult,e.x-e.vx*.05,e.z-e.vz*.05,e.plain),n.laser&&!e.plain&&o.fx.bits(e.x,e.y,e.z,3,ae.CYAN,3),n.explode&&!e.plain){o.bus.emit("blast",{x:e.x,y:e.y-.6,z:e.z,r:n.explode,element:s.def.element});for(const r of ut(a,e.x,e.z,n.explode))r!==t&&a.hit(s,r,"explodeCoef",e.mult,e.x,e.z)}if(n.chain&&!e.plain){let r=t;const i=new Set([t.id]);for(let l=0;l<Math.round(n.chain);l++){const c=o.monsters.filter(p=>!p.dead&&!i.has(p.id)&&Math.hypot(p.x-r.x,p.z-r.z)<6).sort((p,f)=>Math.hypot(p.x-r.x,p.z-r.z)-Math.hypot(f.x-r.x,f.z-r.z))[0];if(!c)break;i.add(c.id);const d=r;a.later(.06*(l+1),()=>{n.laser&&o.fx.laser(d.x,d.y+.9,d.z,c.x,c.y+.9,c.z,ae.CYAN,.3,.3,"arc"),o.bus.emit("chain",{from:{x:d.x,y:d.y+.9,z:d.z},to:{x:c.x,y:c.y+.9,z:c.z},element:s.def.element}),a.hit(s,c,"coef",e.mult*.7,d.x,d.z)}),r=c}}}},nova:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=s.radius??3,r=i=>{t.fx.nova(o.x,o.y,o.z,n,s.glitch?ae.MAGENTA:e.def.element==="physical"?X.WHITE:We[e.def.element]),s.glitch&&t.fx.glitch(o.x,o.y,o.z,n),e.def.tags.includes("melee")&&t.bus.emit("swing",{entity:o,radius:n,color:X.GOLD,heavy:!0}),s.heavy&&t.shake(.4);for(const l of ut(a,o.x,o.z,n))a.hit(e,l,"coef",i),s.glitch&&t.fx.bits(l.x,l.y+l.height*.6,l.z,4,ae.MAGENTA,3)};r(1),s.echo&&a.later(.35,()=>r(s.echo)),s.barrierPct&&t.combat.barrierHero(s.barrierPct,s.barrierDur??5),s.hasteSelf&&t.status.apply(o,"haste",s.hasteDur??3,s.hasteSelf)}},blast:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=e.aim,r=Math.max(1,Math.round(s.count??1)),i=s.scatter??0,l=s.radius??3,c=e.def.targeting==="self";for(let d=0;d<r;d++){let p=c?o.x:n.x,f=c?o.z:n.z;if(i&&(d>0||c)){const y=t.rng.angle(),g=i*(.35+.65*t.rng.next());p+=Math.cos(y)*g,f+=Math.sin(y)*g}const u=(s.delay??.5)+(s.stagger??0)*d,m=t.world.surface(p,f),x=e.def.element==="physical"?X.WHITE:We[e.def.element];if(s.orbital){t.fx.spawn("sigil",p,m+.1,f,{size:l*1.1,life:u+.25,color:ae.CYAN,ground:!0}),t.fx.laser(p,m+18,f,p,m,f,ae.CYAN,s.orbital>1?.14:.05,u,"laser"),a.blasts.push({x:p,z:f,r:l,t:0,delay:u,ctx:e,mult:1,echo:!!s.echo,fall:null});continue}t.fx.spawn("zone",p,m+.08,f,{size:l,life:u,color:x,ground:!0,alpha:.9});const v=e.def.element==="fire"||e.def.icon==="meteor"?t.fx.spawn("orb",p,m+9,f,{size:.5+l*.18,color:e.def.element==="physical"?X.DUST:x,hold:!0}):null;a.blasts.push({x:p,z:f,r:l,t:0,delay:u,ctx:e,mult:1,echo:!!s.echo,fall:v})}},land(a,e){const t=a.game,o=e.ctx.P,s=t.world.surface(e.x,e.z);o.orbital&&t.fx.pillar(e.x,s,e.z,e.r,ae.CYAN,o.orbital>1&&e.mult>=1),t.bus.emit("blast",{x:e.x,y:s,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!!o.heavy}),t.rumble(.5,120);for(const n of ut(a,e.x,e.z,e.r))a.hit(e.ctx,n,"coef",e.mult,e.x,e.z);if(o.zoneDur){const n=o.zoneFire||e.ctx.def.element==="fire";a.zones.push({x:e.x,z:e.z,r:e.r,left:o.zoneDur,tick:.5,next:.5,ctx:e.ctx,coef:o.zoneCoef?1:0,follow:!1,slow:o.zoneSlow??0,volley:!1,element:n?"fire":e.ctx.def.element,particle:t.fx.spawn("cloud",e.x,s+.12,e.z,{size:e.r,life:o.zoneDur,color:n?X.FLAME:X.DUST,ground:!0})})}e.echo&&a.blasts.push({x:e.x,z:e.z,r:e.r,t:0,delay:.6,ctx:e.ctx,mult:o.echo,echo:!1})}},zone:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=!!s.follow||e.def.targeting==="self",r=n?o.x:e.aim.x,i=n?o.z:e.aim.z,l=s.radius??4,c=e.def.element==="physical"?X.WHITE:We[e.def.element],d=t.world.surface(r,i),p=s.duration??4,f=s.drones?Array.from({length:Math.round(s.drones)},(u,m)=>{const x=t.fx.dronePos(m,Math.round(s.drones),o);return t.fx.bits(x[0],x[1],x[2],4,ae.CYAN,2),t.fx.spawn("orb",x[0],x[1],x[2],{size:.26,color:ae.CYAN,hold:!0})}).filter(u=>u!==null):void 0;s.drones&&t.fx.shock(o.x,o.y,o.z,2.4,ae.CYAN,.4),s.pull&&(t.fx.shock(r,d,i,l,ae.VOID,.5),t.shake(.3)),a.zones.push({x:r,z:i,r:l,left:p,tick:s.tick??.5,next:.05,ctx:e,coef:1,follow:n,slow:0,volley:!!s.volley,element:e.def.element,drones:f,shot:0,particle:s.pull?t.fx.vortex(r,d,i,l,p):s.volley?null:t.fx.spawn("cloud",r,d+.12,i,{size:l,life:p,color:c,ground:!0,hold:!1})})},tick(a,e){const t=a.game,o=t.player;if(e.volley){const r=ut(a,e.x,e.z,e.r);if(!r.length)return;const i=r[Math.floor(t.rng.next()*r.length)];if(e.drones?.length){const p=(e.shot=(e.shot??0)+1)%e.drones.length,f=t.fx.dronePos(p,e.drones.length,o),u=i.x-f[0],m=i.z-f[2],x=Math.hypot(u,m)||1;t.fx.spawn("burst",f[0],f[1],f[2],{size:.3,life:.12,color:ae.CYAN,rot:t.rng.angle()}),a.launch(e.ctx,f[0],f[2],u/x,m/x,{y:f[1]-.45});return}const l=i.x-o.x,c=i.z-o.z,d=Math.hypot(l,c)||1;a.launch(e.ctx,o.x+l/d*.6,o.z+c/d*.6,l/d,c/d);return}const s=t.world.surface(e.x,e.z),n=e.ctx.P.pull??0;if(n){for(const r of ut(a,e.x,e.z,e.r)){const i=e.x-r.x,l=e.z-r.z,c=Math.hypot(i,l);if(c>.5){const d=Math.min(c-.45,n*e.tick);r.x+=i/c*d,r.z+=l/c*d}}t.fx.suck(e.x,s,e.z,e.r)}for(let r=0;r<3;r++){const i=t.rng.angle(),l=e.r*Math.sqrt(t.rng.next()),c=We[e.element];e.element==="frost"?t.fx.spawn("mote",e.x+Math.cos(i)*l,s+2.2,e.z+Math.sin(i)*l,{size:.08,life:.7,color:X.WHITE,vy:-3}):e.element==="fire"?t.fx.spawn("spark",e.x+Math.cos(i)*l,s+.3,e.z+Math.sin(i)*l,{size:.2,life:.5,color:c,vy:2}):e.coef&&t.fx.spawn("spark",e.x+Math.cos(i)*l,s+1.5,e.z+Math.sin(i)*l,{size:.16,life:.25,color:c,vy:-8})}for(const r of ut(a,e.x,e.z,e.r))e.coef&&a.hit(e.ctx,r,e.ctx.P.zoneCoef&&e.ctx.def.behavior!=="zone"?"zoneCoef":"coef",1,e.x,e.z,e.ctx.def.behavior!=="zone"),e.slow&&t.status.apply(r,"slow",.6,e.slow),e.element==="fire"&&e.ctx.def.behavior!=="zone"&&t.status.apply(r,"burn",1.5,t.player.build.derived.weapon.max*.3)},end(a,e){const t=a.game,o=e.ctx.P;for(const n of e.drones??[])t.fx.bits(n.x,n.y,n.z,4,ae.CYAN,2),t.fx.release(n);if(!o.implode)return;const s=t.world.surface(e.x,e.z);t.fx.implode(e.x,s,e.z,e.r),t.bus.emit("blast",{x:e.x,y:s,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!0});for(const n of ut(a,e.x,e.z,e.r))a.hit(e.ctx,n,"implodeCoef",1,e.x,e.z)}},dash:{instant:!0,fire(a,e){const t=a.game,o=t.player,s=e.P,n=s.distance??6,r=s.speed??26;o.dash={x:e.aim.dirX,z:e.aim.dirZ,speed:r,t:n/r,skill:e.def.id,hit:new Set,coef:s.coef??0,width:s.width??1.2},a.dashCtx=e,o.moveTo=null,t.bus.emit("dash",{x:o.x,y:o.y,z:o.z}),s.zoneDur&&a.zones.push({x:o.x,z:o.z,r:s.radius??2.2,left:s.zoneDur,tick:.4,next:.05,ctx:e,coef:0,follow:!1,slow:s.zoneSlow??.4,volley:!1,element:"physical",particle:t.fx.spawn("cloud",o.x,o.y+.12,o.z,{size:s.radius??2.2,life:s.zoneDur,color:X.DUST,ground:!0})})}},leap:{instant:!0,fire(a,e){const t=a.game,o=t.player,s=e.P,n=e.aim.x-o.x,r=e.aim.z-o.z,i=Math.min(s.distance??8,Math.hypot(n,r)),l=s.air??.5;s.pillar&&(t.fx.shock(o.x,o.y,o.z,2,ae.CYAN,.35),t.fx.bits(o.x,o.y+.9,o.z,14,ae.CYAN,4),t.fx.laser(o.x,o.y+.9,o.z,o.x+n/(Math.hypot(n,r)||1)*i,o.y+.9,o.z+r/(Math.hypot(n,r)||1)*i,ae.CYAN,.22,l+.1,"arc"));const c=Math.hypot(n,r)||1;o.dash={x:n/c,z:r/c,speed:i/l,t:l,skill:e.def.id,leap:!0,total:l},o.invuln=Math.max(o.invuln,l+.05),a.dashCtx=e,a.onDashEnd=()=>{const d=t.world.surface(o.x,o.z);s.pillar&&t.fx.pillar(o.x,d,o.z,s.radius??2.6,ae.CYAN),t.bus.emit("blast",{x:o.x,y:d,z:o.z,r:s.radius??2.6,element:e.def.element,heavy:!0}),t.bus.emit("slam",{x:o.x,y:d,z:o.z,r:s.radius??2.6,heavy:!0});for(const p of ut(a,o.x,o.z,s.radius??2.6))a.hit(e,p,"coef",1,o.x,o.z);s.zoneDur&&a.zones.push({x:o.x,z:o.z,r:s.radius??2.6,left:s.zoneDur,tick:.5,next:.5,ctx:e,coef:1,follow:!1,slow:0,volley:!1,element:"fire",particle:t.fx.spawn("cloud",o.x,d+.12,o.z,{size:s.radius??2.6,life:s.zoneDur,color:X.FLAME,ground:!0})})}}},buff:{fire(a,e){const t=a.game,o=t.player,s=e.P;e.def.status&&t.status.apply(o,e.def.status,s.duration??6,s.potency??0),s.sigil&&t.fx.overclock(o,s.duration??6),t.fx.nova(o.x,o.y,o.z,e.def.tags.includes("shout")?4:2,e.def.element==="physical"?X.GOLD:We[e.def.element]),e.def.tags.includes("shout")&&t.bus.emit("slam",{x:o.x,y:o.y,z:o.z,r:4,color:X.GOLD})}},heal:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=s.duration??3;t.status.apply(o,"mending",n,o.maxHp*(s.pct??.3)/n),t.bus.emit("heal",{entity:o})}},barrier:{fire(a,e){const t=a.game,o=t.player,s=e.P;if(t.combat.barrierHero(s.pct??.25,s.duration??5),t.fx.nova(o.x,o.y,o.z,s.hex?s.radius??1.8:1.8,s.hex?ae.CYAN:X.SKY),s.hex&&t.fx.hexShield(o,s.duration??5),s.coef)for(const n of ut(a,o.x,o.z,s.radius??3))a.hit(e,n,"coef",1,o.x,o.z);t.bus.emit("heal",{entity:o,focus:!0})}},chain:{fire(a,e){const t=a.game,o=t.player,s=e.P;let n=e.aim.target&&!e.aim.target.dead?e.aim.target:null;if(n||(n=ut(a,e.aim.x,e.aim.z,4).sort((f,u)=>Math.hypot(f.x-e.aim.x,f.z-e.aim.z)-Math.hypot(u.x-e.aim.x,u.z-e.aim.z))[0]??null),!n||Math.hypot(n.x-o.x,n.z-o.z)>e.def.range+2){t.bus.emit("chain",{from:{x:o.x,y:o.y+1.2,z:o.z},to:{x:e.aim.x,y:t.world.surface(e.aim.x,e.aim.z)+.5,z:e.aim.z},element:e.def.element});return}const r=new Set;let i={x:o.x,y:o.y+1.2,z:o.z},l=1,c=n;const d=Math.round(s.jumps??4),p=s.jumpRange??6;for(let f=0;f<=d&&c;f++){const u=c,m=i,x=l;r.add(u.id),a.later(.05*f,()=>{u.dead||(s.arcs&&(t.fx.laser(m.x,m.y,m.z,u.x,u.y+.9,u.z,ae.CYAN,.42,.34,"arc"),t.fx.bits(u.x,u.y+.9,u.z,4,ae.CYAN,3)),t.bus.emit("chain",{from:m,to:{x:u.x,y:u.y+.9,z:u.z},element:e.def.element}),a.hit(e,u,"coef",x,m.x,m.z))}),i={x:u.x,y:u.y+.9,z:u.z},l*=s.falloff??.9,c=t.monsters.filter(v=>!v.dead&&!r.has(v.id)&&Math.hypot(v.x-u.x,v.z-u.z)<p).sort((v,y)=>Math.hypot(v.x-u.x,v.z-u.z)-Math.hypot(y.x-u.x,y.z-u.z))[0]??null}}},trap:{fire(a,e){const t=a.game,o=e.P,s=e.aim.x,n=e.aim.z;a.traps.push({x:s,z:n,r:o.radius??2.4,arm:o.arm??.6,left:o.duration??15,ctx:e,particle:t.fx.spawn("mark",s,t.world.surface(s,n)+.1,n,{size:(o.radius??2.4)*.7,color:X.INK,ground:!0,hold:!0,alpha:1})})},spring(a,e){const t=a.game,o=t.world.surface(e.x,e.z);t.bus.emit("blast",{x:e.x,y:o,z:e.z,r:e.r,element:e.ctx.def.element}),t.bus.emit("slam",{x:e.x,y:o,z:e.z,r:e.r});for(const s of ut(a,e.x,e.z,e.r))a.hit(e.ctx,s,"coef",1,e.x,e.z)}},mark:{fire(a,e){const t=a.game,o=e.P,s=e.aim.target;if(!s||s.dead)return;const n=o.radius?ut(a,s.x,s.z,o.radius):[s];for(const r of n)t.status.apply(r,"marked",o.duration??8,o.potency??.3),t.fx.spawn("mark",r.x,r.y+.1,r.z,{size:r.radius*2.6,life:o.duration??8,color:X.INK,ground:!0,follow:r,dy:.1});t.bus.emit("chain",{from:{x:t.player.x,y:t.player.y+1.2,z:t.player.z},to:{x:s.x,y:s.y+.9,z:s.z},element:"shadow"})}},beam:{fire(a,e){const t=a.game,o=t.player,s=e.P,n=s.length??e.def.range,r=s.width??1,i=Math.max(1,Math.round(s.heads??1)),l=Math.max(1,Math.round(s.ticks??1)),c=s.gap??.1,d=e.aim.dirX,p=e.aim.dirZ;o.yaw=ot(d,p);const f=u=>{if(o.dead)return;const m=t.fx.muzzleOf(o);for(let x=0;x<i;x++){const v=(x-(i-1)/2)*.26,y=Math.cos(v),g=Math.sin(v),b=d*y-p*g,w=p*y+d*g,k=m[0]+b*n,_=m[2]+w*n;t.fx.laser(m[0],m[1],m[2],k,m[1]-.15,_,ae.CYAN,r*.62,c*1.8+.14),u===0&&t.fx.laser(m[0],m[1],m[2],k,m[1]-.15,_,ae.WHITE,r*.22,l*c+.12);for(let S=1;S<=3;S++)t.fx.light(m[0]+b*n*S/4,m[1],m[2]+w*n*S/4,5,c+.05);for(const S of t.monsters){if(S.dead)continue;const L=S.x-m[0],$=S.z-m[2],I=L*b+$*w;I<-S.radius||I>n+S.radius||Math.abs(L*w-$*b)>r+S.radius||(a.hit(e,S,"coef",1,m[0],m[2]),u===0&&t.fx.bits(S.x,S.y+S.height*.6,S.z,4,ae.CYAN,4))}}t.fx.muzzle(o,ae.CYAN,!0),t.shake(.16)};f(0);for(let u=1;u<l;u++)a.later(u*c,()=>f(u))}}},uh=.3,ba={distance:4.2,speed:22,invuln:.32,cooldown:4};class fh{game;shots=[];blasts=[];zones=[];traps=[];buffered=null;timers=[];stuck=[];dashCtx=null;onDashEnd=null;icd=new Map;lastDeny="";denyTimer=0;constructor(e){this.game=e}reset(){for(const e of this.shots)this.game.fx.release(e.particle);for(const e of this.zones){this.game.fx.release(e.particle);for(const t of e.drones??[])this.game.fx.release(t)}for(const e of this.traps)this.game.fx.release(e.particle);this.shots=[],this.blasts=[],this.zones=[],this.traps=[],this.stuck=[],this.buffered=null,this.timers=[],this.dashCtx=null,this.onDashEnd=null,this.icd.clear()}later(e,t){this.timers.push({t:e,fn:t})}dashEnded(){const e=this.onDashEnd;this.onDashEnd=null,this.dashCtx=null,e?.()}skillInSlot(e){const t=this.game.player.char.bar[e];return t&&this.game.player.build.skills.get(t)||null}cooldown(e){const t=this.game.player,o=t.cooldowns[e]??0,s=t.build.skills.get(e)?.params.cooldown??0;return{left:o,frac:s>0?Math.min(1,o/s):0}}canAfford(e){return(e.params.cost??0)<=this.game.player.resource+1e-6}useSlot(e,t={}){const o=this.game,s=o.player,n=this.skillInSlot(e);return n?s.cast&&s.cast.t<s.cast.hitAt?(this.buffered={slot:e,left:uh},!1):this.cast(n,t.target??null,t.quiet):!1}cast(e,t,o=!1){const s=this.game,n=s.player,r=e.params,i=e.def;if(n.dead||s.status.stopped(n)||n.dash||(n.cooldowns[i.id]??0)>0)return!1;if(!this.canAfford(e))return o||this.deny(`${n.build.cls.resource.name}不足。`),!1;const l=this.aim(i,t);n.resource-=r.cost??0,r.generate&&s.combat.gain(r.generate),r.cooldown&&(n.cooldowns[i.id]=r.cooldown),n.calm=Math.min(n.calm,2),n.moveTo=null;let c=0,d=0;for(const y of n.statuses){const g=wo[y.id].castBonus;!g||y.left<=0||y.stacks<=0||g.tag&&!i.tags.includes(g.tag)||!g.tag&&!i.tags.some(b=>b==="melee"||b==="ranged"||b==="area"||b==="projectile")||(c+=g.more??0,d+=g.crit??0,g.consume&&s.status.consume(y))}const p={skill:e,def:i,P:r,aim:l,more:c,critBonus:d};(i.targeting!=="self"||i.behavior==="nova")&&(n.yaw=ot(l.dirX,l.dirZ));const f=i.category==="basic",u=n.build.derived.attackSpeed*(f?n.build.derived.weapon.speed/1.2:1),m=(r.castTime??.4)/Math.max(.3,u);n.action=i.anim==="swing"?1:i.anim==="lunge"?4:i.anim==="shoot"?5:2,n.actionT=0,n.actionDur=m;const x=Ua[i.behavior],v=x.instant?0:m*(r.hitAt??(i.anim==="shoot"?.56:.45));if(n.cast={skill:i.id,t:0,dur:m,hitAt:v,fire:()=>x.fire(this,p)},r.invuln&&(n.invuln=Math.max(n.invuln,r.invuln)),v<=0){const y=n.cast.fire;n.cast.fire=null,y?.()}return s.bus.emit("skill",{id:i.id,element:i.element,behavior:i.behavior,category:i.category}),s.bus.emit("cast",{id:i.id,element:i.element,behavior:i.behavior,category:i.category,x:n.x,y:n.y,z:n.z}),this.fireTriggers("cast",i,null,0),!0}evade(e,t){const o=this.game,s=o.player;if(s.dead||s.evadeCd>0||s.dash||o.status.stopped(s))return!1;let n=e??0,r=t??0;!n&&!r&&([n,r]=ss(s.yaw));const i=Math.hypot(n,r)||1;return n/=i,r/=i,s.cast=null,s.dash={x:n,z:r,speed:ba.speed,t:ba.distance/ba.speed},s.invuln=Math.max(s.invuln,ba.invuln),s.evadeCd=ba.cooldown,s.yaw=ot(n,r),s.action=4,s.actionT=0,s.actionDur=ba.distance/ba.speed+.05,s.moveTo=null,o.bus.emit("evade",{x:s.x,y:s.y,z:s.z}),this.fireTriggers("cast",{id:"evade",tags:["mobility","movement"]},null,0),!0}deny(e){this.lastDeny===e&&this.denyTimer>0||(this.lastDeny=e,this.denyTimer=1.5,this.game.bus.emit("log",{text:e}),this.game.bus.emit("deny"))}aim(e,t){const o=this.game,s=o.player;let n=null;const r=f=>!!f&&!f.dead&&!f.gone;r(t)?n=t:s.target&&s.target.kind==="monster"&&r(s.target)&&(n=s.target);let i,l;if(n)i=n.x,l=n.z;else if(o.controls.ground&&o.input.lastDevice==="mouse")i=o.controls.ground.x,l=o.controls.ground.z;else{const f=this.assistTarget(e.range>0?Math.max(8,e.range):11);f&&(n=f,i=f.x,l=f.z)}let c=(i??s.x)-s.x,d=(l??s.z)-s.z,p=Math.hypot(c,d);return p<.2&&([c,d]=ss(s.yaw),p=1,i=s.x+c*3,l=s.z+d*3),e.targeting==="ground"&&e.range>0&&p>e.range&&(i=s.x+c/p*e.range,l=s.z+d/p*e.range),{x:i,z:l,dirX:c/p,dirZ:d/p,target:n}}assistTarget(e){const t=this.game,o=t.player,s=t.settings.aimAssist;if(s<=0)return t.entities.nearest("monster",o.x,o.z,e*.6);const n=o.intent;let r,i;if(n.moveX||n.moveZ){const d=Math.hypot(n.moveX,n.moveZ);r=n.moveX/d,i=n.moveZ/d}else[r,i]=ss(o.yaw);let l=null,c=-1e9;for(const d of t.monsters){if(d.dead)continue;const p=d.x-o.x,f=d.z-o.z,u=Math.hypot(p,f);if(u>e)continue;const m=u>.01?(p*r+f*i)/u:1,x=-u/e+m*s;x>c&&(c=x,l=d)}return l}fireTriggers(e,t,o,s){const n=this.game,r=n.player;for(const i of r.build.triggers)i.on===e&&(i.skill&&i.skill!==t?.id||i.tag&&!t?.tags.includes(i.tag)||i.when&&!r.build.when[i.when]&&!this.whenNow(i)||(this.icd.get(i.id)??0)>n.time||i.chance<1&&!n.rng.chance(i.chance)||(i.icd&&this.icd.set(i.id,n.time+i.icd),this.runActions(i,t,o,s)))}whenNow(e){const t=this.game.player;switch(e.when){case"injured":return t.hp<t.maxHp*.35;case"healthy":return t.hp>t.maxHp*.8;case"barrier":return t.barrier>0;case"resourceHigh":return t.resource>=t.build.derived.maxResource*.5;case"resourceLow":return t.resource<t.build.derived.maxResource*.25;default:return!0}}runActions(e,t,o,s){const n=this.game,r=n.player;for(const i of e.actions)switch(i.do){case"status":i.to==="self"?n.status.apply(r,i.status,i.duration,i.potency??0,i.stacks??1):o&&!o.dead&&n.status.apply(o,i.status,i.duration,i.potency??0,i.stacks??1);break;case"resource":n.combat.gain(i.amount,!1);break;case"heal":n.combat.healHero(r.maxHp*i.pct,i.pct<.05);break;case"barrier":n.combat.barrierHero(i.pct,i.duration);break;case"refund":{const l=t&&r.build.skills.get(t.id);l?.params.cost&&(r.resource=Math.min(r.build.derived.maxResource,r.resource+l.params.cost),n.bus.emit("miss",{target:r,text:"溢流"}));break}case"cooldowns":for(const l in r.cooldowns)r.cooldowns[l]=Math.max(0,r.cooldowns[l]-i.seconds);break;case"explode":{const l=o??r,c=n.world.surface(l.x,l.z);n.bus.emit("blast",{x:l.x,y:c,z:l.z,r:i.radius,element:i.element});const d=n.combat.weaponRoll()*i.coef;for(const p of n.monsters)p.dead||Math.hypot(p.x-l.x,p.z-l.z)>i.radius+p.radius||n.combat.heroHit(p,{skill:null,base:d,element:i.element,tags:["area",i.element],fromX:l.x,fromZ:l.z,noTriggers:!0});break}}}launch(e,t,o,s,n,r={}){const i=this.game,l=e.P,c=e.def.tags.includes("physical")&&e.def.tags.includes("ranged"),d=r.y??i.world.surface(t,o)+(c?1.25:.95),p=e.def.element,f=l.life??.8,u={x:t,y:d,z:o,vx:s*(l.speed??18),vz:n*(l.speed??18),life:f,radius:l.radius??.45,y0:d,life0:f,arc:c?.45:0,px:t,py:d,pz:o,pierce:Math.round(l.pierce??0),hit:new Set,ctx:e,mult:r.mult??1,element:p,plain:r.plain,kind:c?"arrow":"orb",particle:c?null:l.laser?i.fx.spawn("laser",t,d,o,{size:.15,aspect:6,rot:Math.atan2(s,n),axial:!0,color:ae.CYAN,hold:!0}):i.fx.spawn("orb",t,d,o,{size:p==="storm"?.4:.55,color:We[p],hold:!0}),ent:c?i.entities.add({...co("missile","arrow"),kind:"missile",x:t,y:d,z:o,yaw:ot(s,n),radius:.12,height:.12,colors:[X.RED,X.RED,X.RED]}):null};return c&&!r.plain&&i.fx.spawn("ring",t,d,o,{size:.28,life:.14,color:X.WHITE,alpha:.8}),this.shots.push(u),u}update(e){const t=this.game,o=t.player;this.denyTimer-=e;for(const i in o.cooldowns)o.cooldowns[i]=Math.max(0,o.cooldowns[i]-e);o.evadeCd=Math.max(0,o.evadeCd-e),o.potionCd=Math.max(0,o.potionCd-e);const s=o.cast;if(s){if(s.t+=e,s.fire&&s.t>=s.hitAt){const i=s.fire;s.fire=null,i()}s.t>=s.dur&&(o.cast=null)}if(this.buffered){if(this.buffered.left-=e,this.buffered.left<=0)this.buffered=null;else if(!o.cast||o.cast.t>=o.cast.hitAt){const i=this.buffered.slot;this.buffered=null,this.useSlot(i,{quiet:!0})}}if(this.timers.length){const i=[];this.timers=this.timers.filter(l=>(l.t-=e)>0?!0:(i.push(l.fn),!1));for(const l of i)l()}const n=o.dash,r=this.dashCtx;if(n&&r&&n.hit&&((n.coef??0)>0||r.P.knock))for(const i of t.monsters)i.dead||n.hit.has(i.id)||Math.hypot(i.x-o.x,i.z-o.z)<(n.width??1.2)+i.radius&&(n.hit.add(i.id),this.hit(r,i,"coef"));this.updateShots(e),this.updateBlasts(e),this.updateZones(e),this.updateTraps(e)}heading(e,t,o,s,n,r){const i=this.game,l=i.camera,c=l.project(e,t,o),d=l.project(s,n,r);if(!c||!d)return 0;const p=i.renderer.size.cssW,f=i.renderer.size.cssH;return Math.atan2((d.x-c.x)*p,-(d.y-c.y)*f)}updateShots(e){const t=this.game;let o=0;for(const s of this.shots){s.px=s.x,s.py=s.y,s.pz=s.z,s.x+=s.vx*e,s.z+=s.vz*e,s.life-=e,s.arc&&(s.y=s.y0+s.arc*Math.sin(Math.PI*Math.min(1,1-s.life/s.life0))-.25*(1-s.life/s.life0));let n=s.life<=0||t.world.surface(s.x,s.z)>s.y-.1;if(!n){for(const r of t.monsters)if(!(r.dead||s.hit.has(r.id))&&!(Math.hypot(r.x-s.x,r.z-s.z)>=r.radius+s.radius)&&(s.hit.add(r.id),Ua.projectile.onShotHit(this,s,r),s.pierce--<=0)){n=!0;break}}if(s.ent){const r=s.ent,i=Math.hypot(s.x-s.px,s.z-s.pz);r.x=s.x,r.y=s.y,r.z=s.z,r.walk=Math.atan2(s.y-s.py,i||1e-4),Math.random()<.5&&t.fx.spawn("streak",s.x-s.vx*.012,s.y,s.z-s.vz*.012,{size:.42,life:.12,color:X.WHITE,alpha:.45,rot:this.heading(s.px,s.py,s.pz,s.x,s.y,s.z)})}if(s.particle&&(s.particle.x=s.x,s.particle.y=s.y,s.particle.z=s.z,Math.random()<.6&&t.fx.spawn(s.ctx.P.laser?"bit":"spark",s.x,s.y,s.z,{size:s.ctx.P.laser?.06:.15,life:.25,color:s.ctx.P.laser?ae.CYAN:We[s.element],vy:.8}),t.fx.light(s.x,s.y,s.z,5,.05)),n){t.fx.release(s.particle),s.ent&&(s.hit.size&&s.pierce<0?s.ent.gone=!0:(s.ent.walk=-.5,s.ent.y=Math.min(s.ent.y,t.world.surface(s.x,s.z)+.12),this.stuck.push({ent:s.ent,left:1.4}))),s.kind==="orb"&&t.bus.emit("bolt:hit",{x:s.x,y:s.y,z:s.z,element:s.element});continue}this.shots[o++]=s}this.shots.length=o,this.stuck=this.stuck.filter(s=>(s.left-=e)>0?!0:(s.ent.gone=!0,!1))}updateBlasts(e){let t=0;for(const o of this.blasts){if(o.t+=e,o.fall){const s=Math.min(1,o.t/o.delay);o.fall.y=this.game.world.surface(o.x,o.z)+9*(1-s*s)+.4}if(o.t<o.delay){this.blasts[t++]=o;continue}this.game.fx.release(o.fall??null),Ua.blast.land(this,o)}this.blasts.length=t}updateZones(e){const t=this.game,o=t.player;let s=0;for(const n of this.zones){for(n.left-=e,n.follow&&(n.x=o.x,n.z=o.z),n.drones&&n.drones.forEach((r,i)=>{const l=t.fx.dronePos(i,n.drones.length,o);r.x=l[0],r.y=l[1],r.z=l[2]}),n.particle&&(n.particle.x=n.x,n.particle.z=n.z,n.particle.y=t.world.surface(n.x,n.z)+.12),n.next-=e;n.next<=0&&n.left>0;)n.next+=n.tick,Ua.zone.tick(this,n);if(n.left<=0){t.fx.release(n.particle),Ua.zone.end?.(this,n);continue}this.zones[s++]=n}this.zones.length=s}updateTraps(e){const t=this.game;let o=0;for(const s of this.traps){s.left-=e,s.arm-=e;let n=!1;if(s.arm<=0){for(const r of t.monsters)if(!r.dead&&Math.hypot(r.x-s.x,r.z-s.z)<s.r*.6+r.radius){n=!0;break}}if(n){Ua.trap.spring(this,s),t.fx.release(s.particle);continue}if(s.left<=0){t.fx.release(s.particle);continue}this.traps[o++]=s}this.traps.length=o}hit(e,t,o,s=1,n,r,i=!1){const l=this.game,c=l.player,d=l.combat.weaponRoll()*(e.P[o]??0)*s;return d<=0?(i||l.combat.touch(t,e.P),null):l.combat.heroHit(t,{skill:e.skill,base:d,element:e.def.element,tags:e.def.tags,critBonus:e.critBonus,more:e.more,fromX:n??c.x,fromZ:r??c.z,params:i?void 0:e.P})}}const Gn=.5,fl=["stun","freeze","chill","slow"];class ph{game;fxTimer=0;constructor(e){this.game=e}has(e,t){return e.statuses.some(o=>o.id===t)}stopped(e){return e.statuses.some(t=>t.id==="stun"||t.id==="freeze")}speedMul(e){let t=1;for(const o of e.statuses)o.id==="chill"?t*=1-Math.min(.6,o.potency):o.id==="slow"&&(t*=1-Math.min(.7,o.potency));return t}apply(e,t,o,s=0,n=1,r){if(e.dead||o<=0)return;const i=wo[t],l=this.game;if(e.kind==="player"){if(fl.includes(t)&&this.has(e,"unstoppable"))return;(t==="stun"||t==="freeze")&&(o=Math.min(1,o*e.build.derived.ccTaken)),t==="chill"&&(s=Math.min(s,.6)),t==="unstoppable"&&this.clear(e,fl)}else{const d=e;(t==="stun"||t==="freeze")&&d.boss?o*=.35:(t==="stun"||t==="freeze")&&d.elite&&(o*=.6)}let c=e.statuses.find(d=>d.id===t);if(!c)c={id:t,left:o,dur:o,potency:s,stacks:Math.min(n,i.maxStacks??99),tick:Gn,src:r},e.statuses.push(c);else if(i.stacking==="stack"){const d=i.maxStacks??99;c.stacks<d?(c.stacks=Math.min(d,c.stacks+n),c.potency+=s):c.potency+=s*.2,c.left=Math.max(c.left,o),c.dur=Math.max(c.dur,o)}else c.potency=Math.max(c.potency,s),c.stacks=Math.max(c.stacks,n),c.left=Math.max(c.left,o),c.dur=Math.max(c.dur,c.left);t==="chill"&&e.kind==="monster"&&c.potency>=jd&&(this.clear(e,["chill"]),this.apply(e,"freeze",1.5),l.bus.emit("miss",{target:e,text:"凍結"})),e.kind==="player"&&i.mods&&(e.dirty=!0)}applyDot(e,t,o,s,n){if(s<=0||n<=0)return;const r=this.game.player,i=e.kind==="monster"?1+r.build.totals.add.dmgDot:1,l=e.kind==="monster"?r.build.totals.more[t==="poison"?"dmgPoison":t==="burn"?"dmgFire":"dmgPhysical"]:1;this.apply(e,t,n,o*s/n*i*l,1,r.id)}clear(e,t){const o=e.statuses.length;e.statuses=e.statuses.filter(s=>!t.includes(s.id)),e.kind==="player"&&e.statuses.length!==o&&(e.dirty=!0)}consume(e){e.stacks--,e.stacks<=0&&(e.left=0)}update(e){const t=this.game;this.run(t.player,e);for(const o of t.monsters)o.dead||this.run(o,e);if((this.fxTimer-=e)<=0){this.fxTimer=.18;for(const o of t.monsters){if(o.dead||!o.statuses.length)continue;const s=o.y+o.height*o.scale+.1;for(const n of o.statuses)if(n.id==="burn"&&Math.random()<.6)t.fx.spawn("spark",o.x+(Math.random()-.5)*.5,o.y+.5,o.z+(Math.random()-.5)*.5,{size:.15,life:.5,color:X.FLAME,vy:1.6,drag:1});else if(n.id==="poison"&&Math.random()<.4)t.fx.spawn("mote",o.x+(Math.random()-.5)*.6,o.y+.4,o.z+(Math.random()-.5)*.6,{size:.09,life:.8,color:X.POISON,vy:.8});else if((n.id==="stun"||n.id==="freeze")&&Math.random()<.5){const r=t.time*6+Math.random();t.fx.spawn("spark",o.x+Math.cos(r)*.4,s,o.z+Math.sin(r)*.4,{size:.14,life:.3,color:n.id==="freeze"?X.FROST:X.GOLD})}}}}run(e,t){const o=this.game;let s=!1,n=null,r=0;for(const i of e.statuses){i.left-=t;const l=wo[i.id];if(l.dot&&i.potency>0)for(i.tick-=t;i.tick<=0&&!e.dead;){i.tick+=Gn;const c=e.kind==="monster"?Math.min(.7,e.def.resist?.[l.dot]??0):e.build.derived.resist[l.dot],d=this.has(e,"vulnerable")?1.2:1,p=Math.max(1,Math.round(i.potency*Gn*(1-c)*d*(e.kind==="monster"?1-e.dr:1)));o.combat.damage(e,p,e.kind==="monster"?o.player:null,!1,l.dot,!1,!0)}if(i.id==="mending"&&e.kind==="player"&&o.combat.healHero(i.potency*t,!0),i.left<=0){i.id==="warded"&&(e.barrier=0),e.kind==="player"&&l.mods&&(s=!0);continue}l.tint&&!n&&(n=l.tint),e.statuses[r++]=i}e.statuses.length=r,e.tint=n,s&&e.kind==="player"&&(e.dirty=!0)}}const pl=26,mh=58,gh=110,vh=.08,ml={alchemist:{extra:1,colors:[[150,178,120],[222,178,110],[122,62,44]],title:"煉金師"},warden:{extra:2,colors:[[84,108,156],[116,156,138],[150,142,132]],title:"守望者"},smith:{extra:1,colors:[[74,77,94],[176,128,84],[226,188,130]],title:"鐵匠"},stash:{extra:1,colors:[[176,128,84],[226,188,130],[74,77,94]],title:"倉庫管理員"},tinker:{extra:1,colors:[[176,128,84],[116,156,138],[150,142,132]],title:"修補匠"},sage:{extra:2,colors:[[136,90,120],[226,176,52],[232,226,212]],title:"賢者"}};class bh{game;timer=0;npcSites=new Set;constructor(e){this.game=e}reset(){this.timer=0,this.npcSites.clear()}update(e){const t=this.game,o=t.player;if(this.timer-=e,this.timer>0)return;if(this.timer=.35,t.world!==t.overworld){t.monsters=t.monsters.filter(u=>!u.gone);return}for(const u of t.monsters)!u.dead&&Math.hypot(u.x-o.x,u.z-o.z)>gh&&u.ai.state!=="chase"&&(u.gone=!0);t.monsters=t.monsters.filter(u=>!u.gone);for(const u of t.world.sites.inRange(o.x,o.z,140)){if(u.den&&!u.denStocked&&Math.hypot(u.x-o.x,u.z-o.z)<70){u.denStocked=!0;const m=t.world.biome(u.x,u.z).monsters[0][0],x=Math.max(1,fo(Math.hypot(u.x,u.z))+1);this.spawnMonster(m,u.x+2.5,u.z+2.5,x,{rank:"elite",affixes:this.rollAffixes(x,1)})}if(!this.npcSites.has(u.key)){this.npcSites.add(u.key);for(const m of u.npcs??[])this.spawnNpc(m,u)}}for(const u of t.world.sites.inRange(o.x,o.z,400))u.denStocked&&Math.hypot(u.x-o.x,u.z-o.z)>200&&(u.denStocked=!1);if(t.monsters.length>=Mt.MAX_MONSTERS||t.paused)return;const s=t.rng.angle(),n=pl+t.rng.next()*(mh-pl),r=o.x+Math.cos(s)*n,i=o.z+Math.sin(s)*n;if(!this.clear(r,i))return;const l=t.world.biome(r,i).monsters,c=t.rng.weighted(l),d=1+Math.floor(t.rng.next()*(c==="cragling"?1.5:3.2)),p=Math.max(1,fo(Math.hypot(r,i))+(t.rng.chance(.3)?1:0)),f=.05+vh*t.stakes.night()+(o.char.difficulty==="veteran"?.03:o.char.difficulty==="nightmare"?.06:0);for(let u=0;u<d&&t.monsters.length<Mt.MAX_MONSTERS;u++){const m=r+(t.rng.next()-.5)*5,x=i+(t.rng.next()-.5)*5;if(!this.clear(m,x))continue;const v=u===0&&p>=2&&t.rng.chance(f);this.spawnMonster(c,m,x,p,v?{rank:"elite",affixes:this.rollAffixes(p)}:{})}}rollAffixes(e,t=1,o=!1){const s=Math.max(t,1+(e>=15?1:0)+(o&&e>=30?1:0));return this.game.rng.shuffle([...Jd]).slice(0,s)}clear(e,t){const o=this.game.world;if(!o.walkable(e,t)||o.waterDepth(e,t)>.1)return!1;const s=o.sites.near(e,t);return!(s&&s.safe&&Math.hypot(e-s.x,t-s.z)<s.safe+6)}spawnMonster(e,t,o,s,n={}){const r=this.game,i=Ia[e]??Ia.sproutling,l=n.rank??"normal",c=n.affixes??[],d=eh(i,s,l,r.player.char.difficulty),p=Bn.affixNumbers(c),f=r.world.biome(t,o).variant,u=n.hide??(f?f.pencil:i.colors[0]),m=f?`${f.prefix} ${i.name}`:i.name,x=il[l].size,v=l!=="normal",y=l==="boss"?.65:v?.45:0,g=u.map((k,_)=>k*(1-y)+[74,77,94][_]*y),b=n.name??(l==="boss"?`${m}，墨縛者`:v?`長老${m}`:m),w={...co("monster",i.archetype),kind:"monster",x:t,z:o,y:r.world.surface(t,o),yaw:r.rng.angle(),scale:i.scale*x*(.94+r.rng.next()*.12),grow:0,radius:i.radius*(v?1.4:1)*(l==="boss"?1.25:1),height:i.height*x,colors:Mi([g,i.colors[1],i.colors[2]]),name:b,level:s,hp:d.maxHp,maxHp:d.maxHp,atk:d.atk,xp:d.xp,armor:d.armor,dr:1-p.taken+(l==="boss"?.1:0),statuses:[],barrier:c.includes("warded")?d.maxHp*.3:0,invuln:0,def:i,defId:i.id,rank:l,elite:v,affixes:c,boss:l==="boss",resident:n.resident,deathT:0,ai:{state:"idle",hx:t,hz:o,gx:t,gz:o,going:!1,timer:r.rng.next()*3,cd:0,target:null,provoked:!1,pushX:0,pushZ:0,struck:!1,stun:0}};return r.entities.add(w),r.monsters.push(w),w.boss&&r.bus.emit("boss:spawn",w),w}summonAround(e,t){const o=this.game;for(let s=0;s<t;s++){const n=o.rng.angle(),r=e.x+Math.cos(n)*3,i=e.z+Math.sin(n)*3;if(!o.world.walkable(r,i))continue;const l=this.spawnMonster(e.defId,r,i,Math.max(1,e.level-1),{resident:e.resident});l.ai.provoked=!0,l.ai.state="chase",l.ai.target=o.player}}spawnNpc(e,t){const o=this.game,s=ml[e.role]??ml.warden,n={...co("npc","humanoid"),kind:"npc",x:e.x,z:e.z,y:o.world.surface(e.x,e.z),yaw:Math.atan2(e.x-t.x,-(e.z-t.z)),radius:.45,height:1.6,extra:s.extra,colors:Mi(s.colors),name:e.name,role:e.role,npcId:e.id,siteKey:t.key,title:s.title};return o.entities.add(n)}}const Ut=a=>({ok:!1,reason:a}),vs={ok:!0},gl=a=>a.reduce((e,t)=>e+(t?0:1),0),_o=a=>a.findIndex(e=>!e);function Wn(a,e){const t=_o(a.bag);return t>=0&&(a.bag[t]=e),t}function vl(a,e){const t=is(xe[e.base]);return t.find(o=>!a.equipment[o])??t[0]}const bl=a=>!!a&&xe[a.base]?.hands===2;function xh(a,e,t){const o=a.bag[e];if(!o)return Ut("那裏甚麼都沒有。");const s=Ie[a.classId],n=Ki(s,o,a.level);if(!n.ok)return n;const r=vl(a,o);if(!is(xe[o.base]).includes(r))return Ut("它不能放在那裏。");const i=a.equipment[r];let l=null;if(r==="mainhand"&&bl(o)&&a.equipment.offhand&&(l="offhand"),r==="offhand"&&bl(a.equipment.mainhand)&&(l="mainhand"),l&&gl(a.bag)+(i?0:1)<1)return Ut("背包太滿，無法卸下另一隻手的裝備。");if(a.bag[e]=i??null,a.equipment[r]=o,o.fresh=!1,l){const c=a.equipment[l];delete a.equipment[l],Wn(a,c)}return vs}function yh(a,e,t){const o=a.equipment[e];if(!o)return Ut("該處沒有穿戴任何東西。");const s=_o(a.bag);return s<0?Ut("你的背包已滿。"):(a.bag[s]=o,delete a.equipment[e],vs)}const xl=["weapon","offhand","helm","chest","gloves","legs","boots","amulet","ring"];function wh(a){const e=a.bag.filter(t=>!!t);e.sort((t,o)=>xl.indexOf(xe[t.base].slot)-xl.indexOf(xe[o.base].slot)||Zi(o.rarity)-Zi(t.rarity)||$a(o)-$a(t));for(let t=0;t<a.bag.length;t++)a.bag[t]=e[t]??null}function kh(a,e,t){const o=a.bag[t];if(!o)return Ut("那裏甚麼都沒有。");const s=_o(e);return s<0?Ut("此倉庫分頁已滿。"):(e[s]=o,a.bag[t]=null,vs)}function Mh(a,e,t){const o=e[t];if(!o)return Ut("那裏甚麼都沒有。");const s=_o(a.bag);return s<0?Ut("你的背包已滿。"):(a.bag[s]=o,e[t]=null,vs)}const bs=(a,e)=>a.materials[e]??0;function yl(a,e,t){a.materials[e]=(a.materials[e]??0)+t}function Kn(a,e,t){return bs(a,e)<t?!1:(a.materials[e]-=t,a.materials[e]<=0&&delete a.materials[e],!0)}function _h(a,e){const t=is(xe[e.base]);if(t.length>1){const o=t.map(s=>a.equipment[s]).filter(s=>!!s);return o.length<t.length?null:o.sort((s,n)=>$a(s)-$a(n))[0]}return a.equipment[t[0]]??null}const wl=[244/255,190/255,62/255],zh=[198/255,62/255,58/255],Sh=2.6,Ch=.85;class Th{game;drops=[];beams=new Map;constructor(e){this.game=e}reset(){for(const e of this.beams.values())this.game.fx.release(e);this.beams.clear(),this.drops=[]}dropFrom(e){const t=this.game,o=t.player,s={rank:e.rank,level:e.level,classId:o.char.classId,magicFind:o.build.derived.magicFind,goldFind:o.build.derived.goldFind,difficulty:o.char.difficulty,night:t.stakes.night(),def:e.def};this.scatter(hl(t.rng,s),e.x,e.z)}chest(e,t,o,s="chest"){const n=this.game,r=n.player;this.scatter(hl(n.rng,{rank:s,level:o,classId:r.char.classId,magicFind:r.build.derived.magicFind,goldFind:r.build.derived.goldFind,difficulty:r.char.difficulty,night:0}),e,t)}scatter(e,t,o){for(const s of e){const n=this.game.rng.angle(),r=.5+this.game.rng.next()*(e.length>3?1.6:1);this.spawn(s,t,o,t+Math.cos(n)*r,o+Math.sin(n)*r)}}spawn(e,t,o,s,n,r=!1){const i=this.game;let l=wl,c=0,d="",p=null;if(e.type==="gold")d=`${e.n} 閃金`;else if(e.type==="potion")l=zh,c=2,d="紅藥劑";else if(e.type==="material"){const u=Ft[e.id];l=u?[u.color[0]/255,u.color[1]/255,u.color[2]/255]:wl,c=1,d=`${u?.name??e.id}${e.n>1?` ×${e.n}`:""}`}else p=e.item.rarity,l=i.fx.rarityPencil(p),c=xe[e.item.base]?.shape??3,d=vt(e.item);const f={...co("drop","drop"),kind:"drop",x:t,z:o,y:i.world.surface(t,o),tx:s,tz:n,radius:.4,height:.7,extra:c,colors:[l,l,l],name:d,loot:e,rarity:p,age:r?1:0,grow:r?1:0,keep:r};if(i.entities.add(f),this.drops.push(f),p==="legendary"||p==="unique"||p==="rare"){const u=i.fx.lootBeam(f,p);u&&this.beams.set(f.id,u)}return(p==="legendary"||p==="unique")&&i.bus.emit("item:legendary",{item:e.item}),f}discard(e){const t=this.game.player;this.spawn({type:"item",item:e},t.x,t.z,t.x+.8,t.z+.4,!0)}update(e){const t=this.game,o=t.player,s=t.settings.autoPickup;let n=0;for(const r of this.drops){if(r.gone){this.unbeam(r);continue}r.age+=e,r.grow=Math.min(1,r.grow+e*5);const i=Math.min(1,r.age/.4);r.x+=(r.tx-r.x)*Math.min(1,e*8),r.z+=(r.tz-r.z)*Math.min(1,e*8),r.lift=Math.sin(i*Math.PI)*.6,r.y=t.world.surface(r.x,r.z);const l=Math.hypot(r.x-o.x,r.z-o.z),c=r.loot.type==="item",d=!c||s||o.target===r;if(r.svBlock&&l>Sh)r.svBlock=0;if(r.age>.45&&!o.dead&&d&&!r.svBlock&&l<(c?2:Sh)){r.tx=o.x,r.tz=o.z;if(l<Ch+(c?.5:0)){if(this.take(r)){r.gone=!0,this.unbeam(r);continue}r.svBlock=1;const q=l>.01?1.35/l:0;r.tx=o.x+(r.x-o.x)*q+(l>.01?0:1.35),r.tz=o.z+(r.z-o.z)*q}}if(!r.keep&&r.age>(c?600:120)){r.gone=!0,this.unbeam(r);continue}this.drops[n++]=r}this.drops.length=n}unbeam(e){const t=this.beams.get(e.id);t&&(this.game.fx.release(t),this.beams.delete(e.id))}take(e){const t=this.game,o=t.player.char,s=e.loot;let n=e.name,r=!1;if(s.type==="gold")o.gold+=s.n;else if(s.type==="potion"){if(o.potions>=t.player.build.derived.potionCharges)return!1;o.potions++}else if(s.type==="material")yl(o,s.id,s.n),r=!0;else{if(Wn(o,s.item)<0)return e.warned||(e.warned=!0,t.bus.emit("log",{text:"你的背包已滿。"}),t.bus.emit("deny")),!1;r=s.item.rarity!=="common",(s.item.rarity==="legendary"||s.item.rarity==="unique")&&o.tally.legendaries++,n=vt(s.item),t.bus.emit("inventory:changed")}return t.bus.emit("pickup",{x:e.x,y:e.y,z:e.z,item:s.type==="item"?s.item.base:s.type==="material"?s.id:s.type,n:"n"in s?s.n:1,rare:r,name:n,rarity:e.rarity??void 0}),!0}}const Vn=["sproutling","puffcap","bristlehog","wisp","shellsnap","cragling"],Yn=["sprout_leaf","puff_spore","hog_bristle","snap_claw","wisp_ember","crag_shard"],kl=(a,e)=>`${a} ${e}${a===1?"":"s"}`,zo={cull:{offer(a,e,t){const o=e.journey,s=Math.min(Vn.length-3,Math.floor(e.level/3)),n=Vn[(s+t+o.bountiesDone)%Math.min(Vn.length,s+4)],r=Ia[n],i=4+t*2+Math.floor(e.level/2);return{monster:n,name:r.name,need:i,xp:Math.round(r.xp*i*.9*(1+e.level*.25)),glint:Math.round((10+r.xp)*i*.35)}},title:a=>`剿滅${kl(a.need,a.name)}`,track:a=>`${a.name}：${a.have}／${a.need}`},gather:{offer(a,e,t){const o=e.journey,s=Math.min(Yn.length-2,Math.floor(e.level/3)),n=Yn[(s+t+o.bountiesDone)%Math.min(Yn.length,s+3)],r=Ft[n],i=3+Math.floor(e.level/3);return{item:n,name:r.name,need:i,xp:Math.round(r.value*i*2.2*(1+e.level*.2)),glint:Math.round(r.value*i*2.5)}},title:a=>`帶來${kl(a.need,a.name)}`,track:a=>`${a.name}：${a.have}／${a.need}`,have:(a,e)=>Math.min(e.need,bs(a.player.char,e.item)),pay:(a,e)=>{Kn(a.player.char,e.item,e.need)}},elder:{offer(a,e){const t=e.journey,o=a.overworld.sites.inRange(0,0,900).filter(r=>r.den).sort((r,i)=>Math.hypot(r.x,r.z)-Math.hypot(i.x,i.z)),s=o[t.bountiesDone%Math.max(1,Math.min(o.length,2+Math.floor(e.level/2)))];if(!s)return null;const n=Math.hypot(s.x,s.z);return{key:s.key,x:s.x,z:s.z,place:s.name,need:1,xp:Math.round(70+n*.25+e.level*20),glint:Math.round(40+n*.08+e.level*8)}},title:a=>`擊殺${a.place}的長老怪`,track:a=>a.have?"長老怪已被擊殺":`${a.place}的長老怪`},scout:{offer(a,e){const t=e.journey,o=a.overworld.sites.inRange(0,0,1100).filter(r=>!t.found[r.key]).sort((r,i)=>Math.hypot(r.x,r.z)-Math.hypot(i.x,i.z)),s=o[t.bountiesDone%Math.max(1,Math.min(o.length,3))];if(!s)return null;const n=Math.hypot(s.x,s.z);return{key:s.key,x:s.x,z:s.z,place:s.name,need:1,xp:Math.round(30+n*.2+e.level*8),glint:Math.round(20+n*.07)}},title:a=>`尋找${a.place}並回報`,track:a=>a.have?`發現${a.place}`:`尋找${a.place}`,have:(a,e)=>a.player.char.journey.found[e.key]?1:0},delve:{offer(a,e){const t=e.journey,o=a.overworld.sites.inRange(0,0,1400).filter(r=>r.kind==="dungeon"&&!t.dungeons[r.key]).sort((r,i)=>Math.hypot(r.x,r.z)-Math.hypot(i.x,i.z)),s=o[t.bountiesDone%Math.max(1,Math.min(o.length,2))];if(!s)return null;const n=Math.hypot(s.x,s.z);return{key:s.key,x:s.x,z:s.z,place:s.name,need:1,xp:Math.round(120+n*.3+e.level*25),glint:Math.round(60+n*.1+e.level*10)}},title:a=>`清除${a.place}`,track:a=>a.have?`${a.place}已清除`:`清除${a.place}`,have:(a,e)=>a.player.char.journey.dungeons[e.key]?1:0}};class Ah{game;offers=[];timer=0;constructor(e){this.game=e}reset(){this.offers=[],this.timer=0}refresh(){const e=this.game,t=e.player.char,o=t.journey.bountiesDone,s=(r,i)=>{const l=zo[r].offer(e,t,i);return l?{kind:r,have:0,...l}:null},n=["elder","scout","delve"][o%3];return this.offers=[s("cull",0),s(o%2?"cull":"gather",1),s(n,2)||s("scout",2)||s("cull",2)],this.offers}title(e){return zo[e.kind??"cull"].title(e)}track(e){return e.have>=e.need?"完成：回到守望者處":zo[e.kind??"cull"].track(e)}accept(e){const t=this.game.player.char.journey,o=this.offers[e];t.bounty||!o||(t.bounty={...o},this.progress(),this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:`已接懸賞：${this.title(t.bounty)}。`}))}abandon(){this.game.player.char.journey.bounty=null,this.game.bus.emit("bounty:changed")}done(e){e.have=e.need,this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:"懸賞完成。回到守望者處。",big:!0})}onKill(e){const t=this.game.player.char.journey.bounty;!t||t.have>=t.need||((t.kind??"cull")==="cull"&&t.monster===e.defId?(t.have++,t.have>=t.need?this.done(t):this.game.bus.emit("bounty:changed")):t.kind==="elder"&&e.elite&&t.x!==void 0&&Math.hypot(e.x-t.x,e.z-t.z)<40&&this.done(t))}progress(){const e=this.game,t=e.player.char.journey.bounty,o=t&&zo[t.kind??"cull"];if(!t||!o?.have)return;const s=o.have(e,t),n=t.have;s!==n&&(t.have=s,s>=t.need&&n<t.need?this.done(t):e.bus.emit("bounty:changed"))}update(e){(this.timer-=e)>0||(this.timer=.4,this.progress())}claim(){const e=this.game,t=e.player.char,o=t.journey,s=o.bounty;return this.progress(),!s||s.have<s.need?!1:(zo[s.kind??"cull"].pay?.(e,s),o.bounty=null,o.bountiesDone++,t.gold+=s.glint,e.combat.grantXp(s.xp),e.bus.emit("bounty:claimed",s),e.bus.emit("bounty:changed"),this.refresh(),!0)}}const Xn=["walk","look","fight","skill","bounty"],xs={dodge:{seconds:9,when:a=>a.hazards.warned},tonic:{seconds:12,when:a=>!a.player.dead&&a.player.hp<a.player.maxHp*.45&&a.player.char.potions>0},points:{seconds:12,when:a=>bo(a.player.char.level,a.player.char.bonusPoints)>vo(a.player.char.tree)},loot:{seconds:10,when:a=>a.player.char.bag.some(e=>e&&e.rarity!=="common")}};class Ph{game;i=-1;goal=null;mobs=[];t=0;from=null;tip=null;pulse=0;constructor(e){this.game=e;const t=e.bus;t.on("begin",()=>this.begin()),t.on("guide:skip",o=>this.finish(!0,!!(o&&o.quiet))),t.on("guide:restart",()=>{this.clear(),this.go(0)}),t.on("skill",o=>{this.step==="skill"&&o.id===e.player.char.bar[1]&&this.next()}),t.on("bounty:changed",()=>{this.step==="bounty"&&e.player.char.journey.bounty&&this.next()}),t.on("drink",()=>{this.tip?.id==="tonic"&&this.endTip()}),t.on("ui:toggle",o=>{(this.tip?.id==="points"&&o==="skills"||this.tip?.id==="loot"&&o==="inventory")&&this.endTip()})}reset(){this.clear()}get step(){return this.i>=0?Xn[this.i]:null}begin(){const e=this.game.player.char,t=e.journey;if(t.guide!=="done"){if(e.level>1||e.xp>0||t.bounty){t.guide="done";return}this.go(0)}}go(e){const t=this.game,o=t.player;this.i=e,this.t=0,this.goal=null,this.endTip();const s=this.step;if(s==="walk")this.goal=this.freeSpot(6.5,.6);else if(s==="look")this.from={...t.camera.goal};else if(s==="fight")this.goal=this.practice(4.2,.9)[0];else if(s==="skill"){this.mobs=this.mobs.filter(r=>!r.dead&&!r.gone);const n=this.practice(3.6,.8,3-Math.min(2,this.mobs.length));this.goal=n[0]||this.mobs[0]||null}else if(s==="bounty"){if(o.char.journey.bounty)return this.next();if(this.goal=t.entities.nearest("npc",o.x,o.z,80,n=>n.role==="warden"),!this.goal)return this.next()}this.announce()}next(){this.game.bus.emit("guide:step",{id:this.step}),this.i+1<Xn.length?this.go(this.i+1):this.finish(!1)}finish(e,t=!1){const o=this.game.player.char.journey;this.i<0&&o.guide==="done"||(this.clear(),o.guide="done",this.game.bus.emit("guide",null),this.game.bus.emit("guide:done",{skipped:e,quiet:t}))}clear(){for(const e of this.mobs)e.dead||(e.gone=!0);this.mobs=[],this.i=-1,this.goal=null,this.endTip()}announce(){const e=this.goal,t=!!e&&"kind"in e;this.game.bus.emit("guide",{id:this.step,index:this.i,total:Xn.length,at:e&&!t?e:null,entity:t?e:null})}freeSpot(e,t){const o=this.game,s=o.player,n=o.world,r=o.camera.fwd,i=Math.atan2(r[2],r[0]);for(let l=0;l<16;l++){const c=i+(l%2?1:-1)*Math.ceil(l/2)*.39,d=s.x+Math.cos(c)*e,p=s.z+Math.sin(c)*e;if(!n.walkable(d,p)||n.waterDepth(d,p)>.05)continue;let f=!0;n.forEachProp(d,p,t,u=>{u.def.collide>0&&Math.hypot(u.x-d,u.z-p)<u.def.collide*u.scale+t&&(f=!1)});for(const u of o.entities.list)u!==s&&!u.dead&&Math.hypot(u.x-d,u.z-p)<t+u.radius&&(f=!1);if(f)return{x:d,y:n.surface(d,p),z:p}}return{x:s.x+e,y:n.surface(s.x+e,s.z),z:s.z}}practice(e,t,o=1){const s=this.game,n=[],r=this.freeSpot(e,t);for(let i=0;i<o;i++){const l=s.spawner.spawnMonster("sproutling",r.x+(i%2?.9:-.9)*Math.ceil(i/2),r.z+(i?.7:0),1);l.marked=!0,l.practice=!0,this.mobs.push(l),n.push(l)}return n}endTip(){this.tip&&(this.tip=null,this.i<0&&this.game.bus.emit("guide",null))}update(e){const t=this.game,o=t.player,s=o.char.journey;if(t.paused)return;const n=this.step;if(n){this.t+=e;const r=this.goal;if(n==="walk"&&r)(this.pulse-=e)<=0&&(this.pulse=.8,t.fx.click(r.x,r.y,r.z)),Math.hypot(o.x-r.x,o.z-r.z)<1.3&&this.next();else if(n==="look"&&this.from){const i=t.camera.goal,l=this.from;(Math.abs(i.yaw-l.yaw)>.45||Math.abs(i.pitch-l.pitch)>.18||Math.abs(i.distance/l.distance-1)>.14)&&this.next()}else n==="fight"?(!r||r.dead||r.gone)&&this.next():n==="skill"?(!r||r.dead||r.gone)&&(this.goal=this.mobs.find(i=>!i.dead&&!i.gone)||null,this.goal||(this.goal=this.practice(3.6,.8,2)[0]),this.announce()):n==="bounty"&&s.bounty&&this.next();return}if(s.guide==="done"){if(this.tip){this.tip.left-=e,(this.tip.left<=0||!xs[this.tip.id].when(t))&&this.endTip();return}for(const r in xs)if(!(s.tips[r]||!xs[r].when(t))){s.tips[r]=1,this.tip={id:r,left:xs[r].seconds},t.bus.emit("guide",{id:"tip:"+r,tip:!0});break}}}}class Eh{game;list=[];warned=!1;constructor(e){this.game=e,e.bus.on("telegraph",t=>{const o=e.player;Math.hypot(t.x-o.x,t.z-o.z)<(t.len??t.r??0)+6&&(this.warned=!0)})}reset(){this.clear()}cloud(e,t,o,s,n,r="poison"){const i=this.game,l=i.world.surface(e.x,e.z);i.bus.emit("hazard:cloud",{x:e.x,y:l,z:e.z,r:t,life:o,color:r==="fire"?X.FLAME:i.fx.danger}),this.list.push({kind:"cloud",src:e,x:e.x,z:e.z,r:t,left:o,mult:s,tick:n,next:n*.5,element:r})}patch(e,t,o,s,n){this.cloud(e,t,o,s,.5,n)}shot(e,t,o,s){const n=this.game,r=e.y+.9,i=n.fx.spawn("orb",e.x+t*.5,r,e.z+o*.5,{size:.5,color:[e.colors[2][0],e.colors[2][1],e.colors[2][2]],hold:!0}),l=s.speed??8.5;this.list.push({kind:"shot",src:e,x:e.x+t*.5,y:r,z:e.z+o*.5,vx:t*l,vz:o*l,r:s.r??.4,left:s.life??1.7,mult:s.mult,orb:i,element:s.element??"physical"}),n.bus.emit("monster:shot",e)}clear(){for(const e of this.list)e.kind==="shot"&&this.game.fx.release(e.orb);this.list.length=0}update(e){const t=this.game,o=t.player;let s=0;for(const n of this.list){n.left-=e;let r=n.left<=0;n.kind==="cloud"?(n.next-=e,n.next<=0&&(n.next=n.tick,!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<n.r&&t.combat.hurtHero(n.src,n.mult,!0,n.element))):(n.x+=n.vx*e,n.z+=n.vz*e,n.orb&&(n.orb.x=n.x,n.orb.y=n.y,n.orb.z=n.z),t.fx.light(n.x,n.y,n.z,4,.05),t.world.surface(n.x,n.z)>n.y-.1&&(r=!0),r||t.world.forEachProp(n.x,n.z,1,i=>{i.def.collide>0&&Math.hypot(i.x-n.x,i.z-n.z)<i.def.collide*i.scale+.15&&n.y<i.y+i.def.height*i.scale&&(r=!0)}),!r&&!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<n.r+o.radius&&(t.combat.hurtHero(n.src,n.mult,!1,n.element),r=!0),r&&(t.bus.emit("shot:hit",{x:n.x,y:n.y,z:n.z}),t.fx.release(n.orb))),!r&&(this.list[s++]=n)}this.list.length=s}}const ys=Oe.filter(a=>!a.hidden),Ml=[4,8,ys.length],_l=["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"];class qh{game;timer=0;trip=null;lead=null;constructor(e){this.game=e,e.bus.on("attune",t=>{const o=e.player.char.journey;o.ways.some(s=>s.x===t.x&&s.z===t.z)||o.ways.push({x:t.x,z:t.z,name:t.name})}),e.bus.on("player:respawn",()=>{this.trip=null})}reset(){const e=this.game,t=e.player.char.journey;this.trip=null,this.lead=null,this.timer=0,t.ways.length||t.ways.push({x:0,z:0,name:"爐心鎮"}),t.ways.some(o=>o.x===t.waystone.x&&o.z===t.waystone.z)||t.ways.push({...t.waystone});for(const o in t.found)o[0]==="f"&&e.overworld.gen.opened.add(o)}nextMark(){const e=Object.keys(this.game.player.char.journey.lands).length;return Ml.find(t=>t>e)??0}get totalCountries(){return ys.length}land(e){const t=this.game,o=t.player.char,s=o.journey;if(e.hidden)return;const n=Object.keys(s.lands).length===0;s.lands[e.id]=1;const r=Object.keys(s.lands).length;if(n)return;const i=Ml.includes(r);i&&(o.bonusPoints++,t.bus.emit("tree:changed")),t.combat.grantXp(10+r*6),t.bus.emit("land",{name:e.name,count:r,total:ys.length,mark:i,all:r===ys.length})}count(){return Object.keys(this.game.player.char.journey.found).length}note(e,t,o){const s=this.game,n=s.player.char.journey;n.found[e]=1,delete n.known[e],s.combat.grantXp(6+fo(Math.hypot(t,o))*4)}travel(e){const t=this.game,o=t.player,s=o.char.journey.ways[e];return!s||o.dead||this.trip?!1:o.calm<4?(t.bus.emit("log",{text:"不能在戰鬥中進行。"}),t.bus.emit("deny"),!1):(this.trip={way:s,t:0,moved:!1},t.look.fadeGoal=0,t.bus.emit("travel",{name:s.name}),!0)}update(e){const t=this.game,o=t.player,s=o.char,n=s.journey,r=t.world;if(this.trip){const d=this.trip;d.t+=e,!d.moved&&d.t>.55&&(d.moved=!0,t.world!==t.overworld&&t.zones.leave(!0),o.x=d.way.x+2.4,o.z=d.way.z+2.4,o.y=t.world.surface(o.x,o.z),Object.assign(o,{target:null,pursue:!1,moveTo:null,dash:null,queued:null}),t.camera.target=[o.x,o.y+1,o.z],t.hazards.clear(),t.fillWorld(),t.look.fadeGoal=1,t.bus.emit("travel:arrive",{x:o.x,y:o.y,z:o.z,name:d.way.name})),d.t>1.3&&(this.trip=null);return}if(t.paused||o.dead||(n.boon&&(n.boon.left-=e,n.boon.left<=0&&(t.bus.emit("log",{text:`${It[n.boon.id]?.name??"祝福"}消退了。`}),n.boon=null,o.dirty=!0)),r!==t.overworld)||(this.timer-=e)>0)return;this.timer=.25;const i=r.biome(o.x,o.z);n.lands[i.id]||this.land(i);let l=null,c=1e9;for(const d of r.sites.inRange(o.x,o.z,420)){const p=Math.hypot(d.x-o.x,d.z-o.z);n.found[d.key]||(p<Math.max(6,d.plaza||0)+3?(this.note(d.key,d.x,d.z),t.bus.emit("found",{kind:d.kind,name:d.name,count:this.count()})):p<c&&(c=p,l=d))}this.lead=l;for(const d of r.finds.inRange(o.x,o.z,8)){const p=Math.hypot(d.x-o.x,d.z-o.z);d.kind==="cache"&&p<2.3&&!n.found[d.key]?this.open(d):d.kind==="stones"&&p<3.4?this.bless(d):d.kind==="beacon"&&p<4.2&&!n.found[d.key]&&this.survey(d)}}open(e){const t=this.game,o=t.player.char,s=fo(Math.hypot(e.x,e.z)),n=t.world.surface(e.x,e.z),r=d=>{const p=Math.sin(e.i*127.1+e.j*311.7+d*74.7)*43758.5453;return p-Math.floor(p)},i=[{type:"gold",n:Math.round(14+s*7+r(1)*12)},{type:"potion",n:1},{type:"material",id:_l[Math.floor(r(3)*_l.length)],n:2+Math.floor(r(4)*2)},{type:"item",item:mo(t.rng,{ilvl:s+1,rarity:r(5)<.08?"legendary":r(5)<.4?"rare":"magic",classId:o.classId})}];t.loot.scatter(i,e.x,e.z),this.note(e.key,e.x,e.z);const[l,c]=t.world.openFind(e);t.renderer.worldTex.refresh(l,c),t.bus.emit("found",{kind:"cache",name:"一處藏匿點",count:this.count(),x:e.x,y:n,z:e.z})}bless(e){const t=this.game,o=t.player,s=o.char.journey;if(s.found[e.key]||(this.note(e.key,e.x,e.z),t.bus.emit("found",{kind:"stones",name:e.name,count:this.count()})),s.boon)return;const n=Object.keys(It),r=n[Math.abs(e.i*3+e.j*5+this.count())%n.length];s.boon={id:r,left:It[r].seconds},o.dirty=!0,t.playerSystem.recompile(!0),r==="hale"&&(o.hp=Math.min(o.maxHp,o.hp+o.maxHp*.2)),t.bus.emit("boon",{id:r,name:It[r].name,desc:It[r].desc,entity:o})}survey(e){const t=this.game,o=t.player.char.journey;this.note(e.key,e.x,e.z);const s=[...t.world.sites.inRange(e.x,e.z,520),...t.world.finds.inRange(e.x,e.z,300)].filter(n=>!o.found[n.key]).sort((n,r)=>Math.hypot(n.x-e.x,n.z-e.z)-Math.hypot(r.x-e.x,r.z-e.z)).slice(0,6);for(const n of s)o.known[n.key]=[n.x,n.z,n.name];t.bus.emit("found",{kind:"beacon",name:e.name,count:this.count(),shown:s.length})}}const Rh=.2;class Lh{game;dark=!1;constructor(e){this.game=e,e.bus.on("player:died",()=>this.fall())}reset(){const e=this.game.player.char.journey;this.dark=this.night()>.5,e.satchel&&this.game.world===this.game.overworld&&this.leave(e.satchel.x,e.satchel.z,e.satchel.n,!0)}night(){return this.game.world===this.game.overworld&&this.game.env.night||0}fall(){const e=this.game,t=e.player,o=t.char,s=o.journey,n=Math.floor(o.gold*Rh);if(s.satchel){for(const r of e.loot.drops)r.satchel&&(r.gone=!0);s.satchel=null}if(n<1||e.world!==e.overworld){e.bus.emit("fallen",{lost:0});return}o.gold-=n,s.satchel={x:t.x,z:t.z,n},this.leave(t.x,t.z,n,!1),e.bus.emit("fallen",{lost:n})}leave(e,t,o,s){const n=this.game.loot.spawn({type:"gold",n:o},e,t,e,t,!0);n.satchel=!0,n.scale=1.5,n.name=`你的閃金 ×${o}`,s&&(n.age=1,n.grow=1)}update(){const e=this.game,t=e.player.char.journey,o=this.night()>.5;if(o!==this.dark&&(this.dark=o,!e.paused&&e.world===e.overworld&&e.bus.emit(o?"nightfall":"daybreak")),t.satchel&&e.world===e.overworld&&!e.loot.drops.some(s=>s.satchel&&!s.gone)){const s=t.satchel.n;t.satchel=null,e.player.dead||e.bus.emit("recovered",{n:s})}}}const Ye=le.CHUNK,So=le.CELL,Nt=Ye/So,xt=So,me=30,Zn=2,$h=6.2,Co=0,ws=1,zl=2,Sl={crypt:{biome:"crypt",floor:[.7,.65,.58],floor2:[.62,.59,.54],path:1,sand:0,moss:.05,wobble:0,torch:.9,decor:[["pillar",1],["cairn",.35],["stone",.35]],pools:0},cave:{biome:"cave",floor:[.62,.54,.44],floor2:[.55,.5,.43],path:.5,sand:.35,moss:.25,wobble:1.7,torch:.45,decor:[["rock",1],["crystal",.3],["mushroom",.35],["stump",.15]],pools:2}};function Fh({seed:a,theme:e="crypt"}){const t=a|0,o=Sl[e]||Sl.crypt,s=Jr(o.biome).index,n=w0(t),r=new Uint8Array(me*me),i=new Int16Array(me*me).fill(-1),l=(T,A)=>T<0||A<0||T>=me||A>=me?Co:r[A*me+T],c=[];for(let T=0;T<400&&c.length<9;T++){const A=3+Math.floor(n()*4),F=3+Math.floor(n()*4),C=1+Math.floor(n()*(me-A-2)),z=1+Math.floor(n()*(me-F-2));c.some(q=>C<q.x+q.w+1&&C+A+1>q.x&&z<q.z+q.h+1&&z+F+1>q.z)||c.push({x:C,z,w:A,h:F,links:0})}c.forEach((T,A)=>{for(let F=T.z;F<T.z+T.h;F++)for(let C=T.x;C<T.x+T.w;C++)r[F*me+C]=ws,i[F*me+C]=A});const d=T=>[T.x+Math.floor(T.w/2),T.z+Math.floor(T.h/2)],p=(T,A)=>{const[F,C]=d(T),[z,q]=d(A),Z=n()<.5,B=(ee,O,Q,H)=>{const Y=Math.sign(Q-ee),ie=Math.sign(H-O);let Re=ee,ct=O;for(;r[ct*me+Re]===Co&&(r[ct*me+Re]=ws),!(Re===Q&&ct===H);)Re!==Q?Re+=Y:ct+=ie};Z?(B(F,C,z,C),B(z,C,z,q)):(B(F,C,F,q),B(F,q,z,q)),T.links++,A.links++},f=(T,A)=>{const[F,C]=d(T),[z,q]=d(A);return Math.abs(F-z)+Math.abs(C-q)},u=[0],m=[];for(;u.length<c.length;){let T=null;for(const A of u)for(let F=0;F<c.length;F++){if(u.includes(F))continue;const C=f(c[A],c[F]);(!T||C<T.d)&&(T={i:A,j:F,d:C})}u.push(T.j),m.push([T.i,T.j])}for(const[T,A]of m)p(c[T],c[A]);for(let T=0;T<2&&c.length>4;T++){const A=Math.floor(n()*c.length),F=Math.floor(n()*c.length);A!==F&&f(c[A],c[F])<14&&p(c[A],c[F])}const v=c.map((T,A)=>A).sort((T,A)=>c[A].z+c[A].h-(c[T].z+c[T].h))[0],y=new Int32Array(me*me).fill(-1);{const[T,A]=d(c[v]),F=[A*me+T];y[F[0]]=0;for(let C=0;C<F.length;C++){const z=F[C],q=z%me,Z=z/me|0;for(const[B,ee]of[[1,0],[-1,0],[0,1],[0,-1]]){const O=q+B,Q=Z+ee,H=Q*me+O;l(O,Q)!==Co&&y[H]<0&&(y[H]=y[z]+1,F.push(H))}}}const g=T=>{const[A,F]=d(c[T]);return y[F*me+A]};let b=-1,w=-1;c.forEach((T,A)=>{if(A===v)return;const F=g(A)+T.w*T.h*.4;F>w&&(w=F,b=A)});let k=-1,_=-1;c.forEach((T,A)=>{if(A===v||A===b)return;const F=g(A)+(T.links<=1?20:0);F>_&&(_=F,k=A)});let S=o.pools;c.forEach((T,A)=>{if(S<=0||A===v||A===b||A===k||T.w<5||T.h<4)return;S--;const F=T.x+1+Math.floor(n()*(T.w-3)),C=T.z+1+Math.floor(n()*(T.h-3));for(let z=C;z<C+2;z++)for(let q=F;q<F+2;q++)r[z*me+q]=zl});const L=c.map((T,A)=>A===v?"entrance":A===b?"boss":A===k?"hoard":"hall"),$=(T,A)=>[T*xt+xt/2,A*xt+xt/2],I=c.map((T,A)=>{const[F,C]=d(T),[z,q]=$(F,C);return{kind:L[A],x:z,z:q,x0:T.x*xt,z0:T.z*xt,x1:(T.x+T.w)*xt,z1:(T.z+T.h)*xt,tiles:T.w*T.h,index:A}});function U(T,A){let F=T,C=A;return o.wobble&&(F+=Fe(T*.19,A*.19,t+3)*o.wobble,C+=Fe(T*.19+40,A*.19-17,t+4)*o.wobble),l(Math.floor(F/xt),Math.floor(C/xt))}function V(T,A){const F=U(T,A);return F===Co?$h+Fe(T*.3,A*.3,t+5)*.35:F===zl?-.55:Zn+Fe(T*.15,A*.15,t+6)*.1}const oe=new Set,G=`d${t}:hoard`;function ke(T,A){if(l(T,A)!==ws)return null;const C=i[A*me+T],z=C>=0?c[C]:null,[q,Z]=$(T,A),B=O=>ue(T*7+O,A*13-O,t+900+O);if(z){const[O,Q]=d(z);if(T===O&&A===Q)return C===v?{id:"waystone",x:q,z:Z,rot:0,scale:.9,seed:.3}:C===k?{id:"chest",x:q,z:Z,rot:B(1)*6.28,pal:oe.has(G)?1:0,key:G}:null;if(C===b&&e==="crypt"&&(T===z.x||T===z.x+z.w-1)&&(A===z.z||A===z.z+z.h-1))return{id:"pillar",x:q,z:Z,rot:B(2)*6.28,seed:.9}}const ee=[[1,0],[-1,0],[0,1],[0,-1]].filter(([O,Q])=>l(T+O,A+Q)===Co);if(ee.length&&B(3)<o.torch*.42&&(T+A)%2===0){const[O,Q]=ee[Math.floor(B(4)*ee.length)],H=q+O*1.35,Y=Z+Q*1.35;return{id:"torch",x:H,z:Y,rot:Math.atan2(O,-Q),seed:B(5)}}if(z&&ee.length&&B(6)<.28){const[O]=o.decor.find(([,Y],ie)=>B(7+ie)<Y*.5)||[];if(!O)return null;const Q=Jo(O),H=Math.max(0,So/2-Q.reach*1-.1);return{id:O,x:q+(B(12)*2-1)*H,z:Z+(B(13)*2-1)*H,rot:B(14)*6.28,seed:B(15),scale:J(Q.scale[0],Q.scale[1],B(16))}}return null}function Je(T,A){const F=T*Ye,C=A*Ye,z={cx:T,cz:A,minH:1e9,maxH:-1e9,height:new Float32Array(Ye*Ye*4),color:new Uint8Array(Ye*Ye*4),mat:new Uint8Array(Ye*Ye*4),propsA:new Float32Array(Nt*Nt*4),propsB:new Uint8Array(Nt*Nt*4),biome:new Uint8Array(Ye*Ye).fill(s),props:[]};for(let B=0;B<Ye;B++)for(let ee=0;ee<Ye;ee++){const O=F+ee,Q=C+B,H=(B*Ye+ee)*4,Y=V(O,Q),ie=Y>Zn+1.6;let Re=0;if(!ie)for(const[Xs,Zs]of[[2,0],[-2,0],[0,2],[0,-2],[3,3],[-3,-3],[3,-3],[-3,3]])V(O+Xs,Q+Zs)>Zn+1.6&&Re++;const ct=.5+.5*Fe(O*.09,Q*.09,t+7);z.height[H]=Y,z.height[H+1]=ie?0:Math.min(.55,Re*.09),z.height[H+2]=0,z.height[H+3]=Y<.6?1:0;const Xa=ie?[.55,.52,.5]:[J(o.floor[0],o.floor2[0],ct),J(o.floor[1],o.floor2[1],ct),J(o.floor[2],o.floor2[2],ct)];z.color[H]=Xa[0]*255,z.color[H+1]=Xa[1]*255,z.color[H+2]=Xa[2]*255,z.color[H+3]=ie||Y<.6?0:o.path*255;const Ys=ie?0:Le(o.moss*(.5+Fe(O*.2,Q*.2,t+8)),0,1);z.mat[H]=Ys*255,z.mat[H+1]=ie?0:o.sand*255,z.mat[H+2]=0,z.mat[H+3]=ie?255:0,Y<z.minH&&(z.minH=Y),Y>z.maxH&&(z.maxH=Y)}const q=T*Nt,Z=A*Nt;for(let B=0;B<Nt;B++)for(let ee=0;ee<Nt;ee++){const O=ke(q+ee,Z+B);if(!O)continue;const Q=Jo(O.id),H={def:Q,type:Q.type,x:O.x,y:V(O.x,O.z)-.04,z:O.z,scale:O.scale||1,rot:O.rot||0,seed:O.seed??.5,pal:O.pal||0,key:O.key},Y=(B*Nt+ee)*4;z.propsA[Y]=H.x-(F+(ee+.5)*So),z.propsA[Y+1]=H.z-(C+(B+.5)*So),z.propsA[Y+2]=H.y,z.propsA[Y+3]=H.type,z.propsB[Y]=(H.rot/6.2832%1+1)%1*255,z.propsB[Y+1]=Le(H.scale/2,0,1)*255,z.propsB[Y+2]=H.seed*255,z.propsB[Y+3]=H.pal,z.props.push(H),z.maxH=Math.max(z.maxH,H.y+Q.height*H.scale)}return z}const Ya={siteAt:()=>null,near:()=>null,inRange:()=>[]},ia=T=>I.find(A=>A.kind===T);return{seed:t,theme:e,height:V,generateChunk:Je,opened:oe,hoardKey:G,sites:Ya,finds:{findAt:()=>null,near:()=>null,inRange:()=>[]},rooms:I,entrance:ia("entrance"),boss:ia("boss"),hoard:ia("hoard"),size:me*xt,open:(T,A)=>U(T,A)===ws&&V(T,A)>1}}const Qn=2.8;class Ih{game;d=null;trip=null;promptTimer=0;prompt=null;heading=null;cache=new Map;outsideView=null;constructor(e){this.game=e}reset(){this.d=null,this.trip=null,this.prompt=null,this.heading=null,this.game.bus.emit("interact:prompt",null)}get dungeonName(){return this.d?.ref.name??null}get progress(){const e=this.d;return e?{killed:e.killed,total:e.total,cleared:e.cleared,bossAlive:!!e.boss&&!e.boss.dead}:null}goal(){const e=this.d;return e?e.boss&&!e.boss.dead?{x:e.boss.x,z:e.boss.z}:e.gen.entrance?{x:e.gen.entrance.x,z:e.gen.entrance.z}:null:null}interactables(){const e=this.game,t=e.player,o=[];if(!this.d){for(const r of e.world.sites.inRange(t.x,t.z,40)){if(r.kind!=="dungeon"||!r.door)continue;const i=!!t.char.journey.dungeons[r.key];o.push({x:r.door.x,z:r.door.z,r:Qn,label:`進入${r.name}${i?"（已清除）":""}`,act:()=>this.enter(r)})}return o}const s=this.d,n=s.gen;return n.entrance&&o.push({x:n.entrance.x,z:n.entrance.z,r:Qn+.6,label:`離開${s.ref.name}`,act:()=>this.leaveWithFade()}),n.hoard&&!n.opened.has(n.hoardKey)&&o.push({x:n.hoard.x,z:n.hoard.z,r:Qn,label:"開啟寶藏",act:()=>this.openHoard()}),s.cleared&&o.push({x:t.x,z:t.z,r:1e9,label:`離開${s.ref.name}`,act:()=>this.leaveWithFade(),priority:-1}),o}nearest(){const e=this.game.player;let t=null,o=1e9;for(const s of this.interactables()){const n=Math.hypot(s.x-e.x,s.z-e.z)-(s.priority??0)*1e6;Math.hypot(s.x-e.x,s.z-e.z)<=s.r&&n<o&&(o=n,t=s)}return t}interact(){if(this.trip||this.game.player.dead)return!1;const e=this.nearest();return e?(e.act(),!0):!1}clickInteract(e){const t=this.game,o=t.world.raycast(e.origin,e.dir);if(!o)return!1;for(const s of this.interactables())if(!(s.r>100)&&Math.hypot(o.x-s.x,o.z-s.z)<2.4){this.heading=s;const n=t.player;return n.moveTo={x:s.x,z:s.z},n.pursue=!1,n.target=null,n.queued=null,!0}return!1}update(e){const t=this.game,o=t.player;if(this.trip){const n=this.trip;n.t+=e,!n.moved&&n.t>.55&&(n.moved=!0,n.go(),t.look.fadeGoal=1),n.t>1.3&&(this.trip=null);return}if(t.paused)return;if(this.heading&&Math.hypot(this.heading.x-o.x,this.heading.z-o.z)<=this.heading.r){const n=this.heading;this.heading=null,n.act()}else this.heading&&!o.moveTo&&(this.heading=null);if((this.promptTimer-=e)<=0){this.promptTimer=.12;const n=o.dead?null:this.nearest();if(n!==this.prompt&&n?.label!==this.prompt?.label){this.prompt=n;const r=t.settings,i=t.input.lastDevice==="pad"?os(r.pad.interact):t.touch?"點按":io(r.keys.interact[0]);t.bus.emit("interact:prompt",n?{text:n.label,key:i}:null)}}const s=this.d;s&&s.boss&&s.boss.gone&&!s.cleared&&!s.boss.dead&&(s.boss=null)}dressEnv(e){this.d&&(e.night=.62,e.gold=0,e.cloud=.6,e.keyDir=[.12,.98,.16],e.sunDir=[.12,.98,.16],e.moonDir=[.12,.98,.16])}fade(e){this.trip={t:0,moved:!1,go:e},this.game.look.fadeGoal=0}enter(e){const t=this.game;if(t.player.calm<1.5&&t.monsters.some(r=>!r.dead&&r.ai.state==="chase")){t.bus.emit("log",{text:"生物緊追在後時不能這樣做。"}),t.bus.emit("deny");return}const s=Math.max(1,fo(Math.hypot(e.x,e.z))+1),n={kind:"dungeon",key:e.key,name:e.name,theme:e.delve??"crypt",level:s,seed:lo.hash(e.key,t.seed),x:e.x,z:e.z};t.bus.emit("travel",{name:e.name}),this.fade(()=>this.build(n,e.biome??t.overworld.biome(e.x,e.z).id))}build(e,t){const o=this.game,s=o.player;let n=this.cache.get(e.key);if(!n){const l=Fh({seed:e.seed,theme:e.theme});n=new ci(e.seed,l),this.cache.size>3&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e.key,n)}const r=n.gen;this.clearStage(),o.useWorld(n),s.char.zone=e;const i=r.entrance??r.rooms[0];s.x=i.x+2.2,s.z=i.z+2.2,s.y=n.surface(s.x,s.z),o.camera.target=[s.x,s.y+1,s.z],this.outsideView=[o.camera.goal.pitch,o.camera.goal.distance],o.camera.goal.pitch=Math.max(o.camera.goal.pitch,1.02),o.camera.goal.distance=Math.min(o.camera.goal.distance,15),o.fillWorld(),this.d={ref:e,world:n,gen:r,total:0,killed:0,boss:null,cleared:!1},this.stock(this.d,t),o.bus.emit("zone:enter",{zone:e,name:e.name}),o.bus.emit("travel:arrive",{x:s.x,y:s.y,z:s.z,name:e.name}),o.save()}stock(e,t){const o=this.game,s=new lo(e.ref.seed^1540483477),n=(Jr(t)?.monsters??[["sproutling",1]]).filter(([c])=>Ia[c]),r=e.ref.level,i=o.spawner;let l=1+(r>=12?1:0);for(const c of e.gen.rooms){if(c.kind==="entrance")continue;const d=()=>{for(let u=0;u<20;u++){const m=c.x0+1.5+s.next()*(c.x1-c.x0-3),x=c.z0+1.5+s.next()*(c.z1-c.z0-3);if(e.gen.open(m,x))return[m,x]}return[c.x,c.z]};if(c.kind==="boss"){const u=[...n].sort((m,x)=>Ia[x[0]].hp-Ia[m[0]].hp)[0][0];e.boss=i.spawnMonster(u,c.x,c.z,r,{rank:"boss",affixes:i.rollAffixes(r,1,!0),resident:!0});for(let m=0;m<2;m++){const[x,v]=d();this.resident(i.spawnMonster(s.weighted(n),x,v,r,{resident:!0}))}e.total+=3;continue}const p=Math.max(2,Math.min(7,Math.round(c.tiles*.32))),f=l>0&&c.kind==="hall"&&s.chance(.5);f&&l--;for(let u=0;u<p;u++){const[m,x]=d(),v=i.spawnMonster(s.weighted(n),m,x,r,u===0&&f?{rank:"elite",affixes:i.rollAffixes(r),resident:!0}:{resident:!0});this.resident(v)}e.total+=p}}resident(e){e.resident=!0}onKill(e){const t=this.d,o=this.game;if(!(!t||!e.resident)&&(t.killed++,e===t.boss&&!t.cleared)){t.cleared=!0;const s=o.player.char.journey,n=!s.dungeons[t.ref.key];s.dungeons[t.ref.key]={cleared:(s.dungeons[t.ref.key]?.cleared??0)+1},n&&(o.player.char.tally.dungeons++,o.combat.grantXp(Math.round(60+t.ref.level*30))),o.bounties.progress(),o.bus.emit("dungeon:cleared",{name:t.ref.name,first:n})}}openHoard(){const e=this.d,t=this.game;if(!e||!e.gen.hoard||e.gen.opened.has(e.gen.hoardKey))return;e.gen.opened.add(e.gen.hoardKey);const[o,s]=e.world.refreshAt(e.gen.hoard.x,e.gen.hoard.z);t.renderer.worldTex.refresh(o,s),t.loot.chest(e.gen.hoard.x,e.gen.hoard.z+1.2,e.ref.level,"chest"),t.bus.emit("found",{kind:"cache",name:"寶藏",count:t.discover.count(),x:e.gen.hoard.x,y:e.world.surface(e.gen.hoard.x,e.gen.hoard.z),z:e.gen.hoard.z})}leaveWithFade(){this.game.bus.emit("travel",{name:"野外"}),this.fade(()=>this.leave(!1))}leave(e){const t=this.game,o=t.player,s=this.d;s&&(this.clearStage(),this.d=null,t.useWorld(t.overworld),o.char.zone={kind:"overworld"},o.x=s.ref.x+1.5,o.z=s.ref.z+4.2,o.y=t.world.surface(o.x,o.z),t.camera.target=[o.x,o.y+1,o.z],this.outsideView&&([t.camera.goal.pitch,t.camera.goal.distance]=this.outsideView,this.outsideView=null),t.spawner.reset(),t.fillWorld(),t.bus.emit("zone:enter",{zone:o.char.zone,name:t.world.biome(o.x,o.z).name}),t.bus.emit("interact:prompt",null))}clearStage(){const e=this.game,t=e.player;e.entities.clear(o=>o===t),e.monsters=[],e.loot.reset(),e.skills.reset(),e.hazards.clear(),e.fx.clear(),t.target=null,t.pursue=!1,t.moveTo=null,t.dash=null,t.cast=null,t.queued=null,this.prompt=null,this.heading=null}}const rt=a=>({ok:!1,reason:a}),Cl=[{name:"紅藥劑",heal:"45%",needs:{},glint:0},{name:"強效藥劑",heal:"56%",needs:{sprout_leaf:6,puff_spore:4},glint:120},{name:"烈性藥劑",heal:"67%",needs:{hog_bristle:6,wisp_ember:4},glint:600},{name:"爐心藥劑",heal:"79%",needs:{crag_shard:8,snap_claw:6,inkstone:1},glint:2400},{name:"長老藥劑",heal:"90%",needs:{crag_shard:14,wisp_ember:10,inkstone:3},glint:9e3}],Dh=[{id:"weapon",name:"武器",slot:"weapon"},{id:"offhand",name:"副手",slot:"offhand"},{id:"helm",name:"頭盔",slot:"helm"},{id:"chest",name:"胸甲",slot:"chest"},{id:"gloves",name:"手套",slot:"gloves"},{id:"legs",name:"腿甲",slot:"legs"},{id:"boots",name:"靴子",slot:"boots"},{id:"amulet",name:"護符",slot:"amulet"},{id:"ring",name:"戒指",slot:"ring"}];class Uh{game;constructor(e){this.game=e}changed(){this.game.bus.emit("inventory:changed")}sell(e){const t=this.game.player.char,o=t.bag[e];if(!o)return rt("那裏甚麼都沒有。");t.bag[e]=null;const s=po(o);return t.gold+=s,this.game.bus.emit("trade",{sold:o.base,total:s}),this.changed(),{ok:!0}}sellJunk(){const e=this.game.player.char;let t=0;return e.bag.forEach((o,s)=>{o?.junk&&(t+=po(o),e.bag[s]=null)}),t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}salvage(e){const t=this.game.player.char,o=t.bag[e];if(!o)return rt("那裏甚麼都沒有。");t.bag[e]=null;for(const s of Rn(o))yl(t,s.id,s.n);return this.game.bus.emit("trade",{made:"salvage"}),this.game.bus.emit("log",{text:`已分解：${Rn(o).map(s=>`${s.n} ${Ft[s.id].name}`).join(", ")}。`}),this.changed(),{ok:!0}}sellMaterials(){const e=this.game.player.char;let t=0;for(const o of Object.keys(e.materials))["scrap","thread","inkstone"].includes(o)||(t+=(Ft[o]?.value??1)*e.materials[o],delete e.materials[o]);return t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}nextTonic(){return Cl[this.game.player.char.potionTier+1]??null}brewTonic(){const e=this.game,t=e.player.char,o=this.nextTonic();if(!o)return rt("你的藥劑已釀至最強。");if(t.gold<o.glint)return rt("閃金不足。");for(const[s,n]of Object.entries(o.needs))if(bs(t,s)<n)return rt(`你需要 ${n} ${Ft[s].name}。`);for(const[s,n]of Object.entries(o.needs))Kn(t,s,n);return t.gold-=o.glint,t.potionTier++,t.potions=e.player.build.derived.potionCharges,e.bus.emit("trade",{made:"tonic"}),e.bus.emit("log",{text:`你的藥劑現在是<em>${o.name}</em>。`}),this.changed(),{ok:!0}}refill(){const e=this.game.player;return e.char.potions=e.build.derived.potionCharges,this.game.bus.emit("drink",{item:"refill"}),{ok:!0}}gamblePrice(){return Math.round(60+this.game.player.char.level*14)}gamble(e){const t=this.game,o=t.player.char,s=this.gamblePrice();if(o.gold<s)return rt("閃金不足。");if(_o(o.bag)<0)return rt("你的背包已滿。");const n=t.player.build.cls,r=Sn.filter(c=>c.slot===e&&Vi(n,c));if(!r.length)return rt("鐵匠沒有那類東西給你。");const i=Xi(t.rng,{magicFind:1.4,rank:"chest",ilvl:o.level}),l=mo(t.rng,{ilvl:o.level,rarity:i==="common"?"magic":i,classId:o.classId,base:t.rng.pick(r).id});return o.gold-=s,Wn(o,l),t.bus.emit("trade",{bought:l.base}),this.changed(),{ok:!0}}enchantCost(e){return{glint:Math.round(40+e.ilvl*9),thread:e.rarity==="legendary"||e.rarity==="unique"?3:1}}enchant(e,t){const o=this.game,s=o.player.char,n=e.bag!==void 0?s.bag[e.bag]:e.slot?s.equipment[e.slot]:null;if(!n)return rt("那裏甚麼都沒有。");if(n.rarity==="unique")return rt("獨特裝備無法更改。");if(!n.affixes[t])return rt("沒有該詞綴。");const i=this.enchantCost(n);if(s.gold<i.glint)return rt("閃金不足。");if(bs(s,"thread")<i.thread)return rt(`你需要 ${i.thread} 鍍金線。`);const l=mo(o.rng,{ilvl:n.ilvl,rarity:"rare",base:n.base,classId:s.classId}),c=new Set(n.affixes.map(f=>f.id)),d=new Set(n.affixes.filter((f,u)=>u!==t).map(f=>fa[f.id]?.group).filter(Boolean)),p=l.affixes.find(f=>!c.has(f.id)&&!(fa[f.id]?.group&&d.has(fa[f.id].group)))??{id:ls[0].id,roll:o.rng.next()};return s.gold-=i.glint,Kn(s,"thread",i.thread),n.affixes[t]=p,e.slot&&(o.player.dirty=!0),o.bus.emit("trade",{made:"enchant"}),this.changed(),{ok:!0}}deposit(e,t){const o=kh(this.game.player.char,this.game.stash[t],e);return o.ok&&(this.changed(),this.game.persistAccount()),o}withdraw(e,t){const o=Mh(this.game.player.char,this.game.stash[t],e);return o.ok&&(this.changed(),this.game.persistAccount()),o}}const Te={content:0,focused:1,hurt:2,joy:3,worried:4,surprised:5,fallen:6},Tl={0:0,1:1,4:2,3:3,5:4,2:5,6:6};class Nh{game;moment=Te.content;left=0;cheer=new Map;constructor(e){this.game=e;const t=e.bus;t.on("damage",o=>{o.target===e.player&&!o.dot&&!o.blocked&&o.amount>0&&this.feel(Te.hurt,.55)}),t.on("levelup",()=>this.feel(Te.joy,2.4)),t.on("item:legendary",()=>this.feel(Te.joy,1.8)),t.on("dungeon:cleared",()=>this.feel(Te.joy,2.4)),t.on("bounty:claimed",()=>this.feel(Te.joy,1.8)),t.on("boon",()=>this.feel(Te.joy,1.4)),t.on("evade",()=>this.feel(Te.surprised,.4)),t.on("boss:spawn",()=>this.feel(Te.surprised,1.4)),t.on("npc:talk",o=>this.cheer.set(o,2.6))}feel(e,t){this.left>0&&Tl[e]<Tl[this.moment]||(this.moment=e,this.left=t)}reset(){this.moment=Te.content,this.left=0,this.cheer.clear()}update(e){const t=this.game.player;this.left=Math.max(0,this.left-e),t.face=t.dead?Te.fallen:this.left>0?this.moment:t.cast?Te.focused:t.hp<t.maxHp*.3?Te.worried:Te.content;for(const[o,s]of this.cheer){const n=s-e;n<=0||o.gone?(o.face=Te.content,this.cheer.delete(o)):(o.face=Te.joy,this.cheer.set(o,n))}}}const Al=100,To=3,Ao=2,Jn=90,Hh=30,Bh=720,ks=3.4,Oh=4.2,Pl={wood:"木頭",stone:"石頭",berry:"漿果"},El={wood:"樹木",stone:"岩石",berry:"漿果叢"};function jh(a){const e=[];return a.wood<To&&e.push(`木頭還差 ${To-a.wood}（現有 ${a.wood}／${To}）`),a.stone<Ao&&e.push(`石頭還差 ${Ao-a.stone}（現有 ${a.stone}／${Ao}）`),e.join("、")}class Gh{game;msg="走近樹木、岩石或漿果叢，撳「採集」取得物資。";nearNode=null;nearFire=null;scanT=0;starveT=0;flameT=0;pending=null;warnedLow=!1;dynT=0;lastHour=null;pendingHounds=0;waveT=0;critterT=3;warnMsg="";warnUntil=0;placing=null;placePos=null;openChest=null;nearChest=null;torchT=0;nearBuilding=null;nearWorkbench=!1;openPot=null;resting=0;constructor(e){this.game=e,document.addEventListener("pointermove",t=>{if(this.placing&&this.game.controls.ground)this.setPlace(this.game.controls.ground.x,this.game.controls.ground.z)}),document.addEventListener("pointerdown",t=>{if(!this.placing||t.target!==this.game.canvas)return;if(t.button===2){t.preventDefault(),t.stopPropagation(),this.cancelPlace();return}if(t.button!==0)return;const o=this.game.controls.ground;o&&this.setPlace(o.x,o.z);t.preventDefault(),t.stopPropagation()} ,!0),document.addEventListener("contextmenu",t=>{this.placing&&t.target===this.game.canvas&&t.preventDefault()}),document.addEventListener("keydown",t=>{if(this.placing&&t.key==="Escape")this.cancelPlace();else if((t.key==="e"||t.key==="E")&&this.nearBuilding&&!this.placing)this.interactBuilding()}),document.addEventListener("pointerdown",t=>{if(this.placing||t.target!==this.game.canvas||!this.nearBuilding)return;const o=this.game.controls.ground;o&&Math.hypot(o.x-this.nearBuilding.x,o.z-this.nearBuilding.z)<2.2&&this.interactBuilding()}),e.bus.on("monster:died",t=>this.onKill(t)),e.bus.on("player:respawn",()=>{const t=this.state;t.hunger<50&&(t.hunger=50)})}get state(){return this.game.player.char.survival}reset(){this.nearNode=null,this.nearFire=null,this.pending=null,this.starveT=0,this.warnedLow=this.state.hunger<=25,this.msg="走近樹木、岩石或漿果叢，撳「採集」取得物資。"}say(e){this.msg=e,this.game.bus.emit("log",{text:e})}deny(e){return this.msg=e,this.game.bus.emit("log",{text:e}),this.game.bus.emit("deny"),!1}update(e){const t=this.game,o=t.player;if(!t.started||t.paused||t.frozen||o.dead)return;const s=this.state,n=!!o.dash||!!o.cast||o.calm<2;s.hunger=Math.max(0,s.hunger-e/15*(n?1.5:1)),s.hunger<=25&&!this.warnedLow&&(this.warnedLow=!0,this.say("飽食度偏低，撳狀態列「進食」快捷食嘢，或採集漿果叢補充。")),s.hunger>35&&(this.warnedLow=!1),s.hunger<=0?(this.starveT+=e,this.starveT>=5&&(this.starveT=0,o.calm=0,t.combat.damage(o,Math.max(1,Math.round(o.maxHp*.01)),null,!1,"physical",!1,!0),this.msg="你餓得發昏，生命緩慢流失，快用「進食」或採集漿果！")):this.starveT=0;for(let r=s.campfires.length-1;r>=0;r--){const i=s.campfires[r];i.left-=e,i.left<=0&&(s.campfires.splice(r,1),Math.hypot(i.x-o.x,i.z-o.z)<12&&this.say("營火熄滅了。"))}if(this.scanT-=e,this.scanT<=0&&(this.scanT=.15,this.scan()),this.nearFire&&s.hunger>0&&t.combat.healHero(o.maxHp*.0025*e,!0),this.pending){const r=this.pending;Math.hypot(r.x-o.x,r.z-o.z)<=ks?(this.pending=null,this.harvest(r)):o.moveTo||(this.pending=null)}this.flames(e),this.dyn(e)}scan(){const e=this.game,t=e.player,o=this.state;if(this.nearNode=null,e.world===e.overworld){let s=null;e.world.forEachProp(t.x,t.z,ks+1,n=>{const r=n.def.id==="tree"||n.def.id==="pine"||n.def.id==="palm"?"wood":n.def.id==="rock"?"stone":n.def.id==="bush"?"berry":null;if(!r)return;const i=`${n.def.id}:${n.x.toFixed(1)},${n.z.toFixed(1)}`;if((o.harvested[i]??0)>t.char.played)return;const l=Math.hypot(n.x-t.x,n.z-t.z);l<=ks&&(!s||l<s.dist)&&(s={kind:r,x:n.x,z:n.z,y:n.y,dist:l,key:i})}),this.nearNode=s;for(const n in o.harvested)o.harvested[n]<=t.char.played&&delete o.harvested[n]}this.nearFire=null;for(const s of o.campfires){const n=Math.hypot(s.x-t.x,s.z-t.z);n<=Oh&&(!this.nearFire||n<this.nearFire.dist)&&(this.nearFire={x:s.x,z:s.z,left:s.left,dist:n})}}flames(e){const t=this.game,o=t.player;if(this.flameT-=e,!(this.flameT>0)){this.flameT=.09;for(const s of this.state.campfires){if(Math.hypot(s.x-o.x,s.z-o.z)>46)continue;const n=t.world.surface(s.x,s.z),r=Math.max(.25,Math.min(1,s.left/Jn));for(let i=0;i<2;i++)t.fx.spawn("spark",s.x+(Math.random()-.5)*.5,n+.25,s.z+(Math.random()-.5)*.5,{size:.5*r+.16,life:.6,color:i?X.GOLD:X.FLAME,vy:1.6+Math.random(),vx:(Math.random()-.5)*.4,vz:(Math.random()-.5)*.4,drag:1.2});Math.random()<.5&&t.fx.spawn("puff",s.x,n+.8*r,s.z,{size:.22,grow:.7,life:.9,color:X.DUST,alpha:.5,vy:.9,drag:1})}}}gather(){return this.scan(),this.nearNode?this.harvest(this.nearNode):this.deny("附近沒有可採集的樹木、岩石或漿果叢，先走近一點再採集。")}clickGather(e,t){const o=this.game,s=o.player,n=this.state;if(o.world!==o.overworld)return!1;let r=null;if(o.world.forEachProp(e,t,3,p=>{const f=p.def.id==="tree"||p.def.id==="pine"||p.def.id==="palm"?"wood":p.def.id==="rock"?"stone":p.def.id==="bush"?"berry":null;if(!f)return;const u=`${p.def.id}:${p.x.toFixed(1)},${p.z.toFixed(1)}`;if((n.harvested[u]??0)>s.char.played)return;const m=Math.hypot(p.x-e,p.z-t);m<=2.2&&(!r||m<r.dist)&&(r={kind:f,x:p.x,z:p.z,y:p.y,dist:Math.hypot(p.x-s.x,p.z-s.z),key:u})}),!r)return!1;const i=r;if(i.dist<=ks)return this.harvest(i);const l=s.x-i.x,c=s.z-i.z,d=Math.hypot(l,c)||1;return s.moveTo={x:i.x+l/d*1.9,z:i.z+c/d*1.9},s.pursue=!1,s.queued=null,s.target=null,this.pending=i,this.msg=`前往${El[i.kind]}採集${Pl[i.kind]}…`,!0}harvest(e){const t=this.game,o=t.player,s=this.state;if((s.harvested[e.key]??0)>o.char.played)return this.deny(`這處${El[e.kind]}已被採集，要等一個遊戲日才會重生。`);const n=2;s[e.kind]+=n,s.harvested[e.key]=o.char.played+Bh*(this.seasonFactor||1),o.yaw=ot(e.x-o.x,e.z-o.z),o.action=1,o.actionT=0,o.actionDur=.45;const r=t.world.surface(e.x,e.z);return t.fx.sparkle(e.x,r+.9,e.z,e.kind==="berry"?X.RED:e.kind==="wood"?X.LEAFY:X.DUST,8),this.say(`採集到${Pl[e.kind]} ×${n}（現有 ${s[e.kind]}）。`),this.treeRoll(e),this.scan(),t.save(),!0}eat(e){const t=this.game,o=t.player,s=this.state,n={berry:"漿果",roasted:"烤漿果",meat:"生肉",cooked:"熟肉",monsterMeat:"異變獸肉",fruit:"生命果實",healPotion:"強效治療藥",meatball:"野味肉丸",mushroom:"發光蘑菇",fish:"鮮魚"}[e]||e;if((s[e]??0)<=0)return this.deny(e==="cooked"?"沒有熟肉可食，先打獵野生小獸取得生肉，再到營火烤製。":e==="fruit"?"沒有生命果實，擊敗狂暴樹精才會掉落。":e==="monsterMeat"?"沒有異變獸肉，夜襲野狼才會掉落。":`沒有${n}可食，先去採集或打獵。`);if(e==="meat")return this.deny("生肉不可直接食用，先到營火旁撳「烤肉」烤成熟肉，未有扣除任何物資。");if(s.hunger>=Al&&o.hp>=o.maxHp)return this.deny(`飽食度與生命都已全滿，不用浪費${n}。未有扣除任何物資。`);s[e]--;if(e==="monsterMeat"){s.sanity=Math.max(0,(s.sanity??100)-15),s.hunger=Math.min(Al,s.hunger+15),t.combat.damage(o,Math.max(2,Math.round(o.maxHp*.12)),null,!1,"physical",!1,!0),this.say(`你強忍著食下異變獸肉，飽食度 +15，但腹痛扣血！異變獸肉可保留作誘餌／材料，別再亂食。（現有 ${s.monsterMeat}）`)}else{const r={berry:20,roasted:35,cooked:50,fruit:10,meatball:75,mushroom:10,fish:25}[e]||0,l={berry:.03,roasted:.05,cooked:.08,fruit:.25,fish:.05}[e]||0;s.sanity=Math.min(100,(s.sanity??100)+({roasted:5,meatball:12,mushroom:15}[e]||0));s.hunger=Math.min(Al,s.hunger+r),e==="healPotion"?t.combat.healHero(50,!0):e==="meatball"?t.combat.healHero(25,!0):l&&t.combat.healHero(o.maxHp*l,!0),t.fx.heal(o,X.LEAFY),this.say(`食下${n}，飽食度 +${r}（現為 ${Math.floor(s.hunger)}／100）${e==="fruit"?"，生命大幅回復":""}。`)}return t.save(),!0}buildCampfire(){const e=this.game,t=e.player,o=this.state,s=jh(o);if(s)return this.deny(`材料不足，未有扣除任何物資：${s}。採集樹木得木頭、岩石得石頭。`);const[n,r]=ss(t.yaw),l=[[t.x+n*1.9,t.z+r*1.9],[t.x-r*1.9,t.z+n*1.9],[t.x+r*1.9,t.z-n*1.9],[t.x-n*1.9,t.z-r*1.9]].find(([d,p])=>e.world.walkable(d,p)&&e.world.waterDepth(d,p)<=.05&&o.campfires.every(f=>Math.hypot(f.x-d,f.z-p)>2.2));if(!l)return this.deny("附近地面不適合生火（可能太近水邊或另一座營火），換個位置再試，未有扣除材料。");o.wood-=To,o.stone-=Ao,o.campfires.push({x:l[0],z:l[1],left:Jn}),t.action=2,t.actionT=0,t.actionDur=.5;const c=e.world.surface(l[0],l[1]);return e.fx.sparkle(l[0],c+.6,l[1],X.FLAME,12),e.fx.light(l[0],c+1,l[1],9,.6),this.say(`營火已生起（木頭 -${To}、石頭 -${Ao}），可燃燒 ${Jn} 秒。`),this.scan(),e.save(),!0}feedCampfire(){const e=this.game,t=this.state;if(this.scan(),!this.nearFire)return this.deny("附近沒有營火，先走近營火再添柴。");if(t.wood<=0)return this.deny("沒有木頭可添柴，先採集樹木。未有扣除任何物資。");const o=t.campfires.find(n=>n.x===this.nearFire.x&&n.z===this.nearFire.z);if(!o)return this.deny("附近沒有營火，先走近營火再添柴。");t.wood--,o.left=Math.min(300,o.left+Hh);const s=e.world.surface(o.x,o.z);return e.fx.sparkle(o.x,s+.7,o.z,X.FLAME,10),this.say(`添了一根木頭，營火還可燃燒 ${Math.ceil(o.left)} 秒（木頭現有 ${t.wood}）。`),this.scan(),e.save(),!0}roastBerry(){const e=this.game,t=this.state;if(this.scan(),!this.nearFire)return this.deny("要在營火旁才可烤漿果，先建造或走近營火。");if(t.berry<=0)return this.deny("沒有生漿果可烤，先去漿果叢採集。未有扣除任何物資。");t.berry--,t.roasted++;const o=e.world.surface(this.nearFire.x,this.nearFire.z);return e.fx.sparkle(this.nearFire.x,o+.7,this.nearFire.z,X.GOLD,8),this.say(`烤好一粒烤漿果（現有 ${t.roasted}），食下可回復 35 點飽食度。`),e.save(),!0}roastMeat(){const e=this.game,t=this.state;if(this.scan(),!this.nearFire)return this.deny("要在營火旁才可烤肉，先建造或走近營火。未有扣除任何物資。");if((t.meat??0)<=0)return this.deny(t.monsterMeat>0?"沒有生肉可烤；異變獸肉不可烤食，請保留作誘餌／材料。未有扣除任何物資。":"沒有生肉可烤，先打獵野生小獸。未有扣除任何物資。");t.meat--,t.cooked=(t.cooked??0)+1;const o=e.world.surface(this.nearFire.x,this.nearFire.z);return e.fx.sparkle(this.nearFire.x,o+.7,this.nearFire.z,X.FLAME,10),this.say(`烤好一塊熟肉（現有 ${t.cooked}），食下可回復 50 點飽食度。`),e.save(),!0}
alive(){return this.game.monsters.filter(e=>!e.dead&&!e.gone)}
spawnSv(e,t,o,s){const n=this.game;if(this.alive().length>=10){const a=this.alive().filter(m=>!m.boss&&m.svKind!=="hound"&&m.defId!=="hound"&&m.svKind!=="treant"&&m.defId!=="treant").sort((x,y)=>Math.hypot(y.x-n.player.x,y.z-n.player.z)-Math.hypot(x.x-n.player.x,x.z-n.player.z))[0];if(!a||Math.hypot(a.x-n.player.x,a.z-n.player.z)<35)return null;a.gone=!0,n.monsters=n.monsters.filter(m=>!m.gone)}const r={critter:"野生小獸",treant:"狂暴樹精",hound:"夜襲野狼"}[e],i=n.spawner.spawnMonster(e,t,o,Math.max(1,s||n.player.level),{name:r});return i&&(i.svKind=e),i}
onKill(e){const t=this.state,o=e.svKind||e.defId;if(o==="critter")t.meat=(t.meat??0)+1,this.say(`野生小獸掉落生肉 ×1（現有 ${t.meat}），到營火烤成熟肉可回復 50 點飽食度。`);else if(o==="treant")t.wood+=5,t.fruit=(t.fruit??0)+1,this.say(`狂暴樹精倒下，掉落木頭 ×5 與生命果實 ×1（果實現有 ${t.fruit}，食用回復生命）。`);else if(o==="hound")t.monsterMeat=(t.monsterMeat??0)+1,this.say(`夜襲野狼掉落異變獸肉 ×1（現有 ${t.monsterMeat}）。注意：直接食用會扣血，可保留作誘餌／材料。`);else return;this.game.save()}
treeRoll(e){if(e.kind!=="wood"||Math.random()>=.15)return;const t=this.game,o=this.spawnSv("treant",e.x+1.6,e.z,t.player.level);o&&(o.ai.provoked=!0,o.ai.state="chase",o.ai.target=t.player,this.say("樹幹轟然裂開——狂暴樹精被喚醒了！它血厚、移動慢，但重擊很痛，小心地面預警圈。"))}
spawnHounds(e){const t=this.game,o=t.player;let s=0;for(let n=0;n<e;n++){let r=null;for(let i=0;i<16&&!r;i++){const l=Math.random()*Math.PI*2,c=50+Math.random()*30,d=o.x+Math.cos(l)*c,p=o.z+Math.sin(l)*c;t.spawner.clear(d,p)&&(r=[d,p])}if(!r)continue;const i=this.spawnSv("hound",r[0],r[1],o.level);i&&(i.ai.provoked=!0,i.ai.state="chase",i.ai.target=o,i.ai.hx=o.x,i.ai.hz=o.z,s++)}return s}
dyn(e){const t=this.game,o=t.player,s=this.state;if(t.world!==t.overworld)return;s.meat??=0,s.cooked??=0,s.monsterMeat??=0,s.fruit??=0,s.days??=1,s.warnedDay??=0,s.attackDay??=0,s.torch??=0,s.torchLeft??=0,s.armor??=0,s.armorDur??=0,s.chests??=[];s.buildings??=[];s.healPotion??=0;s.meatball??=0;this.syncT=(this.syncT||0)-e;if(this.syncT<=0){this.syncT=.25;this.syncBuildings()}this.nearBuilding=null,this.nearWorkbench=!1,this.nearAlchemy=!1;for(const c of s.buildings){const d=Math.hypot(c.x-o.x,c.z-o.z);d<4&&(!this.nearBuilding||d<this.nearBuilding.dist)&&(this.nearBuilding={...c,dist:d,ref:c}),c.type==="workbench"&&d<=15&&(this.nearWorkbench=!0),c.type==="alchemy"&&d<=15&&(this.nearAlchemy=!0);if(c.type==="pot"&&c.state.cookLeft>0){c.state.cookLeft-=e;if(c.state.cookLeft<=0)c.state.cookLeft=0,c.state.ready=!0,this.say((c.state.dishName||"野味肉丸")+"煮好了，走近陶土燉鍋按 E 取出。"),c.state.status="ready",t.save()}}if(this.nearBuilding)this.nearBuilding=this.nearBuilding.ref;if(this.resting>0){this.resting-=e;if(this.resting<=0){const c=t.hour>12;t.hour=6.5,this.lastHour=6.5,c&&(s.days++,s.nextHound=s.days%3===0?0:3-s.days%3),s.hunger=Math.max(0,s.hunger-20),s.sanity=Math.min(100,(s.sanity??100)+30),t.combat.healHero(50,!0),this.say(`天亮了。你休息至清晨，飽食度 -20、生命 +50、心神 +30（已存活 ${s.days} 天）。`),t.save()}}for(const c of[...s.buildings])if(c.type==="wall"){const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<1.25&&d>.01)o.x=c.x+(o.x-c.x)/d*1.25,o.z=c.z+(o.z-c.z)/d*1.25;for(const f of t.monsters)if(!f.dead&&!f.gone){const u=Math.hypot(f.x-c.x,f.z-c.z);if(u<1.35&&u>.01){f.x=c.x+(f.x-c.x)/u*1.35,f.z=c.z+(f.z-c.z)/u*1.35;if((f.svKind==="hound"||f.defId==="hound")&&Math.hypot(o.x-c.x,o.z-c.z)>1.6){c.hp-=14*e,t.fx.sparkle(c.x,t.world.surface(c.x,c.z)+.8,c.z,X.DUST,2);if(c.hp<=0)s.buildings=s.buildings.filter(b=>b!==c),this.say("木質圍牆被夜襲野狼攻破了！"),t.save()}}}}this.nearChest=null;(s.chests??[]).forEach((c,d)=>{const p=Math.hypot(c.x-o.x,c.z-o.z);p<=4.2&&(!this.nearChest||p<this.nearChest.dist)&&(this.nearChest={i:d,x:c.x,z:c.z,dist:p})});if(this.openChest!==null&&(!this.nearChest||this.nearChest.i!==this.openChest))this.openChest=null;if(this.torchT-=e,this.torchT<=0){this.torchT=.18;if(s.torchLeft>0)t.fx.light(o.x,o.y+1.6,o.z,8,.3),t.fx.spawn("spark",o.x+(Math.random()-.5)*.4,o.y+1.5,o.z+(Math.random()-.5)*.4,{size:.22,life:.4,color:X.FLAME,vy:1.2,drag:1});/* 建築實物由 survival-buildings.js 以 SDF 模型繪製，不再噴地面圓圈 */if(this.placing&&this.placePos){const c=this.placePos;t.fx.spawn("ring",c.x,t.world.surface(c.x,c.z)+.08,c.z,{size:this.placing==="chest"?.9:1.45,life:.35,color:this.placeValid()?X.LEAFY:X.RED,ground:!0,alpha:1}),t.fx.sparkle(c.x,t.world.surface(c.x,c.z)+.6,c.z,this.placeValid()?X.LEAFY:X.RED,3)}}if(s.torchLeft>0){s.torchLeft-=e;if(s.torchLeft<=0)s.torchLeft=0,this.say("火把熄滅了。");for(const c of t.monsters)if(!c.dead&&!c.gone){const d=Math.hypot(c.x-o.x,c.z-o.z);d<5.5&&d>.01&&(c.ai.pushX=(c.ai.pushX||0)+(c.x-o.x)/d*7*e*4,c.ai.pushZ=(c.ai.pushZ||0)+(c.z-o.z)/d*7*e*4)}}for(const n of t.monsters)!n.dead&&Math.hypot(n.x-o.x,n.z-o.z)>120&&(n.gone=!0);t.monsters=t.monsters.filter(n=>!n.gone);let n=this.alive();while(n.length>10){const r=n.filter(i=>!i.boss).sort((i,l)=>Math.hypot(l.x-o.x,l.z-o.z)-Math.hypot(i.x-o.x,i.z-o.z))[0]||n[n.length-1];r.gone=!0,t.monsters=t.monsters.filter(i=>!i.gone),n=this.alive()}if(this.lastHour===null)this.lastHour=t.hour;else if(t.hour<this.lastHour-12)s.days++,this.say(`你已存活 ${s.days} 天。`),t.save();this.lastHour=t.hour,s.nextHound=s.days%3===0?0:3-s.days%3;const r=t.hour>=18.5&&t.hour<20.5,i=t.hour>=20.5||t.hour<4;if(r&&s.days%3===0&&s.warnedDay!==s.days)s.warnedDay=s.days,this.warnMsg="你聽到了黑暗中的低吼聲……今晚將有野狼來襲！",this.warnUntil=t.time+9,this.say(this.warnMsg),t.save();if(i&&s.days%3===0&&s.attackDay!==s.days){s.attackDay=s.days;const l=Math.floor(2+s.days*.5),c=Math.ceil(l/2),d=this.spawnHounds(c);this.pendingHounds=l-d,this.waveT=25,this.warnMsg=`夜襲野狼來襲！第一波 ${d} 隻，合共 ${l} 隻，留意地面預警圈。`,this.warnUntil=t.time+7,this.say(this.warnMsg),t.save()}if(this.pendingHounds>0&&(this.waveT-=e,this.waveT<=0)){const l=this.spawnHounds(this.pendingHounds);this.pendingHounds-=l,this.waveT=l>0?0:3,l>0&&(this.warnMsg=`第二波夜襲野狼撲來了（${l} 隻）！`,this.warnUntil=t.time+7,this.say(this.warnMsg))}if(this.critterT-=e,t.hour>=6.5&&t.hour<18&&this.critterT<=0){this.critterT=6*(this.critterFactor||1);const l=n.filter(c=>c.svKind==="critter"||c.defId==="critter").length;if(l<3)for(let c=0;c<12;c++){const d=Math.random()*Math.PI*2,p=22+Math.random()*16,f=o.x+Math.cos(d)*p,u=o.z+Math.sin(d)*p;if(t.spawner.clear(f,u)){this.spawnSv("critter",f,u,1);break}}}const l={x:0,z:0};for(const c of n){const d=Math.hypot(c.x-o.x,c.z-o.z);if(c.svKind==="critter"||c.defId==="critter"){if(d<15&&d>.01){c.ai.state="idle",c.ai.provoked=!1,c.ai.target=null;const p=(c.x-o.x)/d,f=(c.z-o.z)/d;t.world.moveCircle(c.x,c.z,p*4.4*e,f*4.4*e,c.radius,l),c.x=l.x,c.z=l.z,c.yaw=ot(p,f),c.walk=(c.walk||0)+4.4*e*2.4}}else if(c.svKind==="hound"||c.defId==="hound")c.ai.hx=c.x,c.ai.hz=c.z,c.ai.provoked=!0,(c.ai.state==="idle"||c.ai.state==="home")&&!o.dead&&(c.ai.state="chase",c.ai.provoked=!0,c.ai.target=o)}}
recipes(){return[{id:"campfire",name:"營火",tier:0,cost:{wood:3,stone:2},desc:"放置後照明、烤食與回復"},{id:"torch",name:"火把",tier:0,cost:{wood:2,berry:1},desc:"隨身照明 120 秒，驅趕近身敵人"},{id:"roasted",name:"烤漿果",tier:0,cost:{berry:1},desc:"營火旁烤製，食用 +35 飽食、+5 心神",fire:!0},{id:"cooked",name:"烤肉",tier:0,cost:{meat:1},desc:"營火旁烤製，食用 +50 飽食與少量生命",fire:!0},{id:"workbench",name:"荒野製圖台",tier:0,cost:{wood:4,stone:4},desc:"放置後 15 單位內解鎖 T1 配方"},{id:"chest",name:"木箱",tier:1,cost:{wood:4},desc:"放置後有 8 格儲存",lock:1},{id:"armor",name:"木片護甲",tier:1,cost:{wood:6},desc:"裝備後減傷 40%，有耐久",lock:1},{id:"pot",name:"陶土燉鍋",tier:1,cost:{stone:6,wood:2},desc:"放置後 3 格烹煮野味肉丸",lock:1},{id:"tent",name:"簡易帳篷",tier:1,cost:{wood:4,berry:4},desc:"黃昏／夜晚休息至天亮，恢復心神",lock:1},{id:"wall",name:"木質圍牆",tier:1,cost:{wood:3},desc:"生命 150，阻擋玩家與敵人",lock:1},{id:"goldTool",name:"金工具",tier:1,cost:{goldOre:3,wood:2},desc:"採集金礦脈產量加倍",lock:1},{id:"alchemy",name:"精煉工坊",tier:1,cost:{wood:6,goldOre:2,gear:1},desc:"放置後 15 單位內解鎖 T2 配方",lock:1},{id:"healPotion",name:"強效治療藥",tier:2,cost:{berry:3,fruit:1},desc:"食用恢復 50 生命",lock:2},{id:"warmCoat",name:"保暖衣",tier:2,cost:{wood:4,reed:3},desc:"冬季體溫下降減半",lock:2},{id:"coolCharm",name:"降溫護符",tier:2,cost:{stone:2,mushroom:2},desc:"夏季過熱上升減半",lock:2}]}
costText(e){const t=this.state,o={wood:"木頭",stone:"石頭",berry:"漿果",meat:"生肉",fruit:"生命果實",goldOre:"金礦石",gear:"精密機芯",reed:"蘆葦",mushroom:"發光蘑菇"};return Object.entries(e.cost).map(([s,n])=>`${o[s]} ${t[s]??0}／${n}`).join("、")}
canCraft(e){const t=this.state;return Object.entries(e.cost).every(([o,s])=>(t[o]??0)>=s)}
craft(e){const t=this.game,o=this.state,s=this.recipes().find(n=>n.id===e);if(!s)return this.deny("沒有這個配方。");if(this.placing)return this.deny("正在放置建築，先確認或取消放置，未有扣除材料。");if(s.lock===1&&!this.nearWorkbench)return this.deny(`「${s.name}」尚未解鎖：需靠近荒野製圖台（15 單位內）解鎖。未有扣除材料。`);if(s.lock===2&&!this.nearAlchemy)return this.deny(`「${s.name}」尚未解鎖：需靠近精煉工坊（15 單位內）解鎖。未有扣除材料。`);if(s.fire){this.scan();if(!this.nearFire)return this.deny(`要在營火旁才可合成${s.name}，先建造或走近營火。未有扣除材料。`)}if(!this.canCraft(s)){const n={wood:"木頭",stone:"石頭",berry:"漿果",meat:"生肉",fruit:"生命果實",goldOre:"金礦石",gear:"精密機芯",reed:"蘆葦",mushroom:"發光蘑菇"},r=Object.entries(s.cost).filter(([i,l])=>(o[i]??0)<l).map(([i,l])=>`${n[i]}還差 ${l-(o[i]??0)}（現有 ${o[i]??0}／${l}）`).join("、");return this.deny(`材料不足，未有扣除任何材料：${r}。`)}for(const[n,r]of Object.entries(s.cost))o[n]-=r;if(["campfire","chest","workbench","pot","tent","wall","alchemy"].includes(e)){this.placing=e;const[n,r]=ss(t.player.yaw);this.placePos={x:t.player.x+n*4,z:t.player.z+r*4},this.say(`已扣除材料，正在放置${s.name}：點按或拖動地面自由選位置（距離 3～12 單位），撳「確認放置」建立，「取消」全額退回材料。`)}else if(e==="healPotion")o.healPotion=(o.healPotion??0)+1,this.say(`合成強效治療藥 ×1（現有 ${o.healPotion}），食用恢復 50 生命。`);else if(e==="goldTool")o.goldTool=(o.goldTool??0)+1,o.goldToolDurability=80,this.say(`合成金工具 ×1（耐久 80／80），採集金礦脈產量加倍。`);else if(e==="warmCoat")o.warmCoat=(o.warmCoat??0)+1,this.say(`合成保暖衣 ×1，冬季體溫下降減半。`);else if(e==="coolCharm")o.coolCharm=(o.coolCharm??0)+1,this.say(`合成降溫護符 ×1，夏季過熱上升減半。`);else if(e==="torch")o.torch=(o.torch??0)+1,this.say(`合成火把 ×1（現有 ${o.torch}），撳「使用火把」提供隨身照明與驅趕。`);else if(e==="armor")o.armor=(o.armor??0)+1,this.say(`合成木片護甲 ×1（備用 ${o.armor}），撳「裝備木片護甲」減傷 40%。`);else if(e==="roasted")o.roasted++,this.say(`烤好一粒烤漿果（現有 ${o.roasted}），食用回復 35 點飽食度。`);else if(e==="cooked")o.cooked=(o.cooked??0)+1,this.say(`烤好一塊熟肉（現有 ${o.cooked}），食用回復 50 點飽食度與少量生命。`);return t.save(),!0}
setPlace(e,t){const o=this.game.player,s=e-o.x,n=t-o.z,r=Math.hypot(s,n)||1,i=Math.max(3,Math.min(12,r));this.placePos={x:o.x+s/r*i,z:o.z+n/r*i}}
placeValid(){const e=this.game,t=this.state;if(!this.placing||!this.placePos)return!1;const{x:o,z:s}=this.placePos,n=Math.hypot(o-e.player.x,s-e.player.z);return n>=2.9&&n<=12.1&&e.world.walkable(o,s)&&e.world.waterDepth(o,s)<=.05&&(t.buildings??[]).every(r=>Math.hypot(r.x-o,r.z-s)>2)}
confirmPlace(){const e=this.game,t=this.state;if(!this.placing)return this.deny("目前沒有正在放置的建築。");if(!this.placeValid())return this.deny("這個位置不適合放置（太近水邊、其他建築或地面不可行走），換個位置再確認，未有損失材料。");const o=this.placing,{x:s,z:n}=this.placePos,l={campfire:"營火",chest:"木箱",workbench:"荒野製圖台",pot:"陶土燉鍋",tent:"簡易帳篷",wall:"木質圍牆",alchemy:"精煉工坊",dryingRack:"風乾架",charcoalKiln:"炭窯",spikeTrap:"竹刺陷阱",lighthouse:"燈塔",pantry:"陰涼儲藏窖",signpost:"路標"}[o],c={campfire:50,chest:80,workbench:100,pot:80,tent:80,wall:150,alchemy:120,dryingRack:80,charcoalKiln:100,spikeTrap:90,lighthouse:160,pantry:120,signpost:60}[o],d=o==="campfire"?{x:s,z:n,left:Jn,status:"working"}:o==="chest"?{x:s,z:n,items:{wood:0,stone:0,berry:0,roasted:0,meat:0,cooked:0,monsterMeat:0,fruit:0},freshness:{},status:"idle"}:o==="pot"?{slots:[null,null,null],cookLeft:0,ready:!1,status:"idle"}:{status:"idle",charges:o==="spikeTrap"?3:void 0,label:o==="signpost"?"基地":void 0};t.buildings??=[],t.bid??=1,t.buildings.push({id:"b"+(t.bid++),type:o,x:s,z:n,hp:c,state:d}),this.syncBuildings(),this.say(o==="campfire"?`營火已建立，可燃燒 ${Jn} 秒。`:o==="chest"?"木箱已建立，走近按 E 或點按開啟 8 格儲存。":o==="workbench"?"荒野製圖台已建立：15 單位內解鎖木質圍牆、簡易帳篷與強效治療藥。":o==="pot"?"陶土燉鍋已建立：走近按 E 放入 3 個食材烹煮。":o==="tent"?"簡易帳篷已建立：黃昏／夜晚可休息至天亮。":o==="alchemy"?"精煉工坊已建立：15 單位內解鎖 T2 高階配方。":o==="wall"?"木質圍牆已建立（生命 150），可阻擋敵人。":`${l}已建立，走近按 E 或點按互動。`);const r=e.world.surface(s,n);return e.fx.sparkle(s,r+.7,n,X.GOLD,14),e.fx.light(s,r+1,n,8,.5),this.placing=null,this.placePos=null,this.scan(),e.save(),!0}
cancelPlace(){if(!this.placing)return!1;const e=this.recipes().find(t=>t.id===this.placing),o=this.state;for(const[t,s]of Object.entries(e.cost))o[t]=(o[t]??0)+s;return this.say(`已取消放置${e.name}，材料已全數退回。`),this.placing=null,this.placePos=null,this.game.save(),!0}
useTorch(){const e=this.state;if((e.torchLeft??0)>0)return e.torchLeft=0,this.say("已熄滅火把。"),this.game.save(),!0;if((e.torch??0)<=0)return this.deny("沒有火把，先在合成面板用木頭 ×2、漿果 ×1 合成。未有扣除任何物資。");return e.torch--,e.torchLeft=120,this.say(`點燃火把，隨身照明 120 秒，並驅趕近身敵人（備用火把 ${e.torch}）。`),this.game.save(),!0}
toggleArmor(){const e=this.state;if(e.armorOn)return e.armorOn=!1,this.say(`已卸下木片護甲（耐久 ${Math.ceil(e.armorDur)}／100）。`),this.game.save(),!0;if((e.armorDur??0)<=0){if((e.armor??0)<=0)return this.deny("沒有木片護甲，先在合成面板用木頭 ×6 合成。未有扣除任何物資。");e.armor--,e.armorDur=100}return e.armorOn=!0,this.say(`已裝備木片護甲，減傷 40%（耐久 ${Math.ceil(e.armorDur)}／100，備用 ${e.armor}）。`),this.game.save(),!0}
chestMove(e,t){const o=this.state,s=(o.chests??[])[this.openChest],n={wood:"木頭",stone:"石頭",berry:"漿果",roasted:"烤漿果",meat:"生肉",cooked:"熟肉",monsterMeat:"異變獸肉",fruit:"生命果實"}[e];if(!s)return this.deny("木箱不在附近，先走近木箱再開啟。");if(t>0){if((o[e]??0)<=0)return this.deny(`背包沒有${n}可存入，未有扣除任何物資。`);o[e]--,s.items[e]=(s.items[e]??0)+1,this.say(`已存入${n} ×1（箱內 ${s.items[e]}，背包 ${o[e]}）。`)}else{if((s.items[e]??0)<=0)return this.deny(`木箱內沒有${n}可取出。`);s.items[e]--,o[e]=(o[e]??0)+1,this.say(`已取出${n} ×1（箱內 ${s.items[e]}，背包 ${o[e]}）。`)}return this.game.save(),!0}
syncBuildings(){const e=this.state;e.buildings??=[],e.bid??=1;for(const t of e.campfires??[])e.buildings.some(o=>o.type==="campfire"&&o.state===t)||e.buildings.push({id:"b"+(e.bid++),type:"campfire",x:t.x,z:t.z,hp:50,state:t});for(const t of e.chests??[])e.buildings.some(o=>o.type==="chest"&&o.state===t)||e.buildings.push({id:"b"+(e.bid++),type:"chest",x:t.x,z:t.z,hp:80,state:t});e.buildings=e.buildings.filter(t=>t.type!=="campfire"||(e.campfires??[]).includes(t.state)||t.state.left>0);e.campfires=e.buildings.filter(t=>t.type==="campfire").map(t=>t.state),e.chests=e.buildings.filter(t=>t.type==="chest").map(t=>t.state)}
bName(e){return{campfire:"營火",chest:"木箱",workbench:"荒野製圖台",pot:"陶土燉鍋",tent:"簡易帳篷",wall:"木質圍牆",alchemy:"精煉工坊",dryingRack:"風乾架",charcoalKiln:"炭窯",spikeTrap:"竹刺陷阱",lighthouse:"燈塔",pantry:"陰涼儲藏窖",signpost:"路標"}[e]||e}
interactBuilding(){const e=this.nearBuilding;if(!e)return this.deny("附近沒有可互動的建築，走近 4 單位內再試。");const t=this.game;if(e.type==="chest"){const o=(this.state.chests??[]).indexOf(e.state);this.openChest=this.openChest===o?null:o,this.msg=this.openChest===null?"已關閉木箱。":"木箱已開啟：8 格儲存，可與隨身背包互轉。"}else if(e.type==="pot")this.openPot=this.openPot===e.id?null:e.id,this.msg=this.openPot?"陶土燉鍋：放入 3 個食材，依肉、異變獸、水果、蔬菜、填充標籤與優先級決定料理。":"已關閉陶土燉鍋。";else if(e.type==="tent")return this.rest();else if(e.type==="workbench")this.say("荒野製圖台運作中：15 單位內已解鎖 T1 配方（木箱、木片護甲、陶土燉鍋、帳篷、圍牆、金工具、精煉工坊）。");else if(e.type==="alchemy")this.say("精煉工坊運作中：15 單位內已解鎖 T2 配方（強效治療藥、保暖衣、降溫護符）。");else if(e.type==="wall")this.say(`木質圍牆生命 ${Math.ceil(e.hp)}／150。`);else if(e.type==="campfire")this.scan(),this.say(this.nearFire?`營火還可燃燒 ${Math.ceil(this.nearFire.left)} 秒，可添柴、烤漿果與烤肉。`:"營火已熄滅。");return t.save(),!0}
potAdd(e){const t=this.state,o=(t.buildings??[]).find(s=>s.id===this.openPot);if(!o)return this.deny("陶土燉鍋不在附近，先走近按 E 開啟。");if(o.state.cookLeft>0)return this.deny("正在烹煮中，完成後才可再放食材，未有扣除任何物資。");if(o.state.ready)return this.deny("野味肉丸已煮好，先取出再烹煮下一鍋。");const s=o.state.slots.indexOf(null);if(s<0)return this.deny("陶土燉鍋 3 格已滿，開始烹煮或取回食材。未有扣除任何物資。");if((t[e]??0)<=0)return this.deny("背包沒有這種食材，未有扣除任何物資。");return t[e]--,o.state.slots[s]=e,this.say(`已放入食材（${o.state.slots.filter(Boolean).length}／3 格）。`),this.game.save(),!0}
potRemove(e){const t=this.state,o=(t.buildings??[]).find(s=>s.id===this.openPot);if(!o||o.state.cookLeft>0)return this.deny("烹煮中不可取回食材。");const s=o.state.slots[e];if(!s)return this.deny("這一格是空的。");return o.state.slots[e]=null,t[s]=(t[s]??0)+1,this.say("已取回食材到背包。"),this.game.save(),!0}
potStart(){const e=(this.state.buildings??[]).find(t=>t.id===this.openPot);if(!e)return this.deny("陶土燉鍋不在附近，先走近按 E 開啟。");if(e.state.ready)return this.deny("野味肉丸已煮好，先取出。");if(e.state.cookLeft>0)return this.deny(`正在烹煮，還剩 ${Math.ceil(e.state.cookLeft)} 秒。`);const t=e.state.slots.filter(Boolean).length;if(t<3)return this.deny(`食材未滿：還差 ${3-t} 個（現有 ${t}／3 格），未有扣除任何物資。`);return e.state.cookLeft=8,this.say("開始烹煮，8 秒後產出野味肉丸。"),this.game.save(),!0}
potTake(){const e=this.state,t=(e.buildings??[]).find(o=>o.id===this.openPot);if(!t||!t.state.ready)return this.deny("野味肉丸尚未煮好。");return t.state.ready=!1,t.state.slots=[null,null,null],e.meatball=(e.meatball??0)+1,this.say(`取出野味肉丸 ×1（現有 ${e.meatball}），食用 +75 飽食、+25 生命。`),this.game.save(),!0}
rest(){const e=this.game,t=this.state,o=e.hour;if(!(o>=18.5||o<5.5))return this.deny("簡易帳篷只可在黃昏或夜晚休息，天亮後不能入睡。未有扣除任何物資。");if(t.hunger<20)return this.deny(`太餓了，無法入睡（飽食度 ${Math.floor(t.hunger)}／20），先食東西。未有扣除任何物資。`);if(this.resting>0)return this.deny("正在休息……");return this.resting=1.4,this.say("你鑽進帳篷休息……"),!0}
}const Wh=.14,Kh=.06,ql=.3;class Vh{canvas;bus=new ed;input;rng;seed;settings;touch;reducedMotion=!1;world;overworld;renderer;camera;env;entities=new id;monsters=[];player;hour=Mt.START_HOUR;biome;look={hurt:0,fade:0,fadeGoal:1};stop=0;low=!1;paused=!0;started=!1;menuPause=!1;time=0;saveTimer=8;warmed=!1;lastFrame=0;fps=60;persist;stash;persistAccount;fx;combat;skills;status;loot;bounties;controls;spawner;view;tutorial;hazards;discover;stakes;zones;vendors;playerSystem;faces;survival;systems;constructor(e,t){this.canvas=e,this.settings=t.settings,this.touch=t.touch,this.persist=t.persist,this.stash=t.stash,this.persistAccount=t.persistAccount,this.seed=t.seed,this.rng=new lo(Date.now()^t.seed),this.input=new od(e,t.settings.keys,t.settings.pad),this.overworld=new ci(t.seed),this.world=this.overworld,this.renderer=new Z0(e,this.world,{lite:t.touch||(window.__svBootCaps&&window.__svBootCaps.low)||t.settings.quality==="low"}),t.settings.quality==="high"&&this.renderer.shaderVariant==="full"&&(this.renderer.quality="high"),this.camera=new J0,this.env=ld(),this.biome=this.world.biome(0,0),this.fx=new fd(this),this.combat=new Bn(this),this.status=new ph(this),this.loot=new Th(this),this.skills=new fh(this),this.bounties=new Ah(this),this.controls=new Bd(this),this.spawner=new bh(this),this.view=new xd(this),this.tutorial=new Ph(this),this.hazards=new Eh(this),this.discover=new qh(this),this.stakes=new Lh(this),this.zones=new Ih(this),this.vendors=new Uh(this),this.playerSystem=new Qd(this),this.faces=new Nh(this),this.survival=new Gh(this),this.systems=[this.controls,this.playerSystem,new hh(this),this.hazards,this.skills,this.status,this.loot,this.spawner,this.discover,this.zones,this.bounties,this.stakes,this.tutorial,this.faces,this.survival,this.fx],this.loadCharacter(t.char),this.applySettings(t.settings),this.resize(),addEventListener("resize",()=>this.resize()),addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}loadCharacter(e){this.player&&this.save(),this.entities.clear(()=>!1),this.monsters=[],this.world!==this.overworld&&this.useWorld(this.overworld),e.zone.kind==="dungeon"&&(e.pos={x:e.zone.x+1.5,z:e.zone.z+4.2},e.zone={kind:"overworld"}),this.player=this.entities.add(Zd(this,e)),this.hour=e.hour;for(const t of this.systems)t.reset?.();this.playerSystem.recompile(!0),this.biome=this.world.biome(this.player.x,this.player.z),this.camera.target=[this.player.x,this.player.y+1,this.player.z],this.fillWorld(),this.bus.emit("character:loaded",this.player)}useWorld(e){this.world=e,this.renderer.setWorld(e)}fillWorld(){const e=this.player,c=window.__svBootCaps,t=performance.now()+(c?c.fillMs:16);while(this.renderer.worldTex.update(e.x,e.z,c?c.chunkBatch:4)>0&&performance.now()<t);}applySettings(e){window.__svBootCaps&&window.__svBootCaps.fpsCap&&(e.fpsCap=e.fpsCap?Math.min(e.fpsCap,window.__svBootCaps.fpsCap):window.__svBootCaps.fpsCap),this.settings=e,this.input.keyBindings=e.keys,this.input.padBindings=e.pad,this.reducedMotion=wi(e),e.quality!=="auto"&&(this.renderer.quality=this.renderer.shaderVariant==="full"?e.quality:"low"),this.renderer.steady=e.steadyLines,this.view.smooth=e.smoothFigures}resize(){const e=this.canvas.getBoundingClientRect();this.renderer.resize(Math.max(1,Math.round(e.width)),Math.max(1,Math.round(e.height)),Math.min(devicePixelRatio||1,window.__svBootCaps?window.__svBootCaps.dprCap*(window.__svBootCaps.renderScale||1):2))}start(){let e=performance.now();const t=o=>{requestAnimationFrame(t);const s=this.settings.fpsCap||(this.renderer.softwareCanvas?15:this.renderer.software?5:0);if(s&&o-this.lastFrame<1e3/s-1.5)return;this.lastFrame=o;const n=o-e;e=o,this.fps+=(1e3/Math.max(1,n)-this.fps)*.05,this.frame(Math.min(n/1e3,.05),n),window.__svFirstFrameAt||(window.__svFirstFrameAt=Math.round(performance.now())),window.__svFrameCount=(window.__svFrameCount||0)+1};requestAnimationFrame(t)}hold(e){this.reducedMotion||!this.settings.hitStop||(this.stop=Math.max(this.stop,Math.min(e,Wh)))}shake(e){this.reducedMotion||(this.camera.shake=Math.min(1,this.camera.shake+e*this.settings.screenShake))}rumble(e,t){this.settings.vibration&&this.input.lastDevice==="pad"&&this.input.rumble(e,t)}get frozen(){return (this.menuPause||document.body.classList.contains("sv-drawer-open")||document.body.classList.contains("sv-board-open")||document.body.classList.contains("sv-modal-open")||document.body.classList.contains("sv-trade-open"))&&this.started}frame(e,t){const o=this.player,s=this.world;this.input.poll();let n=e*this.settings.gameSpeed;if(this.stop>0&&(this.stop-=e,n*=Kh),this.frozen)this.controls.menuKeys();else{this.time+=n,!this.paused&&s===this.overworld&&(this.hour=(this.hour+n*24/Mt.DAY_SECONDS)%24);for(const l of this.systems)l.update(n);o.char.played+=n}this.entities.sweep(),this.bus.emit("frame",e),this.biome=s.biome(o.x,o.z),cd(this.env,this.hour,this.biome.rock),this.zones.dressEnv(this.env),s===this.overworld&&(this.env.cloud=.36+.24*Math.sin(this.time/83+o.x*.002)*Math.cos(this.time/131+o.z*.0017));const r=!o.dead&&o.hp<o.maxHp*(this.low?ql+.08:ql);r!==this.low&&(this.low=r,r&&!this.paused&&this.bus.emit("lowhealth"));const i=r?.56+(this.reducedMotion?0:.14*Math.sin(this.time*3.2)):0;this.look.hurt=Math.max(i,this.look.hurt-e*2.2),this.look.fade=Wt(this.look.fade,this.look.fadeGoal,3,e),this.renderer.worldTex.update(o.x,o.z,this.frozen||this.renderer.software?1:window.__svBootCaps?window.__svBootCaps.chunkBatch:2),s.prune(o.x,o.z),this.camera.still=this.reducedMotion,this.camera.update(e,[o.x,o.y+1,o.z],this.renderer.size.cssW/this.renderer.size.cssH,(l,c)=>s.surface(l,c)),this.warmed||(this.warmed=this.renderer.software?!0:this.renderer.warm()),this.settings.quality==="auto"&&this.renderer.adapt(t),this.renderer.render(this.view.build(this.time)),this.input.endFrame(),this.saveTimer-=e,this.saveTimer<=0&&(this.saveTimer=8,this.save())}save(){const e=this.player;if(!e||!this.started)return;const t=e.char;this.world===this.overworld&&(t.pos={x:e.x,z:e.z}),t.hour=this.hour,t.hp=e.hp,t.resource=e.resource,t.view=[this.camera.goal.pitch,this.camera.goal.distance],this.persist(t)}begin(){this.started=!0,this.paused=!1,this.bus.emit("begin")}}const er={charm_might:"might",charm_grace:"grace",charm_vigor:"vigor",charm_mind:"mind"},Yh=new Set(["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"]);function Xh(a){const e=a.sheet??{},t=Fa("warden","旅人",(a.seed??1)^47),o=new lo((a.seed??1)^81);t.level=Math.max(1,Math.min(Jt,e.level??1)),t.xp=Math.max(0,e.xp??0),t.gold=Math.max(0,e.glint??0);const s=t.journey;Object.assign(s,{found:e.found??{},known:e.known??{},lands:e.lands??{},tips:e.tips??{},ways:e.ways?.length?e.ways:s.ways,waystone:e.waystone??s.waystone,boon:e.boon&&["kindled","fleet","hale"].includes(e.boon.id)?e.boon:null,satchel:e.satchel??null,guide:e.guide,bountiesDone:e.bountiesDone??0,bounty:e.bounty&&e.bounty.need?{kind:"cull",have:0,xp:0,glint:0,need:1,...e.bounty}:null});for(const i of e.bag??[])Yh.has(i.id)?t.materials[i.id]=(t.materials[i.id]??0)+i.n:(i.id==="tonic"||i.id==="draught")&&(t.potions=Math.min(6,t.potions+i.n));const r=[...e.charms??[],...(e.bag??[]).filter(i=>er[i.id]).flatMap(i=>Array(i.n).fill(i.id))].filter(i=>er[i]).map(i=>({uid:o.uid("i"),base:"ring",rarity:"magic",ilvl:Math.max(1,t.level-2),classId:"warden",affixes:[{id:er[i],roll:1}]}));r[0]&&(t.equipment.ring1=r[0]),r[1]&&(t.equipment.ring2=r[1]);for(const i of r.slice(2)){const l=t.bag.findIndex(c=>!c);l>=0&&(t.bag[l]=i)}return t.pos={x:Number.isFinite(a.x)?a.x:3.5,z:Number.isFinite(a.z)?a.z:6.5},t.hour=a.hour??9.5,t.view=a.view??null,t.hp=a.hp??1e9,t}function Rl(a){if(!a||typeof a!="object")return null;const e=a,t=e.classId&&Ie[e.classId]?e.classId:"warden",o=Fa(t,e.name??"旅人",1),s={...o,...e,classId:t,version:2};s.journey={...nl(),...e.journey??{}},s.tally={...o.tally,...e.tally??{}},s.materials={...e.materials??{}};const n={...ol(),...e.survival??{}},r=(l,c,d)=>Math.max(c,Math.min(d,Number.isFinite(l)?l:c));n.hunger=r(n.hunger,0,100),n.wood=Math.floor(r(n.wood,0,9999)),n.stone=Math.floor(r(n.stone,0,9999)),n.berry=Math.floor(r(n.berry,0,9999)),n.roasted=Math.floor(r(n.roasted,0,9999)),n.meat=Math.floor(r(n.meat,0,9999)),n.cooked=Math.floor(r(n.cooked,0,9999)),n.monsterMeat=Math.floor(r(n.monsterMeat,0,9999)),n.fruit=Math.floor(r(n.fruit,0,9999)),n.days=Math.max(1,Math.floor(r(n.days,1,99999))),n.nextHound=Math.floor(r(n.nextHound,0,3)),n.warnedDay=Math.floor(r(n.warnedDay,0,99999)),n.attackDay=Math.floor(r(n.attackDay,0,99999)),n.torch=Math.floor(r(n.torch,0,9999)),n.torchLeft=r(n.torchLeft,0,600),n.armor=Math.floor(r(n.armor,0,9999)),n.armorDur=r(n.armorDur,0,100),n.armorOn=!!n.armorOn&&n.armorDur>0,n.chests=(Array.isArray(n.chests)?n.chests:[]).filter(l=>l&&Number.isFinite(l.x)&&Number.isFinite(l.z)).slice(-20).map(l=>({x:l.x,z:l.z,items:Object.fromEntries(["wood","stone","berry","roasted","meat","cooked","monsterMeat","fruit"].map(k=>[k,Math.floor(r(l.items?.[k],0,9999))])),freshness:l.freshness&&typeof l.freshness==="object"?l.freshness:{},status:l.status??"idle"})),n.campfires=(Array.isArray(n.campfires)?n.campfires:[]).filter(l=>l&&Number.isFinite(l.x)&&Number.isFinite(l.z)&&l.left>0).slice(-12).map(l=>({x:l.x,z:l.z,left:r(l.left,0,600)})),n.healPotion=Math.floor(r(n.healPotion,0,9999)),n.meatball=Math.floor(r(n.meatball,0,9999)),n.bid=Math.max(1,Math.floor(r(n.bid,1,999999))),n.buildings=(Array.isArray(n.buildings)?n.buildings:[]).filter(l=>l&&typeof l.type==="string"&&Number.isFinite(l.x)&&Number.isFinite(l.z)).slice(-60).map(l=>({id:l.id??("b"+(n.bid++)),type:l.type,x:l.x,z:l.z,hp:r(l.hp,0,9999)||100,yaw:Number.isFinite(l.yaw)?l.yaw:undefined,state:l.state&&typeof l.state==="object"?l.state:{}}));for(const l of n.campfires)n.buildings.some(b=>b.type==="campfire"&&Math.abs(b.x-l.x)<.01&&Math.abs(b.z-l.z)<.01)||n.buildings.push({id:"b"+(n.bid++),type:"campfire",x:l.x,z:l.z,hp:50,state:{x:l.x,z:l.z,left:l.left}});for(const l of n.chests)n.buildings.some(b=>b.type==="chest"&&Math.abs(b.x-l.x)<.01&&Math.abs(b.z-l.z)<.01)||n.buildings.push({id:"b"+(n.bid++),type:"chest",x:l.x,z:l.z,hp:80,state:{x:l.x,z:l.z,items:l.items}});n.campfires=n.buildings.filter(b=>b.type==="campfire").map(b=>b.state),n.chests=n.buildings.filter(b=>b.type==="chest").map(b=>b.state),n.harvested={};for(const[l,c]of Object.entries(e.survival?.harvested??{}))Number.isFinite(c)&&(n.harvested[l]=c);s.survival=n,s.quests={...e.quests??{}},s.bag=Array.from({length:xo},(l,c)=>e.bag?.[c]??null),s.bar=Array.from({length:ma},(l,c)=>e.bar?.[c]??null),s.equipment={};for(const l of Ri)e.equipment?.[l]&&(s.equipment[l]=e.equipment[l]);const i=pa(Ie[t]);s.tree={};for(const[l,c]of Object.entries(e.tree??o.tree))i.nodes.has(l)&&c>0&&(s.tree[l]=Math.min(c,i.nodes.get(l).max));return Object.keys(s.tree).length||(s.tree=o.tree),s.bar=s.bar.map(l=>l&&s.tree[l]?l:null),s.bar.some(Boolean)||(s.bar=o.bar),(!s.pos||!Number.isFinite(s.pos.x)||!Number.isFinite(s.pos.z))&&(s.pos=o.pos),(!s.zone||s.zone.kind!=="overworld"&&s.zone.kind!=="dungeon")&&(s.zone={kind:"overworld"}),s.level=Math.max(1,Math.min(Jt,Math.round(s.level||1))),s.gold=Math.max(0,Math.round(s.gold||0)),s}const tr="brushwild.v2.account",Na=a=>`brushwild.v2.hero.${a}`,Zh=Mt.SAVE_KEY,ar=3,Qh=()=>Array.from({length:ar},()=>new Array(al).fill(null));class Jh{kv;failed=!1;constructor(e=eu()){this.kv=e}read(e){try{const t=this.kv?.getItem(e);return t?JSON.parse(t):null}catch{return null}}write(e,t){try{return this.kv?.setItem(e,JSON.stringify(t)),!0}catch{return this.failed=!0,!1}}loadAccount(){const e=this.read(tr);if(e&&e.version===2)return{version:2,seed:e.seed??Mt.SEED,created:e.created??Date.now(),heroes:(e.heroes??[]).filter(s=>this.read(Na(s))),stash:Array.from({length:ar},(s,n)=>Array.from({length:al},(r,i)=>e.stash?.[n]?.[i]??null))};const t={version:2,seed:Mt.SEED,created:Date.now(),heroes:[],stash:Qh()},o=this.read(Zh);if(o&&o.sheet){t.seed=o.seed??Mt.SEED;const s=Xh(o);this.saveCharacter(s,t)}return this.saveAccount(t),t}saveAccount(e){this.write(tr,e)}loadCharacter(e){return Rl(this.read(Na(e)))}saveCharacter(e,t){this.write(Na(e.id),e),t&&t.heroes[0]!==e.id&&(t.heroes=[e.id,...t.heroes.filter(o=>o!==e.id)],this.saveAccount(t))}deleteCharacter(e,t){try{this.kv?.removeItem(Na(e))}catch{}t.heroes=t.heroes.filter(o=>o!==e),this.saveAccount(t)}summaries(e){return e.heroes.map(t=>this.loadCharacter(t)).filter(t=>!!t).map(t=>({id:t.id,name:t.name,classId:t.classId,level:t.level,played:t.played,difficulty:t.difficulty}))}exportAll(e){const t=e.heroes.map(o=>this.read(Na(o))).filter(Boolean);return JSON.stringify({brushwild:2,exported:new Date().toISOString(),account:e,heroes:t},null,1)}importAll(e){let t;try{t=JSON.parse(e)}catch{return!1}if(t.brushwild!==2||!t.account||!Array.isArray(t.heroes))return!1;const o=t.heroes.map(Rl).filter(s=>!!s);for(const s of o)this.write(Na(s.id),s);return this.write(tr,{...t.account,heroes:o.map(s=>s.id)}),!0}}function eu(){try{return globalThis.localStorage??null}catch{return null}}var Ha,ye,or,Ll,Ms=0,$l=[],we=K,Fl=we.__b,Il=we.__r,Dl=we.diffed,Ul=we.__c,Nl=we.unmount,Hl=we.__;function _s(a,e){we.__h&&we.__h(ye,a,Ms||e),Ms=0;var t=ye.__H||(ye.__H={__:[],__h:[]});return a>=t.__.length&&t.__.push({}),t.__[a]}function De(a){return Ms=1,tu(jl,a)}function tu(a,e,t){var o=_s(Ha++,2);if(o.t=a,!o.__c&&(o.__=[t?t(e):jl(void 0,e),function(i){var l=o.__N?o.__N[0]:o.__[0],c=o.t(l,i);l!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=ye,!ye.__f)){var s=function(i,l,c){if(!o.__c.__H)return!0;var d=!1,p=o.__c.props!==i;if(o.__c.__H.__.some(function(u){if(u.__N){d=!0;var m=u.__[0];u.__=u.__N,u.__N=void 0,m!==u.__[0]&&(p=!0)}}),n){var f=n.call(this,i,l,c);return d?f||p:f}return!d||p};ye.__f=!0;var n=ye.shouldComponentUpdate,r=ye.componentWillUpdate;ye.componentWillUpdate=function(i,l,c){if(this.__e){var d=n;n=void 0,s(i,l,c),n=d}r&&r.call(this,i,l,c)},ye.shouldComponentUpdate=s}return o.__N||o.__}function Xe(a,e){var t=_s(Ha++,3);!we.__s&&rr(t.__H,e)&&(t.__=a,t.u=e,ye.__H.__h.push(t))}function Bl(a,e){var t=_s(Ha++,4);!we.__s&&rr(t.__H,e)&&(t.__=a,t.u=e,ye.__h.push(t))}function St(a){return Ms=5,sr(function(){return{current:a}},[])}function sr(a,e){var t=_s(Ha++,7);return rr(t.__H,e)&&(t.__=a(),t.__H=e,t.__h=a),t.__}function au(){for(var a;a=$l.shift();){var e=a.__H;if(a.__P&&e)try{e.__h.some(zs),e.__h.some(nr),e.__h=[]}catch(t){e.__h=[],we.__e(t,a.__v)}}}we.__b=function(a){ye=null,Fl&&Fl(a)},we.__=function(a,e){a&&e.__k&&e.__k.__m&&(a.__m=e.__k.__m),Hl&&Hl(a,e)},we.__r=function(a){Il&&Il(a),Ha=0;var e=(ye=a.__c).__H;e&&(or===ye?(e.__h=[],ye.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(zs),e.__h.some(nr),e.__h=[],Ha=0)),or=ye},we.diffed=function(a){Dl&&Dl(a);var e=a.__c;e&&e.__H&&(e.__H.__h.length&&($l.push(e)!==1&&Ll===we.requestAnimationFrame||((Ll=we.requestAnimationFrame)||ou)(au)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),or=ye=null},we.__c=function(a,e){e.some(function(t){try{t.__h.some(zs),t.__h=t.__h.filter(function(o){return!o.__||nr(o)})}catch(o){e.some(function(s){s.__h&&(s.__h=[])}),e=[],we.__e(o,t.__v)}}),Ul&&Ul(a,e)},we.unmount=function(a){Nl&&Nl(a);var e,t=a.__c;t&&t.__H&&(t.__H.__.some(function(o){try{zs(o)}catch(s){e=s}}),t.__H=void 0,e&&we.__e(e,t.__v))};var Ol=typeof requestAnimationFrame=="function";function ou(a){var e,t=function(){clearTimeout(o),Ol&&cancelAnimationFrame(e),setTimeout(a)},o=setTimeout(t,35);Ol&&(e=requestAnimationFrame(t))}function zs(a){var e=ye,t=a.__c;typeof t=="function"&&(a.__c=void 0,t()),ye=e}function nr(a){var e=ye;a.__c=a.__(),ye=e}function rr(a,e){return!a||a.length!==e.length||e.some(function(t,o){return t!==a[o]})}function jl(a,e){return typeof e=="function"?e(a):e}var su=Symbol.for("preact-signals");function Ss(){if(Ht>1)Ht--;else{var a,e=!1;for((function(){var s=As;for(As=void 0;s!==void 0;){var n=s.S;if(n.v===s.v)for(var r=n.t;r!==void 0;r=r.x)r.i===s.i&&(r.i=n.i);s=s.o}})();Eo!==void 0;){var t=Eo;for(Eo=void 0,Ts++;t!==void 0;){var o=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&Wl(t))try{t.c()}catch(s){e||(a=s,e=!0)}t=o}}if(Ts=0,Ht--,e)throw a}}function nu(a){if(Ht>0)return a();ir=++ru,Ht++;try{return a()}finally{Ss()}}var Po,pe=void 0;function Cs(a){var e=pe,t=Po;pe=void 0,Po=void 0;try{return a()}finally{pe=e,Po=t}}var Eo=void 0,Ht=0,Ts=0,ru=0,ir=0,As=void 0,Ps=0;function Gl(a){if(pe!==void 0){var e=a.n;if(e===void 0||e.t!==pe)return e={i:0,S:a,p:pe.s,n:void 0,t:pe,e:void 0,x:void 0,r:e},pe.s!==void 0&&(pe.s.n=e),pe.s=e,a.n=e,32&pe.f&&a.S(e),e;if(e.i===-1)return e.i=0,e.n!==void 0&&(e.n.p=e.p,e.p!==void 0&&(e.p.n=e.n),e.p=pe.s,e.n=void 0,pe.s.n=e,pe.s=e),e}}function Ee(a,e){this.v=a,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e?.watched,this.Z=e?.unwatched,this.name=e?.name}Ee.prototype.brand=su,Ee.prototype.h=function(){return!0},Ee.prototype.S=function(a){var e=this,t=this.t;t!==a&&a.e===void 0&&(a.x=t,this.t=a,t!==void 0?t.e=a:Cs(function(){var o;(o=e.W)==null||o.call(e)}))},Ee.prototype.U=function(a){var e=this;if(this.t!==void 0){var t=a.e,o=a.x;t!==void 0&&(t.x=o,a.e=void 0),o!==void 0&&(o.e=t,a.x=void 0),a===this.t&&(this.t=o,o===void 0&&Cs(function(){var s;(s=e.Z)==null||s.call(e)}))}},Ee.prototype.subscribe=function(a){var e=this;return qo(function(){var t=e.value;Cs(function(){return a(t)})},{name:"sub"})},Ee.prototype.valueOf=function(){return this.value},Ee.prototype.toString=function(){return this.value+""},Ee.prototype.toJSON=function(){return this.value},Ee.prototype.peek=function(){var a=this;return Cs(function(){return a.value})},Object.defineProperty(Ee.prototype,"value",{get:function(){var a=Gl(this);return a!==void 0&&(a.i=this.i),this.v},set:function(a){if(a!==this.v){if(Ts>100)throw new Error("偵測到循環");(function(t){Ht!==0&&Ts===0&&t.l!==ir&&(t.l=ir,As={S:t,v:t.v,i:t.i,o:As})})(this),this.v=a,this.i++,Ps++,Ht++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{Ss()}}}});function Ue(a,e){return new Ee(a,e)}function Wl(a){for(var e=a.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Kl(a){for(var e=a.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0&&(e.r=t),e.S.n=e,e.i=-1,e.n===void 0){a.s=e;break}}}function Vl(a){for(var e=a.s,t=void 0;e!==void 0;){var o=e.p;e.i===-1?(e.S.U(e),o!==void 0&&(o.n=e.n),e.n!==void 0&&(e.n.p=o)):t=e,e.S.n=e.r,e.r!==void 0&&(e.r=void 0),e=o}a.s=t}function xa(a,e){Ee.call(this,void 0,e),this.x=a,this.s=void 0,this.g=Ps-1,this.f=4}xa.prototype=new Ee,xa.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Ps))return!0;if(this.g=Ps,this.f|=1,this.i>0&&!Wl(this))return this.f&=-2,!0;var a=pe;try{Kl(this),pe=this;var e=this.x();(16&this.f||this.v!==e||this.i===0)&&(this.v=e,this.f&=-17,this.i++)}catch(t){this.v=t,this.f|=16,this.i++}return pe=a,Vl(this),this.f&=-2,!0},xa.prototype.S=function(a){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}Ee.prototype.S.call(this,a)},xa.prototype.U=function(a){if(this.t!==void 0&&(Ee.prototype.U.call(this,a),this.t===void 0)){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}},xa.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var a=this.t;a!==void 0;a=a.x)a.t.N()}},Object.defineProperty(xa.prototype,"value",{get:function(){if(1&this.f)throw new Error("偵測到循環");var a=Gl(this);if(this.h(),a!==void 0&&(a.i=this.i),16&this.f)throw this.v;return this.v}});function Yl(a,e){return new xa(a,e)}function Xl(a){var e=a.j;if(a.j=void 0,typeof e=="function"){Ht++;var t=pe;pe=void 0;try{e()}catch(o){throw a.f&=-2,a.f|=8,lr(a),o}finally{pe=t,Ss()}}}function lr(a){for(var e=a.s;e!==void 0;e=e.n)e.S.U(e);a.x=void 0,a.s=void 0,Xl(a)}function iu(a){if(pe!==this)throw new Error("效果順序錯誤");Vl(this),pe=a,this.f&=-2;try{8&this.f&&lr(this)}finally{Ss()}}function Ba(a,e){this.x=a,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e?.name,Po&&Po.push(this)}Ba.prototype.c=function(){var a=this.S();try{if(8&this.f||this.x===void 0)return;var e=this.x();typeof e=="function"&&(this.j=e)}finally{a()}},Ba.prototype.S=function(){if(1&this.f)throw new Error("偵測到循環");this.f|=1,this.f&=-9,Xl(this),Kl(this),Ht++;var a=pe;return pe=this,iu.bind(this,a)},Ba.prototype.N=function(){2&this.f||(this.f|=2,this.u=Eo,Eo=this)},Ba.prototype.d=function(){this.f|=8,1&this.f||lr(this)},Ba.prototype.dispose=function(){this.d()};function qo(a,e){var t=new Ba(a,e);try{t.c()}catch(s){throw t.d(),s}var o=t.d.bind(t);return o[Symbol.dispose]=o,o}var Zl,Es,lu=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__,Ql=[];qo(function(){Zl=this.N})();function Oa(a,e){K[a]=e.bind(null,K[a]||function(){})}function Ro(a){if(Es){var e=Es;Es=void 0,e()}Es=a&&a.S()}function Jl(a){var e=this,t=a.data,o=du(t);o.name="ReactiveDom",o.value=t;var s=sr(function(){for(var i=e,l=e.__v;l=l.__;)if(l.__c){l.__c.__$f|=4;break}var c=Yl(function(){var u=o.value.value;return u===0?0:u===!0?"":u||""}),d=Yl(function(){return!Array.isArray(c.value)&&!Fr(c.value)}),p=qo(function(){if(this.N=ec,d.value){var u=c.value;i.__v&&i.__v.__e&&i.__v.__e.nodeType===3&&(i.__v.__e.data=u)}}),f=e.__$u.d;return e.__$u.d=function(){p(),f.call(this)},[d,c]},[]),n=s[0],r=s[1];return n.value?r.peek():r.value}Jl.displayName="ReactiveTextNode",Object.defineProperties(Ee.prototype,{constructor:{configurable:!0,value:Ca(he,null).constructor},type:{configurable:!0,value:Jl},props:{configurable:!0,get:function(){var a=this;return{data:{get value(){return a.value}}}}},__b:{configurable:!0,value:1}}),Oa("__b",function(a,e){if(Ro(),typeof e.type=="string"){var t,o=e.props;for(var s in o)if(s!=="children"){var n=o[s];n instanceof Ee&&(t||(e.__np=t={}),t[s]=n,o[s]=n.peek())}}a(e)}),Oa("__r",function(a,e){if(a(e),e.type!==he){Ro();var t,o=e.__c;o&&(o.__$f&=-2,(t=o.__$u)===void 0&&(o.__$u=t=(function(s,n){var r;return qo(function(){r=this},{name:n}),r.c=s,r})((function(s){return function(){var n;lu&&((n=this.y)==null||n.call(this)),s.__$f|=1,s.setState({})}})(o),typeof e.type=="function"?e.type.displayName||e.type.name:""))),Ro(t)}}),Oa("__e",function(a,e,t,o){Ro(),a(e,t,o)}),Oa("diffed",function(a,e){Ro();var t;if(typeof e.type=="string"&&(t=e.__e)){var o=e.__np,s=e.props,n=t.U;if(n)for(var r in n){var i=n[r];i===void 0||o&&r in o||(i.d(),n[r]=void 0)}if(o){n||(n={},t.U=n);for(var l in o){var c=n[l],d=o[l];c===void 0?(c=cu(t,l,d,s),n[l]=c):c.o(d,s)}}}a(e)});function cu(a,e,t,o){var s=e in a&&a.ownerSVGElement===void 0,n=Ue(t);return{o:function(r,i){n.value=r,o=i},d:qo(function(){this.N=ec;var r=n.value.value;o[e]!==r&&(o[e]=r,s?a[e]=r:r!=null&&(r!==!1||e[4]==="-")?a.setAttribute(e,r):a.removeAttribute(e))})}}Oa("unmount",function(a,e){if(typeof e.type=="string"){var t=e.__e;if(t){var o=t.U;if(o){t.U=void 0;for(var s in o){var n=o[s];n&&n.d()}}}var r=e.__np;if(r){var i=e.props;for(var l in r)i[l]=r[l]}e.__np=void 0}else{var c=e.__c;if(c){c.__$f|=8;var d=c.__$u;d&&(c.__$u=void 0,d.d())}}a(e)}),Oa("__h",function(a,e,t,o){o<3&&(e.__$f|=2),a(e,t,o)}),kt.prototype.shouldComponentUpdate=function(a,e){if(this.__R)return!0;var t=this.__$u,o=t&&t.s!==void 0;for(var s in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var n=2&this.__$f;if(!(o||n||4&this.__$f)||1&this.__$f)return!0}else if(!(o||4&this.__$f)||3&this.__$f)return!0;for(var r in a)if(r!=="__source"&&a[r]!==this.props[r])return!0;for(var i in this.props)if(!(i in a))return!0;return!1};function du(a,e){return sr(function(){return Ue(a,e)},[])}var hu=function(a){queueMicrotask(function(){queueMicrotask(a)})};function uu(){nu(function(){for(var a;a=Ql.shift();)Zl.call(a)})}function ec(){Ql.push(this)===1&&(K.requestAnimationFrame||hu)(uu)}const ya=Ue(null);let qs=null;function tc(a){const e=document.documentElement,t=document.body;e.style.setProperty("--ui-scale",String(a.uiScale)),e.style.setProperty("--ts",String(a.textScale)),e.style.setProperty("--hud-opacity",String(a.hudOpacity));for(const[o,s]of Object.entries(ha[a.colorVision]))e.style.setProperty(`--r-${o}`,s);e.style.setProperty("--danger-pencil",`rgb(${ki[a.dangerColor].map(o=>Math.round(o*255)).join(",")})`),t.classList.toggle("font-legible",a.font==="legible"),t.classList.toggle("contrast",a.highContrast),t.classList.toggle("calm",wi(a)),t.dataset.vision=a.colorVision}function fu(a,e){ya.value=a,qs=e,tc(a),e&&cr(a,e)}function pu(a){qs=a,ya.value&&cr(ya.value,a)}function cr(a,e){e.applySettings(a),e.bus.emit("audio:mix",{master:a.volMaster,music:a.volMusic,sfx:a.volSfx,ambience:a.volAmbience,ui:a.volUi,mono:a.monoAudio,muteHidden:a.muteUnfocused}),e.bus.emit("settings:changed")}function wa(a){const e={...ya.value,...a};ya.value=e,nd(e),tc(e),qs&&cr(e,qs)}const mu={town:"安全的爐心",market:"安全的爐心，有鐵匠、煉金師與你的倉庫",shrine:"一塊路石在此",camp:"修補匠在火邊交易",ruin:"某種古老之物居於此",farm:"田野與寧靜",dungeon:"通往黑暗深處的路"};function gu(a){const e=a.bus;e.on("log",t=>t.big?Ae("懸賞完成","回到任一守望者處領取報酬。"):re(t.text)),e.on("pickup",t=>{if(t.item==="gold"||t.item==="potion")return;const o=t.rarity?ha[a.settings.colorVision][t.rarity]:"";re(`拾取了 <em${o?` style="color:${o}"`:""}>${t.name??t.item}</em>`)}),e.on("levelup",t=>Ae(`等級 ${t.level}`,"有一點技能點可用於技能樹。",3.6)),e.on("site:enter",t=>Ae(t.name,mu[t.kind]??"")),e.on("attune",t=>re(`已與<em>${t.name}</em>共鳴。你會回到這裏，其路石會補滿藥劑。`)),e.on("fallen",t=>Ae("你被擊倒了",t.lost?`${t.lost} 閃金遺落在你倒下的地方。回去取回，別再倒下。`:`返回${a.player.char.journey.waystone.name}…`,4)),e.on("recovered",t=>re(`你取回了 <em>${t.n} 閃金</em>。`)),e.on("nightfall",()=>Ae("夜幕降臨","入夜後荒野更兇猛，也更富饒。",4)),e.on("daybreak",()=>re("天亮了。荒野平靜下來。")),e.on("trade",t=>{t.total&&re(`售得 <em>${t.total} 閃金</em>。`)}),e.on("bounty:claimed",t=>Ae("懸賞已付",`+${t.xp} 經驗 · +${t.glint} 閃金`)),e.on("monster:died",t=>{t.elite&&re(`你擊倒了<em>${t.name}</em>。`)}),e.on("boon",t=>Ae(t.name,`${t.desc}石陣暫借此力數分鐘。`,3.6)),e.on("travel:arrive",t=>re(`已前往<em>${t.name}</em>。`)),e.on("zone:enter",t=>{t.zone.kind==="dungeon"&&Ae(t.name,"一名墨縛者在最深處的大廳等待。",3.6)}),e.on("dungeon:cleared",t=>Ae("地牢已清除",t.first?"寶藏歸你所有，可從此處任何地方離開。":"再次清除。可從此處任何地方離開。",4)),e.on("found",t=>{t.kind==="cache"?Ae(t.name,"被某個再沒回來的人留在石堆下。",3.2):t.kind==="beacon"?Ae(t.name,t.shown?`附近 ${t.shown} 處地點已標記在地圖上。`:"從這裏看不到新東西。",3.6):t.kind==="stones"?re(`發現<em>${t.name}</em>。`):re(`發現<em>${t.name}</em>。目前已發現 ${t.count} 處地點。`)}),e.on("land",t=>{t.all?Ae("長途跋涉已完成","你已踏足每個地區。旅途授予最後一點技能點。",5):t.mark?Ae(`已踏足 ${t.count} 個地區`,"旅途授予一點技能點。",4):re(`新地區：<em>${t.name}</em>。已踏足 ${t.count}／${t.total}。`)})}const dr=["skills","settings","menu","help"],P={screen:Ue("title"),open:Ue([]),npc:Ue(null),tip:Ue(null),toast:Ue(null),log:Ue([]),prompt:Ue(null),confirm:Ue(null),rev:Ue(0),frame:Ue(0),heroes:Ue(0),guide:Ue(null)};let ka=null;const W=()=>ka,vu=()=>{P.rev.value++};let bu=0,xu=0;function Ae(a,e="",t=2.8){const o=ka,s=o?o.settings.toastSeconds:1;P.toast.value={id:++bu,title:a,sub:e,seconds:t*s}}function re(a){const e={id:++xu,html:a,old:!1};P.log.value=[...P.log.value.slice(-4),e];const t=ka?ka.settings.toastSeconds:1;setTimeout(()=>{P.log.value=P.log.value.map(o=>o.id===e.id?{...o,old:!0}:o)},5200*t),setTimeout(()=>{P.log.value=P.log.value.filter(o=>o.id!==e.id)},6200*t)}function ac(a){return P.open.value.includes(a)}function ft(a){const e=ka;if(dr.includes(a))P.open.value=[a];else{const t=P.open.value.filter(o=>!dr.includes(o)&&oc(o)!==oc(a)&&(innerWidth>=760||(a==="inventory"&&(o==="vendor"||o==="stash"))||(o==="inventory"&&(a==="vendor"||a==="stash"))));P.open.value=[...t,a]}e.bus.emit("ui:click"),ur()}function Ma(a){P.open.value=P.open.value.filter(e=>e!==a),(a==="vendor"||a==="stash"||a==="bounty")&&(P.npc.value=null),P.tip.value=null,ur()}function hr(a){ac(a)?Ma(a):ft(a)}function ja(){P.open.value=[],P.npc.value=null,P.tip.value=null,ur()}function oc(a){return a==="inventory"||a==="map"||a==="view"?"right":dr.includes(a)?"center":"left"}function ur(){const a=ka;if(!a)return;const t=P.open.value.length>0&&P.screen.value==="game"&&(a.settings.pauseOnMenu||P.open.value.some(o=>o==="menu"||o==="settings"));t!==a.menuPause&&(a.menuPause=t,t&&a.input.release())}function yu(a){ka=a;const e=a.bus;gu(a);for(const t of["inventory:changed","equipment:changed","tree:changed","build:changed","levelup","trade","bounty:changed","xp","attune","found","boon","pickup","drink","land","dungeon:cleared","zone:enter","character:loaded","settings:changed","travel:arrive"])e.on(t,vu);e.on("frame",t=>{P._ft=(P._ft||0)+t;const modal=document.body.classList.contains("sv-drawer-open")||document.body.classList.contains("sv-board-open");if(P._ft>=(modal?1:.12)){P._ft=0;P.frame.value++}}),e.on("guide",t=>{P.guide.value=t}),e.on("interact:prompt",t=>{P.prompt.value=t}),e.on("npc:talk",t=>{P.npc.value=t,t.role==="warden"?(a.bounties.offers.length||a.bounties.refresh(),ft("bounty")):t.role==="stash"?(ft("stash"),ft("inventory")):(ft("vendor"),ft("inventory"))}),e.on("ui:toggle",t=>{if(P.screen.value==="game"){if(t==="menu"){if(P.confirm.value){P.confirm.value=null;return}P.open.value.length?ja():ft("menu");return}hr(t)}})}var wu=0;function h(a,e,t,o,s,n){e||(e={});var r,i,l=e;if("ref"in l)for(i in l={},e)i=="ref"?r=e[i]:l[i]=e[i];var c={type:a,props:l,key:t,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--wu,__i:-1,__u:0,__source:s,__self:n};if(typeof a=="function"&&(r=a.defaultProps))for(i in r)l[i]===void 0&&(l[i]=r[i]);return K.vnode&&K.vnode(c),c}function ku(a,e){for(var t in e)a[t]=e[t];return a}function fr(a,e){for(var t in a)if(t!=="__source"&&!(t in e))return!0;for(var o in e)if(o!=="__source"&&a[o]!==e[o])return!0;return!1}function sc(a,e){this.props=a,this.context=e}function nc(a,e){function t(s){var n=this.props.ref;return n!=s.ref&&n&&(typeof n=="function"?n(null):n.current=null),e?!e(this.props,s)||n!=s.ref:fr(this.props,s)}function o(s){return this.shouldComponentUpdate=t,Ca(a,s)}return o.displayName="Memo("+(a.displayName||a.name)+")",o.__f=o.prototype.isReactComponent=!0,o.type=a,o}(sc.prototype=new kt).isPureReactComponent=!0,sc.prototype.shouldComponentUpdate=function(a,e){return fr(this.props,a)||fr(this.state,e)};var rc=K.__b;K.__b=function(a){a.type&&a.type.__f&&a.ref&&(a.props.ref=a.ref,a.ref=null),rc&&rc(a)};var Mu=K.__e;K.__e=function(a,e,t,o){if(a.then){for(var s,n=e;n=n.__;)if((s=n.__c)&&s.__c)return e.__e==null&&(e.__e=t.__e,e.__k=t.__k||[]),s.__c(a,e)}Mu(a,e,t,o)};var ic=K.unmount;function lc(a,e,t){return a&&(a.__c&&a.__c.__H&&(a.__c.__H.__.forEach(function(o){typeof o.__c=="function"&&o.__c()}),a.__c.__H=null),(a=ku({},a)).__c!=null&&(a.__c.__P===t&&(a.__c.__P=e),a.__c.__e=!0,a.__c=null),a.__k=a.__k&&a.__k.map(function(o){return lc(o,e,t)})),a}function cc(a,e,t){return a&&t&&(a.__v=null,a.__k=a.__k&&a.__k.map(function(o){return cc(o,e,t)}),a.__c&&a.__c.__P===e&&(a.__e&&t.appendChild(a.__e),a.__c.__e=!0,a.__c.__P=t)),a}function pr(){this.__u=0,this.o=null,this.__b=null}function dc(a){var e=a.__&&a.__.__c;return e&&e.__a&&e.__a(a)}function Rs(){this.i=null,this.l=null}K.unmount=function(a){var e=a.__c;e&&(e.__z=!0),e&&e.__R&&e.__R(),e&&32&a.__u&&(a.type=null),ic&&ic(a)},(pr.prototype=new kt).__c=function(a,e){var t=e.__c,o=this;o.o==null&&(o.o=[]),o.o.push(t);var s=dc(o.__v),n=!1,r=function(){n||o.__z||(n=!0,t.__R=null,s?s(l):l())};t.__R=r;var i=t.__P;t.__P=null;var l=function(){if(!--o.__u){if(o.state.__a){var c=o.state.__a;o.__v.__k[0]=cc(c,c.__c.__P,c.__c.__O)}var d;for(o.setState({__a:o.__b=null});d=o.o.pop();)d.__P=i,d.forceUpdate()}};o.__u++||32&e.__u||o.setState({__a:o.__b=o.__v.__k[0]}),a.then(r,r)},pr.prototype.componentWillUnmount=function(){this.o=[]},pr.prototype.render=function(a,e){if(this.__b){if(this.__v.__k){var t=document.createElement("div"),o=this.__v.__k[0].__c;this.__v.__k[0]=lc(this.__b,t,o.__O=o.__P)}this.__b=null}var s=e.__a&&Ca(he,null,a.fallback);return s&&(s.__u&=-33),[Ca(he,null,e.__a?null:a.children),s]};var hc=function(a,e,t){if(++t[1]===t[0]&&a.l.delete(e),a.props.revealOrder&&(a.props.revealOrder[0]!=="t"||!a.l.size))for(t=a.i;t;){for(;t.length>3;)t.pop()();if(t[1]<t[0])break;a.i=t=t[2]}};(Rs.prototype=new kt).__a=function(a){var e=this,t=dc(e.__v),o=e.l.get(a);return o[0]++,function(s){var n=function(){e.props.revealOrder?(o.push(s),hc(e,a,o)):s()};t?t(n):n()}},Rs.prototype.render=function(a){this.i=null,this.l=new Map;var e=Yo(a.children);a.revealOrder&&a.revealOrder[0]==="b"&&e.reverse();for(var t=e.length;t--;)this.l.set(e[t],this.i=[1,0,this.i]);return a.children},Rs.prototype.componentDidUpdate=Rs.prototype.componentDidMount=function(){var a=this;this.l.forEach(function(e,t){hc(a,t,e)})};var _u=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,zu=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Su=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Cu=/[A-Z0-9]/g,Tu=typeof document<"u",Au=function(a){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(a)};kt.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(a){Object.defineProperty(kt.prototype,a,{configurable:!0,get:function(){return this["UNSAFE_"+a]},set:function(e){Object.defineProperty(this,a,{configurable:!0,writable:!0,value:e})}})});var uc=K.event;K.event=function(a){return uc&&(a=uc(a)),a.persist=function(){},a.isPropagationStopped=function(){return this.cancelBubble},a.isDefaultPrevented=function(){return this.defaultPrevented},a.nativeEvent=a};var Pu={configurable:!0,get:function(){return this.class}},fc=K.vnode;K.vnode=function(a){typeof a.type=="string"&&(function(e){var t=e.props,o=e.type,s={},n=o.indexOf("-")==-1;for(var r in t){var i=t[r];if(!(r==="value"&&"defaultValue"in t&&i==null||Tu&&r==="children"&&o==="noscript"||r==="class"||r==="className")){var l=r.toLowerCase();r==="defaultValue"&&"value"in t&&t.value==null?r="value":r==="download"&&i===!0?i="":l==="translate"&&i==="no"?i=!1:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?r="ondblclick":l!=="onchange"||o!=="input"&&o!=="textarea"||Au(t.type)?l==="onfocus"?r="onfocusin":l==="onblur"?r="onfocusout":Su.test(r)&&(r=l):l=r="oninput":n&&zu.test(r)?r=r.replace(Cu,"-$&").toLowerCase():i===null&&(i=void 0),l==="oninput"&&s[r=l]&&(r="oninputCapture"),s[r]=i}}o=="select"&&(s.multiple&&Array.isArray(s.value)&&(s.value=Yo(t.children).forEach(function(c){c.props.selected=s.value.indexOf(c.props.value)!=-1})),s.defaultValue!=null&&(s.value=Yo(t.children).forEach(function(c){c.props.selected=s.multiple?s.defaultValue.indexOf(c.props.value)!=-1:s.defaultValue==c.props.value}))),t.class&&!t.className?(s.class=t.class,Object.defineProperty(s,"className",Pu)):t.className&&(s.class=s.className=t.className),e.props=s})(a),a.$$typeof=_u,fc&&fc(a)};var pc=K.__r;K.__r=function(a){pc&&pc(a),a.__c};var mc=K.diffed;K.diffed=function(a){mc&&mc(a);var e=a.props,t=a.__e;t!=null&&a.type==="textarea"&&"value"in e&&e.value!==t.value&&(t.value=e.value==null?"":e.value)};function mr(a){const e=a.derived,t=a.totals;return(e.weapon.min+e.weapon.max)/2*e.mainMult*(1+t.add.damage)*t.more.damage*(1+e.critChance*(e.critMult-1))*e.attackSpeed}function gr(a){const e=a.derived,t=(e.resist.fire+e.resist.frost+e.resist.storm+e.resist.poison+e.resist.shadow)/5,o=e.armor/(e.armor+40+180);return e.maxLife/((1-o*.6)*(1-t*.4)*e.taken*(1-e.dodge)*(1-e.block*.4))}function Eu(a,e,t){const o=vl(a,e),s=fs({char:a}),n={...a.equipment,[o]:e};o==="mainhand"&&xe[e.base]?.hands===2&&delete n.offhand;const r=fs({char:{...a,equipment:n}}),i=s.derived,l=r.derived;return[{label:"傷害",before:mr(s),after:mr(r),fmt:"int",better:!0},{label:"堅韌",before:gr(s),after:gr(r),fmt:"int",better:!0},{label:"生命",before:i.maxLife,after:l.maxLife,fmt:"int",better:!0},{label:"護甲",before:i.armor,after:l.armor,fmt:"int",better:!0},{label:"暴擊機率",before:i.critChance,after:l.critChance,fmt:"pct",better:!0},{label:"暴擊傷害",before:i.critMult,after:l.critMult,fmt:"pct",better:!0},{label:"攻擊速度",before:i.attackSpeed,after:l.attackSpeed,fmt:"pct",better:!0},{label:"移動速度",before:i.moveSpeed,after:l.moveSpeed,fmt:"pct",better:!0},{label:"冷卻",before:i.cdr,after:l.cdr,fmt:"pct",better:!0},{label:"資源",before:i.maxResource,after:l.maxResource,fmt:"int",better:!0}].filter(d=>Math.abs(d.after-d.before)>(d.fmt==="pct"?5e-4:.5))}function qu(a){const e=a.after-a.before,t=e>0?"+":"−";return a.fmt==="pct"?`${t}${Math.abs(e*100).toFixed(1)}%`:a.label==="傷害"||a.label==="堅韌"?`${t}${Math.abs(a.before?e/a.before*100:0).toFixed(1)}%`:`${t}${Math.round(Math.abs(e))}`}const Lo="#623c1e",Ct="#f1ebdc",ea="#d64634",Tt=(a,e="")=>`<svg viewBox="0 0 40 40" aria-hidden="true" ${e?`class="${e}"`:""} fill="none" stroke="${Lo}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${a}</svg>`,Ru={physical:"#e2bc82",fire:"#f09e4a",frost:"#88b4d8",storm:"#f4be3e",poison:"#86c06a",shadow:"#8a7aa8"},gc={slash:a=>`<path d="M7 33L31 9" stroke-width="5" stroke="${a}"/><path d="M7 33L31 9"/><path d="M26 7l7 0 0 7"/><path d="M10 24l-4 6 6-4"/>`,cleave:a=>`<path d="M6 31C9 15 21 6 35 7 25 12 17 21 15 34z" fill="${a}"/><path d="M9 25c4-8 10-13 18-15" stroke-width="1.4"/><path d="M27 30l6 4M30 26l5 2" stroke="${ea}"/>`,shield:a=>`<path d="M20 5l12 4v9c0 9-6 14-12 17C14 32 8 27 8 18V9z" fill="${a}"/><path d="M20 9v22M12 17h16" stroke-width="1.4"/>`,spiral:a=>`<circle cx="20" cy="20" r="13" fill="${a}"/><path d="M20 20c3 0 4 3 2 5s-7 1-7-4 5-9 10-7 8 9 4 13" stroke-width="1.6"/>`,horn:a=>`<path d="M6 26c8-1 16-8 22-18l5 3c-3 10-11 20-24 21z" fill="${a}"/><path d="M31 9c2 2 3 4 2 6"/><path d="M8 33l-2 3M12 34l0 3" stroke="${ea}"/>`,armor:a=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${a}"/><path d="M20 10v23M14 18h12" stroke-width="1.4"/>`,leap:a=>`<path d="M6 32c6-18 18-24 28-22" stroke-dasharray="3 3"/><circle cx="31" cy="11" r="5" fill="${a}"/><path d="M4 34h12" stroke-width="2.6"/>`,charge:a=>`<path d="M6 20h18l-5-7M24 20l-5 7" stroke-width="3" stroke="${a}"/><path d="M6 20h18l-5-7M24 20l-5 7"/><path d="M28 12v16M33 14v12" stroke="${ea}"/>`,quake:a=>`<path d="M4 28h32" stroke-width="2.4"/><path d="M20 28l-4-8 5-4-3-8" stroke="${ea}" stroke-width="2.4"/><path d="M8 28c2-6 6-8 8-8M32 28c-2-6-6-8-9-8" fill="${a}"/>`,flame:a=>`<path d="M20 35c-8 0-12-6-10-12 2-5 6-7 6-13 5 3 6 7 6 10 2-2 3-4 3-6 4 4 6 8 5 12-1 5-5 9-10 9z" fill="${a}"/><path d="M20 33c-3 0-5-3-4-6 1-2 3-3 3-6 3 2 5 5 4 8-1 2-1 4-3 4z" fill="${Ct}"/>`,banner:a=>`<path d="M11 5v32"/><path d="M11 7h20l-5 6 5 6H11" fill="${a}"/>`,meteor:a=>`<circle cx="25" cy="25" r="8" fill="${a}"/><path d="M5 5l14 14M10 4l10 10M4 10l10 10" stroke="${ea}"/>`,spark:a=>`<path d="M22 4L10 22h9l-3 14 14-19h-9z" fill="${a}"/>`,shard:a=>`<path d="M8 32L28 6l5 5L12 34z" fill="${a}"/><path d="M14 26l10-12" stroke-width="1.3"/><path d="M30 26l4 2M32 21l4-1" stroke="#88b4d8"/>`,bolt:a=>`<circle cx="24" cy="16" r="9.5" fill="${a}"/><path d="M24 11c3 1 4 4 3 6s-4 3-6 1 0-5 3-3" stroke-width="1.5"/><path d="M5 35l9-9M9 27l5-2M13 35l3-6" stroke="${ea}"/>`,lance:a=>`<path d="M5 35L33 7" stroke-width="5" stroke="${a}"/><path d="M5 35L33 7"/><path d="M27 6l7 0 0 7z" fill="${a}"/>`,chain:a=>`<path d="M6 8l9 9-4 2 10 9-3 2 12 6-8-11 3-1-9-9 3-2z" fill="${a}"/>`,heart:a=>`<path d="M20 34C8 25 6 18 9 13c3-5 9-4 11 0 2-4 8-5 11 0 3 5 1 12-11 21z" fill="${a}"/><path d="M20 15v10M15 20h10" stroke="${Ct}" stroke-width="3.2"/>`,snow:a=>`<circle cx="20" cy="20" r="14" fill="${a}"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke="${Ct}" stroke-width="2.4"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke-width="1"/>`,step:a=>`<path d="M8 10l11 10L8 30M20 10l11 10-11 10" stroke="${a==="#e2bc82"?"#546c9c":a}" stroke-width="4.2"/><path d="M4 16h6M3 24h6" stroke-width="1.5"/>`,cloud:a=>`<path d="M10 26a6 6 0 0 1 1-12 9 9 0 0 1 17 2 5 5 0 0 1 2 10z" fill="${a}"/><path d="M13 31l-2 4M20 31l-2 4M27 31l-2 4" stroke="#88b4d8"/>`,arrow:a=>`<path d="M6 34L30 10" stroke-width="2.2"/><path d="M24 8l9-1-1 9z" fill="${a}"/><path d="M6 34l1-6M6 34l6-1M10 30l1-6M10 30l6-1" stroke="${ea}"/>`,daggers:a=>`<path d="M9 31L24 12l3 3L12 34z" fill="${a}"/><path d="M31 31L16 12l-3 3 15 19z" fill="${a}"/><path d="M7 33l3-3M33 33l-3-3" stroke-width="3"/>`,fan:a=>`<path d="M20 34L8 8M20 34L20 6M20 34L32 8" stroke-width="1.8"/><path d="M6 6l4 1-1 4zM18 4h4l-2 4zM34 6l-4 1 1 4z" fill="${a}"/>`,smoke:a=>`<path d="M8 28a6 6 0 0 1 3-11 8 8 0 0 1 15-2 6 6 0 0 1 6 9 5 5 0 0 1-4 6H12a5 5 0 0 1-4-2z" fill="${a}"/><path d="M14 22c2-2 5-2 7 0" stroke-width="1.4"/>`,trap:a=>`<path d="M6 26h28" stroke-width="2.4"/><path d="M9 26l3-12 3 12M17 26l3-14 3 14M25 26l3-12 3 12" fill="${a}"/>`,rain:a=>`<path d="M8 6l-3 9M16 4l-3 9M24 6l-3 9M32 4l-3 9M12 20l-3 9M20 18l-3 9M28 20l-3 9" stroke="${a==="#e2bc82"?Lo:a}" stroke-width="2.2"/><path d="M4 34h32" stroke-width="2"/>`,eye:a=>`<path d="M4 20c5-8 11-11 16-11s11 3 16 11c-5 8-11 11-16 11S9 28 4 20z" fill="${Ct}"/><circle cx="20" cy="20" r="6" fill="${a}"/><circle cx="20" cy="20" r="2" fill="${Lo}"/>`,hands:a=>`<path d="M10 30V14l3-2 3 2v-4l3-2 3 2v4l3-1 3 2v15z" fill="${a}"/>`,fist:a=>`<path d="M10 14h18l4 6v8l-6 6H14l-4-6z" fill="${a}"/><path d="M15 14v8M21 14v8M27 15v7" stroke-width="1.4"/>`,drop:a=>`<path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="${a==="#e2bc82"?"#d8584a":a}"/><path d="M15 26a5 5 0 0 0 4 5" stroke="${Ct}" stroke-width="2.4"/>`,boot:a=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${a}"/><path d="M8 29h24" stroke-width="1.4"/>`,skull:a=>`<path d="M8 18a12 12 0 0 1 24 0v6l-4 2v6H12v-6l-4-2z" fill="${a}"/><circle cx="15" cy="19" r="3" fill="${Lo}"/><circle cx="25" cy="19" r="3" fill="${Lo}"/>`,burst:a=>`<path d="M20 3l4 10 11-4-7 9 9 6-11 1 1 11-7-8-7 8 1-11-11-1 9-6-7-9 11 4z" fill="${a}"/>`,orb:a=>`<circle cx="20" cy="20" r="13" fill="${a}"/><path d="M14 16a7 7 0 0 1 7-5" stroke="${Ct}" stroke-width="3"/>`,hourglass:a=>`<path d="M10 5h20M10 35h20M12 5c0 9 8 10 8 15s-8 6-8 15M28 5c0 9-8 10-8 15s8 6 8 15"/><path d="M13 33c2-5 5-7 7-8 2 1 5 3 7 8z" fill="${a}"/>`,star:a=>`<path d="M20 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="${a}"/>`,sword:a=>`<path d="M24 6l10 0 0 10L14 26l-4-4z" fill="${a}"/><path d="M8 20l12 12M6 34l7-7" stroke-width="3"/>`,helm:a=>`<path d="M8 26a12 12 0 0 1 24 0v6H8z" fill="${a}"/><path d="M20 14v18M8 26h24" stroke-width="1.4"/>`,chest:a=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${a}"/><path d="M20 10v23" stroke-width="1.4"/>`,gloves:a=>`<path d="M12 34V16l2-6 3 1 1-4 3 1 1 4 3-1 2 6v18z" fill="${a}"/><path d="M12 28h16" stroke-width="1.4"/>`,legs:a=>`<path d="M11 6h18l-1 28h-6l-2-16-2 16h-6z" fill="${a}"/><path d="M11 10h18" stroke-width="1.4"/>`,boots:a=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${a}"/><path d="M8 29h24" stroke-width="1.4"/>`,amulet:a=>`<path d="M10 6c0 10 4 14 10 14s10-4 10-14" stroke-width="1.6"/><path d="M20 18l7 8-7 10-7-10z" fill="${a}"/>`,ring:a=>`<circle cx="20" cy="24" r="10" stroke-width="3.4" stroke="${a}"/><circle cx="20" cy="24" r="10"/><path d="M20 6l5 6-5 5-5-5z" fill="${a}"/>`,flask:a=>`<path d="M12.5 24h15l3.5 6a3 3 0 0 1-3 5H12a3 3 0 0 1-3-5z" fill="${a}" stroke="none"/><path d="M16 8v7L9 27a5 5 0 0 0 4 8h14a5 5 0 0 0 4-8l-7-12V8"/><rect x="15" y="4" width="10" height="4" rx="1.5" fill="#b08054"/>`,pouch:a=>`<path d="M12 14c-6 6-8 20 8 20s14-14 8-20z" fill="${a}"/><path d="M13 14c2-3 1-6-1-8h16c-2 2-3 5-1 8z" fill="${Ct}"/><path d="M12 14h16" stroke="${ea}" stroke-width="2.4"/>`,gem:a=>`<path d="M20 4l12 10-12 22L8 14z" fill="${a}"/><path d="M8 14h24M20 36V14M20 4l-5 10M20 4l5 10" stroke-width="1.4"/>`};function ta(a,e,t=""){return Tt((gc[a]??gc.star)(e),t)}const Ls=(a,e)=>ta(a,Ru[e]),Lu={character:Tt(`<circle cx="20" cy="13" r="7" fill="${Ct}"/><path d="M7 35c0-9 6-13 13-13s13 4 13 13z" fill="#d64634"/>`),inventory:Tt('<path d="M9 16h22l2 17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#e2bc82"/><path d="M14 16v-3a6 6 0 0 1 12 0v3"/>'),skills:Tt('<path d="M20 35V20M20 20l-9-9M20 20l9-9M20 27l-7-4M20 27l7-4" stroke-width="2.2"/><circle cx="11" cy="10" r="4" fill="#f4be3e"/><circle cx="29" cy="10" r="4" fill="#f4be3e"/><circle cx="20" cy="20" r="4" fill="#d64634"/>'),journal:Tt('<path d="M9 6h20a2 2 0 0 1 2 2v26H11a2 2 0 0 1-2-2z" fill="#e2bc82"/><path d="M14 13h12M14 19h12M14 25h8" stroke-width="1.6"/>'),menu:Tt('<path d="M8 12h24M8 20h24M8 28h24" stroke-width="3"/>')},$s={attack:Tt(`<path d="M14 23L29 6h5v5L17 26z" fill="${Ct}"/><path d="M17.5 22.5L30 10" stroke-width="1.4"/><path d="M10 19l11 11" stroke-width="3"/><path d="M13.5 26.5L8 32" stroke="#d64634" stroke-width="4"/><circle cx="6.5" cy="33.5" r="2" fill="#e2b034"/>`,"i-attack"),talk:Tt(`<path d="M6 8h28v18H20l-8 7v-7H6z" fill="${Ct}"/><path d="M12 14.5h16M12 20h10" stroke-width="1.6"/>`,"i-talk"),next:Tt('<circle cx="20" cy="20" r="4.5" fill="#d64634"/><path d="M8 17a12.5 12.5 0 0 1 22-6M32 23a12.5 12.5 0 0 1-22 6"/><path d="M31 4v8h-8M9 36v-8h8"/>'),evade:Tt('<path d="M6 28c8 2 16-2 22-12" stroke-dasharray="3 3"/><path d="M24 10l8 4-4 8" stroke-width="2.6"/><circle cx="10" cy="26" r="4" fill="#88b4d8"/>')},ge="#3b2414",vc="#f6f0e1",Ze="#fffaf0",vr=-1.08,Fs={x:.62,y:.78};function Is(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $o(a){let e=2166136261;for(let t=0;t<a.length;t++)e^=a.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function bc(a,e){const t=parseInt(a.slice(1),16),o=s=>Math.max(0,Math.min(255,Math.round(e<0?s*(1+e):s+(255-s)*e))).toString(16).padStart(2,"0");return`#${o(t>>16)}${o(t>>8&255)}${o(t&255)}`}const $u=(a,e)=>e[Math.floor(a()*e.length)],Ga=a=>({base:a,deep:bc(a,-.45)}),Ds=a=>bc(a.base,.45),br=a=>"#"+a.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),Fo=a=>a==="legendary"||a==="unique",xc=(a,e)=>{const t=parseInt(a.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},yc=(a,e,t)=>{const o=Math.max(0,Math.min(1,(t-a)/(e-a)));return o*o*(3-2*o)},it={base:"#b7c0cc",deep:"#5d6879"},Io={base:"#8f97a3",deep:"#474e5a"},yt={base:"#c58e57",deep:"#70462a"},Qe={base:"#a46d47",deep:"#523321"},wc={base:"#e9bd48",deep:"#946618"},Fu={base:"#ccab55",deep:"#7a5d1c"},xr={base:"#f2a04a",deep:"#c9501e"},kc={base:"#ffe28c",deep:"#f2a04a"},Iu={base:"#abcde8",deep:"#5a83ad"},Du={base:"#88b268",deep:"#4b7838"},Mc={base:"#d64634",deep:"#8c261b"},aa={base:"#5ce2ff",deep:"#1f8fb0"},Uu={base:"#e8ecf2",deep:"#8a94a6"},_c={base:"#4c5263",deep:"#23262f"},zc={base:"#24232e",deep:"#0d0c12"},Sc={base:"#f4fbff",deep:"#9fdcf0"},Nu=["#b84a3a","#4f6c9e","#5e8c4e","#c49434","#885478","#469696","#4a4d5e","#c8b48a"],yr=a=>a.stack[a.stack.length-1];function _e(a,e,t){a.stack.push(yr(a).multiply(e)),t(),a.stack.pop()}const Ne=(a,e=50,t=50)=>new DOMMatrix().translate(e,t).rotate(a).translate(-e,-t),wr=(a,e=50,t=50)=>new DOMMatrix().translate(e,t).scale(a).translate(-e,-t),At=(a,e)=>new DOMMatrix().translate(a,e);function E(a,e,t,o=.3,s=2){a.prims.push({t:"shape",d:e,m:yr(a),mat:t,shade:o,pen:s})}function R(a,e,t=1.4,o=ge,s=1){a.prims.push({t:"line",d:e,m:yr(a),w:t,color:o,alpha:s})}const kr=(a,e,t,o=t)=>`M${a-t} ${e}a${t} ${o} 0 1 0 ${t*2} 0a${t} ${o} 0 1 0 ${-t*2} 0z`;function de(a,e,t,o,s,n=.25,r=2){E(a,kr(e,t,o),s,n,r)}function oa(a,e,t,o){E(a,`M${e} ${t-o}L${e+o} ${t}L${e} ${t+o}L${e-o} ${t}Z`,a.gem,.1,1.4),R(a,`M${e-o*.45} ${t-o*.15}l${o*.35} ${-o*.35}`,1.1,Ze,.9)}function Mr(a,e){const t=a.r,o=(e?7.5:5.5)+t()*2,s=e?6:14,n=e?64:62;E(a,`M${50-o} ${n}L${50-o*.85} ${s+12}L50 ${s}L${50+o*.85} ${s+12}L${50+o} ${n}Z`,it,.16),R(a,`M50 ${n-4}L50 ${s+14}`,1.1,ge,.45),R(a,`M${50-o*.5} ${n-6}L${50-o*.42} ${s+16}`,1.4,Ze,.85);const r=Math.floor(t()*3);r===0?E(a,`M33 ${n}h34v6h-34z`,a.trim,.25):r===1?E(a,`M30 ${n-3}q20 14 40 0l-2 7q-18 8 -36 0z`,a.trim,.25):E(a,`M30 ${n-6}l8 6h24l8 -6l-3 11h-34z`,a.trim,.25);const i=e?22:16;E(a,`M46.5 ${n+6}h7v${i}h-7z`,Qe,.2);for(let c=n+9;c<n+6+i;c+=4)R(a,`M46.5 ${c}l7 2`,1);const l=n+6+i+4;t()<.5?de(a,50,l,4.5,a.trim):E(a,`M50 ${l-6}l5 6l-5 6l-5 -6z`,a.trim,.2),a.rarity!=="common"&&a.rarity!=="magic"&&oa(a,50,n+3,3.5)}function Hu(a){const e=a.r,t=5+e()*2;E(a,`M${50-t} 60L${50-t*.6} 30Q50 14 ${50+t*.6} 30L${50+t} 60Z`,it,.16),R(a,"M50 58L50 30",1.1,ge,.45),R(a,`M${50-t*.4} 56L${50-t*.3} 32`,1.3,Ze,.85),e()<.5?E(a,"M37 60h26v5h-26z",a.trim,.2):E(a,"M36 57q14 10 28 0l-2 7q-12 6 -24 0z",a.trim,.2),E(a,"M47 65h6v16h-6z",Qe,.2),R(a,"M47 69l6 2M47 74l6 2M47 79l6 2",1),de(a,50,85,4,a.trim),a.rarity!=="common"&&oa(a,50,62.5,3)}function Cc(a,e){const t=a.r,o=e?10:22;E(a,`M47 ${o}h6v${90-o}h-6z`,yt,.25);for(let n=74;n<88;n+=4)R(a,`M47 ${n}l6 2`,1);const s=e?2:Math.floor(t()*2);s===0?(E(a,"M52 24q20 -8 26 6q-1 14 -7 24q-9 -7 -19 -9z",it,.18),R(a,"M72 28q4 11 -1 21",1.3,Ze,.85)):s===1?(E(a,"M52 22q18 -10 28 6q3 12 -4 24q-7 -9 -24 -11z",it,.18),R(a,"M76 30q2 9 -2 17",1.3,Ze,.85)):(E(a,"M53 14q22 -8 28 8q2 14 -6 26q-8 -8 -22 -10zM47 14q-22 -8 -28 8q-2 14 6 26q8 -8 22 -10z",it,.18),R(a,"M76 20q4 10 -1 20M24 20q-4 10 1 20",1.3,Ze,.85)),E(a,`M45.5 ${o-2}h9v9h-9z`,a.trim,.2),Fo(a.rarity)&&oa(a,50,o+3,3)}function Bu(a){const e=a.r;E(a,"M47 34h6v56h-6z",yt,.25),R(a,"M47 76l6 2M47 80l6 2M47 84l6 2",1);const t=Math.floor(e()*3);if(t===0){let o="";for(let s=0;s<8;s++){const n=s/8*Math.PI*2,r=n+Math.PI/8;o+=`${s?"L":"M"}${50+Math.cos(n)*18} ${24+Math.sin(n)*18}L${50+Math.cos(r)*9} ${24+Math.sin(r)*9}`}E(a,o+"Z",it,.18)}else if(t===1){for(let o=0;o<8;o++){const s=o/8*Math.PI*2;E(a,`M${50+Math.cos(s-.28)*11} ${24+Math.sin(s-.28)*11}L${50+Math.cos(s)*20} ${24+Math.sin(s)*20}L${50+Math.cos(s+.28)*11} ${24+Math.sin(s+.28)*11}Z`,it,.1,1.4)}de(a,50,24,12,Io)}else{de(a,50,24,14,Io);for(let o=0;o<6;o++){const s=o/6*Math.PI*2;de(a,50+Math.cos(s)*8.5,24+Math.sin(s)*8.5,2.2,a.trim,0,1.2)}R(a,"M42 16q4 -4 9 -4",1.3,Ze,.8)}E(a,"M44.5 34h11v5h-11z",a.trim,.2)}function Tc(a){const e=a.r;E(a,"M48 26h5l-1 68h-3z",yt,.25),R(a,"M50.5 40q1 20 0 50",1,ge,.3),E(a,"M46.5 36h8v7h-8z",a.cloth,.2),R(a,"M48 43q-4 8 -2 14M53 43q3 6 2 12",1.4,a.cloth.base);const t=Math.floor(e()*3);if(t===0)R(a,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",4.4),R(a,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",2.4,yt.base),de(a,50.5,16,7.5,a.gem,.1),R(a,"M47 13q3 -2 6 0",1.3,Ze,.9);else if(t===1)E(a,"M50.5 2l8 14l-8 12l-8 -12z",a.gem,.1),R(a,"M50.5 4v22M43.5 16h14",.9,ge,.35),E(a,"M44.5 26h12l-2 5h-8z",a.trim,.2);else{const o="M51 28q14 -4 10 -16q-4 -10 -14 -6q-8 4 -2 10q4 3 6 -1";R(a,o,5),R(a,o,2.8,yt.base),de(a,52,13,3.6,a.gem,0,1.4)}}function Ou(a){const e=a.r;if(E(a,"M48 36h4l-0.5 54h-3z",yt,.25),E(a,"M47 74h6v14h-6z",Qe,.2),R(a,"M47 78l6 2M47 83l6 2",1),e()<.5){let t="";for(let o=0;o<10;o++){const s=-Math.PI/2+o/10*Math.PI*2,n=o%2?6:14;t+=`${o?"L":"M"}${50+Math.cos(s)*n} ${24+Math.sin(s)*n}`}E(a,t+"Z",a.gem,.1)}else E(a,"M50 9l7 14l-7 13l-7 -13z",a.gem,.1),E(a,"M45 34h10l-2 4h-6z",a.trim,.2);for(let t=0;t<3;t++){const o=e()*Math.PI*2;de(a,50+Math.cos(o)*20,24+Math.sin(o)*18,1.6,a.gem,0,.8)}}function Ac(a){const e=a.r,t=70+e()*10,o=20+t/2,s=`M40 8Q${t} 50 40 92`;R(a,"M40 8L40 92",1.3,ge,.9),R(a,s,9.6),R(a,s,6.4,yt.base),R(a,s,2,Ds(yt),.9),R(a,"M40 8q6 -5 12 -4M40 92q6 5 12 4",4.4),R(a,"M40 8q6 -5 12 -4M40 92q6 5 12 4",2,yt.deep),E(a,`M${o-5} 42h10v16h-10z`,Qe,.25),R(a,`M${o-5} 46l10 2M${o-5} 51l10 2M${o-5} 56l10 2`,1),a.rarity!=="common"&&R(a,"M47 22q4 6 6 12M47 78q4 -6 6 -12",1.8,a.trim.base),Fo(a.rarity)&&oa(a,o,50,3.5)}function Pc(a,e=Math.floor(a.r()*3),t=Math.floor(a.r()*5)){const o=e===0?"M22 16h56v28q0 30 -28 44q-28 -14 -28 -44z":e===1?"M50 12a38 38 0 1 0 0.01 0z":"M50 8l28 18q0 40 -28 66q-28 -26 -28 -66z";E(a,o,a.cloth,.22,2.4),_e(a,wr(.88),()=>R(a,o,4.5,a.trim.base)),_e(a,wr(.8),()=>R(a,o,1,ge,.5));const s=Ga(Ds(a.trim));if(t===0)E(a,"M32 54l18 -14l18 14l-4 6l-14 -10l-14 10z",s,.15,1.4);else if(t===1)E(a,"M46 26h8v18h16v8h-16v22h-8v-22h-16v-8h16z",s,.15,1.4);else if(t===2){de(a,50,48,9,s,.1,1.6);for(let n=0;n<8;n++){const r=n/8*Math.PI*2;R(a,`M${50+Math.cos(r)*12} ${48+Math.sin(r)*12}L${50+Math.cos(r)*18} ${48+Math.sin(r)*18}`,2.2)}}else t===3?E(a,"M50 30l5 12l13 1l-10 8l3 13l-11 -7l-11 7l3 -13l-10 -8l13 -1z",s,.15,1.4):(E(a,"M50 26q16 14 9 30q-3 8 -9 10q-6 -2 -9 -10q-7 -16 9 -30z",xr,.12,1.4),E(a,"M50 42q7 7 3 14q-1 4 -3 5q-2 -1 -3 -5q-4 -7 3 -14z",kc,0,1.1));e===1&&de(a,50,50,5,it,0,1.6)}function ju(a){const e="M40 74q-18 -16 -10 -42q2 -6 6 -8M60 74q18 -16 10 -42q-2 -6 -6 -8";R(a,e,5.4),R(a,e,3,a.trim.base),E(a,"M36 74q14 -10 28 0l-4 14h-20z",a.trim,.25),de(a,50,47,16,a.gem,.1),R(a,"M42 41q7 -9 16 -2",1.7,Ze,.85),R(a,"M39 54q11 8 22 0",1,ge,.35);for(let t=0;t<4;t++){const o=-Math.PI/2+(t-1.5)*.6;R(a,`M${50+Math.cos(o)*20} ${47+Math.sin(o)*20}l${Math.cos(o)*5} ${Math.sin(o)*5}`,1.6,a.gem.base,.8)}}function Gu(a){const e=a.r;for(let t=0;t<4;t++){const o=42+t*6+e()*2;R(a,`M${o} 30L${o-3} 10`,1.8,yt.deep),E(a,`M${o-3} 10l-4 -3l1 9zM${o-3} 10l4 -3l-1 9z`,t%2?a.cloth:Mc,.1,1)}E(a,"M36 28h30l-4 62h-22z",Qe,.25,2.2),E(a,"M35 25h32v7h-32z",a.trim,.2),R(a,"M40 46h22M41 72h19",1.4,ge,.55),R(a,"M66 32q16 22 -2 56",2.6,Qe.deep),a.rarity!=="common"&&de(a,51,59,4,a.trim,0,1.4)}function Wu(a){const e=a.r,t=a.rarity==="common"?0:a.rarity==="magic"?e()<.5?0:1:e()<.3?1:2;if(t===0){E(a,"M24 78q-4 -46 26 -60q30 14 26 60l-11 4q-2 -28 -15 -32q-13 4 -15 32z",a.cloth,.25,2.2),R(a,"M50 18q-6 20 0 32",1.2,ge,.4),E(a,"M28 76q22 12 44 0l-2 9q-20 9 -40 0z",a.cloth,.35),R(a,"M36 30q-6 14 -6 30",1.2,Ze,.5);return}if(t===1){E(a,"M24 62q0 -40 26 -42q26 2 26 42z",Qe,.25,2.2),E(a,"M20 60h60v8h-60z",Qe,.35),R(a,"M50 20v40M36 26q-4 14 -4 34M64 26q4 14 4 34",1.2,ge,.5),de(a,50,40,4,a.trim,0,1.4);return}E(a,"M24 68q-2 -46 26 -50q28 4 26 50l-8 12h-36z",it,.16,2.2),E(a,"M47 40h6v36h-6z",Io,.2),E(a,"M27 46h46v6h-46z",a.trim,.2),R(a,"M34 59h10M56 59h10",3.4),R(a,"M34 26q-6 10 -6 22",1.3,Ze,.8),Fo(a.rarity)&&(E(a,"M30 24l6 -14l6 10l8 -14l8 14l6 -10l6 14q-20 -6 -40 0z",a.trim,.2),oa(a,50,32,4))}function Ec(a,e){const t=a.r;if(e){E(a,"M36 12q14 8 28 0l14 14l-6 10l-4 -4v60h-36v-60l-4 4l-6 -10z",a.cloth,.25,2.2),E(a,"M42 12q8 14 16 0l-4 22h-8z",Ga(a.cloth.deep),.3),E(a,"M32 52h36v7h-36z",a.trim,.2),R(a,"M50 59v33",1.4,ge,.5),R(a,"M34 90h32",2.6,a.trim.base),R(a,"M40 66q-2 12 0 22M60 66q2 12 0 22",1,ge,.35);return}const o=Math.floor(t()*3);if(E(a,"M34 14l8 -4q8 6 16 0l8 4l14 12l-6 14l-6 -4v52h-40v-52l-6 4l-6 -14z",o===2?it:Qe,.25,2.2),E(a,"M42 10q8 10 16 0l-2 8q-6 6 -12 0z",a.cloth,.2,1.4),o===0)for(let s=26;s<66;s+=8)R(a,`M46 ${s}l8 4M54 ${s}l-8 4`,1.4);else if(o===1)for(let s=30;s<68;s+=10)for(let n=36;n<66;n+=8)de(a,n,s,1.6,a.trim,0,1);else for(let s=30;s<68;s+=9)R(a,`M30 ${s}q20 4 40 0`,1.2,ge,.6);E(a,"M28 70h44v7h-44z",Qe,.3),E(a,"M46.5 69h7v9h-7z",a.trim,.1,1.2),R(a,"M32 20q-4 4 -8 10",1.2,Ze,.6)}function Ku(a){const e=a.rarity!=="common"&&a.r()<.5;E(a,"M32 88v-30l-4 -16q0 -6 5 -4l5 14v-30q1 -6 6 -5l2 26v-30q2 -5 6 -4l1 30l2 -26q3 -5 6 -3l-1 28l4 -18q4 -4 6 1l-4 28l-4 14v25z",e?it:Qe,.25,2.2),E(a,"M29 72h36v18h-36z",a.cloth,.25),R(a,"M29 81h36",1,ge,.5),e&&R(a,"M38 50l18 2M37 58l20 1",1.4,ge,.6),a.rarity!=="common"&&de(a,47,81,3,a.trim,0,1.2)}function Vu(a){E(a,"M30 16h40l4 76h-16l-8 -52l-8 52h-16z",a.cloth,.25,2.2),E(a,"M29 13h42v9h-42z",Qe,.3),E(a,"M46 13h8v9h-8z",a.trim,.1,1.2),R(a,"M40 26l-4 60M60 26l4 60",1,ge,.3),a.rarity!=="common"&&E(a,"M30 52h14v11h-14zM56 52h14v11h-14z",it,.16,1.4)}function Yu(a){const e=a.r;E(a,"M34 10h22v52l20 12q4 4 0 10h-46l-2 -10z",Qe,.25,2.2),E(a,"M28 84h50v6h-50z",Io,.2),E(a,"M32 9h26v12h-26z",e()<.5?a.cloth:Qe,.3),R(a,"M36 40h18M36 50h18",2.2,a.trim.deep),de(a,52,40,2,a.trim,0,1),de(a,52,50,2,a.trim,0,1),R(a,"M38 24q-2 16 0 34",1.2,Ze,.55)}function Xu(a){const e=a.r;R(a,"M20 8Q50 70 80 8",2.8),R(a,"M20 8Q50 70 80 8",1.4,Ds(a.trim));const t=Math.floor(e()*3);t===0?(E(a,"M50 38q15 18 0 46q-15 -28 0 -46z",a.trim,.2),oa(a,50,62,7)):t===1?(de(a,50,62,16,a.trim),de(a,50,62,9,a.gem,.1,1.6),R(a,"M45 57q3 -3 7 -2",1.2,Ze,.9)):(E(a,"M50 40l15 22l-15 22l-15 -22z",a.trim,.2),oa(a,50,62,7)),de(a,50,39,2.6,a.trim,0,1.2)}function Zu(a){const e=kr(50,62,24,16);R(a,e,11),R(a,e,7,a.trim.base),R(a,e,2,Ds(a.trim),.9),E(a,"M39 48h22l-3 -9h-16z",a.trim,.2),oa(a,50,35,9)}function qc(a){E(a,"M16 40h44q6 0 8 4v12q-2 4 -8 4h-44q-4 0 -4 -4v-12q0 -4 4 -4z",_c,.35),E(a,"M20 37h24q3 0 3 3v20q0 3 -3 3h-24q-3 0 -3 -3v-20q0 -3 3 -3z",Uu,.25),R(a,"M22 50h20",2.2,aa.base,.95);for(const e of[51,56,61])R(a,`M${e} 41v18`,1.2,ge,.7);E(a,"M67 43h11v14h-11z",_c,.3),de(a,80,50,6,aa,.1,1.6),de(a,80,50,2.6,Sc,0,.8)}function Qu(a,e,t,o){de(a,e,t,o,zc,.1,1.8),E(a,kr(e,t,o*.86),aa,0,.9),de(a,e,t,o*.8,zc,0,.6);const s=Array.from({length:6},(n,r)=>{const i=Math.PI/6+r*Math.PI/3;return`${(e+Math.cos(i)*o*.52).toFixed(2)} ${(t+Math.sin(i)*o*.52).toFixed(2)}`});R(a,`M${s.join("L")}Z`,1.8,aa.base,.95),de(a,e,t,o*.24,Sc,0,.9)}const Us=wr(1.1),Rc={sword:a=>_e(a,Ne(38).multiply(At(0,-2)).multiply(Us),()=>Mr(a,!1)),greatsword:a=>_e(a,Ne(38).multiply(At(0,-3)).multiply(new DOMMatrix().scale(1,.95)),()=>Mr(a,!0)),dagger:a=>_e(a,Ne(38).multiply(Us),()=>Hu(a)),axe:a=>_e(a,Ne(32),()=>Cc(a,!1)),greataxe:a=>_e(a,Ne(32),()=>Cc(a,!0)),mace:a=>_e(a,Ne(32).multiply(Us),()=>Bu(a)),staff:a=>_e(a,Ne(30),()=>Tc(a)),wand:a=>_e(a,Ne(34).multiply(Us),()=>Ou(a)),bow:a=>_e(a,Ne(30).multiply(At(2,0)),()=>Ac(a)),cannon:a=>_e(a,Ne(-28).multiply(At(4,0)),()=>qc(a)),quiver:a=>_e(a,Ne(14),()=>Gu(a)),shield:a=>Pc(a),chest:a=>Ec(a,!1),robe:a=>Ec(a,!0),ring:Zu,focus:ju,helm:Wu,gloves:Ku,legs:Vu,boots:Yu,amulet:Xu};function Ju(a){const e=xe[a];return e?e.slot==="chest"?e.id==="robe"?"robe":"chest":e.slot==="weapon"||e.slot==="offhand"?e.type??"sword":e.slot:"ring"}let Wa=null;const Ns=new Map;function ef(a){const e=Ns.get(a);if(e)return e;if(!Wa){const o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none",Wa=document.createElementNS("http://www.w3.org/2000/svg","path"),o.appendChild(Wa),document.body.appendChild(o)}const t=[];for(const o of a.split(/(?=M)/)){const s=o.trim();if(!s)continue;Wa.setAttribute("d",s);const n=Wa.getTotalLength(),r=Math.max(6,Math.min(260,Math.ceil(n/1.1))),i=[];for(let l=0;l<=r;l++){const c=Wa.getPointAtLength(n*l/r);i.push({x:c.x,y:c.y})}t.push({pts:i,closed:/z\s*$/i.test(s)})}return Ns.size>4e3&&Ns.clear(),Ns.set(a,t),t}function Lc(a){const e=Array.from({length:64},()=>a()*2-1);return t=>{const o=Math.floor(t),s=t-o,n=s*s*(3-2*s),r=e[(o%64+64)%64],i=e[((o+1)%64+64)%64];return r+(i-r)*n}}function Do(a,e,t,o,s,n,r,i){const l=e.length;if(l<2)return;const c=Lc(i),d=Lc(i),p=[];for(let u=0;u<l;u++){const m=e[Math.max(0,u-1)],x=e[Math.min(l-1,u+1)],v=x.x-m.x,y=x.y-m.y,g=Math.hypot(v,y)||1,b=r*c(u*.09);p.push({x:e[u].x-y/g*b,y:e[u].y+v/g*b})}if(t){const u=Math.min(l-1,2+Math.floor(i()*4));for(let m=1;m<=u;m++)p.push({x:p[m].x+(i()-.5)*r,y:p[m].y+(i()-.5)*r})}a.strokeStyle=s,a.lineCap="round",a.lineJoin="round";const f=6;for(let u=0;u<p.length-1;u+=f){a.globalAlpha=n*(.84+.16*d(u*.05+7)),a.lineWidth=o*(.74+.4*(d(u*.04)*.5+.5)),a.beginPath(),a.moveTo(p[u].x,p[u].y);for(let m=u+1;m<=Math.min(p.length-1,u+f);m++)a.lineTo(p[m].x,p[m].y);a.stroke()}}function _r(a,e,t,o,s,n,r,i,l,c){const d=Math.cos(o),p=Math.sin(o),f=-p,u=d,m=(e.x0+e.x1)/2,x=(e.y0+e.y1)/2,v=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2+t,y=[new Path2D,new Path2D,new Path2D],g=t*2.4;for(let b=-v;b<=v;b+=t){if(c()>s)continue;const w=b+(c()-.5)*t*.6,k=m+f*w,_=x+u*w,S=y[Math.floor(c()*3)];let L=-v-c()*t*2,$=!1;for(;L<v;){const I=L+g*(.7+c()*.6),U=(L+I)/2;n(k+d*U,_+p*U)>c()?($||S.moveTo(k+d*L,_+p*L),S.lineTo(k+d*I+(c()-.5)*t*.18,_+p*I+(c()-.5)*t*.18),$=!0):$=!1,L=I}}a.strokeStyle=r,a.lineCap="round",y.forEach((b,w)=>{a.globalAlpha=i*(.6+w*.2),a.lineWidth=l*(.8+w*.22),a.stroke(b)})}function tf(a){const e={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const t of a)for(const o of t.pts)e.x0=Math.min(e.x0,o.x),e.y0=Math.min(e.y0,o.y),e.x1=Math.max(e.x1,o.x),e.y1=Math.max(e.y1,o.y);return e}function af(a,e,t,o,s){const n=new Path2D;n.addPath(new Path2D(e.d),e.m),a.save(),a.translate(o.mis,o.mis*.8),a.clip(n),a.globalAlpha=.2,a.fillStyle=e.mat.base,a.fill(n),_r(a,t,o.gap,vr,.96,()=>.93,e.mat.base,.92,o.lw,s);const r=(t.x0+t.x1)/2,i=(t.y0+t.y1)/2,l=((t.x1-t.x0)*Fs.x+(t.y1-t.y0)*Fs.y)/2||1,c=.45+e.shade;_r(a,t,o.gap*1.12,vr+.16,.92,(d,p)=>yc(-.2,.5,((d-r)*Fs.x+(p-i)*Fs.y)/l)*c,e.mat.deep,.8,o.lw,s),a.restore()}function $c(a,e,t=10){return Array.from({length:t+1},(o,s)=>({x:a.x+(e.x-a.x)*s/t,y:a.y+(e.y-a.y)*s/t}))}function of(a,e,t,o,s,n){a.globalAlpha=1,a.fillStyle=vc,a.fillRect(0,0,e,t);const r={common:0,magic:.55,rare:.7,legendary:.9,unique:.9}[o.rarity],i=e/2,l=t*.47,c=Math.min(e,t)*.48;if(r){for(let d=0;d<5;d++){const p=i+(n()-.5)*c*.25,f=l+(n()-.5)*c*.25,u=c*(.7+n()*.35),m=a.createRadialGradient(p,f,0,p,f,u);m.addColorStop(0,xc(o.rc,.13*r)),m.addColorStop(1,xc(o.rc,0)),a.globalAlpha=1,a.fillStyle=m,a.fillRect(0,0,e,t)}_r(a,{x0:0,y0:0,x1:e,y1:t},s.gap*1.1,vr,1,(d,p)=>r*yc(c*.95,c*.2,Math.hypot(d-i,p-l)),o.rc,.34,s.lw*1.15,n)}if(Fo(o.rarity))for(let d=0;d<10;d++){const p=d/10*Math.PI*2+.3+n()*.12,f=c*.72,u=c*(d%2?.86:.96);Do(a,$c({x:i+Math.cos(p)*f,y:l+Math.sin(p)*f},{x:i+Math.cos(p)*u,y:l+Math.sin(p)*u}),!1,s.pen*.6,o.rc,.45,s.wob,n)}for(let d=0;d<4;d++){const p=t-12+d*1.3,f=e*(.22-d*.04)*(.85+n()*.3);Do(a,$c({x:i-f,y:p},{x:i+f,y:p+(n()-.5)}),!1,s.lw*1.2,ge,.16,s.wob,n)}}function sf(a,e,t,o){const s=Math.floor(e*t/28);a.fillStyle=ge;for(let n=0;n<s;n++){a.globalAlpha=.02+o()*.05;const r=.3+o()*.5;a.fillRect(o()*e,o()*t,r,r*(.5+o()))}a.fillStyle=vc;for(let n=0;n<s*.6;n++){a.globalAlpha=.2+o()*.35;const r=.25+o()*.45;a.fillRect(o()*e,o()*t,r,r)}a.globalAlpha=1}function nf(a){const e=Math.min(2.8,Math.max(1.25,a*1.6));return{gap:e/a,lw:e*.62/a,pen:Math.min(2.6,Math.max(.95,a*1.4))/a,wob:.55,mis:.45,minW:.75/a}}function Fc(a,e,t,o,s,n){const r=document.createElement("canvas");r.width=e,r.height=t;const i=r.getContext("2d");if(!i)return r;const l=e/o;i.setTransform(l,0,0,l,0,0);const c=nf(l),d=Is(n^2654435769);of(i,o,s,a,c,d);for(const p of a.prims){const f=ef(p.d).map(u=>({closed:u.closed,pts:u.pts.map(m=>{const x=p.m.transformPoint(new DOMPoint(m.x,m.y));return{x:x.x,y:x.y}})}));if(p.t==="shape"){af(i,p,tf(f),c,d);for(const u of f)Do(i,u.pts,u.closed,c.pen*p.pen/2,ge,1,c.wob,d);if(d()<.4)for(const u of f)Do(i,u.pts,u.closed,c.pen*p.pen*.22,ge,.32,c.wob*1.8,d)}else{const u=Is($o(p.d)^n);for(const m of f)Do(i,m.pts,!1,Math.max(p.w,c.minW),p.color,p.alpha,c.wob*.8,u)}}return sf(i,o,s,d),r}function Ic(a,e,t,o,s,n){return{r:a,rarity:e,rc:t,cloth:o,trim:s,gem:n,prims:[],stack:[new DOMMatrix]}}const Hs=new Map;function Dc(a,e){const t=Hs.get(a);if(t)return t;const o=e();return Hs.size>300&&Hs.clear(),Hs.set(a,o),o}function Uc(a,e,t){return Dc(`${a.uid}|${a.base}|${a.rarity}|${e}|${t}`,()=>{const o=Is($o(a.uid+a.base)),s=ha[e][a.rarity],n=Ga(a.rarity==="unique"?"#7a3e6e":$u(o,Nu)),r=Fo(a.rarity)?wc:a.rarity==="rare"?Fu:Io,i=Ic(o,a.rarity,s,n,r,Ga(a.rarity==="common"?"#b9c1cc":s));return(Rc[Ju(a.base)]??Rc.ring)(i),Fc(i,t,t,100,100,$o(a.uid))})}function Nc(a,e,t,o){_e(a,At(e,t).multiply(new DOMMatrix().scale(o)),()=>{E(a,"M0 -26q16 12 11 26q-3 8 -11 10q-8 -2 -11 -10q-5 -14 11 -26z",xr,.12,1.6),E(a,"M0 -10q7 7 4 13q-1 4 -4 5q-3 -1 -4 -5q-3 -6 4 -13z",kc,0,1.2)})}const rf={warden:a=>{_e(a,At(20,-2).multiply(Ne(-32)),()=>Mr(a,!1)),_e(a,At(10,18).multiply(new DOMMatrix().scale(.72)),()=>Pc(a,0,4)),Nc(a,100,76,.7)},emberwright:a=>{_e(a,At(6,2).multiply(Ne(-14)),()=>Tc(a));for(let e=0;e<7;e++){const t=e/7*Math.PI*2+.4,o=78+Math.cos(t)*22,s=44+Math.sin(t)*26;e%2?E(a,`M${o} ${s-5}l3.4 5l-3.4 5l-3.4 -5z`,Iu,.1,1.2):de(a,o,s,3.4,xr,0,1.4)}Nc(a,78,54,.62)},cyborg:a=>{R(a,"M86 46L119 38",7,aa.base,.45),R(a,"M86 46L119 38",2.2,"#ffffff",.95),_e(a,At(-2,0).multiply(Ne(-14)),()=>qc(a)),Qu(a,84,74,18);for(const[e,t]of[[30,22],[44,14],[104,22],[18,80]])E(a,`M${e} ${t-5}l3 5l-3 5l-3 -5z`,aa,.05,1.1);R(a,"M10 30h10l6 -6h12",1.3,aa.deep,.8),R(a,"M58 92h12l5 -5",1.3,aa.deep,.8)},strider:a=>{_e(a,At(18,0).multiply(Ne(-6)),()=>Ac(a)),R(a,"M28 50L104 50",2.2,yt.deep),E(a,"M104 50l-9 -5v10z",it,.1,1.4),E(a,"M28 50l-7 -5l3 5l-3 5z",Mc,.1,1.2),E(a,"M90 84q4 -14 18 -14q-2 14 -18 14z",Du,.2,1.4),R(a,"M90 84l12 -9",1,ge,.6)}};
/* 創角卡角色肖像：同入遊戲後人物同一輪廓／髮型／服裝／武器／主色，
   唔再用武器圖示代替角色。look 有值時跟玩家揀嘅衣／髮色。 */
function svClassArt(id, size, look) {
  const c = document.createElement("canvas");
  c.width = size; c.height = Math.round(size * 100 / 120);
  const x = c.getContext("2d");
  if (!x) return c;
  x.setTransform(size / 120, 0, 0, size / 120, 0, 0);
  const defLook = Xc[id] || { tunic: 0, hair: 0 };
  const lk = look || defLook;
  const rgb = a => `rgb(${a[0]},${a[1]},${a[2]})`;
  const tunic = rgb((Un[lk.tunic] || Un[defLook.tunic]).rgb);
  const hair = rgb((Nn[lk.hair] || Nn[defLook.hair]).rgb);
  const acc = rgb(Ie[id].pencils[1].map(v => Math.round(v * 255)));
  const skin = "#eed0a4", metal = "#c3c9d4", wood = "#a97c50";
  const INK = "rgba(62,44,26,.78)";
  x.fillStyle = "#f4ecd8"; x.fillRect(0, 0, 120, 100);
  x.fillStyle = "#dfe3c8";
  x.beginPath(); x.moveTo(0, 78); x.quadraticCurveTo(34, 62, 66, 76);
  x.quadraticCurveTo(96, 86, 120, 74); x.lineTo(120, 100); x.lineTo(0, 100);
  x.closePath(); x.fill();
  x.fillStyle = "rgba(98,76,44,.25)";
  x.beginPath(); x.ellipse(60, 93, 26, 4.5, 0, 0, Math.PI * 2); x.fill();
  x.lineJoin = "round"; x.lineCap = "round";
  const poly = (pts, fill) => {
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.closePath(); x.fillStyle = fill; x.fill();
    x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke();
  };
  const circ = (cx, cy, r, fill) => {
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fillStyle = fill; x.fill();
    x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke();
  };
  const limb = (x1, y1, x2, y2, w, col) => {
    x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2);
    x.strokeStyle = col; x.lineWidth = w; x.stroke();
    x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2);
    x.strokeStyle = INK; x.lineWidth = 1; x.globalAlpha = .35; x.stroke();
    x.globalAlpha = 1;
  };
  const head = (cy) => {
    circ(60, cy, 15, skin);
    x.fillStyle = "#3d2c1c";
    x.beginPath(); x.arc(54.5, cy + 1, 1.7, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(65.5, cy + 1, 1.7, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(60, cy + 5, 3.4, .15 * Math.PI, .85 * Math.PI);
    x.strokeStyle = "#3d2c1c"; x.lineWidth = 1.5; x.stroke();
  };
  const hairCap = (cy) => {
    x.beginPath(); x.arc(60, cy - 2, 15.5, Math.PI * 1.02, Math.PI * 1.98);
    x.quadraticCurveTo(60, cy - 9, 44.5, cy - 2); x.closePath();
    x.fillStyle = hair; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8;
    x.stroke();
  };
  const legs = (bootTop) => {
    limb(54, 74, 52, 90, 7, "#5d5148"); limb(66, 74, 68, 90, 7, "#5d5148");
    limb(52, bootTop, 52, 91, 8, "#7a4a2e"); limb(68, bootTop, 68, 91, 8, "#7a4a2e");
  };
  if (id === "warden") {
    limb(74, 30, 84, 52, 7, hair); /* 馬尾 */
    legs(82);
    poly([[45, 46], [75, 46], [79, 78], [41, 78]], tunic);
    x.fillStyle = acc; x.fillRect(43, 66, 34, 5);
    x.strokeStyle = INK; x.lineWidth = 1.4; x.strokeRect(43, 66, 34, 5);
    limb(47, 50, 34, 64, 8, tunic); limb(73, 50, 84, 60, 8, tunic);
    circ(33, 66, 13, acc); circ(33, 66, 6.5, "#f4ecd8");
    limb(84, 60, 98, 30, 5, metal); limb(79, 52, 90, 58, 3.4, wood);
    head(31); hairCap(31);
    x.beginPath(); x.arc(60, 45, 11, .1 * Math.PI, .9 * Math.PI);
    x.strokeStyle = acc; x.lineWidth = 6; x.stroke();
    poly([[68, 47], [76, 60], [69, 62], [64, 50]], acc);
  } else if (id === "emberwright") {
    poly([[60, 34], [86, 92], [70, 92], [58, 48]], acc); /* 披風 */
    poly([[48, 44], [72, 44], [82, 92], [38, 92]], tunic);
    x.beginPath(); x.moveTo(46, 64); x.lineTo(74, 64);
    x.strokeStyle = acc; x.lineWidth = 5; x.stroke();
    limb(49, 50, 38, 66, 8, tunic); limb(71, 50, 82, 62, 8, tunic);
    limb(84, 24, 84, 92, 4, wood);
    x.beginPath(); x.arc(84, 19, 9, 0, Math.PI * 2);
    x.fillStyle = "rgba(255,150,60,.35)"; x.fill();
    circ(84, 19, 5.5, "#ff9a3c");
    x.beginPath(); x.arc(60, 30, 18.5, Math.PI * .92, Math.PI * 2.08);
    x.lineTo(77, 50); x.quadraticCurveTo(60, 42, 43, 50); x.closePath();
    x.fillStyle = acc; x.fill();
    x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke();
    head(31);
    x.beginPath(); x.arc(60, 30, 16.5, Math.PI * 1.05, Math.PI * 1.95);
    x.strokeStyle = acc; x.lineWidth = 5; x.stroke();
    limb(46, 36, 45, 54, 6, hair); limb(74, 36, 75, 54, 6, hair);
  } else if (id === "strider") {
    poly([[52, 40], [72, 34], [80, 78], [64, 80]], acc); /* 短斗篷 */
    limb(52, 42, 70, 66, 8, wood); /* 箭袋 */
    legs(78);
    poly([[49, 46], [71, 46], [74, 76], [46, 76]], tunic);
    x.fillStyle = acc; x.fillRect(47, 64, 26, 5);
    x.strokeStyle = INK; x.lineWidth = 1.4; x.strokeRect(47, 64, 26, 5);
    limb(50, 50, 36, 58, 7, tunic); limb(70, 50, 82, 64, 7, tunic);
    x.beginPath(); x.arc(30, 58, 24, -1.15, 1.15);
    x.strokeStyle = wood; x.lineWidth = 4; x.stroke();
    const bx = 30 + 24 * Math.cos(1.15), by = 58 + 24 * Math.sin(1.15);
    limb(bx, 58 - (by - 58), bx, by, 1.4, "#8a94a6");
    limb(82, 64, 94, 78, 4, metal);
    x.beginPath(); x.arc(60, 30, 18, Math.PI * .95, Math.PI * 2.05);
    x.lineTo(75, 46); x.quadraticCurveTo(60, 39, 45, 46); x.closePath();
    x.fillStyle = acc; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8;
    x.stroke();
    head(31);
    x.beginPath(); x.arc(60, 30, 16, Math.PI * 1.05, Math.PI * 1.95);
    x.strokeStyle = acc; x.lineWidth = 5; x.stroke();
    hairCap(34);
  } else { /* cyborg */
    limb(54, 74, 52, 90, 9, "#5d6879"); limb(66, 74, 68, 90, 9, "#5d6879");
    limb(52, 82, 52, 91, 10, "#474e5a"); limb(68, 82, 68, 91, 10, "#474e5a");
    poly([[44, 44], [76, 44], [74, 76], [46, 76]], tunic);
    circ(45, 47, 9, acc); circ(75, 47, 9, acc);
    circ(60, 58, 6, "#59e6f2");
    limb(46, 52, 34, 68, 9, acc);
    poly([[72, 52], [88, 56], [96, 68], [80, 72], [70, 64]], metal);
    circ(94, 67, 5, "#59e6f2");
    x.beginPath();
    if (x.roundRect) x.roundRect(44, 14, 32, 34, 9); else x.rect(44, 14, 32, 34);
    x.fillStyle = metal; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8;
    x.stroke();
    x.beginPath();
    if (x.roundRect) x.roundRect(48, 28, 24, 7, 3.5); else x.rect(48, 28, 24, 7);
    x.fillStyle = "#59e6f2"; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.4;
    x.stroke();
    limb(72, 16, 80, 4, 2.4, metal); circ(81, 4, 3, "#59e6f2");
    x.fillStyle = acc; x.fillRect(50, 40, 20, 4);
  }
  return c;
}

function lf(a,e){return Dc(`class|${a}|${e}`,()=>{const t=Ie[a].pencils,o=Ic(Is($o(a)),"legendary",br(t[0]),Ga(br(t[0])),wc,Ga(br(t[1])));return rf[a](o),Fc(o,e,Math.round(e*100/120),120,100,$o(a))})}const sa=({svg:a,class:e})=>h("span",{class:`ico ${e??""}`,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:a}}),Bs=a=>ha[W().settings.colorVision][a];function zr({paint:a,deps:e,class:t}){const o=St(null);return Bl(()=>{const s=o.current;if(!s)return;const n=Math.max(24,Math.round((s.clientWidth||64)*Math.min(3,window.devicePixelRatio||1))),r=a(n);s.width!==r.width&&(s.width=r.width),s.height!==r.height&&(s.height=r.height);const i=s.getContext("2d");i&&(i.clearRect(0,0,s.width,s.height),i.drawImage(r,0,0))},[e]),h("canvas",{ref:o,class:t,"aria-hidden":"true"})}function Bt(a){const e=St(null);return Xe(()=>{const t=e.current?.querySelector("[data-autofocus], .body button:not(:disabled), .body input, .body select");t&&W().input.lastDevice!=="mouse"&&t.focus({preventScroll:!0})},[]),h("section",{ref:e,class:`panel plate ${a.side??""} ${a.wide?"wide":""} p-${a.id}`,role:"dialog","aria-label":a.title,children:[h("header",{children:[h("h2",{children:a.title}),h("div",{class:"head-actions",children:[a.actions,h("button",{type:"button",class:"x","aria-label":`關閉${a.title}`,onClick:()=>Ma(a.id),children:"×"})]})]}),h("div",{class:"body",children:a.children})]})}function Hc(a,e=!1){return{onPointerEnter:t=>{P.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:a,wide:e}},onPointerLeave:()=>{P.tip.value=null},onFocus:t=>{P.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:a,wide:e}},onBlur:()=>{P.tip.value=null}}}function cf(){const a=P.tip.value,e=St(null),[t,o]=De({x:-9999,y:-9999});return Bl(()=>{if(!a||!e.current)return;const s=a.rect,n=e.current.getBoundingClientRect();let r=s.right+10,i=s.top;r+n.width>innerWidth-8&&(r=s.left-n.width-10),r<8&&(r=Math.max(8,Math.min(innerWidth-n.width-8,s.left))),(r===s.left||r<s.left&&r+n.width>s.left)&&(i=s.bottom+8),i+n.height>innerHeight-8&&(i=Math.max(8,innerHeight-n.height-8)),o({x:r,y:i})},[a]),a?h("div",{ref:e,class:`tooltip plate ${a.wide?"wide":""}`,role:"tooltip",style:{left:`${t.x}px`,top:`${t.y}px`},children:a.render()}):null}function Bc({item:a,compare:e=!0,worn:t=!1}){const o=W(),s=o.player.char,n=xe[a.base],r=Oi(a),i=ji(a),l=$d(a),c=Fd(a),d=Ki(Ie[s.classId],a,s.level),p=o.controls.showLabels||o.input.held("AltLeft"),f=e&&!t?_h(s,a):null,u=e&&!t&&d.ok?Eu(s,a):[],m=a.unique?qi[a.unique]:null;return h("div",{class:"itip",style:{"--rc":Bs(a.rarity)},children:[h("div",{class:"itip-head",children:[h(zr,{class:"itip-art",deps:`${a.uid}|${a.rarity}|${o.settings.colorVision}`,paint:x=>Uc(a,o.settings.colorVision,x)}),h("div",{children:[h("div",{class:"itip-name",children:vt(a)}),h("div",{class:"itip-type",children:[uo[a.rarity].name," ",qn(a),n?.hands===2?" · 雙手":""]}),h("div",{class:"itip-power",children:["物品強度 ",$a(a)]})]})]}),r&&h("div",{class:"itip-main",children:[h("b",{children:[r.min,"–",r.max]})," 傷害／擊 · ",r.speed.toFixed(2)," 次攻擊／秒"]}),i>0&&h("div",{class:"itip-main",children:[h("b",{children:i})," armor"]}),l.length>0&&h("ul",{class:"itip-affixes",children:l.map(x=>h("li",{class:x.implicit?"implicit":x.greater?"greater":"",children:[x.text,p&&x.range?h("span",{class:"dim",children:[" [",x.range,"]"]}):null,x.greater?h("span",{class:"sr",children:"（近乎完美的數值）"}):null]}))}),c&&h("p",{class:"itip-legend",children:c}),m&&h("p",{class:"itip-flavor",children:["“",m.flavor,"”"]}),h("div",{class:"itip-foot",children:[h("span",{class:d.ok?"dim":"bad",children:d.ok?`需要等級 ${Hi(a)}`:d.reason}),h("span",{class:"coin",children:po(a)})]}),a.junk&&h("div",{class:"bad",children:"已標記為雜物"}),u.length>0&&h("div",{class:"itip-compare",children:[h("div",{class:"label",children:f?`與${vt(f)}比較`:"若已裝備"}),h("ul",{children:u.map(x=>h("li",{class:x.after>x.before===x.better?"good":"bad",children:[qu(x)," ",x.label]}))})]}),!p&&l.some(x=>x.range)&&h("div",{class:"dim small",children:"按住 Alt 鍵查看每條詞綴的可能範圍。"})]})}function Sr(a){const{item:e}=a,t=Hc(()=>e?h(Bc,{item:e,worn:a.worn}):h("span",{children:a.empty??"空"}),!0);return e?h("button",{type:"button",class:`cell r-${e.rarity} ${a.selected?"sel":""} ${a.worn?"worn":""} ${e.junk?"junk":""} ${a.dim?"dim":""}`,style:{"--rc":Bs(e.rarity)},"aria-label":`${a.label?a.label+": ":""}${vt(e)}，${uo[e.rarity].name}，物品強度 ${$a(e)}`,"aria-pressed":a.selected,"data-index":a.index,onClick:a.onClick,onDblClick:a.onUse,onContextMenu:o=>{o.preventDefault(),a.onUse?.()},...t,children:[h(zr,{class:"art",deps:`${e.uid}|${e.rarity}|${W().settings.colorVision}`,paint:o=>Uc(e,W().settings.colorVision,o)}),e.fresh&&h("span",{class:"new","aria-hidden":"true",children:"✦"})]}):h("button",{type:"button",class:`cell empty ${a.selected?"sel":""}`,"aria-label":a.label?`${a.label}：空`:"空",onClick:a.onClick,"data-index":a.index,children:a.empty&&h(sa,{svg:ta(a.empty,"#e8e2d4"),class:"ghost"})})}function qe({label:a,hint:e,value:t,onChange:o}){return h("label",{class:"setting toggle",children:[h("span",{children:[h("strong",{children:a}),e&&h("small",{children:e})]}),h("input",{type:"checkbox",role:"switch",checked:t,onChange:s=>o(s.currentTarget.checked)}),h("i",{"aria-hidden":"true"})]})}function He({label:a,hint:e,value:t,min:o,max:s,step:n,onChange:r,fmt:i}){const l=i?i(t):`${Math.round(t*100)}%`;return h("label",{class:"setting slider",children:[h("span",{children:[h("strong",{children:a}),e&&h("small",{children:e})]}),h("input",{type:"range",min:o,max:s,step:n,value:t,"aria-valuetext":l,onInput:c=>r(+c.currentTarget.value)}),h("output",{children:l})]})}function wt({label:a,hint:e,value:t,options:o,onChange:s}){return h("div",{class:"setting choice",role:"radiogroup","aria-label":a,children:[h("span",{children:[h("strong",{children:a}),e&&h("small",{children:e})]}),h("div",{class:"chips",children:o.map(([n,r])=>h("button",{type:"button",role:"radio","aria-checked":n===t,class:`chip ${n===t?"on":""}`,onClick:()=>s(n),children:r}))})]})}function df({tabs:a,value:e,onChange:t,label:o}){return h("div",{class:"tabs",role:"tablist","aria-label":o,children:a.map(([s,n])=>h("button",{type:"button",role:"tab","aria-selected":s===e,class:`tab ${s===e?"on":""}`,onClick:()=>t(s),onKeyDown:r=>{const i=a.findIndex(([l])=>l===e);(r.key==="ArrowDown"||r.key==="ArrowRight")&&(r.preventDefault(),t(a[(i+1)%a.length][0])),(r.key==="ArrowUp"||r.key==="ArrowLeft")&&(r.preventDefault(),t(a[(i-1+a.length)%a.length][0]))},children:n}))})}function hf(){const a=P.confirm.value,e=St(null);return Xe(()=>{e.current?.focus()},[a]),a?h("div",{class:"scrim",onClick:t=>{t.target===t.currentTarget&&(P.confirm.value=null)},children:h("section",{class:"confirm plate",role:"alertdialog","aria-modal":"true","aria-label":a.title,children:[h("h2",{children:a.title}),h("p",{children:a.body}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>P.confirm.value=null,children:a.no??"取消"}),h("button",{ref:e,type:"button",class:`btn ${a.danger?"danger":"primary"}`,onClick:()=>{P.confirm.value=null,a.onYes()},children:a.yes})]})]})}):null}const _a=(a,e,t,o,s=!1)=>{P.confirm.value={title:a,body:e,yes:t,onYes:o,danger:s}};function uf(a){const e=W(),t=e.player.char,o=e.touch,s=e.input.lastDevice==="pad",n=Qt(t.bar[0]??"")?.name??"你的第一個技能",r=Qt(t.bar[1]??"")?.name??"你的第二個技能",i=pt;switch(a){case"walk":return o?"推搖桿走向圓環，或點按那裏的地面。":s?"推左搖桿走向圓環。":"點擊地面走向圓環。W A S D 亦可行走。";case"look":return o?"拖曳畫面轉動視角。雙指縮放。":s?"推右搖桿轉動視角。":"按住滑鼠右鍵拖曳轉動視角。滾輪縮放。";case"fight":return o?`點按大按鈕，以${n}攻擊芽靈。`:s?`按 ${i("interact")} 以${n}攻擊芽靈。`:`點擊芽靈，以${n}攻擊它。`;case"skill":return o?`點按有圈的按鈕：${r}。`:`按 ${i("slot2")} 使用${r}。`;case"bounty":return o?"點按守望者，從其懸賞板接取懸賞。":"點擊守望者，從其懸賞板接取懸賞。";case"tip:dodge":return`地上的排線表示攻擊即將落下。離開該處，或按 ${o?"「閃避」按鈕":i("evade")} 翻滾穿過。`;case"tip:tonic":return o?"生命偏低：點按紅色藥瓶。":`生命偏低：按 ${i("potion")} 喝藥劑。`;case"tip:points":return o?"有一點技能點可用：開啟技能樹。":`有一點技能點可用：按 ${i("skills")} 開啟技能樹。`;case"tip:loot":return o?"你找到了裝備：開啟背包穿上它。":`你找到了裝備：按 ${i("inventory")} 比較並穿上。`;default:return""}}const Oc={fight:[null,".slot.act"],skill:[".slot.s1",".slot.s0"],"tip:tonic":[".slot.d0",".slot.d0"],"tip:dodge":[".slot.d1",".slot.d1"],"tip:points":["#menu button:nth-child(3)","#menu button:nth-child(3)"],"tip:loot":["#menu button:nth-child(2)","#menu button:nth-child(2)"]};function jc(){const a=W(),e=P.guide.value;return Xe(()=>{document.body.classList.toggle("guiding",!!e);const t=e&&Oc[e.id]&&Oc[e.id][a.touch?1:0],o=t?document.querySelector(t):null;return o?.setAttribute("data-hint","1"),()=>o?.removeAttribute("data-hint")},[e]),Xe(()=>a.bus.on("guide:done",t=>{t.quiet||(t.skipped?re("已跳過第一步教學。選單中有教學。"):Ae("你已熟悉道路","按 Esc 鍵開啟選單與玩法說明。",4))}),[]),e?h("section",{id:"guide",class:`plate ${e.tip?"tip":""}`,"aria-label":"下一步嘗試",children:[h("div",{class:"words",children:[!e.tip&&h("div",{class:"label",children:["第一步 · ",(e.index??0)+1,"／",e.total]}),h("p",{role:"status","aria-live":"polite",children:uf(e.id)})]}),!e.tip&&h("button",{type:"button",class:"btn","aria-label":"跳過第一步教學",onClick:()=>a.bus.emit("guide:skip"),children:"跳過"})]}):null}function ff(){const a=W(),[e,t]=De(null);return Xe(()=>a.bus.on("frame",()=>{const o=P.guide.value,s=o&&(o.entity||o.at);if(!s){Ka.current&&t(Ka.current=null);return}const n=a.camera,r=a.renderer.size.cssW,i=a.renderer.size.cssH,l=n.project(s.x,s.y+(s.height||0)*.6,s.z);if(l&&l.x>.07&&l.x<.93&&l.y>.12&&l.y<.9){Ka.current&&t(Ka.current=null);return}let c,d;if(l)c=(l.x-.5)*r,d=(l.y-.5)*i;else{const m=a.player,x=s.x-m.x,v=s.z-m.z,y=n.fwd,g=Math.hypot(y[0],y[2])||1;c=x*n.right[0]+v*n.right[2],d=-(x*y[0]+v*y[2])/g}const p=Math.hypot(c,d)||1,f=Math.min((r/2-46)/Math.abs(c/p||1e-6),(i/2-46)/Math.abs(d/p||1e-6)),u=`translate(${(r/2+c/p*f).toFixed(1)}px, ${(i/2+d/p*f).toFixed(1)}px) translate(-50%, -50%) rotate(${Math.atan2(d,c).toFixed(3)}rad)`;u!==Ka.current&&t(Ka.current=u)}),[]),e?h("div",{id:"guide-arrow","aria-hidden":"true",style:{transform:e},children:h("svg",{viewBox:"0 0 44 44",children:[h("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#f1ebdc","stroke-width":"9","stroke-linecap":"round","stroke-linejoin":"round"}),h("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#d64634","stroke-width":"4.5","stroke-linecap":"round","stroke-linejoin":"round"})]})}):null}const Ka={current:null},pf=[[5,"黎明"],[8,"上午"],[12,"正午"],[17,"下午"],[20,"黃昏"],[24,"夜晚"]],mf=["slot1","slot2","slot3","slot4","slot5","slot6"],na=a=>`scaleX(${Math.max(0,Math.min(1,a)).toFixed(3)})`;function pt(a){const e=W();if(e.input.lastDevice==="pad")return os(e.settings.pad[a]);const t=e.settings.keys[a][0];return t==="Mouse0"?"左鍵":t==="Mouse2"?"右鍵":t==="Mouse1"?"中鍵":io(t)}function gf(){const a=W(),e=a.player,t=e.char,o=e.build.cls.resource,s=t.level>=Jt?1:t.xp/ds(t.level),n=t.journey.boon,r=e.statuses.filter(i=>i.id!=="warded"||e.barrier>0);return h("section",{id:"status",class:"plate","aria-label":"你的英雄",children:[h("div",{class:"badge",title:"等級",children:t.level}),h("div",{class:"bars",children:[h("div",{class:"who",children:[h("span",{id:"pname",children:t.name}),n&&h("span",{class:"boon",children:[It[n.id]?.name," ",Math.floor(n.left/60),":",String(Math.max(0,Math.ceil(n.left)%60)).padStart(2,"0")]}),h("span",{class:"coin",title:"閃金",children:t.gold})]}),h("div",{class:"meter",children:[h(sa,{svg:ta("heart","#d8584a")}),h("div",{class:`bar hp ${a.low?"low":""}`,role:"meter","aria-label":"生命","aria-valuemin":0,"aria-valuemax":e.maxHp,"aria-valuenow":Math.ceil(e.hp),children:[h("i",{style:{transform:na(e.hp/e.maxHp)}}),e.barrier>0&&h("i",{class:"ward",style:{transform:na(e.barrier/e.maxHp)}})]}),h("b",{children:[Math.ceil(e.hp)," / ",e.maxHp]})]}),h("div",{class:"meter",children:[h(sa,{svg:ta("orb",o.color)}),h("div",{class:"bar res",style:{"--res":o.color},role:"meter","aria-label":o.name,"aria-valuemin":0,"aria-valuemax":e.build.derived.maxResource,"aria-valuenow":Math.floor(e.resource),children:h("i",{style:{transform:na(e.resource/e.build.derived.maxResource)}})}),h("b",{children:[Math.floor(e.resource)," ",o.name]})]}),h("div",{class:"meter",children:[h("span",{class:"food-ico","aria-hidden":"true",children:"食"}),h("div",{class:`bar food ${t.survival.hunger<=25?"low":""}`,role:"meter","aria-label":"飽食度","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.floor(t.survival.hunger),children:h("i",{style:{transform:na(t.survival.hunger/100)}})}),h("b",{children:["飽食 ",Math.floor(t.survival.hunger)]})]}),h("div",{class:"bar xp",role:"meter","aria-label":"距離下一等級的經驗","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(s*100),children:h("i",{style:{transform:na(s)}})}),r.length>0&&h("ul",{class:"buffs","aria-label":"你身上的效果",children:r.map(i=>{const l=wo[i.id];return h("li",{class:l.kind,title:`${l.name}: ${l.desc}`,children:[h("span",{class:"nm",children:[l.name,i.stacks>1?` ×${i.stacks}`:""]}),h("span",{class:"t",style:{transform:na(i.left/i.dur)}})]})})})]})]})}function vf(){const a=W(),e=a.player,t=e.target&&e.target.kind==="monster"&&!e.target.dead?e.target:null,s=a.monsters.find(r=>r.boss&&!r.dead&&r.ai.provoked)??t;if(!s)return null;const n=s.affixes.map(r=>ps[r]?.name).filter(Boolean).join(" · ");return h("section",{id:"target",class:`plate ${s.boss?"boss":""}`,"aria-label":"你的目標",children:[h("div",{class:"who",children:[h("span",{children:s.name}),h("span",{class:"dim",children:["等級 ",s.level]})]}),n&&h("div",{class:"affixes",children:n}),h("div",{class:"bar hp",role:"meter","aria-label":`${s.name} 生命`,"aria-valuemin":0,"aria-valuemax":s.maxHp,"aria-valuenow":Math.ceil(s.hp),children:[h("i",{style:{transform:na(s.hp/s.maxHp)}}),s.barrier>0&&h("i",{class:"ward",style:{transform:na(s.barrier/s.maxHp)}})]})]})}function bf(){const a=W(),e=a.player,t=a.zones.progress;let o=a.biome.name;if(t)o=a.zones.dungeonName??o;else{const n=a.world.sites.near(e.x,e.z);n&&Math.hypot(n.x-e.x,n.z-e.z)<n.clear+6&&(o=n.name)}const s=t?t.cleared?"已清除":`尚餘 ${Math.max(0,t.total-t.killed)}`:pf.find(n=>a.hour<n[0])?.[1]??"夜晚";return h("section",{id:"compass","aria-label":"地圖與地點",children:[h("button",{type:"button",id:"map-ring",title:"地圖與路石","aria-label":`地圖：路石與已發現地點，按鍵 ${pt("map")}`,onClick:n=>{hr("map"),n.detail&&n.currentTarget.blur()}}),h("div",{id:"place",class:"plate small",children:[h("span",{id:"zone",children:o}),h("span",{id:"clock",class:"dim",children:s})]})]})}function Gc(){const a=W(),e=a.player.char.journey,t=a.zones.progress,o=[];return t&&o.push(t.cleared?"首領已被擊殺。準備好便離開。":t.bossAlive?"尋找並擊殺墨縛者":"清除大廳"),e.bounty&&o.push(a.bounties.track(e.bounty)),o.length?h("section",{id:"tracker",class:"plate small","aria-label":"目標",children:[h("div",{class:"label",children:t?"地牢":"懸賞"}),o.map(s=>h("div",{class:"tracker-text",children:s}))]}):null}function Wc(){return h("section",{id:"log",role:"log","aria-live":"polite","aria-label":"訊息",children:P.log.value.map(a=>h("p",{class:a.old?"old":"",dangerouslySetInnerHTML:{__html:a.html}},a.id))})}function xf(){const a=P.toast.value,[e,t]=De(0);return Xe(()=>{if(!a)return;t(a.id);const o=setTimeout(()=>t(0),a.seconds*1e3);return()=>clearTimeout(o)},[a?.id]),h("div",{id:"toast",class:`plate ${a&&e===a.id?"show":""}`,role:"status","aria-live":"polite",children:a&&h(he,{children:[h("strong",{children:a.title}),a.sub&&h("span",{children:a.sub})]})})}function Kc(){const a=P.prompt.value;return a?h("section",{id:"prompt",class:"plate","aria-live":"polite",children:[h("button",{type:"button",class:"key",onClick:()=>W().zones.interact(),children:a.key})," ",a.text]}):null}function Vc(){const a=W(),e=a.survival,t=e.state,o=e.nearNode?{wood:"樹木",stone:"岩石",berry:"漿果叢"}[e.nearNode.kind]:null,s=t.wood>=3&&t.stone>=2,n=a.env.night>.5,r=e.nearFire?`營火還剩 ${Math.ceil(e.nearFire.left)} 秒${n?"・回復中":""}`:n?"夜晚近營火較安全":"附近未有營火",i=l=>c=>{l();const d=c.currentTarget;c.detail&&d.blur()};return h("section",{id:"survival",class:"plate","aria-label":"生存物品欄",children:[e.warnMsg&&a.time<e.warnUntil?h("div",{class:"sv-warn",role:"alert",children:e.warnMsg}):null,h("div",{class:"sv-head",children:[h("strong",{children:"隨身物品欄"}),h("span",{class:"dim",children:`已存活 ${t.days??1} 天・野狼倒數 ${t.nextHound??3} 天・${r}`})]}),h("div",{class:"sv-items",children:[h("button",{type:"button",class:"sv-item","aria-label":`木頭 ${t.wood}，建造營火與添柴用`,onClick:i(()=>{e.msg=`木頭 ×${t.wood}：建造營火要 3 根，添柴每根延長 30 秒。`}),children:[h("span",{class:"sv-ico wood","aria-hidden":"true"}),h("span",{children:"木頭"}),h("b",{children:t.wood})]}),h("button",{type:"button",class:"sv-item","aria-label":`石頭 ${t.stone}，建造營火用`,onClick:i(()=>{e.msg=`石頭 ×${t.stone}：建造營火要 2 塊。`}),children:[h("span",{class:"sv-ico stone","aria-hidden":"true"}),h("span",{children:"石頭"}),h("b",{children:t.stone})]}),h("button",{type:"button",class:"sv-item","aria-label":`漿果 ${t.berry}，撳下食用回復 20 點飽食度`,onClick:i(()=>e.eat("berry")),children:[h("span",{class:"sv-ico berry","aria-hidden":"true"}),h("span",{children:"漿果"}),h("b",{children:t.berry})]}),h("button",{type:"button",class:"sv-item","aria-label":`烤漿果 ${t.roasted}，撳下食用回復 35 點飽食度`,onClick:i(()=>e.eat("roasted")),children:[h("span",{class:"sv-ico roasted","aria-hidden":"true"}),h("span",{children:"烤漿果"}),h("b",{children:t.roasted})]}),h("button",{type:"button",class:"sv-item","aria-label":`生肉 ${t.meat??0}，不可直接食用，到營火烤成熟肉`,onClick:i(()=>e.eat("meat")),children:[h("span",{class:"sv-ico meat","aria-hidden":"true"}),h("span",{children:"生肉"}),h("b",{children:t.meat??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`熟肉 ${t.cooked??0}，撳下食用回復 50 點飽食度`,onClick:i(()=>e.eat("cooked")),children:[h("span",{class:"sv-ico cooked","aria-hidden":"true"}),h("span",{children:"熟肉"}),h("b",{children:t.cooked??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`異變獸肉 ${t.monsterMeat??0}，警告：直接食用會扣血，可保留作誘餌或材料`,onClick:i(()=>e.eat("monsterMeat")),children:[h("span",{class:"sv-ico mmonster","aria-hidden":"true"}),h("span",{children:"異變獸肉"}),h("b",{children:t.monsterMeat??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`生命果實 ${t.fruit??0}，撳下食用回復生命`,onClick:i(()=>e.eat("fruit")),children:[h("span",{class:"sv-ico fruit","aria-hidden":"true"}),h("span",{children:"生命果實"}),h("b",{children:t.fruit??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`強效治療藥 ${t.healPotion??0}，撳下食用恢復 50 生命`,onClick:i(()=>e.eat("healPotion")),children:[h("span",{class:"sv-ico fruit","aria-hidden":"true"}),h("span",{children:"強效治療藥"}),h("b",{children:t.healPotion??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`野味肉丸 ${t.meatball??0}，撳下食用加 75 飽食與 25 生命`,onClick:i(()=>e.eat("meatball")),children:[h("span",{class:"sv-ico cooked","aria-hidden":"true"}),h("span",{children:"野味肉丸"}),h("b",{children:t.meatball??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`濃墨結晶 ${t.nightmareFuel??0}，墨影遊魂掉落，煉金材料`,onClick:i(()=>{e.msg="濃墨結晶 ×"+(t.nightmareFuel??0)+"：墨影遊魂掉落，煉金材料。"}),children:[h("span",{class:"sv-ico fruit","aria-hidden":"true"}),h("span",{children:"濃墨結晶"}),h("b",{children:t.nightmareFuel??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`發光蘑菇 ${t.mushroom??0}，撳下食用回復心神與飽食`,onClick:i(()=>e.eat("mushroom")),children:[h("span",{class:"sv-ico fruit","aria-hidden":"true"}),h("span",{children:"發光蘑菇"}),h("b",{children:t.mushroom??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`金礦石 ${t.goldOre??0}，金工具與精煉工坊材料`,onClick:i(()=>{e.msg="金礦石 ×"+(t.goldOre??0)+"：金工具與精煉工坊材料。"}),children:[h("span",{class:"sv-ico stone","aria-hidden":"true"}),h("span",{children:"金礦石"}),h("b",{children:t.goldOre??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`精密機芯 ${t.gear??0}，古銅機兵掉落，煉金材料`,onClick:i(()=>{e.msg="精密機芯 ×"+(t.gear??0)+"：古銅機兵掉落，煉金材料。"}),children:[h("span",{class:"sv-ico stone","aria-hidden":"true"}),h("span",{children:"精密機芯"}),h("b",{children:t.gear??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`蘆葦 ${t.reed??0}，沼澤稀有材料，保暖衣材料`,onClick:i(()=>{e.msg="蘆葦 ×"+(t.reed??0)+"：沼澤稀有材料，保暖衣材料。"}),children:[h("span",{class:"sv-ico berry","aria-hidden":"true"}),h("span",{children:"蘆葦"}),h("b",{children:t.reed??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`鮮魚 ${t.fish??0}，撳下食用回復 25 飽食`,onClick:i(()=>e.eat("fish")),children:[h("span",{class:"sv-ico meat","aria-hidden":"true"}),h("span",{children:"鮮魚"}),h("b",{children:t.fish??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`保暖衣 ${t.warmCoat??0}，冬季體溫下降減半`,onClick:i(()=>{e.msg="保暖衣 ×"+(t.warmCoat??0)+"：冬季體溫下降減半。"}),children:[h("span",{class:"sv-ico wood","aria-hidden":"true"}),h("span",{children:"保暖衣"}),h("b",{children:t.warmCoat??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`降溫護符 ${t.coolCharm??0}，夏季過熱上升減半`,onClick:i(()=>{e.msg="降溫護符 ×"+(t.coolCharm??0)+"：夏季過熱上升減半。"}),children:[h("span",{class:"sv-ico berry","aria-hidden":"true"}),h("span",{children:"降溫護符"}),h("b",{children:t.coolCharm??0})]}),h("button",{type:"button",class:"sv-item","aria-label":`金工具 ${t.goldTool??0}，採集金礦脈產量加倍`,onClick:i(()=>{e.msg="金工具 ×"+(t.goldTool??0)+"：採集金礦脈產量加倍。"}),children:[h("span",{class:"sv-ico stone","aria-hidden":"true"}),h("span",{children:"金工具"}),h("b",{children:t.goldTool??0})]})]}),h("div",{class:"sv-actions",children:[h("button",{type:"button",class:`sv-btn ${o?"ready":""}`,onClick:i(()=>e.gather()),children:o?`採集${o}`:"採集"}),h("button",{type:"button",class:`sv-btn ${s?"ready":""}`,"aria-label":"建造營火，需要木頭 3 根與石頭 2 塊",onClick:i(()=>e.buildCampfire()),children:"建造營火"}),h("button",{type:"button",class:`sv-btn ${e.nearFire&&t.wood>0?"ready":""}`,onClick:i(()=>e.feedCampfire()),children:"添柴"}),h("button",{type:"button",class:`sv-btn ${e.nearFire&&t.berry>0?"ready":""}`,onClick:i(()=>e.roastBerry()),children:"烤製漿果"}),h("button",{type:"button",class:`sv-btn ${e.nearFire&&(t.meat??0)>0?"ready":""}`,onClick:i(()=>e.roastMeat()),children:"烤肉"})]}),h("div",{class:"sv-craft",children:[h("div",{class:"sv-head",children:[h("strong",{children:"合成"}),h("span",{class:"dim",children:`火把 ${t.torch??0}${(t.torchLeft??0)>0?`・燃燒中 ${Math.ceil(t.torchLeft)} 秒`:""}・木片護甲備用 ${t.armor??0}・耐久 ${Math.ceil(t.armorDur??0)}／100${t.armorOn?"・已裝備":""}`})]}),...e.recipes().map(r=>h("div",{class:"sv-recipe",children:[h("span",{class:"sv-rname",children:r.name}),h("span",{class:"sv-rcost",children:`${e.costText(r)}・${r.desc}${r.lock===1?(e.nearWorkbench?"・已解鎖":"・需靠近荒野製圖台解鎖"):r.lock===2?(e.nearAlchemy?"・已解鎖":"・需靠近精煉工坊解鎖"):""}`}),h("button",{type:"button",class:`sv-btn ${e.canCraft(r)?"ready":"dim-btn"}`,"aria-label":`合成${r.name}，需要${e.costText(r)}`,onClick:i(()=>e.craft(r.id)),children:"合成"})]})),h("div",{class:"sv-actions",children:[h("button",{type:"button",class:`sv-btn ${(t.torchLeft??0)>0||(t.torch??0)>0?"ready":""}`,onClick:i(()=>e.useTorch()),children:(t.torchLeft??0)>0?"熄滅火把":"使用火把"}),h("button",{type:"button",class:`sv-btn ${t.armorOn||(t.armorDur??0)>0||(t.armor??0)>0?"ready":""}`,onClick:i(()=>e.toggleArmor()),children:t.armorOn?"卸下木片護甲":"裝備木片護甲"}),h("button",{type:"button",class:`sv-btn ${e.nearChest?"ready":""}`,onClick:i(()=>{e.nearChest?(e.openChest=e.openChest===e.nearChest.i?null:e.nearChest.i,e.msg=e.openChest===null?"已關閉木箱。":"木箱已開啟：8 格儲存，可與隨身背包互轉。"):e.deny("附近沒有木箱，先合成木箱並放置，再走近開啟。")}),children:e.openChest!==null?"關閉木箱":"開啟木箱"})]}),e.placing?h("div",{class:"sv-placing",role:"alert",children:[h("span",{children:`正在放置${e.bName(e.placing)}（距離 ${e.placePos?Math.hypot(e.placePos.x-a.player.x,e.placePos.z-a.player.z).toFixed(1):"?"}／3～12 單位）`}),h("button",{type:"button",class:"sv-btn ready",onClick:i(()=>e.confirmPlace()),children:"確認放置"}),h("button",{type:"button",class:"sv-btn",onClick:i(()=>e.cancelPlace()),children:"取消並退回材料"})]}):null,e.openChest!==null&&(t.chests??[])[e.openChest]?h("div",{class:"sv-chest",children:[h("div",{class:"sv-head",children:[h("strong",{children:"木箱（8 格）"}),h("span",{class:"dim",children:"箱內／背包"})]}),...[["wood","木頭"],["stone","石頭"],["berry","漿果"],["roasted","烤漿果"],["meat","生肉"],["cooked","熟肉"],["monsterMeat","異變獸肉"],["fruit","生命果實"]].map(([k,label])=>h("div",{class:"sv-recipe",children:[h("span",{class:"sv-rname",children:label}),h("span",{class:"sv-rcost",children:`箱內 ${(t.chests[e.openChest].items[k]??0)}・背包 ${t[k]??0}`}),h("button",{type:"button",class:"sv-btn","aria-label":`存入${label}一格`,onClick:i(()=>e.chestMove(k,1)),children:"存入"}),h("button",{type:"button",class:"sv-btn","aria-label":`取出${label}一格`,onClick:i(()=>e.chestMove(k,-1)),children:"取出"})]}))]}):null]}),e.nearBuilding&&!e.placing?h("div",{class:"sv-placing",role:"status",children:[h("span",{children:`按 E 或點按與${e.bName(e.nearBuilding.type)}互動${e.nearBuilding.type==="wall"?`（生命 ${Math.ceil(e.nearBuilding.hp)}／150）`:""}`}),h("button",{type:"button",class:"sv-btn ready",onClick:i(()=>e.interactBuilding()),children:"互動"})]}):null,e.openPot?h("div",{class:"sv-chest",children:[h("div",{class:"sv-head",children:[h("strong",{children:"陶土燉鍋（3 格）"}),h("span",{class:"dim",children:(()=>{const b=(t.buildings??[]).find(x=>x.id===e.openPot);return b?(b.state.ready?`${b.state.dishName||"料理"}已煮好`:b.state.cookLeft>0?`烹煮${b.state.dishName||"料理"}中，還剩 ${Math.ceil(b.state.cookLeft)} 秒`:`食材 ${b.state.slots.filter(Boolean).length}／3 格`):""})()})]}),h("div",{class:"sv-actions",children:[["berry","漿果"],["roasted","烤漿果"],["meat","生肉"],["cooked","熟肉"],["monsterMeat","異變獸肉"],["fruit","生命果實"],["mushroom","發光蘑菇"],["fish","鮮魚"],["reed","蘆葦"]].map(([k,label])=>h("button",{type:"button",class:"sv-btn",onClick:i(()=>e.potAdd(k)),children:`放入${label}`}))}),h("div",{class:"sv-actions",children:[0,1,2].map(n=>{const b=(t.buildings??[]).find(x=>x.id===e.openPot),v=b?b.state.slots[n]:null;return h("button",{type:"button",class:"sv-btn",onClick:i(()=>e.potRemove(n)),children:v?`取回${{berry:"漿果",roasted:"烤漿果",meat:"生肉",cooked:"熟肉",monsterMeat:"異變獸肉",fruit:"生命果實",mushroom:"發光蘑菇",fish:"鮮魚",reed:"蘆葦"}[v]}`:`第 ${n+1} 格（空）`})})}),h("div",{class:"sv-actions",children:[h("button",{type:"button",class:"sv-btn ready",onClick:i(()=>e.potStart()),children:"開始烹煮"}),h("button",{type:"button",class:"sv-btn ready",onClick:i(()=>e.potTake()),children:"取出料理"}),h("button",{type:"button",class:"sv-btn",onClick:i(()=>{e.openPot=null}),children:"關閉陶土燉鍋"})]})]}):null,e.resting>0?h("div",{class:"sv-fade","aria-hidden":"true"}):null,h("p",{class:"sv-msg",role:"status","aria-live":"polite",children:e.msg})]})}function Os(a){const e=St(-1e9);return a.hidden?null:h("button",{type:"button",class:`slot ${a.cls} ${a.state??""}`,title:a.title,"aria-label":`${a.title}, ${a.keyLabel}`,onPointerDown:t=>{t.pointerType==="touch"&&(e.current=performance.now(),W().input.any=!0,a.onUse())},onClick:t=>{performance.now()-e.current<800||(a.onUse(),t.detail&&t.currentTarget.blur())},onContextMenu:t=>t.preventDefault(),children:[h(sa,{svg:a.icon}),h("span",{class:"cool",style:{"--left":`${Math.round((a.cooldown??0)*100)}%`}}),h("span",{class:"key",children:a.keyLabel}),a.count!==void 0&&h("span",{class:"count",children:a.count})]})}function yf(){const a=W(),e=a.player,t=e.char,o=a.touch?a.controls.actTarget():null,s=!!o&&o.kind==="npc",n=r=>a.controls.useSlot(r);return h("section",{id:"hotbar","aria-label":"技能與藥劑",children:[Array.from({length:ma},(r,i)=>{const l=a.skills.skillInSlot(i);if(a.touch&&i===0)return null;const c=l?a.skills.cooldown(l.def.id):{frac:0},d=l?a.skills.canAfford(l)?"":"dry":"locked";return h(Os,{cls:`s${a.touch?i-1:i}`,icon:l?Ls(l.def.icon,l.def.element):ta("star","#e8e2d4"),keyLabel:pt(mf[i]),title:l?`${l.def.name}${l.params.cost?` (${l.params.cost} ${e.build.cls.resource.name})`:""}`:`空欄位 ${i+1}：從技能樹把技能放進來`,onUse:()=>l?n(i):hr("skills"),cooldown:c.frac,state:d})}),h("div",{class:"sep"}),h(Os,{cls:"d0",icon:ta("flask","#c63e3a"),keyLabel:pt("potion"),title:"喝藥劑",onUse:()=>a.playerSystem.drink(),count:t.potions,cooldown:e.potionCd/1.2,state:t.potions?"":"empty"}),h(Os,{cls:"d1",icon:$s.evade,keyLabel:pt("evade"),title:"閃避",onUse:()=>a.skills.evade(e.intent.moveX,e.intent.moveZ),cooldown:e.evadeCd/4}),a.touch&&h(wf,{talk:s,idle:!o}),a.touch&&h(Os,{cls:"next",icon:$s.next,keyLabel:"Tab",title:"下一個目標",onUse:()=>a.controls.cycleTarget()})]})}function wf({talk:a,idle:e}){const t=W(),o=t.skills.skillInSlot(0);return h("button",{type:"button",class:`slot act ${a?"talk":e?"idle":""}`,title:a?"交談":"攻擊","aria-label":a?"交談":"攻擊最近的生物",onPointerDown:s=>{t.input.acting=!0,t.controls.act();try{s.currentTarget.setPointerCapture(s.pointerId)}catch{}},onPointerUp:()=>t.input.acting=!1,onPointerCancel:()=>t.input.acting=!1,onLostPointerCapture:()=>t.input.acting=!1,onClick:s=>{s.detail===0&&t.controls.act()},children:h("span",{class:"ico","aria-hidden":"true",dangerouslySetInnerHTML:{__html:(o?Ls(o.def.icon,o.def.element).replace("<svg ",'<svg class="i-attack" '):$s.attack)+$s.talk}})})}function kf(){const a=W(),e=a.player.char,t=bo(e.level,e.bonusPoints)-vo(e.tree),o=[["character","角色",pt("character"),!1],["inventory","背包",pt("inventory"),e.bag.some(s=>s?.fresh)],["skills","技能樹",pt("skills"),t>0],["journal","日誌",pt("journal"),!1],["menu","選單","Esc",!1]];return h("nav",{id:"menu","aria-label":"選單",children:o.map(([s,n,r,i])=>h("button",{type:"button",class:`${i?"alert":""} ${ac(s)?"on":""}`,title:`${n} (${r})`,"aria-label":`${n}，按鍵 ${r}${i?"，有新內容":""}`,onClick:l=>{a.bus.emit("ui:toggle",s),l.detail&&l.currentTarget.blur()},children:h(sa,{svg:Lu[s]})}))})}function Mf(){const a=W(),[e]=De([]);Xe(()=>a.bus.on("telegraph",i=>{a.settings.threatIndicators&&(e.push({x:i.x,z:i.z,until:a.time+i.t+.2}),e.length>12&&e.shift())}),[]);const t=a.renderer.size.cssW,o=a.renderer.size.cssH,s=a.camera,n=a.player,r=[];for(let i=e.length-1;i>=0;i--){const l=e[i];if(l.until<a.time){e.splice(i,1);continue}if(Math.hypot(l.x-n.x,l.z-n.z)>22)continue;const c=s.project(l.x,a.world.surface(l.x,l.z),l.z);if(c&&c.x>.04&&c.x<.96&&c.y>.06&&c.y<.94)continue;let d,p;if(c)d=(c.x-.5)*t,p=(c.y-.5)*o;else{const _=l.x-n.x,S=l.z-n.z,L=s.fwd,$=Math.hypot(L[0],L[2])||1;d=_*s.right[0]+S*s.right[2],p=-(_*L[0]+S*L[2])/$}const f=a.touch?40:370,u=t-(a.touch?40:230),m=110,x=o-(a.touch?200:250),v=(f+u)/2,y=(m+x)/2,g=Math.max(20,(u-f)/2),b=Math.max(20,(x-m)/2),w=Math.hypot(d,p)||1,k=Math.min(g/Math.abs(d/w||1e-6),b/Math.abs(p/w||1e-6));r.push(h("div",{class:"threat",style:{transform:`translate(${(v+d/w*k).toFixed(0)}px, ${(y+p/w*k).toFixed(0)}px) translate(-50%, -50%) rotate(${Math.atan2(p,d).toFixed(2)}rad)`}}))}return h("div",{id:"threats","aria-hidden":"true",children:r})}function _f(){Xe(()=>{const a=W(),e=(s,n)=>{const r=a.player,i=a.camera,l=s-r.x,c=n-r.z,d=l*i.right[0]+c*i.right[2],p=-(l*i.fwd[0]+c*i.fwd[2]);return Math.abs(d)>Math.abs(p)?d>0?"right":"left":p>0?"ahead":"behind"},t=s=>{a.settings.captions&&re(`<span class="caption">[${s}]</span>`)},o=[a.bus.on("monster:special",s=>t(`${s.name}正在蓄勢，${e(s.x,s.z)}`)),a.bus.on("lowhealth",()=>t("你心跳加速：生命偏低")),a.bus.on("boss:spawn",s=>t(`${s.name}蠢動`)),a.bus.on("nightfall",()=>t("夜聲漸起")),a.bus.on("item:legendary",()=>t("鐘聲響起：某件稀有之物已掉落")),a.bus.on("monster:alert",s=>{s.elite&&t(`${s.name}發現了你，${e(s.x,s.z)}`)})];return()=>o.forEach(s=>s())},[])}function zf(){const a=W();return a.settings.showFps?h("div",{id:"fps","aria-hidden":"true",children:[Math.round(a.fps)," fps · ",Math.round(a.renderer.scale*100),"%"]}):null}function Sf(){P.frame.value,_f();const a=W().touch&&innerHeight>=innerWidth;return h(he,{children:[h("div",{class:"hud-col hud-left",children:[h(gf,{}),!a&&h(Vc,{}),!a&&h(Wc,{})]}),h("div",{class:"hud-col hud-center",children:[h(vf,{}),h(xf,{})]}),h("div",{class:"hud-col hud-right",children:[h(bf,{}),!a&&h(Gc,{}),h(zf,{})]}),a&&h("div",{class:"hud-notes",children:[h(Vc,{}),h(Gc,{}),h(jc,{}),h(Wc,{}),h(Kc,{})]}),h("div",{class:"hud-dock",children:[!a&&h(jc,{}),!a&&h(Kc,{}),h("div",{class:"hud-row",children:[h(yf,{}),h(kf,{})]})]}),W().player.char.survival.hunger<=25&&h("div",{id:"starve",class:W().player.char.survival.hunger<=0?"":"warn","aria-hidden":"true"}),h(Mf,{}),h(ff,{})]})}const Ot=4,Cf=44,js={"":[27,22],hurt:[27,22],crit:[38,30],heal:[22,18],xp:[20,18],miss:[20,18],dot:[19,16]},Cr={common:0,magic:1,rare:2,legendary:3,unique:4},Gs=a=>a.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);class Tf{game;root;floatRoot;nodes=new Map;floaters=[];pool=[];hud=[];hudAge=99;constructor(e,t,o){this.game=e,this.root=t,this.floatRoot=o;const s=e.bus;s.on("damage",n=>{const r=e.settings.damageNumbers;r==="off"||r==="crits"&&!n.crit&&n.target.kind!=="player"||n.dot&&n.target.kind==="monster"&&r!=="all"||this.float(n.target,String(n.amount),n.target.kind==="player"?"hurt":n.dot?"dot":n.crit?"crit":"")}),s.on("miss",n=>{e.settings.damageNumbers!=="off"&&this.float(n.target,n.text,"miss")}),s.on("xp",n=>{const r=e.player;e.settings.damageNumbers==="all"&&this.floatAt(r.x,r.y+2.5,r.z,`+${n.amount} 經驗`,"xp")}),s.on("heal",n=>{n.entity.kind==="player"&&!n.focus&&n.amount&&n.amount>2&&this.floatAt(n.entity.x,n.entity.y+2.1,n.entity.z,`+${Math.round(n.amount)}`,"heal")}),s.on("zone:enter",()=>this.clear()),s.on("character:loaded",()=>this.clear())}clear(){for(const e of this.nodes.values())e.el.remove();this.nodes.clear();for(const e of this.floaters)e.el&&(e.el.style.display="none",this.pool.push(e.el));this.floaters=[]}float(e,t,o){let s=0;for(const r of this.floaters)r.e===e&&r.t<.5&&s++;const n=s?(s%2?1:-1)*Math.ceil(s/2)*36:0;this.push({e,text:t,cls:o,dx:n,ph:0,t:0,life:0,w:0,h:0,up:0})}floatAt(e,t,o,s,n){this.push({e:null,x:e,y:t,z:o,text:s,cls:n,dx:0,ph:0,t:0,life:0,w:0,h:0,up:0})}push(e){const t=this.pool.pop()||this.floatRoot.appendChild(document.createElement("div"));t.className="fl "+e.cls,t.textContent=e.text,t.style.display="";const o=this.game.settings.damageNumberScale;t.style.fontSize="",o!==1&&(t.style.fontSize=`${Math.round((js[e.cls]||js[""])[this.game.touch?1:0]*o)}px`);const s=(js[e.cls]||js[""])[this.game.touch?1:0]*o;e.el=t,e.t=0,e.life=e.cls==="crit"?1.1:.9,e.w=e.text.length*s*.58+8,e.h=s+2,e.up=0,this.floaters.push(e)}readHud(){const e=this.hud;e.length=0;const t=o=>{if(o.hidden)return;const s=o.getBoundingClientRect();s.width>2&&s.height>2&&e.push({l:s.left,t:s.top,r:s.right,b:s.bottom,hud:!0})};for(const o of document.querySelectorAll("#ui section:not(#log), #ui nav, #log p, #toast.show, #place, body.touch #hotbar .slot, #panels .panel"))t(o)}wantsSlip(e,t,o){if(t>40)return!1;if(e.marked||e.hover||e===o.target||e.boss)return!0;const s=this.game.settings.enemyBars;return s==="off"?e.elite:s==="always"?!0:e.hp<e.maxHp||e.elite||e.ai.state==="chase"||e.ai.state==="attack"}update(e){const t=this.game,o=t.camera,s=t.player,n=t.renderer.size.cssW,r=t.renderer.size.cssH;(this.hudAge+=e)>.25&&(this.hudAge=0,this.readHud());const i=[],l=(m,x,v,y,g)=>{const b=y-v,w=b-g;for(const k of this.hud)if(m<k.r+Ot&&x>k.l-Ot&&w<k.b+Ot&&b>k.t-Ot)return k;for(const k of i)if(m<k.r+Ot&&x>k.l-Ot&&w<k.b+Ot&&b>k.t-Ot)return k;return null},c=Cr[t.settings.lootLabels==="all"?"common":t.settings.lootLabels],d=t.controls.showLabels,p=[];for(const m of t.entities.list){if(m.kind==="player"||m.dead||m.grow<.6)continue;const x=Math.hypot(m.x-s.x,m.z-s.z);let v=!1;if(m.kind==="npc")v=x<30;else if(m.kind==="monster")v=this.wantsSlip(m,x,s);else if(m.kind==="drop"){const w=m.rarity?Cr[m.rarity]:-1;v=m.age>.4&&(x<9||w>=3&&x<30)&&(d||m.loot.type!=="item"||w>=c||m===s.target)}if(!v)continue;const y=o.project(m.x,m.y+m.height+.25+m.lift,m.z);if(!y||y.x<-.1||y.x>1.1||y.y<-.1||y.y>1.1)continue;const g=m,b=m===s.target?0:m.marked?.5:m.hover?1:m.kind==="monster"&&g.boss?1.5:m.kind==="npc"?2+x*.01:m.kind==="drop"?200+x-(m.rarity?Cr[m.rarity]*20:0):(g.elite?5:10)+x;p.push({e:m,x:y.x*n,y:y.y*r,rank:b})}p.sort((m,x)=>m.rank-x.rank);const f=new Set;for(const m of p){const x=m.e;f.add(x.id);let v=this.nodes.get(x.id);if(!v){const _=this.root.appendChild(document.createElement("div"));if(x.kind==="monster"){const S=x;_.className="np"+(S.boss?" boss":S.elite?" elite":"");const L=S.affixes.map($=>ps[$]?.name).filter(Boolean).join(" · ");_.innerHTML=`${Gs(S.name)}<small>Lv ${S.level}</small>${L?`<em>${Gs(L)}</em>`:""}<span class="mini"><i></i><b></b></span>`}else if(x.kind==="npc")_.className="np npc",_.innerHTML=`${Gs(x.name)}<small>${Gs(x.title)}</small>`;else{const S=x;_.className="np loot"+(S.rarity?` r-${S.rarity}`:"")+(S.loot.type==="gold"?" gold":""),S.rarity&&_.style.setProperty("--rc",ha[t.settings.colorVision][S.rarity]),_.textContent=x.name}v={el:_,fill:_.querySelector("i"),hp:-1,w:_.offsetWidth,h:_.offsetHeight,lift:0,shown:!0},this.nodes.set(x.id,v)}v.goal!==!!x.marked&&(v.goal=!!x.marked,v.el.classList.toggle("goal",v.goal));const y=m.x-v.w/2,g=m.x+v.w/2;let b=0,w=!1;for(let _=0;_<6&&!w;_++){const S=l(y,g,b,m.y,v.h);if(!S)w=!0;else{if(S.hud||b>90)break;b=m.y-S.t+Ot}}if(w!==v.shown&&(v.shown=w,v.el.style.visibility=w?"":"hidden",w||(v.lift=0)),!w)continue;let k=b;if(v.lift>b&&(k=Math.max(b,v.lift-120*e),l(y,g,k,m.y,v.h)&&(k=b)),v.lift=k,i.push({l:y,r:g,t:m.y-k-v.h,b:m.y-k}),v.el.style.transform=`translate(${m.x.toFixed(1)}px, ${(m.y-v.lift).toFixed(1)}px) translate(-50%, -100%)`,v.fill&&x.kind==="monster"){const _=x,S=_.hp+_.barrier*1e3;if(v.hp!==S){v.hp=S,v.fill.style.transform=`scaleX(${Math.max(0,_.hp/_.maxHp).toFixed(3)})`;const L=v.el.querySelector("b");L&&(L.style.transform=`scaleX(${Math.min(1,_.barrier/_.maxHp).toFixed(3)})`)}}}for(const[m,x]of this.nodes)f.has(m)||(x.el.remove(),this.nodes.delete(m));let u=0;for(const m of this.floaters){m.t+=e;const x=m.t/m.life;if(x>=1){m.el.style.display="none",this.pool.push(m.el);continue}let v=0,y=0,g;if(m.e){const b=m.e,w=this.nodes.get(b.id);w&&(m.ph=w.shown?w.h+w.lift:0),g=o.project(b.x,b.y+b.height+.25+(b.lift||0),b.z),g&&(v=g.x*n+m.dx,y=g.y*r-m.ph-3-x*Cf)}else g=o.project(m.x,m.y+x*1.1,m.z),g&&(v=g.x*n,y=g.y*r+m.h/2);if(g){const b=v-m.w/2,w=v+m.w/2;for(let k=0;k<6;k++){const _=y-m.up,S=_-m.h;let L=null;for(const $ of i)if(b<$.r+2&&w>$.l-2&&S<$.b+2&&_>$.t-2){L=$;break}if(!L)break;m.up=y-L.t+3}i.push({l:b,r:w,t:y-m.up-m.h,b:y-m.up}),m.el.style.transform=`translate(${v.toFixed(1)}px, ${(y-m.up).toFixed(1)}px) translate(-50%, -100%)`,m.el.style.opacity=x<.6?"1":(1-(x-.6)/.4).toFixed(2)}else m.el.style.opacity="0";this.floaters[u++]=m}this.floaters.length=u}}const Tr=.16;function Af(a,e){const t=()=>{a.touch=!0,document.body.classList.add("touch"),e()};a.touch?t():addEventListener("pointerdown",function o(s){s.pointerType==="touch"&&(removeEventListener("pointerdown",o,!0),t())},!0),addEventListener("touchstart",()=>{},{passive:!0})}function Pf(a,e){const t=e.firstElementChild,o=t.firstElementChild,s=a.input.stick;let n=null,tid=null,r=0,i=0,l=40;const c=u=>{if(u.pointerId!==n)return;const m=u.clientX-r,x=u.clientY-i,v=Math.hypot(m,x),y=v>l?l/v:1;o.style.transform=`translate(${(m*y).toFixed(1)}px, ${(x*y).toFixed(1)}px)`;const g=Math.min(1,v/l),b=g<Tr?0:.42+.58*(g-Tr)/(1-Tr);s.x=v?m/v*b:0,s.y=v?-x/v*b:0},d=()=>{const id=n;n=null,tid=null,s.x=s.y=0,t.style.left=t.style.top=t.style.right=t.style.bottom="",o.style.transform="",e.classList.remove("held");if(id!==null)try{e.releasePointerCapture(id)}catch{}},p=u=>{if(n!==null)return;if(u.pointerType==="mouse"&&u.button!==0)return;n=u.pointerId;try{e.setPointerCapture(n)}catch{}const m=e.getBoundingClientRect(),x=t.offsetWidth/2;l=x*.62,r=Le(u.clientX,m.left+x,Math.max(m.left+x,m.right-x)),i=Le(u.clientY,m.top+x,Math.max(m.top+x,m.bottom-x)),Object.assign(t.style,{left:`${r-m.left-x}px`,top:`${i-m.top-x}px`,right:"auto",bottom:"auto"}),e.classList.add("held"),a.input.any=!0,c(u),u.preventDefault()},up=u=>{n!==null&&u.pointerId===n&&d()},ts=u=>{tid===null&&u.changedTouches&&u.changedTouches.length&&(tid=u.changedTouches[0].identifier)},te=u=>{if(tid===null)return;for(const x of u.changedTouches)if(x.identifier===tid){d();return}},vis=()=>{document.hidden&&d()};e.addEventListener("pointerdown",p),e.addEventListener("pointermove",c),e.addEventListener("touchstart",ts,{passive:!0}),e.addEventListener("contextmenu",d),addEventListener("pointerup",up,!0),addEventListener("pointercancel",up,!0),addEventListener("touchend",te,!0),addEventListener("touchcancel",te,!0),addEventListener("blur",d),addEventListener("pagehide",d),document.addEventListener("visibilitychange",vis);return()=>{e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",c),e.removeEventListener("touchstart",ts),e.removeEventListener("contextmenu",d),removeEventListener("pointerup",up,!0),removeEventListener("pointercancel",up,!0),removeEventListener("touchend",te,!0),removeEventListener("touchcancel",te,!0),removeEventListener("blur",d),removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",vis),d()}}const ze=(a,e=0)=>`${(a*100).toFixed(e)}%`;function jt(a,e){const t=W();return a.ok?(e&&re(e),t.player.dirty=!0,t.playerSystem.recompile(!0),t.bus.emit("equipment:changed"),t.bus.emit("inventory:changed"),t.bus.emit("ui:click"),!0):(a.reason&&re(a.reason),t.bus.emit("deny"),!1)}const Ef=[["helm","頭盔","helm"],["amulet","護符","amulet"],["mainhand","武器","sword"],["chest","胸甲","chest"],["offhand","副手","shield"],["gloves","手套","gloves"],["legs","腿甲","legs"],["ring1","戒指","ring"],["boots","靴子","boots"],["ring2","戒指","ring"]];function qf(){P.rev.value;const a=W(),e=a.player.char,[t,o]=De(null),s=P.npc.value,n=s&&(s.role==="smith"||s.role==="alchemist"||s.role==="tinker")?s:null,r=s?.role==="stash",[i]=De(0),l=t?t.where==="bag"?e.bag[t.i]:e.equipment[t.slot]??null:null,c=x=>{const v=e.bag[x];if(v){if(r){jt(a.vendors.deposit(x,i));return}jt(xh(e,x),`你裝備了${vt(v)}。`)&&o(null)}},d=x=>{jt(yh(e,x))&&o(null)},p=x=>{const v=e.bag[x];if(!v)return;const y=()=>{jt(a.vendors.sell(x))&&o(null)};a.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?_a("要出售這個嗎？",`${vt(v)}屬於${uo[v.rarity].name.toLowerCase()}。售價 ${po(v)} 閃金，售出後無法買回。`,"出售",y,!0):y()},f=x=>{const v=e.bag[x];if(!v)return;const y=()=>{jt(a.vendors.salvage(x))&&o(null)};a.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?_a("要分解它嗎？",`${vt(v)}將變成${Rn(v).map(g=>`${g.n} ${Ft[g.id].name}`).join(" and ")}。此舉無法復原。`,"分解",y,!0):y()},u=x=>{const v=e.bag[x];if(!v)return;const y=()=>{e.bag[x]=null,a.loot.discard(v),jt({ok:!0}),o(null)};v.rarity!=="common"&&a.settings.confirmValuable?_a("要丟棄這個嗎？",`${vt(v)}將留在這裏的地上。`,"丟棄它",y):y()},m=x=>{const v=x.target,y=Number(v.dataset.index);if(!Number.isFinite(y))return;const g={ArrowRight:1,ArrowLeft:-1,ArrowDown:11,ArrowUp:-11};if(g[x.key]!==void 0){x.preventDefault();const b=Math.max(0,Math.min(xo-1,y+g[x.key]));v.parentElement.children[b]?.focus()}else if(x.key==="Delete"||x.key==="Backspace")x.preventDefault(),u(y);else if(x.key.toLowerCase()==="j"){const b=e.bag[y];b&&(b.junk=!b.junk,a.bus.emit("inventory:changed"))}};return h(Bt,{id:"inventory",title:"背包",side:"right",wide:!0,actions:h("button",{type:"button",class:"btn small",onClick:()=>{wh(e),o(null),a.bus.emit("inventory:changed")},children:"排序"}),children:[h("div",{class:"doll-row",children:[h("div",{class:"doll","aria-label":"已裝備",children:Ef.map(([x,v,y])=>h("div",{class:`doll-slot d-${x}`,children:h(Sr,{item:e.equipment[x],label:v,empty:y,worn:!0,selected:t?.where==="worn"&&t.slot===x,onClick:()=>o(e.equipment[x]?{where:"worn",slot:x}:null),onUse:()=>d(x)})}))}),h("div",{class:"doll-side",children:[h("div",{class:"sheet small",children:[h("div",{children:[h("span",{children:"傷害"}),Math.round(mr(a.player.build))]}),h("div",{children:[h("span",{children:"堅韌"}),Math.round(gr(a.player.build))]}),h("div",{children:[h("span",{children:"生命"}),a.player.maxHp]}),h("div",{children:[h("span",{children:"護甲"}),Math.round(a.player.build.derived.armor)]})]}),h("div",{class:"row",children:[h("span",{class:"coin",children:[e.gold," 閃金"]}),h("span",{children:[e.potions," ",Cl[e.potionTier].name]})]})]})]}),h("div",{class:"row",children:[h("div",{class:"label",children:["背包 · ",xo-gl(e.bag)," / ",xo]}),n&&h("button",{type:"button",class:"btn small",disabled:!e.bag.some(x=>x?.junk),onClick:()=>{const x=a.vendors.sellJunk();x&&re(`售出雜物，得 <em>${x} 閃金</em>。`)},children:"出售雜物"})]}),h("div",{class:"bag",role:"grid","aria-label":"背包",onKeyDown:m,children:e.bag.map((x,v)=>h(Sr,{item:x,index:v,selected:t?.where==="bag"&&t.i===v,onClick:()=>{x?(x.fresh=!1,o({where:"bag",i:v})):o(null)},onUse:()=>n&&n.role!=="alchemist"?p(v):c(v)}))}),l&&t&&h("div",{class:"sel-actions","aria-label":"如何處理它",children:[h("div",{class:"sel-name",style:{color:Bs(l.rarity)},children:vt(l)}),h("div",{class:"btns",children:[t.where==="bag"&&!r&&h("button",{type:"button",class:"btn primary",onClick:()=>c(t.i),children:"穿上"}),t.where==="worn"&&h("button",{type:"button",class:"btn",onClick:()=>d(t.slot),children:"卸下"}),t.where==="bag"&&r&&h("button",{type:"button",class:"btn primary",onClick:()=>{jt(a.vendors.deposit(t.i,i)),o(null)},children:"放入倉庫"}),t.where==="bag"&&n&&h("button",{type:"button",class:"btn",onClick:()=>p(t.i),children:["出售 · ",po(l)]}),t.where==="bag"&&n&&n.role!=="alchemist"&&h("button",{type:"button",class:"btn",onClick:()=>f(t.i),children:"分解"}),t.where==="bag"&&h("button",{type:"button",class:"btn","aria-pressed":!!l.junk,onClick:()=>{l.junk=!l.junk,a.bus.emit("inventory:changed")},children:l.junk?"非雜物":"雜物"}),t.where==="bag"&&h("button",{type:"button",class:"btn",onClick:()=>u(t.i),children:"丟棄"})]})]}),h(Rf,{}),h("p",{class:"hint dim",children:a.touch?"點按選擇；雙擊穿上。":"點擊選擇，右鍵穿上或卸下。方向鍵移動，J 標記雜物，Delete 丟棄。"})]})}function Rf(){const a=W().player.char,e=Object.keys(a.materials).filter(t=>a.materials[t]>0);return e.length?h("div",{class:"mats","aria-label":"材料",children:e.map(t=>{const o=Ft[t];return h("span",{class:"mat",title:o?.desc,children:[h(sa,{svg:ta(t==="scrap"||t==="thread"||t==="inkstone"?"gem":"pouch",`rgb(${(o?.color??[200,200,200]).join(",")})`)}),o?.name??t," ×",a.materials[t]]})})}):null}function Lf(){P.rev.value;const a=W(),e=a.player,t=e.char,o=e.build.derived,s=e.build.cls,n=e.build.derived.attrs,r=o.resist,i=(r.fire+r.frost+r.storm+r.poison+r.shadow)/5;return h(Bt,{id:"character",title:"角色",side:"left",children:[h("div",{class:"row",children:[h("p",{children:[h("strong",{children:t.name})," · 等級 ",t.level," ",s.name]}),h("p",{class:"dim",children:t.level>=Jt?"最高等級":`${t.xp}／${ds(t.level)} 經驗`})]}),h("div",{class:"attrs",children:Tn.map(l=>h("div",{class:`attr ${l===s.primary?"primary":""}`,children:[h("div",{children:[h("strong",{children:cs[l].name}),h("small",{children:cs[l].hint})]}),h("div",{class:"val",children:n[l]})]}))}),h("div",{class:"label",children:"進攻"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"武器"}),o.weapon.min,"–",o.weapon.max]}),h("div",{children:[h("span",{children:[cs[s.primary].name,"加成"]}),"×",o.mainMult.toFixed(2)]}),h("div",{children:[h("span",{children:"暴擊機率"}),ze(o.critChance,1)]}),h("div",{children:[h("span",{children:"暴擊傷害"}),"+",ze(o.critMult-1)]}),h("div",{children:[h("span",{children:"攻擊速度"}),ze(o.attackSpeed-1,1)]}),h("div",{children:[h("span",{children:"傷害加成"}),"+",ze(e.build.totals.add.damage)]}),h("div",{children:[h("span",{children:"冷卻縮短"}),ze(o.cdr)]}),h("div",{children:[h("span",{children:s.resource.name}),o.maxResource]})]}),h("div",{class:"label",children:"防禦"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"生命"}),e.maxHp]}),h("div",{children:[h("span",{children:"生命／秒"}),o.lifeRegen.toFixed(1)]}),h("div",{children:[h("span",{children:"護甲"}),Math.round(o.armor)]}),h("div",{children:[h("span",{children:"閃躲"}),ze(o.dodge,1)]}),h("div",{children:[h("span",{children:"格擋"}),ze(o.block)]}),h("div",{children:[h("span",{children:"承受傷害"}),ze(o.taken)]}),h("div",{title:`火焰 ${ze(r.fire)}，冰霜 ${ze(r.frost)}，風暴 ${ze(r.storm)}，毒素 ${ze(r.poison)}，暗影 ${ze(r.shadow)}。任一抗性上限為 ${ze(Ni)}。`,children:[h("span",{children:"抗性"}),ze(i)]}),h("div",{children:[h("span",{children:"荊棘"}),Math.round(o.thorns)]})]}),h("div",{class:"label",children:"財運"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"移動"}),ze(o.moveSpeed-1)]}),h("div",{children:[h("span",{children:"獲得閃金"}),"+",ze(o.goldFind-1)]}),h("div",{children:[h("span",{children:"更精良的收穫"}),"+",ze(o.magicFind-1)]}),h("div",{children:[h("span",{children:"經驗"}),"+",ze(o.xpMul-1)]})]}),h(wt,{label:"難度",hint:e.safe?bt[t.difficulty].desc:"在城鎮或其他安全地點更改。",value:t.difficulty,options:Object.entries(bt).map(([l,c])=>[l,c.name]),onChange:l=>{if(!e.safe){re("在城鎮或其他安全地點選擇難度。"),a.bus.emit("deny");return}t.difficulty=l,Ae(`${bt[l].name}`,bt[l].desc,3.4),a.bus.emit("build:changed")}}),h("div",{class:"label",children:"旅途"}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"擊倒生物"}),t.tally.kills]}),h("div",{children:[h("span",{children:"精英"}),t.tally.elites]}),h("div",{children:[h("span",{children:"首領"}),t.tally.bosses]}),h("div",{children:[h("span",{children:"清除地牢"}),t.tally.dungeons]}),h("div",{children:[h("span",{children:"倒下次數"}),t.tally.deaths]}),h("div",{children:[h("span",{children:"遊玩時間"}),Math.floor(t.played/3600)," 小時 ",Math.floor(t.played/60)%60," 分"]})]})]})}function $f(){P.rev.value;const a=W(),e=a.player.char,t=P.npc.value;if(!t)return null;const o=t.role==="smith"||t.role==="tinker",s=t.role==="alchemist"||t.role==="tinker",n=a.vendors.nextTonic(),r=(l,c)=>{l.ok?c&&re(c):(re(l.reason??"不行。"),a.bus.emit("deny"))},i=Object.keys(e.materials).filter(l=>!["scrap","thread","inkstone"].includes(l)).reduce((l,c)=>l+(Ft[c]?.value??0)*e.materials[c],0);return h(Bt,{id:"vendor",title:`${t.name}, ${t.title}`,side:"left",children:[h("p",{children:["“",t.role==="smith"?"把你不要的帶來。我能把它變成有用的東西。":t.role==="alchemist"?"新鮮藥劑，價格公道。":"零碎與瓶罐，童叟無欺。","”"]}),h("div",{class:"row",children:[h("span",{class:"coin",children:[e.gold," 閃金"]}),h("span",{class:"dim",children:"選擇背包中的物品以出售或分解。"})]}),s&&h(he,{children:[h("div",{class:"label",children:"藥劑"}),h("div",{class:"offer",children:[h("strong",{children:"補充你的藥劑"}),h("small",{children:[e.potions,"／",a.player.build.derived.potionCharges," 支。任何城鎮免費補充。"]}),h("button",{type:"button",class:"btn",disabled:e.potions>=a.player.build.derived.potionCharges,onClick:()=>r(a.vendors.refill(),"你的藥劑已滿。"),children:"補充"})]}),n?h("div",{class:"offer",children:[h("strong",{children:["釀製",n.name]}),h("small",{children:["回復 ",n.heal," 生命 · ",Object.entries(n.needs).map(([l,c])=>`${Ft[l].name} ${Math.min(e.materials[l]??0,c)}/${c}`).join(", ")]}),h("button",{type:"button",class:"btn primary",disabled:e.gold<n.glint,onClick:()=>r(a.vendors.brewTonic()),children:["釀製 · ",n.glint]})]}):h("p",{class:"dim",children:"你的藥劑已釀至最強。"}),h("div",{class:"offer",children:[h("strong",{children:"出售材料"}),h("small",{children:"生物攜帶的一切。鐵匠的鐵屑、線與墨石會保留。"}),h("button",{type:"button",class:"btn",disabled:!i,onClick:()=>{const l=a.vendors.sellMaterials();l&&re(`售出材料，得 <em>${l} 閃金</em>。`)},children:["出售 · ",i]})]})]}),o&&h(he,{children:[h("div",{class:"label",children:["包裹好的一件 · ",a.vendors.gamblePrice()," 閃金"]}),h("p",{class:"dim small",children:"一件你能用的、你所選種類的東西。誰知道有多精良。"}),h("div",{class:"gamble",children:Dh.map(l=>h("button",{type:"button",class:"btn small",disabled:e.gold<a.vendors.gamblePrice(),onClick:()=>r(a.vendors.gamble(l.slot)),children:l.name}))}),h(Ff,{})]})]})}function Ff(){const a=W(),e=a.player.char,[t,o]=De(null),s=Object.keys(e.equipment).filter(r=>e.equipment[r]&&e.equipment[r].rarity!=="unique"&&e.equipment[r].affixes.length),n=t?e.equipment[t]:null;return h("div",{class:"enchant",children:[h("div",{class:"label",children:"附魔 · 更改你穿戴物品的一條詞綴"}),h("div",{class:"gamble",children:s.map(r=>h("button",{type:"button",class:`btn small ${r===t?"on":""}`,style:{color:Bs(e.equipment[r].rarity)},"aria-pressed":r===t,onClick:()=>o(r),children:vt(e.equipment[r])}))}),n&&t&&h(he,{children:[h("p",{class:"dim small",children:["消耗 ",a.vendors.enchantCost(n).glint," 閃金及 ",a.vendors.enchantCost(n).thread," 鍍金線（你有 ",e.materials.thread??0,"）。選擇要更改的詞綴："]}),n.affixes.map((r,i)=>h(If,{item:n,index:i,onDo:()=>{const l=a.vendors.enchant({slot:t},i);l.ok||(re(l.reason),a.bus.emit("deny"))}}))]}),!s.length&&h("p",{class:"dim small",children:"穿戴帶詞綴的物品才能附魔。"})]})}function If({item:a,index:e,onDo:t}){const o=Hc(()=>h(Bc,{item:a,compare:!1,worn:!0}),!0),s=a.affixes[e],n=fa[s.id],r=n?En(n,ho(n,s.roll,a.ilvl),s.skill):s.id;return h("button",{type:"button",class:"btn line",...o,onClick:t,children:["更改「",r,"”"]})}function Df(){P.rev.value;const a=W(),[e,t]=De(0),o=a.stash[e];return h(Bt,{id:"stash",title:"倉庫",side:"left",children:[h("p",{class:"dim",children:"你的所有英雄共享。點擊物品取出；選擇背包中的物品放進來。"}),h("div",{class:"tabs row",role:"tablist","aria-label":"倉庫分頁",children:Array.from({length:ar},(s,n)=>h("button",{type:"button",role:"tab","aria-selected":n===e,class:`tab ${n===e?"on":""}`,onClick:()=>t(n),children:["分頁 ",n+1]}))}),h("div",{class:"bag stash","aria-label":`倉庫分頁 ${e+1}`,children:o.map((s,n)=>h(Sr,{item:s,index:n,onClick:()=>{s&&jt(a.vendors.withdraw(n,e))},onUse:()=>{s&&jt(a.vendors.withdraw(n,e))}}))})]})}function Uf(){P.rev.value;const a=W(),e=a.player.char.journey,t=e.bounty,o=P.npc.value;if(t){const s=t.have>=t.need;return h(Bt,{id:"bounty",title:o?`${o.name}的懸賞板`:"懸賞",side:"left",children:[h("p",{children:["“",s?"幹得好。這是你的報酬。":"還在忙嗎？完成後再回來。","”"]}),h("div",{class:"offer",children:[h("strong",{children:a.bounties.title(t)}),h("small",{children:[t.need>1?`${t.have}／${t.need} · `:"","獎勵 ",t.xp," 經驗，",t.glint," 閃金"]}),s?h("button",{type:"button",class:"btn primary","data-autofocus":!0,onClick:()=>{a.bounties.claim()},children:"領取"}):h("button",{type:"button",class:"btn",onClick:()=>_a("要放棄這個懸賞嗎？","為它收集的任何東西都歸你所有。","放棄",()=>a.bounties.abandon()),children:"放棄"})]})]})}return h(Bt,{id:"bounty",title:o?`${o.name}的懸賞板`:"懸賞",side:"left",children:[h("p",{children:"「英雄永遠有工作。接一份吧。」"}),a.bounties.offers.filter(Boolean).map((s,n)=>h("div",{class:"offer",children:[h("strong",{children:a.bounties.title(s)}),h("small",{children:["獎勵 ",s.xp," 經驗，",s.glint," 閃金",s.x!==void 0?" · 已在地圖上以紅色標記":""]}),h("button",{type:"button",class:"btn",onClick:()=>{a.bounties.accept(n),Ma("bounty")},children:"接受"})]}))]})}function Nf(){P.rev.value;const a=W(),e=a.player,t=e.char.journey,o=t.ways.map((i,l)=>({w:i,i:l,d:Math.hypot(i.x-e.x,i.z-e.z)})).sort((i,l)=>i.d-l.d),s=Object.keys(t.known).length,n=a.overworld.sites.inRange(e.x,e.z,700).filter(i=>i.kind==="dungeon"&&t.found[i.key]),r=Object.keys(t.lands).length;return h(Bt,{id:"map",title:"地圖與路石",side:"right",children:[h("div",{class:"row",children:[h("p",{children:[a.discover.count()," 處地點已發現"]}),h("p",{class:"dim",children:s?`地圖上另標記了 ${s} 處`:""})]}),h("div",{class:"label",children:["長途跋涉：",r,"／",a.discover.totalCountries," 個地區"]}),h("p",{class:"dim",children:a.discover.nextMark()?`踏足 ${a.discover.nextMark()} 個地區時，旅途會授予一點技能點。`:"你已踏足所有地區。"}),t.boon&&h("p",{children:[It[t.boon.id]?.name,": ",It[t.boon.id]?.desc]}),h("div",{class:"label",children:"你已共鳴的路石"}),o.map(({w:i,i:l,d:c})=>h("div",{class:"way",children:[h("strong",{children:i.name}),h("small",{children:c<12?"你在這裏":`${Math.round(c)} 步外`}),h("button",{type:"button",class:"btn",disabled:c<12,onClick:()=>{a.discover.travel(l)&&Ma("map")},children:"前往"})]})),h("p",{class:"dim",children:o.length<2?"走近路石與之共鳴。每個城鎮與神龕都有路石。":"旅行需要一點時間，且不能在戰鬥中進行。"}),n.length>0&&h(he,{children:[h("div",{class:"label",children:"發現地牢"}),n.map(i=>h("div",{class:"way",children:[h("strong",{children:i.name}),h("small",{children:[t.dungeons[i.key]?`已清除 ${t.dungeons[i.key].cleared} 次${t.dungeons[i.key].cleared===1?"":"s"}`:"尚未清除"," · ",Math.round(Math.hypot(i.x-e.x,i.z-e.z))," 步"]})]}))]})]})}function Hf(){P.rev.value;const a=W(),e=a.player.char,t=e.journey;return h(Bt,{id:"journal",title:"日誌",side:"left",children:[h("div",{class:"label",children:"懸賞"}),h("p",{children:t.bounty?`${a.bounties.title(t.bounty)} — ${a.bounties.track(t.bounty)}`:"尚未接取。每個城鎮的守望者都有懸賞板。"}),h("div",{class:"label",children:"該做甚麼"}),h("ul",{class:"todo",children:[h("li",{children:["變強：在",h("button",{type:"button",class:"link",onClick:()=>ft("skills"),children:"技能樹"}),"，並穿上找到的裝備。"]}),h("li",{children:"尋找其他城鎮：每鎮都有路石、鐵匠、煉金師、守望者與你的倉庫。"}),h("li",{children:"深入地窖與窪地。每處底部都有一名墨縛者與一堆寶藏。"}),h("li",{children:["踏足每個地區完成長途跋涉（",Object.keys(t.lands).length,"／",a.discover.totalCountries,")."]}),h("li",{children:"在角色面板提高難度，以獲得更多經驗與更精良的收穫。"})]}),h("div",{class:"label",children:"完成懸賞"}),h("p",{children:t.bountiesDone})]})}function Bf(){const a=W(),e=a.camera,t=(s,n)=>h("button",{type:"button",class:"btn",onClick:()=>{n(),a.bus.emit("ui:click")},children:s}),o=document;return h(Bt,{id:"view",title:"視角",side:"right",children:[h("div",{class:"pair",children:[t("在英雄身後",()=>Object.assign(e.goal,{pitch:Ta.behind[0],distance:Ta.behind[1]})),t("從上方",()=>Object.assign(e.goal,{pitch:Ta.above[0],distance:Ta.above[1]}))]}),h("div",{class:"pair",children:[t("左轉",()=>e.rotate(.5,0)),t("右轉",()=>e.rotate(-.5,0))]}),h("div",{class:"pair",children:[t("從更高處看",()=>e.rotate(0,.16)),t("從更低處看",()=>e.rotate(0,-.16))]}),h("div",{class:"pair",children:[t("拉近",()=>e.zoom(.84)),t("拉遠",()=>e.zoom(1.19))]}),document.fullscreenEnabled&&h("div",{class:"pair",children:t("全螢幕開關",()=>{(o.fullscreenElement?o.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})})}),h("p",{class:"dim",children:a.touch?"你亦可拖曳畫面轉動視角，雙指縮放。":"你亦可按住滑鼠右鍵拖曳、用 Q 與 E 轉動、用滾輪縮放。"})]})}const Yc=["slot1","slot2","slot3","slot4","slot5","slot6"],Of=new Set(["stunChance","potency","pct","barrierPct","chill","slow","burn","bleed","poison","explodeCoef","zoneCoef","echo","crit","vulnChance","hasteSelf","falloff","implodeCoef"]),jf=new Set(["duration","cooldown","stun","freeze","delay","vuln","burnDur","bleedDur","poisonDur","zoneDur","arm","barrierDur","slowDur"]);function Gf(a,e){const t=e??a.params;return a.desc.replace(/\{(\w+)\}/g,(o,s)=>{const n=t[s];return n===void 0?"?":s.startsWith("coef")?`${Math.round(n*100)}%`:Of.has(s)?`${Math.round(n*100)}%`:jf.has(s)?`${+n.toFixed(1)}`:`${+n.toFixed(1)}`})}function Wf(){P.rev.value;const a=W(),e=a.player,t=e.char,o=e.build.cls,s=pa(o),n=t.tree,r=vo(n),i=bo(t.level,t.bonusPoints),l=i-r,[c,d]=De(t.bar[0]??o.start[0]),p=s.nodes.get(c),f=tl(s,n),u=()=>{e.dirty=!0,a.playerSystem.recompile(!0),a.bus.emit("tree:changed")},m=b=>{const w=Fn(s,n,b,l);if(!w.ok){re(w.reason),a.bus.emit("deny");return}if(n[b]=st(n,b)+1,s.nodes.get(b).kind==="skill"&&n[b]===1&&!t.bar.includes(b)){const _=t.bar.indexOf(null);_>=0&&(t.bar[_]=b)}a.bus.emit("ui:click"),u()},x=b=>{const w=el(s,n,b,f);if(!w.ok){re(w.reason),a.bus.emit("deny");return}const k=In(t.level);if(t.gold<k){re(`退回一點需 ${k} 閃金。`),a.bus.emit("deny");return}t.gold-=k,n[b]=st(n,b)-1,n[b]<=0&&(delete n[b],t.bar=t.bar.map(_=>_===b?null:_)),u()},v=()=>{const b=In(t.level)*Math.max(0,r-o.start.length);_a("退回所有點數？",`所有點數都會退回給你${b?`，需 ${b} 閃金`:""}，起始技能除外。技能欄只保留起始技能。`,"全部退回",()=>{if(t.gold<b){re(`需要 ${b} 閃金。`);return}t.gold-=b;for(const w of Object.keys(n))delete n[w];for(const w of o.start)n[w]=1;t.bar=t.bar.map(w=>w&&n[w]?w:null),u()})},y=(b,w)=>{if(!st(n,w)){re("先學習該技能。"),a.bus.emit("deny");return}const k=t.bar.indexOf(w);k>=0&&(t.bar[k]=t.bar[b]),t.bar[b]=w,u()},g=b=>{b.key==="Enter"||b.key===" "||(b.key==="Backspace"||b.key==="-"?(b.preventDefault(),x(c)):b.key==="+"||b.key==="="?(b.preventDefault(),m(c)):/^[1-6]$/.test(b.key)&&p.kind==="skill"&&(b.preventDefault(),y(+b.key-1,c)))};return h("section",{class:"overlay plate skilltree",role:"dialog","aria-label":`${o.name}技能樹`,onKeyDown:g,children:[h("header",{children:[h("h2",{children:[o.name,"技能"]}),h("div",{class:"head-actions",children:[h("span",{class:l>0?"points":"dim","aria-live":"polite",children:l>0?`有 ${l} 點可分配`:`已投入 ${r} 點`}),h("button",{type:"button",class:"btn small",onClick:v,children:"全部退回"}),h("button",{type:"button",class:"x","aria-label":"關閉技能樹",onClick:()=>Ma("skills"),children:"×"})]})]}),h("div",{class:"tree-layout",children:[h("div",{class:"branches",children:go.map(b=>{const w=$n(s,n,b.id),k=s.byCluster.get(b.id)??[],_=k.filter(L=>s.nodes.get(L).kind==="skill"),S=k.filter(L=>["passive","key"].includes(s.nodes.get(L).kind));return h("section",{class:`分支 ${w?"open":"shut"}`,"aria-label":`${b.name}${w?"":`, opens with ${b.req} points above`}`,children:[h("h3",{children:[b.name,!w&&h("small",{children:[" · ",b.req-Ln(s,n,b.id)," 點於上方分支以開啟"]})]}),h("div",{class:"nodes",children:[_.map(L=>h("div",{class:"skill-group",children:[h(Uo,{node:s.nodes.get(L),sel:c,onSel:d,onLearn:m,big:!0}),h("div",{class:"subs",children:[h(Uo,{node:s.nodes.get(`${L}+`),sel:c,onSel:d,onLearn:m}),h(Uo,{node:s.nodes.get(`${L}:a`),sel:c,onSel:d,onLearn:m}),h(Uo,{node:s.nodes.get(`${L}:b`),sel:c,onSel:d,onLearn:m})]})]})),S.map(L=>h(Uo,{node:s.nodes.get(L),sel:c,onSel:d,onLearn:m}))]})]})})}),h("aside",{class:"detail","aria-live":"polite",children:h(Kf,{node:p,onLearn:m,onRefund:x,onAssign:y,left:l})})]})]})}function Uo({node:a,sel:e,onSel:t,onLearn:o,big:s=!1}){const n=W(),r=n.player.char,i=pa(n.player.build.cls),l=st(r.tree,a.id),c=Fn(i,r.tree,a.id,bo(r.level,r.bonusPoints)-vo(r.tree)).ok,d=a.skill?Qt(a.skill):null,p=d?Ls(d.icon,d.element):ta(a.icon,a.kind==="key"?"#d64634":"#e2bc82"),f=a.kind==="enhance"?"+":a.kind==="upgrade"?a.id.endsWith(":a")?"A":"B":"";return h("button",{type:"button",class:`node k-${a.kind} ${s?"big":""} ${l>0?"has":""} ${c?"can":""} ${e===a.id?"sel":""}`,"aria-label":`${a.name}，${a.kind==="skill"?"技能":a.kind==="key"?"關鍵被動":a.kind==="enhance"?"強化":a.kind==="upgrade"?"升級":"被動"}，階級 ${l}／${a.max}${c?"，可學習":""}`,"aria-pressed":e===a.id,onClick:()=>{e===a.id&&c?o(a.id):t(a.id)},onDblClick:()=>o(a.id),onFocus:()=>t(a.id),children:[h(sa,{svg:p}),f&&h("span",{class:"tag",children:f}),a.max>1&&h("span",{class:"rank",children:[l,"/",a.max]})]})}function Kf({node:a,onLearn:e,onRefund:t,onAssign:o,left:s}){const n=W(),r=n.player,i=r.char,l=pa(r.build.cls),c=st(i.tree,a.id),d=a.skill?Qt(a.skill):null,p=a.skill?r.build.skills.get(a.skill):null,f=Fn(l,i.tree,a.id,s),u=el(l,i.tree,a.id,tl(l,i.tree)),m=In(i.level);return h("div",{class:"node-detail",children:[h("h3",{children:a.name}),h("div",{class:"dim",children:[a.kind==="skill"&&d?`${{basic:"基礎",core:"核心",advanced:"進階",ultimate:"絕招"}[d.category]||"技能"}技能 · ${{physical:"物理",fire:"火焰",frost:"冰霜",storm:"風暴",poison:"毒素",shadow:"暗影"}[d.element]||d.element}`:a.kind==="enhance"?"強化":a.kind==="upgrade"?"升級（二選一）":a.kind==="key"?"關鍵被動（選一）":"被動",a.max>1?` · 階級 ${c}／${a.max}`:c?" · 已學習":""]}),d&&a.kind==="skill"?h(he,{children:[h("p",{children:Gf(d,p?.params??null)}),h("div",{class:"sheet small",children:[p?.params.cost?h("div",{children:[h("span",{children:"消耗"}),p.params.cost," ",r.build.cls.resource.name]}):null,p?.params.generate||d.params.generate?h("div",{children:[h("span",{children:"給予"}),p?.params.generate??d.params.generate," ",r.build.cls.resource.name]}):null,p?.params.cooldown??d.params.cooldown?h("div",{children:[h("span",{children:"冷卻"}),(p?.params.cooldown??d.params.cooldown).toFixed(1)," 秒"]}):null,p&&p.rank>c?h("div",{children:[h("span",{children:"階級"}),p.rank," (",p.rank-c," 來自裝備）"]}):null]}),c<Qi&&h("p",{class:"dim small",children:"每階：傷害增加 10%。"})]}):h("p",{children:a.desc}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn primary",disabled:!f.ok,onClick:()=>e(a.id),children:c?"加一點":"學習"}),h("button",{type:"button",class:"btn",disabled:!u.ok,onClick:()=>t(a.id),children:["退回",m?` · ${m}`:""]})]}),!f.ok&&h("p",{class:"dim small",children:f.reason}),a.kind==="skill"&&c>0&&h(he,{children:[h("div",{class:"label",children:"放到技能欄"}),h("div",{class:"bar-slots",children:Array.from({length:ma},(x,v)=>{const y=i.bar[v],g=y?Qt(y):null;return h("button",{type:"button",class:`btn slotpick ${y===a.id?"on":""}`,"aria-label":`欄位 ${v+1}（${pt(Yc[v])}）：${g?g.name:"空"}`,onClick:()=>o(v,a.id),children:[h("b",{children:pt(Yc[v])}),h("span",{children:g?g.name:"—"})]})})})]})]})}const Vf=[["gameplay","玩法"],["access","無障礙"],["audio","音效"],["controls","控制"],["graphics","畫面"],["data","存檔"]];function Yf(a){const e=ya.value,[t,o]=De("gameplay"),s=r=>wa(r);return h("section",{class:"overlay plate settings",role:"dialog","aria-label":"設定",children:[h("header",{children:[h("h2",{children:"設定"}),h("div",{class:"head-actions",children:h("button",{type:"button",class:"x","aria-label":"關閉設定",onClick:()=>a.onClose?a.onClose():Ma("settings"),children:"×"})})]}),h("div",{class:"settings-layout",children:[h(df,{tabs:Vf,value:t,onChange:o,label:"設定分區"}),h("div",{class:"settings-body",role:"tabpanel",children:[t==="gameplay"&&h(he,{children:[h(qe,{label:"走過裝備自動拾取",hint:"關閉：點擊裝備才拾取。閃金、藥劑與材料一律拾取。",value:e.autoPickup,onChange:r=>s({autoPickup:r})}),h(qe,{label:"持續攻擊已點擊的生物",hint:"關閉：每次點擊攻擊一次。",value:e.autoAttack,onChange:r=>s({autoAttack:r})}),h(qe,{label:"選單暫停遊戲",hint:"暫停選單與設定一律暫停。",value:e.pauseOnMenu,onChange:r=>s({pauseOnMenu:r})}),h(qe,{label:"出售或丟棄精良物品前先詢問",value:e.confirmValuable,onChange:r=>s({confirmValuable:r})}),h(wt,{label:"傷害數字",value:e.damageNumbers,options:[["all","全部"],["crits","僅顯示暴擊"],["off","關"]],onChange:r=>s({damageNumbers:r})}),h(He,{label:"傷害數字大小",value:e.damageNumberScale,min:.75,max:1.6,step:.05,onChange:r=>s({damageNumberScale:r})}),h(wt,{label:"生物生命條",hint:"何時在生物上方顯示名稱與生命。",value:e.enemyBars,options:[["always","一律"],["combat","戰鬥中"],["off","僅精英"]],onChange:r=>s({enemyBars:r})}),h(wt,{label:"標記地面戰利品",hint:"按住 Alt 鍵（或右搖桿）標記一切。",value:e.lootLabels,options:[["all","全部"],["magic","魔法或更精良"],["rare","稀有或更精良"],["legendary","僅傳奇"]],onChange:r=>s({lootLabels:r})}),h(He,{label:"瞄準輔助",hint:"無游標施放技能時，轉向面對生物的強度。",value:e.aimAssist,min:0,max:1,step:.05,onChange:r=>s({aimAssist:r})})]}),t==="access"&&h(he,{children:[h("h3",{children:"視覺"}),h(He,{label:"介面大小",value:e.uiScale,min:.8,max:1.5,step:.05,onChange:r=>s({uiScale:r})}),h(He,{label:"文字大小",hint:"面板、提示與訊息的字體。",value:e.textScale,min:.9,max:1.6,step:.05,onChange:r=>s({textScale:r})}),h(wt,{label:"字體",hint:"Atkinson Hyperlegible 字體設計得一眼易辨。",value:e.font,options:[["hand","手寫字體"],["legible","Atkinson Hyperlegible"]],onChange:r=>s({font:r})}),h(qe,{label:"高對比介面",hint:"純白面板與黑色文字。",value:e.highContrast,onChange:r=>s({highContrast:r})}),h(wt,{label:"色覺",hint:"更改稀有度與警告的顏色。稀有度亦會以文字標示。",value:e.colorVision,options:[["none","一般"],["protanopia","紅色盲"],["deuteranopia","綠色盲"],["tritanopia","藍色盲"]],onChange:r=>s({colorVision:r})}),h("div",{class:"rarity-key",children:Object.entries(ha[e.colorVision]).map(([r,i])=>h("span",{style:{color:i},children:({common:"普通",magic:"魔法",rare:"稀有",legendary:"傳奇"}[r]||r)}))}),h(wt,{label:"地面警告顏色",value:e.dangerColor,options:[["mustard","芥末黃"],["magenta","洋紅"],["white","白色"]],onChange:r=>s({dangerColor:r})}),h(He,{label:"介面不透明度",value:e.hudOpacity,min:.5,max:1,step:.05,onChange:r=>s({hudOpacity:r})}),h("h3",{children:"動態與閃爍"}),h(wt,{label:"減少動態",hint:"除非你另行選擇，否則跟隨裝置。",value:e.reducedMotion,options:[["system","跟隨裝置"],["on","開"],["off","關"]],onChange:r=>s({reducedMotion:r})}),h(He,{label:"畫面震動",value:e.screenShake,min:0,max:1,step:.05,onChange:r=>s({screenShake:r})}),h(qe,{label:"攻擊命中時短暫定格",hint:"命中時停頓百分之幾秒。",value:e.hitStop,onChange:r=>s({hitStop:r})}),h(qe,{label:"生物受擊時閃爍",value:e.flashes,onChange:r=>s({flashes:r})}),h(qe,{label:"穩定鉛筆線條",hint:"排線通常每秒重繪六次，如手繪電影。此選項令其靜止。",value:e.steadyLines,onChange:r=>s({steadyLines:r})}),h(qe,{label:"流暢人物動作",hint:"人物通常每秒繪製十二次，如手繪動畫。此選項改為每幀繪製。",value:e.smoothFigures,onChange:r=>s({smoothFigures:r})}),h("h3",{children:"聽覺"}),h(qe,{label:"聲音字幕",hint:"重要聲音會寫入訊息記錄，並註明來源方向。",value:e.captions,onChange:r=>s({captions:r})}),h(qe,{label:"畫面外攻擊箭頭",value:e.threatIndicators,onChange:r=>s({threatIndicators:r})}),h(qe,{label:"單聲道",value:e.monoAudio,onChange:r=>s({monoAudio:r})}),h("h3",{children:"節奏"}),h(He,{label:"遊戲速度",hint:"放慢一切，包括戰鬥。",value:e.gameSpeed,min:.5,max:1,step:.05,onChange:r=>s({gameSpeed:r})}),h(He,{label:"更長預警",hint:"生物攻擊落下前的蓄勢時間。",value:e.telegraphScale,min:1,max:1.8,step:.05,onChange:r=>s({telegraphScale:r}),fmt:r=>`×${r.toFixed(2)}`}),h(He,{label:"訊息停留時間",value:e.toastSeconds,min:1,max:3,step:.25,onChange:r=>s({toastSeconds:r}),fmt:r=>`×${r.toFixed(2)}`})]}),t==="audio"&&h(he,{children:[h(He,{label:"全部",value:e.volMaster,min:0,max:1,step:.05,onChange:r=>s({volMaster:r})}),h(He,{label:"音樂",value:e.volMusic,min:0,max:1,step:.05,onChange:r=>s({volMusic:r})}),h(He,{label:"音效",value:e.volSfx,min:0,max:1,step:.05,onChange:r=>s({volSfx:r})}),h(He,{label:"環境音",hint:"風、水、鳥鳴與蟋蟀聲。",value:e.volAmbience,min:0,max:1,step:.05,onChange:r=>s({volAmbience:r})}),h(He,{label:"介面",value:e.volUi,min:0,max:1,step:.05,onChange:r=>s({volUi:r})}),h(qe,{label:"遊戲隱藏時靜音",value:e.muteUnfocused,onChange:r=>s({muteUnfocused:r})})]}),t==="controls"&&h(Xf,{}),t==="graphics"&&h(he,{children:[h(wt,{label:"繪圖品質",hint:"自動模式會在保持流暢幀率下盡量精細繪製。",value:e.quality,options:[["auto","自動"],["high","高"],["low","輕"]],onChange:r=>s({quality:r})}),h(wt,{label:"幀率上限",value:e.fpsCap,options:[[0,"無"],[60,"60"],[30,"30"]],onChange:r=>s({fpsCap:r})}),h(qe,{label:"顯示幀率",value:e.showFps,onChange:r=>s({showFps:r})})]}),t==="data"&&h(Zf,{store:a.store,account:a.account})]})]})]})}function Xf(){const a=ya.value,e=W(),[t,o]=De(null),s=(r,i)=>{o(`${r}:${i}`),e.input.captureNext((l,c)=>{if(o(null),l==="Escape")return;const d={...a.keys},p={...a.pad};if(i==="pad"){if(c!=="pad"){re("請按手把上的一個按鈕。");return}for(const f of gn)p[f]===l&&f!==r&&Zt[f].group!=="介面"&&(p[f]=null);p[r]=l}else{if(c!=="key"){re("請按一個按鍵或滑鼠按鈕。");return}if(l.startsWith("Mouse")&&!("mouse"in Zt[r])){re("該動作需要一個按鍵。");return}for(const u of gn){const m=d[u];u!==r&&(m[0]===l||m[1]===l)&&(d[u]=[m[0]===l?null:m[0],m[1]===l?null:m[1]],Ae("已移動",`${io(l)}不再施展「${Zt[u].label}」。`))}const f=d[r];d[r]=i===0?[l,f[1]]:[f[0],l]}wa({keys:d,pad:p})})};return h(he,{children:[h("p",{class:"dim",children:"選擇一個欄位，然後按下要指定的按鍵、滑鼠按鈕或手把按鈕。按 Esc 鍵保持不變。"}),["移動","戰鬥","鏡頭","介面"].map(r=>h("div",{class:"bindings",children:[h("h3",{children:r}),gn.filter(i=>Zt[i].group===r).map(i=>h("div",{class:"binding",children:[h("span",{children:Zt[i].label}),[0,1].map(l=>h("button",{type:"button",class:`按鍵 ${t===`${i}:${l}`?"wait":""}`,onClick:()=>s(i,l),"aria-label":`${Zt[i].label}，${l?"second":"first"}鍵：${io(a.keys[i][l])||"none"}`,children:t===`${i}:${l}`?"請按…":io(a.keys[i][l])||"—"})),h("button",{type:"button",class:`手把按鍵 ${t===`${i}:pad`?"wait":""}`,onClick:()=>s(i,"pad"),"aria-label":`${Zt[i].label}，手把：${os(a.pad[i])||"none"}`,children:t===`${i}:pad`?"請按…":os(a.pad[i])||"—"})]}))]})),h("div",{class:"row",children:h("button",{type:"button",class:"btn",onClick:()=>wa({keys:vn,pad:bn}),children:"重置所有控制"})}),h("h3",{children:"鏡頭"}),h(He,{label:"轉動速度",value:a.camSensitivity,min:.3,max:2.5,step:.05,onChange:r=>wa({camSensitivity:r}),fmt:r=>`×${r.toFixed(2)}`}),h(qe,{label:"反向轉動",value:a.invertCamX,onChange:r=>wa({invertCamX:r})}),h(qe,{label:"反向俯仰",value:a.invertCamY,onChange:r=>wa({invertCamY:r})}),h(qe,{label:"手把震動",value:a.vibration,onChange:r=>wa({vibration:r})})]})}function Zf({store:a,account:e}){return!a||!e?h("p",{class:"dim",children:"可在標題畫面管理存檔。"}):h(he,{children:[h("p",{children:"你的英雄與倉庫保存在此瀏覽器。請保留副本，或移到另一個瀏覽器或裝置。"}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>{const s=new Blob([a.exportAll(e)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(s),n.download=`brushwild-save-${new Date().toISOString().slice(0,10)}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),2e3)},children:"儲存副本到檔案"}),h("label",{class:"btn file",children:["從檔案載入",h("input",{type:"file",accept:"application/json,.json",onChange:s=>{const n=s.currentTarget.files?.[0];n&&n.text().then(r=>{_a("要取代你的存檔嗎？","這裏的所有英雄與倉庫將被檔案中的取代。","取代",()=>{a.importAll(r)?(Ae("存檔已載入","重新載入中…"),setTimeout(()=>location.reload(),900)):re("該檔案不是《筆繪荒野》的存檔。")},!0)})}})]})]}),a.failed&&h("p",{class:"bad",children:"此瀏覽器拒絕儲存（私密視窗或儲存空間已滿）。請將副本保存在檔案中。"})]})}const Xc={warden:{tunic:0,hair:0},emberwright:{tunic:1,hair:1},strider:{tunic:2,hair:2},cyborg:{tunic:5,hair:2}};function Qf({session:a}){P.heroes.value;const e=a.heroes(),t=St(null);Xe(()=>{t.current?.focus({preventScroll:!0})},[]);const o=e[0];return h("div",{id:"title",children:h("div",{class:"title-card",children:[h("h1",{children:"筆繪荒野"}),h("p",{class:"tag",children:"以鋼筆與鉛筆繪成的開放世界"}),h("div",{class:"title-actions",children:[o?h("button",{ref:t,type:"button",class:"primary",onClick:()=>a.play(o.id),children:["繼續 · ",o.name,"，等級 ",o.level," ",Ie[o.classId].name]}):h("button",{ref:t,type:"button",class:"primary",onClick:()=>P.screen.value="create",children:"踏上旅途"}),e.length>0&&h("button",{type:"button",onClick:()=>P.screen.value="heroes",children:"選擇英雄"}),e.length>0&&h("button",{type:"button",onClick:()=>P.screen.value="create",children:"新英雄"}),h("button",{type:"button",onClick:()=>ft("settings"),children:"設定"})]}),h("p",{class:"keys",children:W().touch?"點按移動與戰鬥 · 搖桿行走 · 拖曳畫面轉動視角":"點擊移動與戰鬥 · WASD 行走 · 空格閃避 · 1–4 與右鍵施放技能"})]})})}function Jf({session:a}){P.heroes.value;const e=a.heroes();return h("div",{id:"title",children:h("section",{class:"title-card heroes",role:"dialog","aria-label":"選擇英雄",children:[h("h2",{children:"你的英雄"}),h("ul",{class:"hero-list",children:e.map(t=>h("li",{class:"hero",children:[h("button",{type:"button",class:"hero-play",onClick:()=>a.play(t.id),children:[h("strong",{children:t.name}),h("span",{children:["等級 ",t.level," ",Ie[t.classId].name," · ",bt[t.difficulty]?.name??"普通"," · ",Math.floor(t.played/3600)," 小時 ",Math.floor(t.played/60)%60," 分"]})]}),h("button",{type:"button",class:"btn danger small","aria-label":`放走${t.name}`,onClick:()=>_a(`要放走${t.name}嗎？`,`${t.name}，等級 ${t.level}，其攜帶的一切將永遠消失。倉庫會保留。`,"放走他們",()=>a.remove(t.id),!0),children:"放走"})]}))}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:()=>P.screen.value="title",children:"返回"}),h("button",{type:"button",class:"btn primary",onClick:()=>P.screen.value="create",children:"新英雄"})]})]})})}function ep({session:a}){const[e,t]=De("warden"),[o,s]=De(Xc.warden),[n,r]=De(""),[i,l]=De("normal"),c=Ie[e];Xe(()=>{a.preview(e,o)},[e,o.tunic,o.hair]),Xe(()=>()=>a.endPreview(),[]);const d=f=>{t(f),s(Xc[f])},p=()=>{P.screen.value=a.heroes().length?"heroes":"title"};return h("div",{id:"title",class:"side",children:h("section",{class:"title-card create",role:"dialog","aria-label":"新英雄",children:[h("h2",{children:"新英雄"}),h("div",{class:"classes",role:"radiogroup","aria-label":"職業",children:Di.map(f=>h("button",{type:"button",role:"radio","aria-checked":f.id===e,class:`class-card ${f.id===e?"on":""}`,onClick:()=>d(f.id),children:[h(zr,{class:"class-art",deps:f.id+"|"+(f.id===e?o.tunic+"/"+o.hair:""),paint:u=>svClassArt(f.id,u,f.id===e?o:null)}),h("strong",{children:[f.name,f.startLevel?h("em",{class:"class-level",children:["等級 ",f.startLevel]}):null]}),h("small",{children:f.tagline}),h("span",{class:"class-skills",children:f.start.map(u=>{const m=Qt(u);return h(sa,{svg:Ls(m.icon,m.element)})})})]}))}),h("p",{class:"about",children:c.about}),h("div",{class:"sheet",children:[h("div",{children:[h("span",{children:"主要屬性"}),cs[c.primary].name]}),h("div",{children:[h("span",{children:"擅用武器"}),c.resource.name]}),h("div",{children:[h("span",{children:"可裝備"}),c.weapons.join(", ")]}),c.startLevel?h("div",{children:[h("span",{children:"起始於"}),"等級 ",c.startLevel,"，所有技能滿階"]}):h("div",{children:[h("span",{children:"起始技能"}),c.start.map(f=>Qt(f).name).join("與")]})]}),h(Zc,{label:e==="emberwright"?"長袍":e==="cyborg"?"護甲":"束腰外衣",list:Un,value:o.tunic,onPick:f=>s({...o,tunic:f})}),e!=="cyborg"&&h(Zc,{label:"頭髮",list:Nn,value:o.hair,onPick:f=>s({...o,hair:f})}),h("label",{class:"name-field",children:[h("span",{children:"名稱"}),h("input",{type:"text",maxLength:20,value:n,placeholder:c.heroName??c.name,onInput:f=>r(f.currentTarget.value)})]}),h(wt,{label:"難度",hint:bt[i].desc+" 之後可在城鎮更改。",value:i,options:Object.entries(bt).filter(([f])=>f!=="nightmare").map(([f,u])=>[f,u.name]),onChange:l}),h("div",{class:"pair",children:[h("button",{type:"button",class:"btn",onClick:p,children:"返回"}),h("button",{type:"button",class:"btn primary",onClick:()=>a.create(e,n,i,o),children:"開始"})]})]})})}function Zc({label:a,list:e,value:t,onPick:o}){return h("div",{class:"swatches",role:"radiogroup","aria-label":a,children:[h("span",{children:a}),e.map((s,n)=>h("button",{type:"button",role:"radio","aria-checked":n===t,"aria-label":s.name,title:s.name,class:`swatch ${n===t?"on":""}`,style:{background:`rgb(${s.rgb.join(",")})`},onClick:()=>o(n)}))]})}function tp({session:a}){const e=St(null);return Xe(()=>{e.current?.focus()},[]),h("section",{class:"overlay plate menu",role:"dialog","aria-label":"選單",children:[h("h2",{children:"已暫停"}),h("button",{ref:e,type:"button",class:"btn primary",onClick:()=>ja(),children:"回到遊戲"}),h("button",{type:"button",class:"btn",onClick:()=>ft("skills"),children:"技能樹"}),h("button",{type:"button",class:"btn",onClick:()=>ft("settings"),children:"設定"}),h("button",{type:"button",class:"btn",onClick:()=>ft("help"),children:"玩法說明"}),h("button",{type:"button",class:"btn",onClick:()=>{ja(),W().bus.emit("guide:restart")},children:"再次顯示第一步教學"}),h("button",{type:"button",class:"btn",onClick:()=>a.quitToTitle(),children:"儲存並回到標題畫面"})]})}function ap(){const a=W(),e=pt,t=a.touch?[["搖桿","左拇指行走。推一半可漫步。"],["點按","點按畫面走向某處、攻擊生物或與鎮民交談。"],["大按鈕","對最近的生物使用第一個技能、交談或開門。按住可持續戰鬥。"],["圓形按鈕","你的其他技能、一支藥劑與閃避。"],["拖曳／雙指縮放","轉動與俯仰視角，並縮放。"]]:[["滑鼠左鍵",`行走；點擊生物以你的第一個技能（${e("slot1")}）戰鬥。`],[`${e("slot2")}, ${e("slot3")}–${e("slot6")}`,"你的其他技能。它們瞄準你的目標或游標。"],[e("evade"),"閃避：快速翻滾，期間不可觸及。每位英雄都有此技能。"],[e("potion"),"喝藥劑。路石會補充藥劑。"],[e("interact"),"攻擊最近的生物、交談或使用門。"],["W A S D","手動行走。"],[`${e("standStill")} + 點擊`,"不移動，攻擊你所指之處。"],["右鍵拖曳、Q／E、滾輪","轉動、俯仰與縮放視角。"],[`${e("inventory")} · ${e("character")} · ${e("skills")}`,"背包、角色面板、技能樹。"],[`${e("map")} · ${e("journal")} · Esc 鍵`,"地圖與路石、日誌、選單。"],[e("showLabels"),"按住可標記地上每件物品，並在提示中查看每條詞綴的可能範圍。"]];return h("section",{class:"overlay plate help",role:"dialog","aria-label":"玩法說明",children:[h("header",{children:[h("h2",{children:"玩法說明"}),h("div",{class:"head-actions",children:h("button",{type:"button",class:"x","aria-label":"關閉",onClick:()=>Ma("help"),children:"×"})})]}),h("div",{class:"body",children:[h("div",{class:"keys-list",children:t.map(([o,s])=>h(he,{children:[h("kbd",{children:o}),h("span",{children:s})]}))}),h("p",{class:"dim",children:"每升一級獲得一點技能點用於技能樹。基礎技能產生資源；核心技能消耗資源。每個技能可強化，再二選一升級。"}),h("p",{class:"dim",children:"裝備有五種稀有度：普通、魔法、稀有、傳奇（自帶威能）與獨特。在提示中比較；鐵匠可分解你不要的，附魔你保留的。"}),h("p",{class:"dim",children:"地上的芥末黃排線表示攻擊即將落下：離開該處，或閃避穿過。離爐心鎮越遠，荒野越危險；地窖與窪地藏有墨縛者與寶藏。"})]})]})}const op=nc(()=>{const a=St(null),e=St(null);return Xe(()=>{const t=W(),o=new Tf(t,a.current,e.current);return t.bus.on("frame",s=>{P.screen.value==="game"&&o.update(s)})},[]),h(he,{children:[h("div",{id:"plates",ref:a,"aria-hidden":"true"}),h("div",{id:"floaters",ref:e,"aria-hidden":"true"})]})},()=>!0),sp=nc(()=>{const a=St(null);return Xe(()=>Pf(W(),a.current),[]),h("div",{id:"stick",ref:a,"aria-hidden":"true",children:h("div",{class:"base",children:h("div",{class:"nub"})})})},()=>!0);function np({session:a,store:e,account:t}){const o=P.screen.value,s=P.open.value,n=i=>s.includes(i),r=o==="game";return h(he,{children:[h("div",{id:"ui",children:[h(op,{}),h(sp,{}),r&&h(Sf,{})]}),h("div",{id:"panels",children:[r&&n("character")&&h(Lf,{}),r&&n("journal")&&h(Hf,{}),r&&n("vendor")&&h($f,{}),r&&n("stash")&&h(Df,{}),r&&n("bounty")&&h(Uf,{}),r&&n("inventory")&&h(qf,{}),r&&n("map")&&h(Nf,{}),r&&n("view")&&h(Bf,{}),r&&n("skills")&&h(Wf,{}),r&&n("menu")&&h(tp,{session:a}),r&&n("help")&&h(ap,{}),n("settings")&&h(Yf,{store:e,account:t})]}),o==="title"&&!n("settings")&&h(Qf,{session:a}),o==="heroes"&&h(Jf,{session:a}),o==="create"&&h(ep,{session:a}),h(cf,{}),h(hf,{})]})}const rp='button:not(:disabled), input, select, [tabindex="0"]',ip=.18;function lp(a){let e=0,t="";a.bus.on("frame",o=>{if(!(P.screen.value!=="game"||P.open.value.length>0||!!P.confirm.value)||a.input.lastDevice!=="pad")return;const n=a.input.padPressed,r=a.input.padHeld,i=a.input.padLeft;let l="";r.has("Up")||i.y>.6?l="up":r.has("Down")||i.y<-.6?l="down":r.has("Left")||i.x<-.6?l="left":(r.has("Right")||i.x>.6)&&(l="right"),l&&(l!==t||(e+=o)>ip)&&(e=0,cp(l)),l||(e=0),t=l;const c=document.activeElement;if(n.has("A")&&c&&c!==document.body&&c.click(),n.has("B")&&(P.confirm.value?P.confirm.value=null:P.open.value.length&&ja()),n.has("RB")||n.has("LB")){const d=[...document.querySelectorAll('[role="tab"]')],p=d.findIndex(u=>u.getAttribute("aria-selected")==="true"),f=d[(p+(n.has("RB")?1:-1)+d.length)%d.length];f?.click(),f?.focus()}})}function cp(a){const t=[...(document.querySelector(".scrim")??document.querySelector(".overlay")??document.querySelector("#panels .panel, #title")??document.body).querySelectorAll(rp)].filter(c=>c.offsetParent!==null);if(!t.length)return;const o=document.activeElement;if(!o||!t.includes(o)){t[0].focus();return}const s=o.getBoundingClientRect(),n=s.left+s.width/2,r=s.top+s.height/2;let i=null,l=1e9;for(const c of t){if(c===o)continue;const d=c.getBoundingClientRect(),p=d.left+d.width/2,f=d.top+d.height/2,u=p-n,m=f-r,x=a==="up"?-m:a==="down"?m:a==="left"?-u:u,v=Math.abs(a==="up"||a==="down"?u:m);if(x<=2)continue;const y=x+v*2.2;y<l&&(l=y,i=c)}i?.focus(),i?.scrollIntoView({block:"nearest"})}const Ar=document.getElementById("view");function dp(a){console.error(a);const e=document.getElementById("fatal");e.hidden=!1,e.querySelector("p").textContent=String(a?.message||a)}let svCoreInitPromise=null;window.__svCoreReady=null;window.__svInitCore=()=>{if(svCoreInitPromise)return svCoreInitPromise;svCoreInitPromise=(async()=>{try{let a=function(){i.resize();const u=document.getElementById("map-ring"),m=Ar.getBoundingClientRect();if(!u){i.renderer.minimap.rect=[0,0,0,0];return}const x=u.getBoundingClientRect(),v=P.screen.value==="game";i.renderer.minimap.rect=[x.left-m.left+x.width/2,x.top-m.top+x.height/2,v?x.width/2-3:0,.62*Math.max(1,150/Math.max(x.width,1))]};const svStage=async(n,p)=>{try{window.__svBootStage&&window.__svBootStage(n,p)}catch(e){}await new Promise(r=>setTimeout(r,30))};await svStage("save",18);const e=sd(),t=new Jh,o=t.loadAccount(),s=new URLSearchParams(location.search).has("new");s&&history.replaceState(null,"",location.pathname+location.hash);await svStage("world",26);const n=o.heroes[0],r=n&&t.loadCharacter(n)||Fa("warden","旅人",o.seed),i=new Vh(Ar,{seed:o.seed,touch:g0.touch,settings:e,char:r,persist:u=>t.saveCharacter(u,o),stash:o.stash,persistAccount:()=>t.saveAccount(o)});window.__game=i;await svStage("systems",34);fu(e,i),yu(i);/* Shaders are prepared by the loader after extension modules, one program at a time. */await svStage("title",50);const l=()=>{Object.assign(i.camera.goal,{pitch:.3,distance:32}),Object.assign(i.camera,{pitch:.3,distance:32}),i.look.fadeGoal=1};let c=!1,d=0;const p=u=>{c=!1,i.camera.shift=0,i.camera.portrait=!1,i.loadCharacter(u),ja(),document.body.classList.remove("titled"),P.screen.value="game",i.begin();const[m,x]=u.view??[Ta.behind[0],Ta.behind[1]*(i.touch?.9:1)];Object.assign(i.camera.goal,{pitch:m,distance:x}),i.player.yaw=Math.PI-i.camera.goal.yaw,setTimeout(a,30),t.failed&&Ae("此瀏覽器無法保存你的旅途","私密視窗或儲存空間已滿。可在「設定 › 存檔」將副本保存在檔案中。",6)};m0(Ca(np,{session:{heroes:()=>t.summaries(o),play(u){const m=t.loadCharacter(u);m&&p(m)},create(u,m,x,v){const y=Fa(u,m,Date.now()^o.seed);y.difficulty=x,y.look=v,t.saveCharacter(y,o),P.heroes.value++,p(y)},remove(u){t.deleteCharacter(u,o),P.heroes.value++},preview(u,m){const x=Fa(u,Ie[u].name,o.seed);x.look=m,x.pos={x:0,z:4.2},i.loadCharacter(x);const v=5.2;Object.assign(i.camera.goal,{pitch:.16,distance:v,yaw:0}),c||Object.assign(i.camera,{yaw:0,pitch:.3,distance:9}),i.camera.portrait=!0;const y=innerWidth,g=innerHeight,b=Math.min(64,Math.max(16,y*.04))+Math.min(540,y-32),w=y>=760?((b+y)/2-y/2)/(y/2):0;i.camera.shift=w*v*Math.tan(17*Math.PI/180)*(y/g),c=!0,d=1.4},endPreview(){if(!c||i.started)return;c=!1,i.camera.shift=0,i.camera.portrait=!1;const u=o.heroes[0],m=u&&t.loadCharacter(u);i.loadCharacter(m||Fa("warden","旅人",o.seed)),l()},quitToTitle(){i.save(),ja(),i.started=!1,i.paused=!0,document.body.classList.add("titled"),P.screen.value="title",P.heroes.value++,l()}},store:t,account:o}),document.getElementById("app")),(s||!o.heroes.length)&&(P.screen.value=s?"create":"title"),l(),i.bus.on("frame",u=>{i.started||!i.paused||(c?(i.player.yaw=-i.camera.yaw+.5*Math.sin(i.time*.5),d=Math.max(0,d-u),i.player.face=d>0?Te.joy:Te.content):i.reducedMotion||(i.camera.goal.yaw+=u*.06))}),i.bus.on("begin",()=>document.body.classList.remove("titled")),Af(i,()=>{i.resize(),P.rev.value++}),lp(i),addEventListener("resize",a),new ResizeObserver(a).observe(Ar),i.bus.on("frame",()=>{P.frame.value%3===0&&a()}),window.__svCoreAction=action=>{if(action==="continue"&&o.heroes.length){const hero=t.loadCharacter(o.heroes[0]);if(hero){p(hero);return true}}if(action==="create"){P.screen.value="create";return true}P.screen.value="title";return true};window.__svPrepareShaders=async onStage=>i.renderer.prepareVariant(i.renderer.shaderVariant,onStage);window.__svSetShaderVariant=(variant,onStage)=>i.renderer.setShaderVariant(variant,onStage);window.__svStartCore=()=>{if(window.__svCoreStarted)return;window.__svCoreStarted=!0;try{window.__svPower&&window.__svPower.apply()}catch(e){}i.start();setTimeout(()=>{l0(()=>Promise.resolve().then(()=>Rp),void 0,Qs&&Qs.tagName.toUpperCase()==="SCRIPT"&&Qs.src||new URL("assets/index.js",document.baseURI).href).then(u=>{u.createAudio(i),pu(i)}).catch(u=>console.warn("音效不可用：",u))},1200)};return i}catch(a){svCoreInitPromise=null;window.__svCoreReady=null;dp(a);throw a}})();window.__svCoreReady=svCoreInitPromise;return svCoreInitPromise};const mt={master:1,sfx:1,music:.6,ambience:.55},hp={sfx:24,chime:16,music:48,ambience:16},Qc=30,up=4,fp=.035,pp={step:.13,"charge:dust":.1},mp=.12,gp=.1,vp=.5,Jc=4e-4,ne=(a=0,e=1)=>a+Math.random()*(e-a),ra=(a,e)=>Math.floor(ne(a,e+1)),No=a=>a[Math.floor(Math.random()*a.length)],Pt=(a,e,t)=>Math.min(t,Math.max(e,a)),Va=a=>440*2**((a-69)/12),Pr=a=>(a%12+12)%12,e0=(a,e)=>a+12*Math.ceil((e-a)/12),Ws=(a,e,t)=>Object.hasOwn(a,e)?a[e]:t,bp={sproutling:{freq:820,type:"triangle",bend:1.3},puffcap:{freq:470,type:"sine",bend:.72},bristlehog:{freq:250,type:"sawtooth",bend:1.22},wisp:{freq:1180,type:"sine",bend:1.45},cragling:{freq:165,type:"square",bend:.8},shellsnap:{freq:610,type:"triangle",bend:1.12}},xp={freq:600,type:"triangle",bend:1.2},Ho=a=>Ws(bp,a.defId,xp),Er={emberbolt(a){a.noise({freq:420,to:1700,glide:.22,q:.9,attack:.05,hold:.05,decay:.4,gain:.13}),a.tone({type:"triangle",freq:210,to:95,attack:.02,decay:.4,gain:.08})},mend(a){for(const e of[0,3,5])a.tone({bus:"chime",freq:a.key(e,62),attack:.3,hold:.15,decay:1.4,gain:.045});a.bell(a.key(7,62),{bus:"chime",at:.3,decay:1.2,gain:.04})},galestep(a){a.noise({freq:2100,to:650,glide:.2,q:.7,attack:.03,decay:.3,gain:.1})}},yp={projectile(a,e){if(e==="physical"){a.noise({freq:2600,to:900,glide:.12,q:1.6,attack:.004,decay:.16,gain:.08});return}a.noise({freq:e==="frost"?2400:500,to:e==="frost"?900:1700,glide:.18,q:.9,attack:.04,decay:.32,gain:.1}),a.tone({type:"triangle",freq:e==="storm"?660:240,to:e==="storm"?990:110,decay:.3,gain:.06})},nova(a,e){a.noise({freq:e==="frost"?2600:900,to:300,glide:.3,q:.7,attack:.01,decay:.5,gain:.12}),a.tone({freq:130,to:70,decay:.4,gain:.1})},buff(a){for(const e of[0,4,7])a.tone({bus:"chime",freq:a.key(e,57),attack:.05,hold:.1,decay:.9,gain:.05})},barrier(a){a.bell(a.key(0,57),{bus:"chime",decay:1.4,gain:.07}),a.noise({filter:"lowpass",freq:900,to:300,attack:.05,decay:.5,gain:.06})},heal(a){Er.mend(a)},dash(a){Er.galestep(a)},leap(a){a.noise({freq:700,to:2200,glide:.35,q:.7,attack:.05,decay:.45,gain:.08})},chain(a){a.noise({filter:"bandpass",freq:3e3,q:2,attack:.003,decay:.2,gain:.08})},trap(a){a.tone({type:"square",freq:1200,to:600,decay:.06,gain:.04}),a.tone({freq:300,decay:.12,gain:.05,at:.05})},mark(a){a.bell(a.key(9,69),{bus:"chime",decay:1.2,gain:.05})},zone(a,e){a.noise({filter:"lowpass",freq:e==="fire"?1200:2400,to:400,attack:.25,hold:.3,decay:1,gain:.08})},blast(a){a.noise({freq:400,to:1400,glide:.3,q:.8,attack:.1,decay:.3,gain:.06})}},wp=new Set(["ui:click","deny","trade"]),t0={step(a,{entity:e,water:t}){if(e&&e.kind!=="player")return;const o=ne(.88,1.14);t?(a.noise({freq:1500*o,to:650*o,q:1.1,attack:.012,decay:.3,gain:.055}),a.tone({freq:380*o,to:620*o,glide:.05,decay:.1,gain:.025})):(a.noise({filter:"lowpass",freq:620*o,to:260*o,decay:.13,gain:.045}),a.tone({freq:92*o,to:58*o,decay:.12,gain:.05}))},swing(a,{heavy:e}){const t=ne(.92,1.1);e?(a.noise({freq:320*t,to:1500*t,glide:.2,q:1.2,attack:.09,hold:.04,decay:.36,gain:.14}),a.tone({freq:130*t,to:70,attack:.05,decay:.4,gain:.08})):a.noise({freq:600*t,to:2300*t,glide:.12,q:1.4,attack:.05,decay:.2,gain:.1})},damage:lt((a,{target:e,crit:t})=>{const o=ne(.92,1.1);if(e&&e.kind==="player"){a.tone({freq:125*o,to:52,decay:.32,gain:.24}),a.noise({filter:"lowpass",freq:380,to:160,decay:.2,gain:.12});return}if(e&&e.guard){a.tone({type:"triangle",freq:1180*o,to:900*o,glide:.04,attack:.002,decay:.1,gain:.08}),a.noise({freq:3e3,q:2,attack:.002,decay:.05,gain:.06});return}a.noise({freq:(t?1700:1150)*o,q:1.1,attack:.003,decay:.12,gain:t?.17:.14}),a.tone({type:"triangle",freq:230*o,to:120*o,attack:.003,decay:.16,gain:.15}),t&&a.bell(a.key(3,74),{decay:.5,gain:.05}),e&&e.hp<=0&&a.tone({freq:104*o,to:46,attack:.004,decay:e.elite?.55:.3,gain:e.elite?.2:.13})},a=>a.target),"monster:special":lt((a,e)=>{const t=Ho(e),o=t.freq*(e.elite?.82:1);a.tone({type:t.type,cutoff:Math.min(2400,o*3.5),freq:o*.62,to:o*1.25,glide:.32,attack:.06,hold:.16,decay:.22,gain:.085}),a.noise({freq:500,to:1900,glide:.34,q:1.6,attack:.2,hold:.06,decay:.16,gain:.05})}),slam:lt((a,{heavy:e})=>{const t=ne(.92,1.08);a.tone({freq:(e?88:112)*t,to:40,decay:e?.5:.32,gain:e?.26:.17}),a.noise({filter:"lowpass",freq:e?700:900,to:140,attack:.004,decay:e?.45:.28,gain:e?.16:.11})}),"monster:shot":lt((a,e)=>{const t=Ho(e).freq*ne(.95,1.06);a.tone({type:"triangle",freq:t*1.1,to:t*.55,glide:.14,attack:.004,decay:.2,gain:.07}),a.noise({freq:2400,to:900,q:1.2,attack:.004,decay:.12,gain:.05})}),"shot:hit":lt(a=>{a.noise({filter:"lowpass",freq:1100,to:300,attack:.004,decay:.2,gain:.09}),a.tone({freq:190,to:95,decay:.14,gain:.07})}),"hazard:cloud":lt((a,{life:e})=>{a.tone({freq:240,to:150,glide:.2,attack:.02,decay:.24,gain:.05}),a.noise({freq:2600,to:1100,glide:.8,q:.7,attack:.18,hold:.25,decay:Math.min(1.6,(e||2)*.5),gain:.05})}),"charge:dust":lt(a=>{const e=ne(.9,1.12);a.tone({freq:84*e,to:52*e,decay:.11,gain:.075}),a.noise({filter:"lowpass",freq:520*e,to:220,decay:.1,gain:.04})}),guard:lt(a=>{a.tone({type:"triangle",freq:540,to:410,glide:.04,attack:.002,decay:.09,gain:.09}),a.noise({freq:2800,q:2,attack:.002,decay:.05,gain:.05})},a=>a.entity),miss(a,{target:e,text:t}){!e||e.kind!=="player"||t!=="已閃躲"||a.noise({freq:1500,to:3e3,glide:.1,q:1.6,attack:.03,decay:.14,gain:.05})},lowhealth(a){for(const e of[0,.26])a.tone({freq:74,to:52,at:e,attack:.008,decay:.26,gain:e?.13:.17})},"monster:alert":lt((a,e)=>{const t=Ho(e),o=t.freq*ne(.94,1.08)*(e.elite?.82:1),s={type:t.type,cutoff:Math.min(2600,o*4),attack:.008,glide:.08};a.tone({...s,freq:o,to:o*t.bend,decay:.14,gain:.08}),a.tone({...s,freq:o*1.19,to:o*1.19*t.bend,at:.12,decay:.2,gain:.07})}),"monster:strike":lt((a,e)=>{const t=Ho(e),o=t.freq*ne(.9,1.1);a.noise({freq:900,to:420,q:1,decay:.15,gain:.12}),a.tone({type:t.type,cutoff:1400,freq:o*.6,to:o*.38,decay:.18,gain:.1})}),"monster:died":lt((a,e)=>{const t=Pt(Ho(e).freq/600,.75,1.35)*ne(.94,1.06);a.tone({freq:430*t,to:150*t,glide:.1,decay:.22,gain:.13}),a.noise({filter:"lowpass",freq:1300*t,to:280,attack:.02,decay:.5,gain:.09})}),pickup(a,{rare:e}){e?(a.bell(a.key(3,74),{bus:"chime",decay:1.1,gain:.07}),a.bell(a.key(5,74),{bus:"chime",at:.13,decay:1.5,gain:.07})):a.bell(a.key(No([0,2,3]),79),{decay:.45,gain:.07})},levelup(a){[0,2,3,5,7,8].forEach((e,t)=>{a.piano(a.key(e,57),{bus:"chime",strings:1,ring:.6,at:t*.19,gain:.2+t*.012})}),a.bell(a.key(10,57),{bus:"chime",at:1.14,decay:1.6,gain:.04})},heal(a,{focus:e}){const t=e?[0,3,5]:[2,3,5,7],o=e?67:72;t.forEach((s,n)=>a.tone({bus:"chime",freq:a.key(s,o),at:n*.07,attack:.02,decay:.7,gain:.04}))},drink(a){a.tone({freq:270,to:170,glide:.07,attack:.006,decay:.12,gain:.12}),a.tone({freq:330,to:540,glide:.05,at:.1,decay:.1,gain:.1})},skill(a,{id:e,behavior:t,element:o}){const s=Ws(Er,e,null)||Ws(yp,t,null);s&&s(a,o)},evade(a){a.noise({freq:1800,to:520,glide:.18,q:.8,attack:.02,decay:.24,gain:.09})},blast:lt((a,{element:e,heavy:t})=>{const o=e==="frost"?300:e==="storm"?900:180;a.noise({filter:"lowpass",freq:e==="frost"?3200:1400,to:260,attack:.006,decay:t?.7:.45,gain:t?.2:.14}),a.tone({freq:o,to:o*.42,decay:t?.5:.3,gain:t?.18:.12}),e==="frost"&&a.bell(1568,{bus:"chime",decay:.6,gain:.03})}),chain(a){a.noise({filter:"bandpass",freq:3400,to:1200,glide:.08,q:2.5,attack:.003,decay:.12,gain:.1}),a.tone({type:"square",freq:880,to:1320,glide:.05,decay:.08,gain:.03})},"item:legendary"(a){for(const[e,t]of[0,4,7,12].entries())a.bell(a.key(t,69),{bus:"chime",at:e*.09,decay:2.4,gain:.06});a.tone({bus:"chime",freq:a.key(0,45),attack:.2,hold:.2,decay:1.6,gain:.05})},"dungeon:cleared"(a){for(const[e,t]of[0,2,4,7,9,12].entries())a.bell(a.key(t,62),{bus:"chime",at:e*.12,decay:2.6,gain:.06})},"zone:enter"(a){a.noise({filter:"lowpass",freq:600,to:120,attack:.3,hold:.3,decay:1.4,gain:.12}),a.tone({freq:73.4,to:55,attack:.2,decay:1.6,gain:.08})},"boss:spawn"(a){a.tone({type:"sawtooth",freq:55,to:49,attack:.4,hold:.5,decay:2.2,gain:.05,cutoff:400}),a.tone({freq:110,to:98,attack:.4,hold:.5,decay:2,gain:.06})},"bolt:hit":lt(a=>{a.noise({filter:"lowpass",freq:1500,to:320,attack:.008,decay:.45,gain:.13}),a.tone({freq:150,to:62,decay:.3,gain:.14})}),attune(a){const e=a.key(0,69);a.bell(e,{bus:"chime",decay:3.2,gain:.1}),a.tone({bus:"chime",freq:e*2.005,attack:.01,decay:2.2,gain:.03}),a.bell(a.key(3,69),{bus:"chime",at:.22,decay:2.8,gain:.05})},"player:died"(a){const e=a.key(0,55);a.tone({freq:e,to:e/3,glide:1.4,attack:.03,hold:.3,decay:1.8,gain:.2}),a.tone({bus:"chime",type:"triangle",cutoff:700,freq:e*1.19,to:e*.4,glide:1.4,attack:.05,hold:.3,decay:1.5,gain:.06})},"player:respawn"(a){const e=a.key(0,62);a.tone({bus:"chime",freq:e*.667,to:e,glide:.8,attack:.25,hold:.45,decay:1.2,gain:.1}),a.bell(e*2,{bus:"chime",at:.75,decay:1.6,gain:.05})},"ui:click"(a){a.tone({type:"triangle",freq:620,to:480,glide:.03,attack:.002,decay:.07,gain:.06})},trade(a){a.bell(a.key(3,74),{decay:.3,gain:.05}),a.bell(a.key(5,74),{at:.06,decay:.45,gain:.05})},"bounty:claimed"(a){const e={bus:"chime",strings:1,ring:.6};[3,5,7].forEach((t,o)=>a.piano(a.key(t,57),{...e,at:o*.15,gain:.18}));for(const t of[0,5,7,8])a.piano(a.key(t,57),{...e,ring:1,at:.55,gain:.14})},deny(a){a.tone({type:"triangle",cutoff:500,freq:150,to:118,glide:.08,decay:.18,gain:.13})},"site:enter"(a){a.piano(a.key(3,57),{bus:"chime",strings:1,gain:.14}),a.piano(a.key(5,57),{bus:"chime",strings:1,at:.42,gain:.15})},found(a,{kind:e}){e!=="stones"&&(e==="cache"?(a.noise({filter:"lowpass",freq:800,to:300,attack:.003,decay:.12,gain:.09}),a.tone({type:"triangle",cutoff:900,freq:170,to:118,glide:.05,attack:.003,decay:.14,gain:.1}),a.bell(a.key(5,74),{bus:"chime",at:.12,decay:1.2,gain:.05})):e==="beacon"?(a.bell(a.key(0,57),{bus:"chime",decay:2.8,gain:.09}),[2,3,5].forEach((t,o)=>a.bell(a.key(t,69),{bus:"chime",at:.35+o*.16,decay:1.3,gain:.045}))):a.bell(a.key(5,69),{bus:"chime",at:.85,decay:1.8,gain:.045}))},boon(a){for(const e of[0,2,3])a.tone({bus:"chime",freq:a.key(e,57),attack:.4,hold:.3,decay:1.8,gain:.04});a.bell(a.key(5,69),{bus:"chime",at:.45,decay:2,gain:.05})},travel(a){a.noise({freq:380,to:2400,glide:.7,q:.9,attack:.5,hold:.1,decay:.4,gain:.07}),a.tone({bus:"chime",freq:a.key(0,57),to:a.key(0,69),glide:.7,attack:.4,hold:.2,decay:.5,gain:.05})},"travel:arrive"(a){a.bell(a.key(0,69),{bus:"chime",decay:2.4,gain:.08}),a.bell(a.key(3,69),{bus:"chime",at:.18,decay:2,gain:.05}),a.noise({freq:1800,to:500,glide:.4,q:.8,attack:.02,decay:.5,gain:.05})},land(a,{mark:e}){const t={bus:"chime",strings:1,ring:.7};if([0,2,3].forEach((o,s)=>a.piano(a.key(o,57),{...t,at:s*.22,gain:.15})),e)for(const o of[0,3,5])a.piano(a.key(o,57),{...t,ring:1,at:.8,gain:.13})},nightfall(a){for(const e of[-1,2])a.tone({bus:"chime",freq:a.key(e,57),attack:.6,hold:.5,decay:2.4,gain:.05});a.bell(a.key(4,69),{bus:"chime",at:1,decay:2.2,gain:.035})},daybreak(a){[0,2,3].forEach((e,t)=>a.bell(a.key(e,74),{bus:"chime",at:t*.2,decay:1.6,gain:.045}))},recovered(a){[0,2,3,5].forEach((e,t)=>a.bell(a.key(e,79),{at:t*.07,decay:.5,gain:.06}))},"guide:step"(a){a.bell(a.key(3,74),{bus:"chime",decay:.7,gain:.05}),a.bell(a.key(5,74),{bus:"chime",at:.1,decay:1,gain:.05})}};function lt(a,e=t=>t){return(t,o)=>{const s=t.nearness(e(o));s<=.02||(t.level=s,a(t,o))}}const a0=50,Ks=[0,2,4,7,9],kp=4,Vs=2,o0=[1.3,.15,.6,.25,.9,.15,.55,.25],Mp={I:{bass:0,pad:[0,7,16]},Isus:{bass:0,pad:[0,7,14]},IV:{bass:5,pad:[-3,5,12]},Vsus:{bass:7,pad:[-5,2,12]},vi:{bass:9,pad:[-3,4,12]},ii:{bass:2,pad:[-7,2,9]}},qr={morning:{beat:1.05,density:.6,scale:Ks,chords:["I","IV","Isus","vi","Vsus"],low:12,high:36,rest:[1,2],bass:.55,bassFloor:40,violin:1,pad:820},day:{beat:1.1,density:.56,scale:Ks,chords:["I","Vsus","vi","IV","Isus"],low:10,high:34,rest:[1,2],bass:.6,bassFloor:40,violin:1,pad:760},dusk:{beat:1.2,density:.5,scale:[0,2,5,7,9],chords:["IV","ii","Isus","Vsus"],low:7,high:31,rest:[1,3],bass:.7,bassFloor:39,violin:1.2,pad:680},night:{beat:1.32,density:.42,scale:Ks,chords:["vi","ii","IV","Isus"],low:7,high:27,rest:[2,3],bass:.85,bassFloor:38,violin:.8,pad:560}},Rr={meadow:{shift:0,violin:1,space:1,wind:.7,birds:1,crickets:1},grove:{shift:5,violin:1.2,space:.9,wind:.55,birds:1.4,crickets:.8},pinewood:{shift:-2,violin:.8,space:1.3,wind:.8,birds:.7,crickets:.6},amberwood:{shift:-5,violin:1.1,space:1.1,wind:.65,birds:.9,crickets:1.1},shore:{shift:2,violin:1.3,space:1.2,wind:.95,birds:.5,crickets:.3},highland:{shift:-3,violin:1.5,space:1.4,wind:1.1,birds:.3,crickets:.15}},s0=a=>Ws(Rr,a.biome&&a.biome.id,Rr.meadow),n0=a=>Pt(a.env&&a.env.night||0,0,1);function _p(a){let e=null,t=null,o=null,s=0,n=!1;const r={master:1,music:1,sfx:1,ambience:1,ui:1,mono:!1,muteHidden:!0},i=new Map;function l(v){try{v()}catch(y){n||console.warn("[audio]",y),n=!0}}function c(){if(!e){const v=globalThis.AudioContext||globalThis.webkitAudioContext;if(!v)return;const y=zp(new v,a);t=Ap(y,a),o=qp(y,a),e=y,e.mix=r,f(),p(.4)}d()}function d(){const v=e&&e.ctx;v&&v.state!=="running"&&v.state!=="closed"&&v.resume()?.catch?.(()=>{})}function p(v=.12){if(!e)return;const g=r.muteHidden&&typeof document<"u"&&document.hidden?0:mt.master*r.master;e.master.gain.setTargetAtTime(g,e.ctx.currentTime,v/3)}function f(){if(!e)return;const v=e.buses,y=e.ctx.currentTime;v.sfx.node.gain.setTargetAtTime(mt.sfx*r.sfx,y,.05),v.chime.node.gain.setTargetAtTime(mt.sfx*r.sfx,y,.05),v.music.node.gain.setTargetAtTime(mt.music*r.music,y,.05),v.amb.node.gain.setTargetAtTime(mt.ambience*r.ambience,y,.05),v.air.node.gain.setTargetAtTime(mt.ambience*r.ambience,y,.05),t&&t.st&&(t.st.hush=-1),p()}function u(v,y){if(!e||e.ctx.state!=="running")return;const g=e.ctx.currentTime,b=Math.max(0,(i.get(v)||0)-g);b>mp||(i.set(v,g+b+(pp[v]??fp)),e.delay=b,e.level=wp.has(v)?r.ui:1,l(()=>t0[v](e,y??{})),e.delay=0,e.level=1)}function m(){if(!e||e.ctx.state!=="running")return;const v=e.ctx.currentTime;if(v-s<gp)return;const y=Math.min(v-s,.5);s=v,t.update(v),o.update(v,y)}const x=a.bus;x.on("begin",()=>l(c)),x.on("audio:mix",v=>{Object.assign(r,v),l(f)}),x.on("frame",()=>l(m));for(const v of Object.keys(t0))x.on(v,y=>u(v,y));if(typeof addEventListener=="function")for(const v of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(v,d,{passive:!0});typeof document<"u"&&document.addEventListener("visibilitychange",()=>l(()=>p(.3)))}function zp(a,e){const t=a.createGain();t.gain.value=0,t.connect(Tp(a)).connect(a.destination);const o=a.createConvolver();o.buffer=Cp(a,2.8),o.connect(t);const s={};for(const[g,b]of Object.entries(hp))s[g]={n:0,max:b};const n=(g,b,w)=>{const k=a.createGain();if(k.gain.value=g,k.connect(t),b>0){const _=a.createGain();_.gain.value=b,k.connect(_).connect(o)}return{node:k,pool:w}},r={sfx:n(mt.sfx,.1,s.sfx),chime:n(mt.sfx,.45,s.chime),music:n(mt.music,.55,s.music),amb:n(mt.ambience,0,s.ambience),air:n(mt.ambience,.4,s.ambience)},i=a.createBiquadFilter();i.frequency.value=qr.day.pad,i.Q.value=.3,i.connect(r.music.node),r.pad={node:i,pool:s.music};const l=Sp(a,5),c=a.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.45,.2,.1,.05,.025])),d=g=>g.when??a.currentTime+y.delay+(g.at??0);function p(g,b,w,k){const _=Math.max(.002,k.attack??.005),S=Math.max(0,k.hold??0),L=Math.max(.01,k.decay??.2),$=b+_,I=$+S,U=I+L;return g.value=0,g.setValueAtTime(0,b),g.linearRampToValueAtTime(w,$),S>0&&g.setValueAtTime(w,I),g.exponentialRampToValueAtTime(w*.001,U),g.linearRampToValueAtTime(0,U+.02),U+.03}function f(g,b,w,k,_=[]){for(let S=0;S<b.length-1;S++)b[S].connect(b[S+1]);b[b.length-1].connect(w.node),w.pool.n++,g.onended=()=>{w.pool.n--;for(const S of b)S.disconnect();for(const S of _)S.disconnect()},g.stop(k)}function u(g){const b=r[g.bus]||r.sfx,w=(g.gain??.1)*y.level;if(b.pool.n>=b.pool.max||!(w>Jc)||!(g.freq>0))return;const k=d(g),_=a.createOscillator();g.wave?_.setPeriodicWave(g.wave):_.type=g.type||"sine",_.frequency.setValueAtTime(g.freq,k),g.detune&&(_.detune.value=g.detune);const S=a.createGain(),L=p(S.gain,k,w,g),$=k+(g.glide??(L-k)*.6);g.to>0&&_.frequency.exponentialRampToValueAtTime(g.to,$);const I=[_],U=[];if(g.cutoff>0){const V=a.createBiquadFilter();V.Q.value=.5,V.frequency.setValueAtTime(g.cutoff,k),g.cutoffTo>0&&V.frequency.exponentialRampToValueAtTime(g.cutoffTo,$),I.push(V)}if(I.push(S),g.pan&&!(y.mix&&y.mix.mono)&&a.createStereoPanner){const V=a.createStereoPanner();V.pan.value=g.pan,I.push(V)}if(g.vibrato){const V=a.createOscillator(),oe=a.createGain(),G=k+(g.vibrato.delay??0);V.frequency.value=g.vibrato.rate,oe.gain.value=0,oe.gain.setValueAtTime(0,G),oe.gain.linearRampToValueAtTime(g.vibrato.depth,G+.5),V.connect(oe).connect(_.detune),V.start(k),V.stop(L),U.push(V,oe)}_.start(k),f(_,I,b,L,U)}function m(g){const b=r[g.bus]||r.sfx,w=g.filter||"bandpass",k=g.q??.8,_=g.freq??1e3,S=g.to>0?Math.sqrt(_*g.to):_,L=a.sampleRate/2,$=w==="lowpass"?S:w==="highpass"?L-S:S/k,I=(g.gain??.1)*y.level/Math.sqrt(Pt($/L,.01,1));if(b.pool.n>=b.pool.max||!(I>Jc))return;const U=d(g),V=a.createBufferSource();V.buffer=l,V.loop=!0;const oe=a.createBiquadFilter();oe.type=w,oe.Q.value=k,oe.frequency.setValueAtTime(_,U);const G=a.createGain(),ke=p(G.gain,U,I,g);g.to>0&&oe.frequency.exponentialRampToValueAtTime(g.to,U+(g.glide??(ke-U)*.7)),V.start(U,Math.random()*(l.duration-1)),f(V,[V,oe,G],b,ke)}function x(g,b={}){const w=b.strings===1?[0]:[-2.5,2.5],k=Pt(6*(220/g)**.35,2.5,7.5)*(b.ring??1);for(const _ of w)u({bus:b.bus,at:b.at,when:b.when,wave:c,freq:g,detune:_,attack:.01,decay:k,gain:(b.gain??.15)/w.length,cutoff:Math.min(3200,g*5),cutoffTo:Math.max(240,g*1.4),glide:.8})}function v(g,b={}){const w=b.gain??.07,k=b.decay??.6,_={bus:b.bus,at:b.at,attack:.004};u({..._,freq:g,decay:k,gain:w}),g*2.76<4200&&u({..._,freq:g*2.76,decay:k*.4,gain:w*.2})}const y={ctx:a,master:t,buses:r,noiseBuffer:l,tone:u,noise:m,piano:x,bell:v,level:1,delay:0,root:a0,key(g,b=60){const w=Math.floor(g/5);return Va(e0(y.root,b)+12*w+Ks[g-5*w])},nearness(g){const b=e.player;if(!g||!b||!Number.isFinite(g.x)||!Number.isFinite(g.z))return 1;const w=Pt((Qc-Math.hypot(g.x-b.x,g.z-b.z))/(Qc-up),0,1);return w*w}};return y}function Sp(a,e){const t=a.createBuffer(1,Math.floor(a.sampleRate*e),a.sampleRate),o=t.getChannelData(0);for(let s=0;s<o.length;s++)o[s]=Math.random()*2-1;return t}function Cp(a,e){const t=a.sampleRate,o=Math.floor(t*e),s=Math.floor(t*.018),n=a.createBuffer(2,o,t);for(let r=0;r<2;r++){const i=n.getChannelData(r);let l=0;for(let c=s;c<o;c++){const d=(c-s)/(o-s);l+=(Math.random()*2-1-l)*(.5-.42*d),i[c]=l*(1-d)**2.6}}return n}function Tp(a){const e=a.createWaveShaper(),t=2048,o=new Float32Array(t),s=.6;for(let n=0;n<t;n++){const r=n/(t-1)*2-1,i=Math.abs(r);o[n]=i<s?r:Math.sign(r)*(s+(1-s)*Math.tanh((i-s)/(1-s)))}return e.curve=o,e}function Ap(a,e){const t={at:-1/0,bar:0,mood:qr.day,color:Rr.meadow,chordName:"",tones:new Set,ladder:[],last:0,phrase:2,rest:0,violinIn:2,violinBars:0,hush:-1};function o(p){const f=n0(e),u=Number.isFinite(e.hour)?e.hour:12;t.mood=qr[f>.6?"night":f>.15?"dusk":u<11.5?"morning":"day"],t.color=s0(e);const m=a0+t.color.shift;m!==a.root&&t.bar>0&&(t.phrase=0,t.rest=Math.max(t.rest,1)),a.root=m,t.ladder=[];for(let x=m+t.mood.low;x<=m+t.mood.high;x++)t.mood.scale.includes(Pr(x-m))&&t.ladder.push(x);t.last||(t.last=m+t.mood.low+9),a.buses.pad.node.frequency.setTargetAtTime(t.mood.pad,p,2)}function s(p,f){const{mood:u,color:m}=t,x=u.chords[0];t.chordName=t.chordName!==x&&ne()<.4?x:No(u.chords.filter(g=>g!==t.chordName));const v=Mp[t.chordName],y=Vs*4*f;t.tones=new Set([v.bass,...v.pad].map(Pr));for(const g of v.pad)for(const b of[-7,7])a.tone({bus:"pad",type:"sawtooth",freq:Va(a.root+g),detune:b,when:p,attack:3,hold:y-2.5,decay:5,gain:.028});ne()<u.bass&&a.piano(Va(e0(a.root+v.bass,u.bassFloor)),{bus:"music",when:p+ne(0,.03),gain:.15}),--t.violinIn<=0&&(c(p,f),t.violinBars=Vs,t.violinIn=Math.max(2,Math.round(ne(3,6.5)/(u.violin*m.violin))))}const n=p=>t.tones.has(Pr(p-a.root));function r(p){let f=p,u=1/0;for(const m of t.ladder)Math.abs(m-p)<u&&n(m)&&(f=m,u=Math.abs(m-p));return f}function i(p){const f=t.ladder,u=f.length-1;let m=0;for(let g=1;g<=u;g++)Math.abs(f[g]-t.last)<Math.abs(f[m]-t.last)&&(m=g);const v=(ne()<.5+(u/2-m)/(u+1)*.9?1:-1)*(ne()<.72?1:2);m=Pt(m+v<0||m+v>u?m-v:m+v,0,u);let y=f[m];return p&&ne()<.7&&r(y)!==t.last&&(y=r(y)),t.last=y,y}function l(p,f){const u=t.mood.density*(t.violinBars>0?.45:1);for(let m=0;m<o0.length;m++){if(ne()>o0[m]*u)continue;const x=m%4===0,v=i(x),y=p+m*f/2+ne(0,.03),g=ne(.12,.18)*(x?1:.85);if(a.piano(Va(v),{bus:"music",when:y,gain:g}),!x||ne()>.3)continue;const b=t.ladder.findLast(w=>w<=v-3&&w>=v-9&&n(w));b&&a.piano(Va(b),{bus:"music",when:y+.025,gain:g*.7})}}function c(p,f){const u=a.root+t.mood.low+5,m=t.ladder.filter(_=>_>=u&&_<=u+16);if(m.length<3)return;const x=m.length-1,v=ra(0,2);let y=Pt(Math.floor(x/2)+ra(-1,1),0,x),g=No([-1,1]),b=0,w=Vs*4-v,k=p+v*f;for(let _=0;_<4&&w>=2;_++){const S=Math.min(w,No([2,3,3,4]));w-=S;let $=_===0||_===3||w<2?r(m[y]):m[y];$===b&&($=m[Pt(y+g,0,x)]),b=$;const I=Va($),U=S*f;for(const[V,oe]of[[0,.055],[6,.025]])a.tone({bus:"music",type:"sawtooth",freq:I,detune:V,when:k,gain:oe,attack:.5,hold:Math.max(.1,U-.4),decay:1.5,cutoff:Math.min(2200,I*3),vibrato:{rate:5.2,depth:12,delay:.45}});k+=U,(y+g<0||y+g>x)&&(g=-g),y=Pt(y+g*No([1,1,2]),0,x)}}function d(){const p=t.at;t.bar%kp===0&&o(p);const{mood:f,color:u}=t,m=f.beat;t.bar%Vs===0&&s(p,m),t.phrase===0&&t.rest===0&&(t.phrase=ra(1,2)),t.phrase>0?(l(p,m),--t.phrase===0&&(t.rest=Math.round(ra(f.rest[0],f.rest[1])*u.space))):t.rest--,t.violinBars>0&&t.violinBars--,t.at=p+4*m,t.bar++}return{update(p){for(t.at<p-1&&(t.bar=0,t.at=p+.4);t.at<p+vp;)d();const f=e.paused?.7:e.player&&e.player.dead?.5:1;f!==t.hush&&(t.hush=f,a.buses.music.node.gain.setTargetAtTime(mt.music*f*(a.mix?a.mix.music:1),p,.7))}}}const Pp=[[4,1],[8,.7],[13,.4]];function Ep(a){const e=a.world,t=a.player;if(!e||typeof e.waterDepth!="function"||!t||!Number.isFinite(t.x)||!Number.isFinite(t.z))return 0;let o=e.waterDepth(t.x,t.z)>0?1.5:0,s=1.5;for(const[n,r]of Pp)for(let i=0;i<6;i++){const l=i*Math.PI/3+n;e.waterDepth(t.x+Math.cos(l)*n,t.z+Math.sin(l)*n)>0&&(o+=r),s+=r}return Pt(o/s*2.4,0,1)}function qp(a,e){const t=a.ctx;function o(p,f,u){const m=t.createBufferSource(),x=t.createBiquadFilter(),v=t.createBiquadFilter(),y=t.createGain();return m.buffer=a.noiseBuffer,m.loop=!0,m.playbackRate.value=p,x.type="highpass",x.frequency.value=f,v.frequency.value=u,y.gain.value=0,m.connect(x).connect(v).connect(y).connect(a.buses.amb.node),m.start(),{level:y.gain,tone:v.frequency}}const s=o(.8,90,450),n=o(1.1,220,900);let r=0,i=ne(2,5),l=ne(1,4);function c(){const p=ne(1900,3e3),f={bus:"air",pan:ne(-.8,.8),gain:ne(.018,.032),attack:.012},u=ra(0,2);if(u===0)for(let m=0,x=ra(2,3);m<x;m++)a.tone({...f,freq:p,to:p*1.3,glide:.07,at:m*.17,decay:.12});else if(u===1)for(let m=0,x=ra(3,6);m<x;m++)a.tone({...f,freq:p*(1.2-m*.035),to:p*(1.05-m*.035),glide:.04,at:m*.08,decay:.07});else a.tone({...f,freq:p*.85,hold:.14,decay:.2}),a.tone({...f,freq:p*.67,at:.34,hold:.2,decay:.3})}function d(){const p={bus:"air",pan:ne(-.9,.9),gain:ne(.012,.02),freq:ne(3300,3800),attack:.008,decay:.045};for(let f=0,u=ra(2,4);f<u;f++)for(let m=0;m<3;m++)a.tone({...p,at:f*.36+m*.05})}return{update(p,f){const u=s0(e),m=n0(e);if(r-=f,r<=0){r=.3;const x=.5+.3*Math.sin(p*.13)+.2*Math.sin(p*.31+1.7);s.level.setTargetAtTime(u.wind*(.32+.5*x),p,.9),s.tone.setTargetAtTime(330+330*x,p,.9);const v=.5+.5*Math.sin(p*.85+.6*Math.sin(p*.23));n.level.setTargetAtTime(Ep(e)*(.22+.36*v),p,.6),n.tone.setTargetAtTime(650+550*v,p,.6)}m<.35&&(i-=f*u.birds),i<=0&&(c(),i=ne(5,14)),m>.6&&(l-=f*u.crickets),l<=0&&(d(),l=ne(4,11))}}}const Rp=Object.freeze(Object.defineProperty({__proto__:null,createAudio:_p},Symbol.toStringTag,{value:"Module"}))})();
