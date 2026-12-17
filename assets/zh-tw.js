/* 四語顯示層：繁體中文（預設）／简体中文／English／Bahasa Indonesia。
   舊存檔英文、手把／按鍵名與程序組合名稱即時翻譯；不改存檔資料與遊戲邏輯。
   玩家留言與暱稱保持原文。 */
(function(){
"use strict";
var EXACT={" (a near-perfect roll)": "（近乎完美的數值）", " Gilded Thread (you have ": " 鍍金線（你有 ", " It can be changed later, in a town.": " 之後可在城鎮更改。", " and wear what you find.": "，並穿上找到的裝備。", " attacks a second": " 次攻擊／秒", " carried. Free in any town.": " 支。任何城鎮免費補充。", " damage per hit · ": " 傷害／擊 · ", " fps · ": " fps · ", " from gear)": " 來自裝備）", " glint and ": " 閃金及 ", " more points above to open": " 點於上方分支以開啟", " of your health · ": " 生命 · ", " places found": " 處地點已發現", " · learned": " · 已學習", " · level ": " · 等級 ", " · marked in red on your map": " · 已在地圖上以紅色標記", " · two-handed": " · 雙手", "). Choose the line to change:": "）。選擇要更改的詞綴：", ", every skill maxed": "，所有技能滿階", ", level ": "，等級 ", "Bag · ": "背包 · ", "Brew · ": "釀製 · ", "Change “": "更改「", "Continue · ": "繼續 · ", "First steps · ": "第一步 · ", "Grow stronger: spend skill points in the ": "變強：在", "If worn": "若已裝備", "Item power ": "物品強度 ", "Sell · ": "出售 · ", "The Long Walk: ": "長途跋涉：", "Walk every country for the Long Walk (": "踏足每個地區完成長途跋涉（", "a skill": "一個技能", "the open air": "野外", "your first skill": "你的第一個技能", "your second skill": "你的第二個技能", " · rank ": " · 階級 ", "An open world drawn in pen and pencil": "以鋼筆與鉛筆繪成的開放世界", "Begin a journey": "踏上旅途", "Choose a hero": "選擇英雄", "New hero": "新英雄", "Tap to move and fight · the stick walks · drag the picture to turn the view": "點按移動與戰鬥 · 搖桿行走 · 拖曳畫面轉動視角", "Click to move and fight · WASD to walk · Space to evade · 1–4 and right click for skills": "點擊移動與戰鬥 · WASD 行走 · 空格閃避 · 1–4 與右鍵施放技能", "Your heroes": "你的英雄", "Your hero": "你的英雄", "A new hero": "新英雄", "For the tale and the wandering. Creatures are far weaker and warn longer.": "為故事與漫遊而設。生物弱得多，預警時間更長。", "Tougher creatures, more experience and finer finds.": "生物更強，經驗更多，收穫更精良。", "The ink runs deep. Much more of everything, and less warning.": "墨色深沉。一切都更多，預警更少。", "Begins at": "起始於", "Begins with": "起始技能", "Fights with": "擅用武器", "Leans on": "主要屬性", "Back to the game": "回到遊戲", "Skill tree": "技能樹", "Quest journal": "任務日誌", "Map and waystones": "地圖與路石", "Map and place": "地圖與地點", "How to play": "玩法說明", "Save and go to the title": "儲存並回到標題畫面", "Close settings": "關閉設定", "Close the skill tree": "關閉技能樹", "View controls": "視角控制", "Effects on you": "你身上的效果", "Your target": "你的目標", "Next target": "下一個目標", "Experience toward the next level": "距離下一等級的經驗", "Stash tabs": "倉庫分頁", "Not junk": "非雜物", "Marked as junk": "已標記為雜物", "Take off": "卸下", "Drop it": "丟棄它", "Drop this?": "要丟棄這個嗎？", "Sell it": "出售", "Sell junk": "出售雜物", "Sell materials": "出售材料", "Sell this?": "要出售這個嗎？", "Break it down?": "要分解它嗎？", "Put in stash": "放入倉庫", "Put on the bar": "放到技能欄", "Key Passive": "關鍵被動", "Key passive (choose one)": "關鍵被動（選一）", "Upgrade (choose one of two)": "升級（二選一）", "Refund all": "全部退回", "Refund every point?": "退回所有點數？", "Add a point": "加一點", "Skills and tonics": "技能與藥劑", "Magic and finer": "魔法或更精良", "Rare and finer": "稀有或更精良", "Legendary only": "僅傳奇", "Elites only": "僅精英", "As my device": "跟隨裝置", "Highest level": "最高等級", "Creatures felled": "擊倒生物", "Bounties done": "完成懸賞", "Dungeons found": "發現地牢", "Dungeons cleared": "清除地牢", "Glint found": "獲得閃金", "The journey": "旅途", "Settings sections": "設定分區", "Drawing quality": "繪圖品質", "Auto draws as finely as your machine keeps a smooth frame.": "自動模式會在保持流暢幀率下盡量精細繪製。", "Frame rate limit": "幀率上限", "Show frame rate": "顯示幀率", "Interface size": "介面大小", "Interface opacity": "介面不透明度", "Text size": "文字大小", "Lettering in panels, tooltips and messages.": "面板、提示與訊息的字體。", "Atkinson Hyperlegible is drawn to be easy to tell apart at a glance.": "Atkinson Hyperlegible 字體設計得一眼易辨。", "High contrast interface": "高對比介面", "Plain white plates and black lettering.": "純白面板與黑色文字。", "Colour vision": "色覺", "Changes the colours of rarity and warnings. Rarity is always written out too.": "更改稀有度與警告的顏色。稀有度亦會以文字標示。", "Colour of warnings on the ground": "地面警告顏色", "Damage numbers": "傷害數字", "Damage number size": "傷害數字大小", "Critical hits only": "僅顯示暴擊", "Label loot on the ground": "標記地面戰利品", "Hold to label every item on the ground, and see each line’s possible range in tooltips.": "按住可標記地上每件物品，並在提示中查看每條詞綴的可能範圍。", "Show all item labels (hold)": "顯示所有物品標籤（按住）", "Arrows for blows from off screen": "畫面外攻擊箭頭", "When a creature's name and health show over it.": "何時在生物上方顯示名稱與生命。", "Creature health slips": "生物生命條", "In a fight": "戰鬥中", "Flash creatures when hit": "生物受擊時閃爍", "Screen shake": "畫面震動", "Hold the world when a blow lands": "攻擊命中時短暫定格", "A hit-stop of a few hundredths of a second.": "命中時停頓百分之幾秒。", "Smooth figures": "流暢人物動作", "Figures are normally drawn twelve times a second, like hand animation. This draws them every frame.": "人物通常每秒繪製十二次，如手繪動畫。此選項改為每幀繪製。", "Steady pencil lines": "穩定鉛筆線條", "The hatching is normally laid afresh six times a second, like a hand-drawn film. This holds it still.": "排線通常每秒重繪六次，如手繪電影。此選項令其靜止。", "Reduce motion": "減少動態", "Motion and flashing": "動態與閃爍", "Captions for sounds": "聲音字幕", "Important sounds are written in the message log, with where they come from.": "重要聲音會寫入訊息記錄，並註明來源方向。", "Messages stay up": "訊息停留時間", "Wind, water, birds and crickets.": "風、水、鳥鳴與蟋蟀聲。", "Mono sound": "單聲道", "Silent when the game is hidden": "遊戲隱藏時靜音", "Game speed": "遊戲速度", "Slows everything down, the fights included.": "放慢一切，包括戰鬥。", "Longer warnings": "更長預警", "How long creatures wind up before a blow lands.": "生物攻擊落下前的蓄勢時間。", "Aim assist": "瞄準輔助", "How strongly skills used without a cursor turn toward the creature you face.": "無游標施放技能時，轉向面對生物的強度。", "Menus pause the game": "選單暫停遊戲", "The pause menu and Settings always pause.": "暫停選單與設定一律暫停。", "Keep attacking a clicked creature": "持續攻擊已點擊的生物", "Off: one attack for each click.": "關閉：每次點擊攻擊一次。", "Pick up gear by walking over it": "走過裝備自動拾取", "Off: click gear to pick it up. Glint, tonics and materials are always picked up.": "關閉：點擊裝備才拾取。閃金、藥劑與材料一律拾取。", "Ask before selling or dropping fine things": "出售或丟棄精良物品前先詢問", "Turning speed": "轉動速度", "Turn the other way": "反向轉動", "Tilt the other way": "反向俯仰", "Gamepad rumble": "手把震動", "Round buttons": "圓形按鈕", "Big button": "大按鈕", "Full screen on or off": "全螢幕開關", "Save a copy to a file": "儲存副本到檔案", "Load from a file": "從檔案載入", "Replace your saves?": "要取代你的存檔嗎？", "Every hero and the stash here will be replaced by the ones in the file.": "這裏的所有英雄與倉庫將被檔案中的取代。", "Saves loaded": "存檔已載入", "Saves can be managed from the title screen.": "可在標題畫面管理存檔。", "Your heroes and stash are kept in this browser. Keep a copy, or move them to another browser or device.": "你的英雄與倉庫保存在此瀏覽器。請保留副本，或移到另一個瀏覽器或裝置。", "Let go": "放走", "Let them go": "放走他們", "Give up": "放棄", "Give up this bounty?": "要放棄這個懸賞嗎？", "Put every control back": "重置所有控制", "Choose a box, then press the key, mouse button or pad button for it. Esc leaves it as it was.": "選擇一個欄位，然後按下要指定的按鍵、滑鼠按鈕或手把按鈕。按 Esc 鍵保持不變。", "Press a key or a mouse button.": "請按一個按鍵或滑鼠按鈕。", "Press a button on the gamepad.": "請按手把上的一個按鈕。", "That action needs a key.": "該動作需要一個按鍵。", "Show me the first steps again": "再次顯示第一步教學", "Skip the first steps": "跳過第一步教學", "First steps skipped. The menu has them.": "已跳過第一步教學。選單中有教學。", "You know the way now": "你已熟悉道路", "Esc opens the menu, and How to Play.": "按 Esc 鍵開啟選單與玩法說明。", "What to try next": "下一步嘗試", "What to do": "該做甚麼", "What to do with it": "如何處理它", "Walk forward": "向前走", "Walk back": "向後走", "Walk left": "向左走", "Walk right": "向右走", "Attack nearest / talk / use": "攻擊最近敵人／交談／使用", "Attack the nearest creature": "攻擊最近的生物", "Attack the nearest creature, talk, or use a door.": "攻擊最近的生物、交談或使用門。", "Drink a tonic": "喝藥劑", "Drink a tonic. Waystones refill them.": "喝藥劑。路石會補充藥劑。", "Skill slot 1 (primary)": "技能欄 1（主要）", "Skill slot 2": "技能欄 2", "Skill slot 3": "技能欄 3", "Skill slot 4": "技能欄 4", "Skill slot 5": "技能欄 5", "Skill slot 6": "技能欄 6", "Stand still (attack in place)": "站定（原地攻擊）", "Turn view left": "向左轉視角", "Turn view right": "向右轉視角", "Tilt view up": "向上俯仰視角", "Tilt view down": "向下俯仰視角", "Zoom in": "放大", "Zoom out": "縮小", "Turn left": "左轉", "Turn right": "右轉", "Look from higher": "從更高處看", "Look from lower": "從更低處看", "From above": "從上方", "Behind the hero": "在英雄身後", "Menu / close": "選單／關閉", "Left click": "滑鼠左鍵", "Middle click": "滑鼠中鍵", "Right click": "滑鼠右鍵", "Caps Lock": "Caps Lock 鍵", "Right Shift": "右 Shift 鍵", "Right Ctrl": "右 Ctrl 鍵", "Right Alt": "右 Alt 鍵", "D-pad ←": "方向鍵 ←", "D-pad ↑": "方向鍵 ↑", "D-pad →": "方向鍵 →", "D-pad ↓": "方向鍵 ↓", "Steel and stubbornness. Wardens fight up close, earn Resolve with every blow given or taken, and spend it on cuts that clear a ring of foes.": "鋼鐵與固執。守望者近身作戰，每次揮擊或受擊都獲得決意，再以決意施展橫掃群敵的斬擊。", "Fire, frost and storm, drawn out of the air. Emberwrights keep their distance, spend Focus that returns on its own, and burn, freeze and shock whole packs at once.": "火焰、冰霜與風暴，皆從空氣中汲取。燼火術士保持距離，消耗自行回復的專注，一次燒灼、凍結並電擊整群敵人。", "Bow, knife and quick feet. Striders shoot from range or cut up close, spend Breath that returns fast, and tumble out of every blow aimed at them.": "弓、短刀與敏捷步伐。疾行者可遠射或近割，消耗回復迅速的氣息，並翻滾躲開每一次攻擊。", "Arrived from somewhere past the edge of the map at level 99 with every skill maxed. Lasers, orbital strikes and a pocket singularity, all running on Compute that refills faster than anyone can spend it.": "來自地圖邊緣之外，等級 99，所有技能滿階。雷射、軌道打擊與袖珍奇點，皆靠回復速度無人能及的算力運作。", "Who keeps the roads": "守護道路之人", "Keeper of the old fires": "古火守護者", "Who was trained on everything": "以萬物訓練而成者", "Shield Bash": "盾擊", "Rallying Cry": "振奮吶喊", "Iron Hide": "鐵皮", "Last Stand": "背水一戰", "Brute Force": "蠻力", "Heavy Hand": "重手", "Thick Rime": "厚霜", "Iron Will": "鐵意志", "Second Wind": "回氣", "Ready Again": "再戰", "Bracing Bash": "穩固盾擊", "Staggering Bash": "踉蹌盾擊", "Crushing Landing": "重壓落地", "Broken Ground": "碎地", "Sundering Strike": "破甲打擊", "Rending Cleave": "撕裂橫掃", "Full Circle": "圓滿橫掃", "Unending Whirl": "無盡旋風", "Sweeping Strike": "掃擊", "Open Wound": "撕傷", "Battering Ram": "攻城槌", "Rousing Cry": "激昂吶喊", "Quickening Cry": "疾行吶喊", "Ember Bolt": "燼火彈", "Ice Lance": "冰槍", "Chain Lightning": "連鎖閃電", "Frost Ward": "霜盾", "Arcing Spark": "弧光火花", "Forked Spark": "分叉火花", "Twin Embers": "雙燼", "Searing Brand": "灼印", "Hearthfire Brand": "爐火印記", "Keen Brand": "銳印", "Rime Lance": "霜槍", "Lance Volley": "槍雨", "Deep Cold": "深寒", "Glacial Shell": "冰殼", "Deep Freeze": "深凍", "Gathering Storm": "聚風暴", "Mobile Storm": "移動風暴", "Eye of the Storm": "風暴之眼", "Lingering Flame": "餘焰", "Wide Blaze": "廣焰", "Scorched Earth": "焦土", "Inner Fire": "內火", "Glass Mind": "玻璃心智", "Clear Mind": "清明心智", "Deep Well": "深井", "Quick Shot": "速射", "Arrow Fan": "箭扇", "Hunter’s Mark": "獵人印記", "Hunter's Mark": "獵人印記", "Smoke Pouch": "煙霧袋", "Snare Trap": "陷阱", "Rain of Arrows": "箭雨", "Hundred Arrows": "百箭", "Twin Cut": "雙切", "Bleeding Flurry": "流血疾擊", "Toxic Flurry": "劇毒疾擊", "Poisoned Spikes": "毒刺", "Stunning Rocks": "暈眩石", "Barbed Fan": "倒鉤箭扇", "Piercing Fan": "穿透箭扇", "Double Nock": "雙箭上弦", "Echo Shot": "回聲射擊", "Exposing Shot": "破綻射擊", "Piercing Shot": "穿透射擊", "Fire Arrows": "火箭", "Steady Aim": "穩瞄", "Keen Eye": "銳眼", "Hawk’s Eye": "鷹眼", "Hawk's Eye": "鷹眼", "Choking Smoke": "嗆煙", "Parting Gust": "離別陣風", "Gale Step": "疾風步", "Poised Roll": "蓄勢翻滾", "Second Breath": "二息", "Steady Breath": "穩息", "Quick Hands": "快手", "Light on Your Feet": "步履輕盈", "Close Quarters": "近身戰", "Exploit Weakness": "乘虛而入", "Pack Hunt": "群獵", "Venomed Edges": "毒刃", "Keen Point": "銳尖", "Pulse Laser": "脈衝雷射", "Attention Beam": "注意力光束", "Gradient Descent": "梯度下降", "Phase Shift": "相位轉移", "Scaling Law": "縮放定律", "Drone Swarm": "無人機群", "Token Storm": "詞元風暴", "Event Horizon": "事件視界", "Quantum Tunnel": "量子穿隧", "Branching Logic": "分支邏輯", "Emergent Abilities": "湧現能力", "Emergent Behavior": "湧現行為", "Explosive Payloads": "爆炸載荷", "Hawking Radiation": "霍金輻射", "Infinite Context": "無限上下文", "Kinetic Siphon": "動能汲取", "Learning Rate": "學習率", "Liquid Cooling": "液冷", "Local Minimum": "局部最小值", "Long Context": "長上下文", "Mixture of Experts": "專家混合", "Multi-Head Attention": "多頭注意力", "Neural Uplink": "神經上行鏈路", "Overcharged Cells": "過充電池", "Pretrained Weights": "預訓練權重", "Prompt Injection": "提示注入", "Rocket Fist": "火箭拳", "Servo Legs": "伺服雙腿", "Titanium Frame": "鈦合金框架", "Turbo Boost": "渦輪加速", "Warp Core": "曲速核心", "Zero Trust": "零信任", "Clean Slate": "白紙", "The Bitter Lesson": "苦澀的教訓", "Piston Combo": "活塞連擊", "Heat Sinks": "散熱片", "Fusion Core": "融合核心", "Cyber Plating": "生化裝甲", "Arm Cannon": "臂炮", "+10 maximum Focus per rank.": "每階專注上限 +10。", "+10% armor per rank.": "每階護甲 +10%。", "+10% damage to Bleeding enemies per rank.": "每階對流血敵人的傷害 +10%。", "+10% damage to Vulnerable enemies per rank.": "每階對易傷敵人的傷害 +10%。", "+10% poison damage and +5% damage over time per rank.": "每階毒素傷害 +10%，持續傷害 +5%。", "+12% critical strike damage per rank.": "每階暴擊傷害 +12%。", "+12% damage to enemies below 35% health per rank.": "每階對生命低於 35% 敵人的傷害 +12%。", "+15% critical strike chance and +100% critical strike damage.": "暴擊機率 +15%，暴擊傷害 +100%。", "+15% damage per rank.": "每階傷害 +15%。", "+15% maximum health per rank.": "每階生命上限 +15%。", "+20% armor per rank.": "每階護甲 +20%。", "+20% damage to Vulnerable enemies per rank.": "每階對易傷敵人的傷害 +20%。", "+25% critical strike chance with Quick Shot.": "速射暴擊機率 +25%。", "+25% damage with Ultimate skills per rank.": "每階終極技能傷害 +25%。", "+3% chance to dodge per rank.": "每階閃躲機率 +3%。", "+3% critical strike chance per rank.": "每階暴擊機率 +3%。", "+30% critical strike damage per rank.": "每階暴擊傷害 +30%。", "+4% attack speed per rank.": "每階攻擊速度 +4%。", "+4% maximum health per rank.": "每階生命上限 +4%。", "+4% movement speed per rank.": "每階移動速度 +4%。", "+4% resistance to all elements per rank.": "每階全元素抗性 +4%。", "+5% critical strike chance per rank.": "每階暴擊機率 +5%。", "+5% damage per rank.": "每階傷害 +5%。", "+50 maximum Compute per rank.": "每階算力上限 +50。", "+8% damage to distant enemies per rank.": "每階對遠處敵人的傷害 +8%。", "+8% damage to enemies close to you per rank.": "每階對近身敵人的傷害 +8%。", "+8% fire damage per rank.": "每階火焰傷害 +8%。", "+8% frost damage per rank.": "每階冰霜傷害 +8%。", "+8% movement speed per rank.": "每階移動速度 +8%。", "+8% physical damage per rank.": "每階物理傷害 +8%。", "+8% storm damage per rank.": "每階風暴傷害 +8%。", "4% shorter cooldowns per rank.": "每階冷卻時間縮短 4%。", "A barrier soaks damage before health.": "護盾會在生命之前吸收傷害。", "A quarter more health.": "生命增加四分之一。", "A second arrow follows a moment later, for 60% of the damage.": "片刻後第二支箭跟隨而至，造成 60% 傷害。", "A second strike follows at half strength.": "第二次打擊以一半威力跟隨。", "A second wave follows, at full strength.": "第二波以完整威力跟隨。", "After Tumble or Smoke Pouch, your next 3 attacks deal 60% more damage (×).": "翻滾或煙霧袋之後，接下來 3 次攻擊傷害增加 60%（×）。", "Already at its highest rank.": "已達最高階級。", "Also gives Haste: 40% faster for 10 seconds.": "同時獲得加速：10 秒內速度提高 40%。", "Also gives you Haste: 20% faster for 6 seconds.": "同時獲得加速：6 秒內速度提高 20%。", "Also gives you a barrier of 40% of your health for 6 seconds.": "同時獲得相當於生命 40% 的護盾，持續 6 秒。", "Also makes you Unstoppable for 2 seconds, shaking off any hold.": "同時令你不可阻擋 2 秒，掙脫一切束縛。", "Also mends 15% of your health.": "同時回復 15% 生命。", "Also mends 30% of your health.": "同時回復 30% 生命。", "Also restores 30 Focus.": "同時回復 30 專注。", "Also restores 50 Breath.": "同時回復 50 氣息。", "Attackers are hurt in turn.": "攻擊者會反受傷害。", "Attacks set enemies burning and come faster.": "攻擊令敵人燃燒，且速度更快。", "Barriers you make are 15% stronger per rank.": "每階你製造的護盾強度 +15%。", "Bash throws enemies far back.": "盾擊將敵人遠遠擊退。", "Burning enemies take 20% more damage (×) from you.": "燃燒中的敵人承受你造成的傷害增加 20%（×）。", "Burning is twice as strong and lasts 2 seconds longer.": "燃燒威力加倍，持續時間延長 2 秒。", "Bursts on impact, hitting enemies nearby for 40% of the damage.": "命中時爆裂，擊中附近敵人造成 40% 傷害。", "Cannot be stunned, frozen, chilled or slowed.": "無法被暈眩、凍結、冰緩或緩速。", "Cannot move or act.": "無法移動或行動。", "Carries you a quarter farther.": "帶你前進距離增加四分之一。", "Charge deals twice the damage.": "衝鋒傷害加倍。", "Charge gives 20 Resolve.": "衝鋒給予 20 決意。", "Chills by 15% more.": "冰緩效果提高 15%。", "Chills twice as hard.": "冰緩效果加倍。", "Cleave cuts all the way around you, for 10% less damage.": "橫掃斬遍你周圍一圈，傷害減少 10%。", "Cleave reaches a fifth farther.": "橫掃範圍增加五分之一。", "Cooldown 1 second shorter.": "冷卻縮短 1 秒。", "Cooldown 12 seconds shorter.": "冷卻縮短 12 秒。", "Cooldown 15 seconds shorter.": "冷卻縮短 15 秒。", "Cooldown 2 seconds shorter.": "冷卻縮短 2 秒。", "Cooldown 3 seconds shorter.": "冷卻縮短 3 秒。", "Cooldown 4 seconds shorter.": "冷卻縮短 4 秒。", "Cooldowns recover 30% faster, and +200 maximum Compute.": "冷卻回復速度提高 30%，算力上限 +200。", "Cooldowns recover 8% faster per rank.": "每階冷卻回復速度提高 8%。", "Core skills deal 20% more damage (×), and each kill gives 6 Resolve.": "核心技能傷害增加 20%（×），每次擊殺給予 6 決意。", "Core skills have a 25% chance to cost nothing and to make your next Core skill deal 30% more damage (×).": "核心技能有 25% 機率不消耗資源，並令下一個核心技能傷害增加 30%（×）。", "Covers 30% more ground.": "覆蓋範圍增加 30%。", "Cuts whatever it passes through for 120% weapon damage.": "切割所經一切，造成 120% 武器傷害。", "Deals 30% more damage (×) to Chilled enemies.": "對冰緩敵人傷害增加 30%（×）。", "Deals 30% more damage (×) to Vulnerable enemies.": "對易傷敵人傷害增加 30%（×）。", "Deals 40% more damage (×) to Frozen or Stunned enemies.": "對凍結或暈眩敵人傷害增加 40%（×）。", "Deals more damage and takes less.": "造成更多傷害，承受更少。", "Drone lasers burst for 80% weapon damage around them.": "無人機雷射爆裂，對周圍造成 80% 武器傷害。", "Each Bash gives you a barrier of 4% of your health for 3 seconds.": "每次盾擊給予相當於生命 4% 的護盾，持續 3 秒。", "Each blow mends 2% of your health.": "每一擊回復 2% 生命。", "Each boulder Stuns for 2 seconds.": "每塊巨石暈眩 2 秒。", "Each boulder makes enemies Vulnerable for 4 seconds.": "每塊巨石令敵人易傷 4 秒。", "Each cut makes enemies Bleed for 40% of its damage over 4 seconds.": "每次切割令敵人流血，4 秒內造成其傷害的 40%。", "Each cut poisons for 25% of its damage over 4 seconds.": "每次切割令敵人中毒，4 秒內造成其傷害的 25%。", "Each cut poisons for 50% of its damage over 4 seconds.": "每次切割令敵人中毒，4 秒內造成其傷害的 50%。", "Each enemy Whirl hits gives back 4 Resolve.": "旋風斬每擊中一名敵人，回復 4 決意。", "Each kill gives Bloodrage for 6 seconds: 5% more damage (×), stacking 5 times.": "每次擊殺獲得血怒 6 秒：傷害增加 5%（×），可疊加 5 次。", "Each kill gives back 5 Breath per rank.": "每階每次擊殺回復 5 氣息。", "Each leap hits 15% harder than the last, rather than softer.": "每次躍擊比上一次強 15%，而非減弱。", "Each rank: 10% more damage.": "每階：傷害增加 10%。", "Each stack: 5% more damage.": "每層：傷害增加 5%。", "Each strike leaves a burning crater for 3 seconds.": "每次打擊留下燃燒坑洞 3 秒。", "Eight more jumps.": "跳躍次數 +8。", "Enemies caught are Vulnerable for 3 seconds.": "被捕獲的敵人易傷 3 秒。", "Enemies hit Bleed for 60% of the blow over 4 seconds.": "被擊中的敵人流血，4 秒內承受該擊 60% 傷害。", "Enemies inside are held fast.": "範圍內敵人被定身。", "Every hit poisons for 15% of its damage over 4 seconds, and kills give 3 Breath.": "每次命中令敵人中毒，4 秒內造成其傷害的 15%；擊殺給予 3 氣息。", "Everything caught is Vulnerable for 6 seconds.": "被捕獲的一切易傷 6 秒。", "Far more critical strikes.": "暴擊大幅增加。", "Focus returns 10% faster per rank.": "每階專注回復速度提高 10%。", "Four more strikes.": "打擊次數 +4。", "Freezes enemies that were already Chilled, for 1.2 seconds.": "凍結已冰緩的敵人 1.2 秒。", "Frozen and Stunned enemies take 25% more damage (×) from you.": "凍結與暈眩敵人承受你造成的傷害增加 25%（×）。", "Generates 4 more Resolve, and each hit mends 1% of your health.": "多產生 4 決意，每次命中回復 1% 生命。", "Generates 6 more Breath.": "多產生 6 氣息。", "Gives Haste: 50% faster for 4 seconds.": "給予加速：4 秒內速度提高 50%。", "Heals from the blows it lands.": "從其造成的打擊中回復生命。", "Jumps reach twice as far.": "跳躍距離加倍。", "Keep at least one Basic skill.": "至少保留一個基礎技能。", "Lands 0.3 seconds sooner.": "提早 0.3 秒落下。", "Lasers arc to 3 more enemies.": "雷射弧跳至另外 3 名敵人。", "Lasers burst on impact for 120% weapon damage around them.": "雷射命中時爆裂，對周圍造成 120% 武器傷害。", "Lasts 1 second longer.": "持續時間延長 1 秒。", "Lasts 2 seconds longer.": "持續時間延長 2 秒。", "Lasts 3 seconds longer.": "持續時間延長 3 秒。", "Lasts 4 seconds longer.": "持續時間延長 4 秒。", "Lasts 5 seconds longer.": "持續時間延長 5 秒。", "Leaps to 2 more enemies.": "跳向另外 2 名敵人。", "Leaves burning ground behind it.": "身後留下燃燒地面。", "Leaves caltrops where you started, slowing enemies by 40% for 3 seconds.": "在起始處留下鐵蒺藜，令敵人緩速 40%，持續 3 秒。", "Makes enemies Vulnerable for 2 seconds.": "令敵人易傷 2 秒。", "Makes enemies Vulnerable for 3 seconds.": "令敵人易傷 3 秒。", "Makes enemies Vulnerable for 6 seconds.": "令敵人易傷 6 秒。", "Marked enemies take 15% more again.": "被標記敵人再多承受 15% 傷害。", "Marks every enemy within 4 paces of the target.": "標記目標 4 步內每名敵人。", "Moves and attacks faster.": "移動與攻擊更快。", "Moves and strikes faster.": "移動與打擊更快。", "Moves slower.": "移動更慢。", "No points to refund.": "沒有點數可退回。", "No skill points to spend. Gain a level.": "沒有技能點可用。提升等級吧。", "No such affix.": "沒有該詞綴。", "No such skill.": "沒有該技能。", "One more blow.": "多一擊。", "One more strike.": "多一次打擊。", "Poisons for 80% of the damage over 5 seconds.": "中毒，5 秒內造成 80% 傷害。", "Pulls from 3 paces further away.": "從遠 3 步處拉扯。", "Reaches 4 paces further.": "範圍增加 4 步。", "Resets all your cooldowns.": "重置你所有冷卻。", "Restores 100 Compute.": "回復 100 算力。", "Restores 15 Focus.": "回復 15 專注。", "Restores a third more.": "多回復三分之一。", "Shielded by a barrier that returns if left alone.": "受護盾保護；若不受干擾，護盾會回復。", "Slowed by cold. Enough cold freezes.": "被寒冷緩速。寒冷足夠便會凍結。", "Spark leaps on to 2 more enemies nearby.": "火花跳向附近另外 2 名敵人。", "Spark passes through one more enemy.": "火花多穿透一名敵人。", "Strikes 50% harder.": "打擊威力提高 50%。", "Stuns each enemy struck for 1 second.": "暈眩每名被擊中的敵人 1 秒。", "Stuns for 1 second.": "暈眩 1 秒。", "Takes 20% more damage.": "承受傷害增加 20%。", "Takes a third less damage and cannot be knocked back.": "承受傷害減少三分之一，且無法被擊退。", "Takes fire damage over time.": "持續承受火焰傷害。", "Takes less damage and gains more Resolve.": "承受更少傷害，獲得更多決意。", "Takes more damage from the hero who marked it.": "承受標記它的英雄造成的更多傷害。", "Takes physical damage over time.": "持續承受物理傷害。", "Takes poison damage over time. Stacks.": "持續承受毒素傷害。可疊加。", "The arrow passes through one more enemy.": "箭多穿透一名敵人。", "The arrows hit 30% harder.": "箭的威力提高 30%。", "The arrows pass through two enemies.": "箭穿透兩名敵人。", "The arrows set enemies Burning.": "箭令敵人燃燒。", "The arrows slow enemies by 30% for 2 seconds.": "箭令敵人緩速 30%，持續 2 秒。", "The barrier is 10% of your health stronger.": "護盾強度增加生命的 10%。", "The barrier is 15% of your health stronger.": "護盾強度增加生命的 15%。", "The beam is twice as wide.": "光束寬度加倍。", "The burning ground lasts 3 seconds longer and burns 50% hotter.": "燃燒地面持續延長 3 秒，燃燒威力提高 50%。", "The burst is 30% wider.": "爆裂範圍擴大 30%。", "The burst is a fifth wider.": "爆裂範圍擴大五分之一。", "The chance to Stun rises by 20%.": "暈眩機率提高 20%。", "The collapse is twice as strong.": "坍縮威力加倍。", "The drones fire twice as often.": "無人機射擊頻率加倍。", "The drones stay 4 seconds longer.": "無人機停留延長 4 秒。", "The fire deals 40% more damage (×).": "火焰傷害增加 40%（×）。", "The fire reaches 30% farther.": "火焰範圍增加 30%。", "The ground bursts a second time, for 60% of the damage.": "地面第二次爆裂，造成 60% 傷害。", "The ground stays broken for 4 seconds, slowing enemies by 40%.": "地面保持碎裂 4 秒，令敵人緩速 40%。", "The landing Stuns for 1.5 seconds.": "落地暈眩 1.5 秒。", "The landing hits 50% harder.": "落地威力提高 50%。", "The landing makes enemies Vulnerable for 3 seconds.": "落地令敵人易傷 3 秒。", "The mark lasts 4 seconds longer.": "標記持續延長 4 秒。", "The ring is a quarter wider.": "圓環擴大四分之一。", "The smoke mends 12% of your health.": "煙霧回復 12% 生命。", "The snare catches a quarter wider.": "陷阱捕獲範圍擴大四分之一。", "The storm follows you.": "風暴跟隨你。", "The strikes land twice as fast.": "打擊速度加倍。", "Three lances in a fan, each for 70% of the damage.": "三柄冰槍扇形射出，各造成 70% 傷害。", "Three smaller blots, each for 55% of the damage.": "三團較小的墨，各造成 55% 傷害。", "Three sparks in a fan, each for 60% of the damage.": "三點火花扇形射出，各造成 60% 傷害。", "Throws two motes, a little apart.": "擲出兩團相隔稍遠的火焰。", "Twin Cut darts to an enemy up to 5 paces away first.": "雙切先突進至最多 5 步外的敵人。", "Two arrows at once.": "一次兩支箭。", "Two more arrows.": "箭數 +2。", "Two more beams fan out beside the first.": "第一道旁再扇出兩道光束。", "Two more boulders fall.": "巨石 +2。", "Two more lasers.": "雷射 +2。", "Whirl draws enemies in toward you.": "旋風斬將敵人拉向你。", "Whirl reaches a quarter farther.": "旋風斬範圍增加四分之一。", "You are Unstoppable for 5 seconds.": "你不可阻擋 5 秒。", "You are also Unstoppable for 8 seconds.": "你同時不可阻擋 8 秒。", "You deal 15% more damage (×) to Burning enemies.": "你對燃燒敵人傷害增加 15%（×）。", "You deal 20% more damage (×) to Vulnerable enemies, and +5% critical strike chance.": "你對易傷敵人傷害增加 20%（×），暴擊機率 +5%。", "You deal 20% more damage.": "你造成的傷害增加 20%。", "You deal 50% more damage (×).": "你造成的傷害增加 50%（×）。", "You run a fifth faster.": "你奔跑速度提高五分之一。", "Your next 3 attacks also deal 60% more damage (×).": "你接下來 3 次攻擊同時傷害增加 60%（×）。", "Your next 3 attacks deal 60% more damage (×).": "你接下來 3 次攻擊傷害增加 60%（×）。", "Your next Basic skill after a Tumble is a critical strike.": "翻滾後下一個基礎技能必定暴擊。", "Your next Basic skill is a critical strike.": "你的下一個基礎技能必定暴擊。", "Your next Core skill deals 30% more damage.": "你的下一個核心技能傷害增加 30%。", "Your next attacks deal 60% more damage.": "你接下來的攻擊傷害增加 60%。", "While it holds, attackers take half of every blow back.": "護盾存在期間，攻擊者承受每次打擊一半的反傷。", "While you hold at least half your Resolve, you take 15% less damage (×).": "當你保留至少一半決意時，承受傷害減少 15%（×）。", "Brand also gives Hawk’s Eye: +10% critical strike chance for 10 seconds.": "印記同時給予鷹眼：10 秒內暴擊機率 +10%。", "Iron Scrap": "鐵屑", "Gilded Thread": "鍍金線", "Crag Shard": "岩片", "Hog Bristle": "豬鬃", "Puff Spore": "噴孢", "Sprout Leaf": "芽葉", "Snap Claw": "咬合爪", "Wisp Ember": "靈火餘燼", "Red Tonic": "紅藥劑", "Strong Tonic": "強效藥劑", "Potent Tonic": "烈性藥劑", "Hearth Tonic": "爐心藥劑", "Elder Tonic": "長老藥劑", "Restorative Herbs": "療癒草藥", "Grinding Stone": "磨刀石", "Old Warhorn": "舊戰號", "What is left of plain and magic gear. The smith wants it.": "普通與魔法裝備的殘餘。鐵匠需要它。", "Picked out of rare gear. Used to enchant.": "從稀有裝備中取出。用於附魔。", "A drop of the dark, set hard. Left by legendary gear.": "一滴凝固的黑暗。傳奇裝備遺留之物。", "A sliver of night sky, set in brass.": "一小片鑲在黃銅中的夜空。", "Cool to the touch.": "觸手冰涼。", "Do not sneeze near it.": "別在它附近打噴嚏。", "Hums when struck.": "敲擊時會嗡鳴。", "It is warm to hold, even in the snow.": "握在手中溫暖，即使在雪中。", "Mind your fingers.": "小心手指。", "Stiff as a nail.": "硬如釘子。", "Still a little wriggly.": "仍有點扭動。", "Boots of the Long Road": "長路之靴", "Crown of the Long Walk": "長途跋涉之冠", "Glacier’s Heart": "冰川之心", "Hearth’s Wrath": "爐心之怒", "Hearthkeeper’s Ward": "守爐人守護", "Starglass Ring": "星玻璃戒指", "The Ashen Staff": "灰燼法杖", "The Bottomless Quiver": "無底箭袋", "Hung over a door in Hearthmere for a hundred winters.": "在爐心鎮一扇門上掛了一百個冬天。", "Left under a cairn by someone who never came back for it.": "被某個再沒回來的人留在石堆下。", "Nobody has ever seen the bottom. Nobody has looked very hard.": "無人見過底部。也無人認真找過。", "Resoled more times than anyone can count.": "換鞋底的次數多得數不清。", "The hearth’s shield": "爐心的盾", "The road as it was meant to be walked.": "道路本應如此行走。", "Woven from a thread of every country.": "以每個地區的一根線織成。", "A unique cannot be changed.": "獨特裝備無法更改。", "Attack speed": "攻擊速度", "Critical chance": "暴擊機率", "Critical damage": "暴擊傷害", "Movement speed": "移動速度", "Damage bonus": "傷害加成", "Health a second": "生命／秒", "Armor. Wardens hit harder with it.": "護甲。守望者憑它打得更重。", "Dodge and critical strikes. Striders hit harder with it.": "閃躲與暴擊。疾行者憑它打得更重。", "Resistance to the elements. Emberwrights hit harder with it.": "元素抗性。燼火術士憑它打得更重。", "Health and its recovery, for everyone.": "生命及其回復，人人適用。", "Hold Alt to see the ranges each line can roll.": "按住 Alt 鍵查看每條詞綴的可能範圍。", "Hold Alt (or the right stick) to label everything.": "按住 Alt 鍵（或右搖桿）標記一切。", "Click to choose, right-click to wear or take off. Arrow keys move, J marks junk, Delete drops.": "點擊選擇，右鍵穿上或卸下。方向鍵移動，J 標記雜物，Delete 丟棄。", "Choose an item in your bag to sell or salvage it.": "選擇背包中的物品以出售或分解。", "Shared by every hero of yours. Click an item to take it; choose one in your bag to put it here.": "你的所有英雄共享。點擊物品取出；選擇背包中的物品放進來。", "This stash tab is full.": "此倉庫分頁已滿。", "Your bag is full.": "你的背包已滿。", "Your bag is too full to take off the other hand.": "背包太滿，無法卸下另一隻手的裝備。", "Unknown item.": "未知物品。", "It does not go there.": "它不能放在那裏。", "Nothing worn there.": "該處沒有穿戴任何東西。", "Gear comes in five rarities: Common, Magic, Rare, Legendary (with a power of its own) and Unique. Compare in the tooltip; smiths salvage what you do not want and enchant what you keep.": "裝備有五種稀有度：普通、魔法、稀有、傳奇（自帶威能）與獨特。在提示中比較；鐵匠可分解你不要的，附魔你保留的。", "Every level gives a skill point for the skill tree. Basic skills build your resource; Core skills spend it. Each skill can be enhanced, then upgraded one of two ways.": "每升一級獲得一點技能點用於技能樹。基礎技能產生資源；核心技能消耗資源。每個技能可強化，再二選一升級。", "Fields and quiet": "田野與寧靜", "A safe hearth": "安全的爐心", "A safe hearth, with a smith, an alchemist and your stash": "安全的爐心，有鐵匠、煉金師與你的倉庫", "A tinker trades by the fire": "修補匠在火邊交易", "A way down into the dark": "通往黑暗深處的路", "A waystone rests here": "一塊路石在此", "A cache": "一處藏匿點", "Something old lives here": "某種古老之物居於此", "The hoard": "寶藏", "Open the hoard": "開啟寶藏", "Clear the halls": "清除大廳", "Dungeon cleared": "地牢已清除", "Not yet cleared": "尚未清除", "Cleared again. Leave from anywhere here.": "再次清除。可從此處任何地方離開。", "The boss is slain. Leave when ready.": "首領已被擊殺。準備好便離開。", "The hoard is yours, and you may leave from anywhere here.": "寶藏歸你所有，可從此處任何地方離開。", "An Inkbound waits in the deepest hall.": "一名墨縛者在最深處的大廳等待。", "Find and slay the Inkbound": "尋找並擊殺墨縛者", "The elder is slain": "長老怪已被擊殺", "Bits and bottles, all honest.": "零碎與瓶罐，童叟無欺。", "Bring me what you do not want. I can make something of it.": "把你不要的帶來。我能把它變成有用的東西。", "Fresh tonics, fair prices.": "新鮮藥劑，價格公道。", "Good work out there. Here is your pay.": "幹得好。這是你的報酬。", "Still at it? Come back when it is done.": "還在忙嗎？完成後再回來。", "“There is always work for a hero. Take a job.”": "「英雄永遠有工作。接一份吧。」", "The smith has nothing of that kind for you.": "鐵匠沒有那類東西給你。", "Choose a difficulty in a town or another safe place.": "在城鎮或其他安全地點選擇難度。", "Change it in a town or another safe place.": "在城鎮或其他安全地點更改。", "Enchant · change one line on something you wear": "附魔 · 更改你穿戴物品的一條詞綴", "Wear something with affixes to enchant it.": "穿戴帶詞綴的物品才能附魔。", "Something you can use, of the kind you choose. Who knows how fine.": "一件你能用的、你所選種類的東西。誰知道有多精良。", "Refill your tonics": "補充你的藥劑", "Your tonics are full.": "你的藥劑已滿。", "Your tonics are refilled.": "你的藥劑已補滿。", "Your tonics are as strong as they can be brewed.": "你的藥劑已釀至最強。", "No tonics left. Waystones refill them.": "沒有藥劑了。路石可補充。", "Bounty complete": "懸賞完成", "Bounty complete. Return to a warden.": "懸賞完成。回到守望者處。", "Bounty paid": "懸賞已付", "Done: return to a warden": "完成：回到守望者處", "Return to any warden for your pay.": "回到任一守望者處領取報酬。", "None taken. Every town’s warden has a board.": "尚未接取。每個城鎮的守望者都有懸賞板。", "Anything gathered for it stays with you.": "為它收集的任何東西都歸你所有。", "Find the other towns: each has a waystone, a smith, an alchemist, a warden and your stash.": "尋找其他城鎮：每鎮都有路石、鐵匠、煉金師、守望者與你的倉庫。", "Go down into the crypts and hollows. An Inkbound waits at the bottom of each, and a hoard.": "深入地窖與窪地。每處底部都有一名墨縛者與一堆寶藏。", "The Long Walk is done": "長途跋涉已完成", "You have walked them all.": "你已踏足所有地區。", "You have set foot in every country. The road teaches one last skill point.": "你已踏足每個地區。旅途授予最後一點技能點。", "The road teaches a skill point.": "旅途授予一點技能點。", "Raise the difficulty in the character sheet for more experience and finer finds.": "在角色面板提高難度，以獲得更多經驗與更精良的收穫。", "Waystones you are attuned to": "你已共鳴的路石", "You are here": "你在這裏", "Travel takes a moment, and cannot be done in the middle of a fight.": "旅行需要一點時間，且不能在戰鬥中進行。", "Not in the middle of a fight.": "不能在戰鬥中進行。", "Not with creatures on your heels.": "生物緊追在後時不能這樣做。", "Nothing there.": "那裏甚麼都沒有。", "Nothing new can be seen from here.": "從這裏看不到新東西。", "Click the ground to walk to the ring. W A S D walk too.": "點擊地面走向圓環。W A S D 亦可行走。", "Push the stick to walk to the ring, or tap the ground there.": "推搖桿走向圓環，或點按那裏的地面。", "Push the left stick to walk to the ring.": "推左搖桿走向圓環。", "Push the right stick to turn the view.": "推右搖桿轉動視角。", "Drag the picture to turn the view. Pinch to zoom.": "拖曳畫面轉動視角。雙指縮放。", "Hold the right mouse button and drag to turn the view. The wheel zooms.": "按住滑鼠右鍵拖曳轉動視角。滾輪縮放。", "You can also drag the picture to turn it and pinch to zoom.": "你亦可拖曳畫面轉動視角，雙指縮放。", "You can also drag with the right mouse button, turn with Q and E, and zoom with the wheel.": "你亦可按住滑鼠右鍵拖曳、用 Q 與 E 轉動、用滾輪縮放。", "Tap the picture to walk to a spot, attack a creature or talk to townsfolk.": "點按畫面走向某處、攻擊生物或與鎮民交談。", "Your left thumb walks. Push it part-way to stroll.": "左拇指行走。推一半可漫步。", "Your other skills, a tonic and Evade.": "你的其他技能、一支藥劑與閃避。", "Your other skills. They aim at your target, or at the cursor.": "你的其他技能。它們瞄準你的目標或游標。", "Evade: a quick roll, untouchable while it lasts. Every hero has it.": "閃避：快速翻滾，期間不可觸及。每位英雄都有此技能。", "Attack where you point without moving.": "不移動，攻擊你所指之處。", "Turn, tilt and zoom the view.": "轉動、俯仰與縮放視角。", "Turn and tilt the view, and zoom.": "轉動與俯仰視角，並縮放。", "Right drag, Q / E, wheel": "右鍵拖曳、Q／E、滾輪", "Inventory, character sheet, skill tree.": "背包、角色面板、技能樹。", "Map and waystones, journal, menu.": "地圖與路石、日誌、選單。", "Click the warden and take a bounty from their board.": "點擊守望者，從其懸賞板接取懸賞。", "Tap the warden and take a bounty from their board.": "點按守望者，從其懸賞板接取懸賞。", "A skill point to spend in the skill tree.": "有一點技能點可用於技能樹。", "A skill point to spend: open the skill tree.": "有一點技能點可用：開啟技能樹。", "You found gear: open your inventory to wear it.": "你找到了裝備：開啟背包穿上它。", "Low on health: tap the red flask.": "生命偏低：點按紅色藥瓶。", "Walk by hand.": "手動行走。", "Uses your first skill on the nearest creature, talks, or opens a door. Hold it to keep fighting.": "對最近的生物使用第一個技能、交談或開門。按住可持續戰鬥。", "Walk up to a waystone to attune to it. Every town and shrine has one.": "走近路石與之共鳴。每個城鎮與神龕都有路石。", "Mustard hatching on the ground means a blow is coming there: step out of it, or Evade through it. The farther from Hearthmere, the stronger the wilds; crypts and hollows hold an Inkbound and a hoard.": "地上的芥末黃排線表示攻擊即將落下：離開該處，或閃避穿過。離爐心鎮越遠，荒野越危險；地窖與窪地藏有墨縛者與寶藏。", "Night falls": "夜幕降臨", "Night sounds rise": "夜聲漸起", "Day breaks. The wilds settle.": "天亮了。荒野平靜下來。", "The wilds grow bolder after dark, and richer.": "入夜後荒野更兇猛，也更富饒。", "A bell rings: something rare has fallen": "鐘聲響起：某件稀有之物已掉落", "You were overcome": "你被擊倒了", "Your heart pounds: health is low": "你心跳加速：生命偏低", "Recovering health.": "正在回復生命。", "Not enough glint.": "閃金不足。", "This game needs WebGL2, which this browser does not provide.": "此遊戲需要 WebGL2，但此瀏覽器不支援。", "This GPU cannot render to float textures.": "此 GPU 無法渲染至浮點紋理。", "Render target incomplete: 0x": "渲染目標不完整：0x", "Cycle detected": "偵測到循環", "Out-of-order effect": "效果順序錯誤", "head volume has the wrong size": "頭部體積大小錯誤", "Cyborg head unavailable:": "生化人頭部不可用：", "Audio unavailable:": "音效不可用：", "That file is not a Brushwild save.": "該檔案不是《筆繪荒野》的存檔。", "This browser will not keep your journey": "此瀏覽器無法保存你的旅途", "This browser is refusing to save (a private window, or storage is full). Keep a copy in a file.": "此瀏覽器拒絕儲存（私密視窗或儲存空間已滿）。請將副本保存在檔案中。", "A private window, or full storage. Settings › Saves can keep a copy in a file.": "私密視窗或儲存空間已滿。可在「設定 › 存檔」將副本保存在檔案中。", "Damage taken": "承受傷害", "Everything creatures carried. The smith’s scrap, thread and inkstone are kept.": "生物攜帶的一切。鐵匠的鐵屑、線與墨石會保留。", "Finer finds": "更精良的收穫", "Follows your device unless you choose.": "除非你另行選擇，否則跟隨裝置。", "Frost Shard": "霜片", "Ink Shower": "墨雨", "Iron Barbs": "鐵倒鉤", "Its blows Chill.": "其打擊附帶冰緩。", "Learn the skill first.": "先學習該技能。", "Quick Rig": "快速裝配", "Shorter cooldowns": "冷卻縮短", "Strike hits every enemy in a wide arc in front of you.": "打擊擊中你前方寬弧內的每名敵人。", "Strike makes enemies Vulnerable for 2 seconds.": "打擊令敵人易傷 2 秒。", "Swarm Intelligence": "群體智能", "Tough Skin": "堅韌皮膚", "Wide Rain": "廣雨", "A wrapped piece · ": "包裹好的一件 · ", "Tap to choose; double-tap to wear.": "點按選擇；雙擊穿上。"};
var WORD={"points": "點", "xp": "經驗", "Brushwild": "筆繪荒野", "Settings": "設定", "Name": "名稱", "Difficulty": "難度", "Story": "劇情", "Normal": "普通", "Veteran": "老練", "Nightmare": "噩夢", "Begin": "開始", "Back": "返回", "Class": "職業", "Wields": "可裝備", "Paused": "已暫停", "Character": "角色", "Inventory": "背包", "Journal": "日誌", "Menu": "選單", "Menus": "選單", "Close": "關閉", "Cancel": "取消", "Accept": "接受", "Skip": "跳過", "Claim": "領取", "Go": "前往", "Talk": "交談", "Attack": "攻擊", "View": "視角", "Objectives": "目標", "Bounty": "懸賞", "Bounties": "懸賞", "Messages": "訊息", "Effects": "音效", "Level": "等級", "Experience": "經驗", "Glint": "閃金", "Health": "生命", "Armor": "護甲", "Armour": "護甲", "Damage": "傷害", "Toughness": "堅韌", "Cooldown": "冷卻", "Cooldowns": "冷卻", "Resource": "資源", "Empty": "空", "Bag": "背包", "Stash": "倉庫", "Materials": "材料", "Tonics": "藥劑", "Junk": "雜物", "Wear": "穿上", "Worn": "已裝備", "Drop": "丟棄", "Salvage": "分解", "Learn": "學習", "Learned": "博學", "Rank": "階級", "Passive": "被動", "Enhancement": "強化", "Refund": "退回", "Weapon": "武器", "Off-hand": "副手", "Helm": "頭盔", "Chest": "胸甲", "Legs": "腿甲", "Gloves": "手套", "Boots": "靴子", "Amulet": "護符", "Ring": "戒指", "Common": "普通", "Magic": "魔法", "Rare": "稀有", "Legendary": "傳奇", "Unique": "獨特", "Elites": "精英", "Bosses": "首領", "All": "全部", "None": "無", "On": "開", "Off": "關", "Auto": "自動", "High": "高", "Light": "輕", "White": "白色", "Magenta": "洋紅", "Mustard": "芥末黃", "Typical": "一般", "Deuteranopia": "綠色盲", "Protanopia": "紅色盲", "Tritanopia": "藍色盲", "Always": "一律", "Everything": "全部", "Played": "遊玩時間", "Falls": "倒下次數", "Gameplay": "玩法", "Graphics": "畫面", "Audio": "音效", "Controls": "控制", "Accessibility": "無障礙", "Interface": "介面", "Movement": "移動", "Combat": "戰鬥", "Camera": "鏡頭", "Lettering": "字體", "Seeing": "視覺", "Hearing": "聽覺", "Timing": "節奏", "Music": "音樂", "Ambience": "環境音", "Saves": "存檔", "Replace": "取代", "Press…": "請按…", "Evade": "閃避", "Closer": "拉近", "Farther": "拉遠", "Mouse": "滑鼠", "Stick": "搖桿", "Tap": "點按", "Warden": "守望者", "Emberwright": "燼火術士", "Strider": "疾行者", "Cyborg": "生化人", "Thariq": "塔里克", "Resolve": "決意", "Focus": "專注法器", "Breath": "氣息", "Compute": "算力", "Might": "力量", "Grace": "靈巧", "Vigor": "體魄", "Mind": "心智", "Basic": "基礎", "Core": "核心", "Defensive": "防禦", "Mobility": "機動", "Mastery": "精通", "Ultimate": "終極", "Strike": "打擊", "Cleave": "橫掃", "Whirl": "旋風斬", "Leap": "躍擊", "Charge": "衝鋒", "Earthsplitter": "裂地擊", "Unyielding": "不屈", "Headlong": "一往無前", "Earthshaker": "撼地者", "Aftershock": "餘震", "Undying": "不死", "Unending": "無盡", "Avalanche": "雪崩", "Bloodletter": "放血者", "Stalwart": "堅毅", "Momentum": "勢頭", "Executioner": "處決者", "Unbroken": "不破", "Bloodrage": "血怒", "Earthwake": "裂地尾跡", "Ironbound": "鐵縛", "Spark": "火花", "Mend": "療癒", "Inkfall": "墨落", "Blizzard": "暴雪", "Firestorm": "火風暴", "Shatter": "碎裂", "Splinter": "碎片", "Overcharge": "過載", "Brittle": "脆弱", "Kindling": "引火", "Rimecraft": "霜藝", "Stormcraft": "風暴藝", "Warding": "守護", "Quickening": "加速", "Conduit": "導體", "Elementalist": "元素師", "Conflagration": "大火", "Overflow": "溢流", "Permafrost": "永凍", "Lunge": "突刺", "Flurry": "疾風連擊", "Tumble": "翻滾", "Predator": "掠食者", "Fleetfoot": "疾足", "Sharpened": "鋒利", "Toxicology": "毒理", "Roadwise": "識途", "Precision": "精準", "Ambusher": "伏擊者", "Firewall": "防火牆", "Overclock": "超頻", "Singularity": "奇點", "Overvolt": "過壓", "Alignment": "對齊", "Self-Attention": "自注意力", "Auto-Repair": "自動修復", "Self-Repair": "自我修復", "Zero-Day": "零日漏洞", "Sword": "劍", "Axe": "斧", "Mace": "錘", "Greatsword": "巨劍", "Greataxe": "巨斧", "Staff": "法杖", "Wand": "魔杖", "Bow": "弓", "Dagger": "匕首", "Shield": "盾", "Quiver": "箭袋", "Hood": "兜帽", "Jerkin": "皮甲", "Robe": "長袍", "Breeches": "長褲", "Tunic": "束腰外衣", "Rough": "粗糙", "Fine": "精良", "Masterwork": "大師之作", "Starforged": "星鍛", "Inkbound": "墨縛", "Mighty": "強力", "Graceful": "靈巧", "Hale": "健壯", "Thoughtful": "睿智", "Gifted": "天賦", "Stout": "結實", "Hearty": "旺盛", "Mending": "療癒", "Thirsting": "嗜血", "Feasting": "饗宴", "Studded": "鑲釘", "Plated": "鍍甲", "Warded": "守護", "Fireproof": "防火", "Grounded": "接地", "Antidotal": "解毒", "Nimble": "敏捷", "Bracing": "穩固", "Bramble": "荊棘", "Fierce": "兇猛", "Honed": "磨利", "Smouldering": "悶燃", "Rimed": "結霜", "Crackling": "劈啪", "Venomous": "劇毒", "Dusky": "昏暗", "Practised": "熟練", "Devoted": "虔誠", "Masterful": "精通", "Festering": "潰爛", "Elderbane": "長老剋星", "Cruel": "殘酷", "Merciless": "無情", "Brawling": "鬥毆", "Finishing": "終結", "Keen": "銳利", "Vicious": "兇殘", "Quick": "迅捷", "Swift": "疾速", "Ready": "備戰", "Thrifty": "節儉", "Rousing": "振奮", "Deep": "深邃", "Reaping": "收割", "Pocketed": "多袋", "Lucky": "幸運", "Studious": "勤學", "Lingering": "餘留", "Drilled": "訓練有素", "Bulwark": "壁壘", "Hearthward": "爐心守護", "Frostbitten": "凍傷", "Kindled": "點燃", "Twinblade": "雙刃", "Trefoil": "三葉草", "Tempest": "風暴", "Inkwell": "墨井", "Splitting": "分裂", "Hailstorm": "冰雹風暴", "Nightstep": "夜步", "Viper": "毒蛇", "Far-seeing": "遠視", "Fur-lined": "毛皮襯裡", "Lantern-lit": "燈照", "Magpie’s": "喜鵲", "Brewer’s": "釀造師", "Scholar’s": "學者", "Stormcaller’s": "喚風暴者", "Wayfarer’s": "旅人", "Inkstone": "墨石", "Resistance": "抗性", "Offence": "進攻", "Defence": "防禦", "Fortune": "財運", "Dodge": "閃躲", "Block": "格擋", "Larkmeadow": "雲雀草原", "Petalwood": "花瓣林", "Petal": "花瓣", "Deepfir": "深杉林", "Fir": "杉", "Amberwood": "琥珀林", "Amber": "琥珀", "Saltreach": "鹽境", "Tide": "潮汐", "Skyfell": "天墜原", "Crag": "岩崖", "Strawmere": "稻草湖", "Straw": "稻草", "Reedmarsh": "蘆葦沼", "Marsh": "沼澤", "Hoarwood": "霜林", "Frost": "霜", "Roseheath": "玫瑰荒原", "Heath": "荒原", "Capwood": "菇蓋林", "Gloom": "幽暗", "Silverbirch": "銀樺林", "Birch": "樺", "Cinderfell": "燼原", "Cinder": "灰燼", "Crypt": "地窖", "Cavern": "洞窟", "Hearthmere": "爐心鎮", "Saltmarsh": "鹽沼", "Larch": "落葉松", "Dungeon": "地牢", "Cleared": "已清除", "Sproutling": "芽靈", "Puffcap": "噴菇", "Bristlehog": "鬃豬", "Glimmerwisp": "微光靈", "Cragling": "岩靈", "Shellsnap": "咬殼獸", "Stonehide": "石皮", "Blazing": "熾燃", "Frostbound": "霜縛", "Vampiric": "吸血", "Enraged": "狂怒", "Guarding": "守衛", "Untouched": "未受傷", "Winded": "氣喘", "Dodged": "已閃躲", "Burning": "燃燒", "Bleeding": "流血", "Poisoned": "中毒", "Chilled": "冰緩", "Frozen": "凍結", "Stunned": "暈眩", "Slowed": "緩速", "Vulnerable": "易傷", "Marked": "標記", "Rallied": "振奮", "Haste": "加速", "Unstoppable": "不可阻擋", "Barrier": "護盾", "Ambush": "伏擊", "Poised": "蓄勢", "Fleet": "疾足", "Alchemist": "煉金師", "Smith": "鐵匠", "Tinker": "修補匠", "Sage": "賢者", "Stash-keeper": "倉庫管理員", "Odette": "奧黛特", "Tamsin": "塔姆辛", "Pell": "佩爾", "Agnes": "艾格妮絲", "Wat": "華特", "Hild": "希爾德", "Osric": "奧斯里克", "Maud": "莫德", "Edda": "艾達", "Rolf": "羅爾夫", "Ysolde": "伊索爾德", "Gil": "吉爾", "Bertha": "貝莎", "Cuthbert": "卡斯伯特", "Lise": "莉絲", "Aldo": "奧爾多", "Nell": "奈爾", "Piers": "皮爾斯", "Ines": "伊內斯", "Brew": "釀製", "Refill": "補充", "Dawn": "黎明", "Morning": "上午", "Midday": "正午", "Afternoon": "下午", "Night": "夜晚", "Reloading…": "重新載入中…", "Vermilion": "朱紅", "Slate": "石板灰", "Ochre": "赭黃", "Plum": "梅紫", "Teal": "青綠", "Charcoal": "炭黑", "Umber": "棕褐", "Wheat": "麥黃", "Auburn": "赤褐", "Silver": "銀", "Honey": "蜜黃", "Hair": "頭髮", "Ald": "奧", "Bram": "布", "Cor": "科", "Dun": "頓", "Eld": "艾", "Fen": "芬", "Gar": "加", "Hal": "哈", "Ith": "伊", "Kel": "凱", "Lor": "洛", "Mar": "馬", "Nor": "諾", "Oak": "橡", "Pen": "彭", "Quil": "奎", "Ros": "蘿", "Sel": "瑟", "Tor": "托", "Ul": "烏", "Ver": "薇", "Wyn": "溫", "Ash": "灰", "Brin": "琳", "Cal": "卡", "Thorn": "棘", "wick": "村", "stead": "莊", "mere": "湖", "holt": "林", "ford": "渡", "combe": "谷", "garth": "園", "low": "坡", "den": "窩", "by": "村", "rest": "驛", "hollow": "窪", "well": "井", "moor": "原", "reach": "境", "Hearth": "爐心", "Dusk": "黃昏", "Ember": "餘燼", "Rime": "霜", "Storm": "風暴", "Moss": "苔", "Iron": "鐵", "Hollow": "空洞", "Wren": "鷦鷯", "Briar": "野薔薇", "Ink": "墨", "Lantern": "燈籠", "Tallow": "牛脂", "Raven": "渡鴉", "Fern": "蕨", "Quill": "羽筆", "Kestrel": "紅隼", "Bite": "咬", "Edge": "刃", "Fang": "獠牙", "Song": "歌", "Reaver": "劫掠者", "Whisper": "低語", "Brand": "印記", "Spite": "怨恨", "Ward": "守護", "Wall": "牆", "Eye": "眼", "Lamp": "燈", "Keeper": "守護者", "Crown": "冠", "Cowl": "兜帽", "Brow": "眉", "Visage": "面容", "Coat": "外衣", "Mantle": "披風", "Shell": "殼", "Hide": "獸皮", "Carapace": "甲殼", "Grip": "握柄", "Grasp": "抓握", "Touch": "觸摸", "Knuckles": "指節", "Fist": "拳", "Stride": "步伐", "Legguards": "護腿", "Wraps": "裹布", "Greaves": "脛甲", "Tread": "踏步", "Step": "步", "Road": "路", "Trail": "小徑", "Heels": "鞋跟", "Charm": "護符", "Locket": "吊墜盒", "Heart": "心", "Token": "信物", "Talisman": "護身符", "Loop": "環", "Band": "帶", "Coil": "盤繞", "Circle": "圓", "Seal": "印章", "Cache": "藏匿點", "Caltrops": "鐵蒺藜", "Confabulation": "虛構", "Costs": "消耗", "Gives": "給予", "Hail": "冰雹", "Hallucination": "幻覺", "Inferno": "煉獄", "Moved": "已移動", "No.": "不行。", "Shatterpoint": "碎裂點", "Sort": "排序", "Streaming": "串流", "Thorns": "荊棘", "Wayfarer": "旅人"};
var LABEL={"Warden": "守望者", "Emberwright": "燼火術士", "Strider": "疾行者", "Cyborg": "生化人", "Common": "普通", "Magic": "魔法", "Rare": "稀有", "Legendary": "傳奇", "Unique": "獨特", "Hearthmere": "爐心鎮", "Wayfarer": "旅人", "Thariq": "塔里克", "Settings": "設定", "Menu": "選單", "Inventory": "背包", "Character": "角色", "Journal": "日誌", "Bounty": "懸賞", "Health": "生命", "Level": "等級", "Glint": "閃金", "Back": "返回鍵", "Mouse": "滑鼠", "Sword": "劍", "Axe": "斧", "Mace": "錘", "Staff": "法杖", "Wand": "魔杖", "Bow": "弓", "Dagger": "匕首", "Shield": "盾", "Hood": "兜帽", "Jerkin": "皮甲", "Robe": "長袍", "Gloves": "手套", "Breeches": "長褲", "Boots": "靴子", "Amulet": "護符", "Ring": "戒指", "Tunic": "束腰外衣", "Cache": "藏匿點", "Dungeon": "地牢", "Cleared": "已清除", "Empty": "空", "Cancel": "取消", "Skip": "跳過", "Accept": "接受", "Claim": "領取", "Sort": "排序", "Wear": "穿上", "Drop": "丟棄", "Salvage": "分解", "Refund": "退回", "Learn": "學習", "Rank": "階級", "Passive": "被動", "Weapon": "武器", "Helm": "頭盔", "Chest": "胸甲", "Legs": "腿甲", "Bag": "背包", "Stash": "倉庫", "Junk": "雜物", "Materials": "材料", "Tonics": "藥劑", "Objectives": "目標", "Messages": "訊息", "Effects": "音效", "Talk": "交談", "Attack": "攻擊", "View": "視角", "Close": "關閉", "Begin": "開始", "Name": "名稱", "Difficulty": "難度", "Story": "劇情", "Normal": "普通", "Veteran": "老練", "Nightmare": "噩夢", "Dawn": "黎明", "Morning": "上午", "Midday": "正午", "Afternoon": "下午", "Night": "夜晚", "Start": "開始鍵", "Up": "上", "Down": "下", "Left": "左", "Right": "右", "Space": "空格鍵", "Tab": "Tab 鍵", "Enter": "Enter 鍵", "Esc": "Esc 鍵", "Delete": "Delete 鍵", "Backspace": "Backspace 鍵", "Shift": "Shift 鍵", "Ctrl": "Ctrl 鍵", "Alt": "Alt 鍵", "Caps Lock": "Caps Lock 鍵", "Left click": "滑鼠左鍵", "Right click": "滑鼠右鍵", "Middle click": "滑鼠中鍵"};
var SYL=[["Ald","奧"],["Bram","布"],["Cor","科"],["Dun","頓"],["Eld","艾"],["Fen","芬"],["Gar","加"],["Hal","哈"],["Ith","伊"],["Kel","凱"],["Lor","洛"],["Mar","馬"],["Nor","諾"],["Oak","橡"],["Pen","彭"],["Quil","奎"],["Ros","蘿"],["Sel","瑟"],["Tor","托"],["Ul","烏"],["Ver","薇"],["Wyn","溫"],["Ash","灰"],["Brin","琳"],["Cal","卡"],["Thorn","棘"]];
var SUF=[["wick","村"],["stead","莊"],["mere","湖"],["holt","林"],["ford","渡"],["combe","谷"],["garth","園"],["low","坡"],["den","窩"],["by","村"],["rest","驛"],["hollow","窪"],["well","井"],["moor","原"],["reach","境"]];
function placeName(w){
 for(var i=0;i<SYL.length;i++)for(var j=0;j<SUF.length;j++)
  if(w===SYL[i][0]+SUF[j][0])return SYL[i][1]+SUF[j][1];
 return null;
}
function words(s){
 var parts=s.split(/\s+/),out=[],ok=parts.length>1;
 for(var i=0;i<parts.length;i++){
  var p=parts[i].replace(/’s$/,"").replace(/'s$/,"");
  if(WORD[p])out.push(WORD[p]);
  else if(placeName(p))out.push(placeName(p));
  else{ok=false;break;}
 }
 return ok?out.join(""):null;
}
var WORD_KEYS=Object.keys(WORD).filter(function(k){return k.length>=4;}).sort(function(a,b){return b.length-a.length;});
function tr(s){
 if(!s||!/[A-Za-z]/.test(s))return s;
 var t=s.trim(); if(!t)return s;
 if(EXACT[t])return s.replace(t,EXACT[t]);
 if(LABEL[t])return s.replace(t,LABEL[t]);
 var m;
 if(m=t.match(/^Lv\s*(\d+)$/))return "等級 "+m[1];
 if(m=t.match(/^(\d[\d,]*) glint$/))return m[1]+" 閃金";
 if(m=t.match(/^\+(\d[\d,]*) xp$/))return "+"+m[1]+" 經驗";
 if(m=t.match(/^Elder (.+)$/)){var w=words(m[1])||WORD[m[1]]||placeName(m[1]);if(w)return "長老"+w;}
 if(m=t.match(/^(.+), the Inkbound$/)){var w2=words(m[1])||WORD[m[1]];if(w2)return w2+"，墨縛者";}
 if(m=t.match(/^(Caves|Crypt|Ruins) of (.+)$/)){var w3=words(m[2])||WORD[m[2]]||placeName(m[2]);if(w3)return w3+({Caves:"洞窟",Crypt:"地窖",Ruins:"遺跡"})[m[1]];}
 if(m=t.match(/^(.+?)(?:’s|'s) board$/)){var w4=WORD[m[1]]||m[1];return w4+"的懸賞板";}
 if(m=t.match(/^(.+) (Camp|Farm|Shrine|Stones|Beacon|Hollow)$/)){var w5=WORD[m[1]]||placeName(m[1]);if(w5)return w5+({Camp:"營地",Farm:"農莊",Shrine:"神龕",Stones:"石陣",Beacon:"烽火台",Hollow:"窪地"})[m[2]];}
 var IDW={sword:"劍",axe:"斧",mace:"錘",greatsword:"巨劍",greataxe:"巨斧",staff:"法杖",wand:"魔杖",bow:"弓",dagger:"匕首",shield:"盾",focus:"專注法器",quiver:"箭袋",cannon:"臂炮"};
 if(/^[a-z]+(, [a-z]+)+$/.test(t)){var ids=t.split(", ");if(ids.every(function(x){return IDW[x];}))return ids.map(function(x){return IDW[x];}).join("、");}
 var pn=placeName(t); if(pn)return pn;
 var ww=words(t); if(ww)return ww;
 /* 句中殘留的單位詞 */
 var r=t.replace(/, something new/g,"，有新物品").replace(/, RMB/g,"，滑鼠右鍵").replace(/, LMB/g,"，滑鼠左鍵").replace(/, MMB/g,"，滑鼠中鍵").replace(/, Space/g,"，空格鍵").replace(/, Tab/g,"，Tab 鍵").replace(/, Esc/g,"，Esc 鍵").replace(/([一-鿿])s(?=[\s:：，。]|$)/g,"$1").replace(/\bglint\b/g,"閃金").replace(/\bxp\b/g,"經驗").replace(/\blevel (\d+)/g,"等級 $1").replace(/\bLv (\d+)/g,"等級 $1");
 if(/[A-Za-z]{3,}/.test(r)){
  for(var i2=0;i2<WORD_KEYS.length;i2++){
   var k2=WORD_KEYS[i2];
   if(r.indexOf(k2)>=0)r=r.split(k2).join(WORD[k2]);
  }
  r=r.replace(/([一-鿿])s(?=[\s:：，。]|$)/g,"$1");
 }
 return r!==t?s.replace(t,r):s;
}

/* ===== 四語顯示層：繁體中文（預設）／简体中文／English／Bahasa Indonesia =====
   原文保存於 WeakMap，切換語言即時從原文重譯，不改存檔資料與遊戲邏輯。
   玩家留言與暱稱（#sv-board-list）保持原文不翻譯。 */
var T2S_PAIRS = "丟丢並并乾干亂乱佔占併并來来倉仓個个們们側侧偵侦備备傳传傷伤僅仅價价儉俭優优儲储兇凶內内兩两凍冻凱凯別别則则剋克創创劇剧劍剑劑剂動动務务勢势勵励區区卻却參参叢丛吶呐員员問问啟启單单嗆呛嗎吗嘗尝噴喷嚴严圍围園园圓圆圖图團团執执堅坚報报場场塊块墜坠壓压壘垒壞坏壯壮夠够夢梦夾夹奧奥奮奋學学實实寧宁寫写寬宽寶宝將将專专尋寻對对導导層层屬属師师帳帐帶带幀帧幹干幾几庫库廢废廣广廳厅張张強强彈弹後后徑径從从復复悶闷態态憑凭應应懸悬戰战戲戏戶户捲卷掃扫掙挣掛挂採采換换損损搖摇撐撑撲扑撳揿擇择擊击擋挡擬拟擲掷擴扩擺摆擾扰攔拦攜携攤摊敗败數数斬斩斷断於于時时暈晕暢畅暫暂暱昵東东條条棄弃業业極极構构槍枪樁桩樂乐標标樣样樸朴樹树樺桦機机橫横檔档櫚榈欄栏權权歸归殘残殺杀殼壳毆殴氣气決决沒没淺浅減减測测湊凑湧涌湯汤準准溫温滅灭滯滞滾滚滿满漸渐漿浆潰溃澀涩澤泽濃浓濘泞濺溅瀏浏為为烏乌無无煉炼煙烟熱热熾炽燈灯燉炖燒烧營营燴烩燼烬爍烁爐炉爛烂爾尔牆墙狀状獄狱獎奖獨独獲获獵猎獸兽現现環环產产畫画異异當当疊叠療疗癒愈發发盡尽監监盤盘礎础礙碍礦矿禦御種种稱称積积穩稳穫获窩窝窪洼窯窑節节範范築筑簡简籠笼籤签約约紅红紋纹純纯紙纸級级細细終终組组結结絕绝給给統统絲丝綁绑經经綠绿網网綴缀綻绽緊紧線线緣缘編编緩缓練练縛缚縫缝縮缩織织繞绕繩绳繪绘繼继續续纏缠羅罗習习聞闻聲声職职聽听脈脉脛胫脫脱腳脚膚肤臨临與与舉举舊旧萬万葉叶著着葦苇蓋盖薔蔷藍蓝藝艺藥药蘆芦蘿萝處处虛虚號号蝕蚀螢萤蠻蛮術术衛卫衝冲裡里補补裝装製制複复褲裤襯衬襲袭見见規规視视覺觉覽览觀观觸触計计訊讯訓训記记設设註注詞词詢询試试該该誌志認认誘诱語语誠诚誤误說说誰谁調调談谈請请諾诺證证識识譜谱警警譯译護护讀读變变讓让豬猪貝贝財财販贩貫贯買买費费貼贴資资賞赏賢贤賦赋質质跡迹蹌跄蹤踪躍跃車车軌轨軸轴較较載载輔辅輕轻輪轮輯辑輸输輻辐轉转轟轰農农進进遊游運运過过達达遠远適适選选遺遗邊边邏逻醬酱釀酿釘钉鈕钮鈦钛鉛铅鉤钩銀银銅铜銳锐鋒锋鋼钢錄录錐锥錘锤錯错鍋锅鍍镀鍛锻鍵键鎖锁鎚锤鎮镇鏈链鏡镜鐘钟鐵铁鑲镶鑽钻長长門门閃闪閉闭開开閒闲間间關关陣阵陰阴陸陆階阶際际隨随險险隱隐隻只雙双雜杂離离難难雲云電电靈灵靜静韌韧響响頁页頂顶項项順顺須须預预頓顿領领頭头頻频題题額额顏颜類类顯显風风飽饱餌饵餓饿餘余饋馈饒饶饗飨馬马駐驻驅驱驗验驛驿體体髮发鬥斗魚鱼鮮鲜鳥鸟鳴鸣鴉鸦鵲鹊鷦鹪鷯鹩鷹鹰鹽盐麥麦麼么點点齊齐龕龛筆笔裏里";
var T2S = {};
for (var ti = 0; ti + 1 < T2S_PAIRS.length; ti += 2)
  T2S[T2S_PAIRS[ti]] = T2S_PAIRS[ti + 1];
var T2S_PHRASE = {
  "滑鼠": "鼠标", "螢幕": "屏幕", "檔案": "文件", "預設": "默认",
  "設定": "设置", "儲存": "保存", "搖桿": "摇杆", "選單": "菜单",
  "介面": "界面", "視窗": "窗口", "程式": "程序", "資訊": "信息",
  "點按": "点击", "拖曳": "拖拽", "重新整理": "刷新", "暱稱": "昵称",
  "座標": "坐标", "手把": "手柄", "伺服": "服务", "字體": "字体",
  "載入": "载入", "連線": "连线", "離線": "离线", "線上": "线上"
};
function toSimplified(s) {
  var out = s;
  Object.keys(T2S_PHRASE).forEach(function (k) {
    if (out.indexOf(k) >= 0) out = out.split(k).join(T2S_PHRASE[k]);
  });
  return out.replace(/[\u4e00-\u9fff]/g, function (ch) {
    return T2S[ch] || ch;
  });
}
/* 繁體→英文人工詞典（生存系統、留言版、省電、放置、介面）；
   核心原文英文由 EXACT／WORD／LABEL 反向詞典覆蓋。 */
var TW_EN = {
"筆繪荒野基礎版": "Brushwild — Base Edition", "基礎版": "Base Edition", "筆繪荒野": "Brushwild", "生存背包": "Survival Bag", "生存合成": "Survival Crafting",
"生存\n背包": "Survival\nBag", "生存\n合成": "Survival\nCraft",
"生存": "Survival", "背包": "Bag", "合成": "Craft", "合成並裝備": "Craft & Equip",
"留言版": "Message Board", "荒野留言版": "Wilderness Message Board",
"開啟留言版": "Open message board", "關閉留言版": "Close message board",
"留言列表": "Message list", "重新整理": "Refresh", "關閉 ✕": "Close ✕",
"關閉": "Close", "排序": "Sort", "商店": "Shop", "倉庫": "Stash",
"角色": "Character", "技能": "Skills", "技能樹": "Skill Tree", "日誌": "Journal",
"任務日誌": "Quest Journal", "選單": "Menu", "設定": "Settings",
"開啟或關閉生存背包": "Open or close survival bag",
"開啟或關閉生存合成": "Open or close survival crafting",
"關閉生存面板": "Close survival panel",
"各地圖種子與探索進度不同，座標僅供探險參考。": "Map seeds and progress differ; coordinates are for reference only.",
"目前處於離線模式，無法載入線上留言": "Offline mode: online messages cannot be loaded",
"狀態標籤": "Status tag", "荒野旅人": "Wilderness Traveller", "暱稱": "Nickname",
"最多 12 字，空白用「荒野旅人」": "Up to 12 characters; blank uses “Wilderness Traveller”",
"留言": "Message", "寫下見聞（最多 80 字）……": "Write what you saw (up to 80 characters)…",
"帶入目前座標": "Include current coordinates", "一鍵帶入座標": "Insert coordinates",
"送出留言": "Post message", "冷卻中": "Cooldown", "秒": "s", "字": "characters",
"目前座標": "Current coordinates", "留言服務回應失敗": "Message service failed to respond",
"省電模式": "Power Saving", "畫質優先": "Quality First",
"平衡省電": "Balanced Saving", "極致省電": "Extreme Saving",
"平衡省電（預設）：30 FPS、渲染解析度 75%，": "Balanced (default): 30 FPS, 75% render resolution; ",
"面板／標題／靜止時再降幀。極致省電：60% 解析度、粒子與陰影再減少。": "frame rate drops further on panels, title and when idle. Extreme: 60% resolution, fewer particles and shadows. ",
"畫質優先：60 FPS、全解析度。介面文字不受影響。": "Quality First: 60 FPS, full resolution. Interface text stays sharp.",
"預設使用精簡著色器與安全級啟動：30 FPS、低解析度。": "Slim shaders and safe-level startup by default: 30 FPS, lower resolution. ",
"玩家主動選擇畫質優先後，才逐個非阻塞準備完整著色器；準備期間繼續使用精簡版。": "Full shaders are prepared one by one without blocking only after you choose Quality First; the slim version stays active meanwhile. ",
"平衡省電維持精簡版，極致省電改用最精簡版。介面文字不受影響。": "Balanced keeps slim shaders; Extreme uses the slimmest shaders. Interface text stays sharp. ",
"目前以極致安全模式開啟，會維持最精簡著色器與 30 FPS。": "Ultra-safe mode is on: slimmest shaders and 30 FPS are kept. ",
"目前以安全模式開啟，會維持精簡著色器、低解析度與 30 FPS。": "Safe mode is on: slim shaders, lower resolution and 30 FPS are kept. ",
"正在逐個準備完整畫質著色器，準備期間繼續使用精簡版……": "Preparing full-quality shaders one by one; slim shaders stay active meanwhile…",
"正在準備精簡著色器，準備期間維持目前畫面……": "Preparing slim shaders; the current picture stays active meanwhile…",
"畫質準備失敗，繼續使用目前精簡版。": "Quality preparation failed; continuing with the current slim version.",
"目前以極致安全模式開啟，會維持最精簡著色器、低解析度與 30 FPS。": "Ultra-safe mode is on: slimmest shaders, lower resolution and 30 FPS are kept.",
"目前以安全模式開啟，會維持精簡著色器、低解析度與 30 FPS。": "Safe mode is on: slim shaders, lower resolution and 30 FPS are kept.",
"・著色器 ": " · shaders ", "（準備 ": " (preparing ", " 中）": ")",
"目前：": "Now: ", "・上限 ": " · cap ", " FPS・實測約 ": " FPS · measured about ",
" ms/幀）・畫布 ": " ms/frame) · canvas ", " 像素": " px",
"已切換至「": "Switched to “", "」：": "”: ", " FPS、渲染解析度 ": " FPS, render resolution ",
"%，介面保持清晰，選擇已保存。": "%. Interface stays sharp; choice saved.",
"繪圖品質": "Graphics Quality", "語言": "Language",
"放置建築": "Place Building", "放置": "Place ", "確認放置": "Confirm Placement",
"取消": "Cancel", "旋轉": "Rotate", "點按或拖動地面選位置": "Tap or drag the ground to choose a spot",
"點按或拖動地面自由選位置（距離 3～12 單位），撳「確認放置」建立，「取消」全額退回材料。": "Tap or drag the ground to choose freely (3–12 units). Tap “Confirm Placement” to build; “Cancel” refunds all materials.",
"・距離 ": " · distance ", "／3～12": " / 3–12", "可放置": "Can place here",
"・拖動地面微調，旋轉改方向": " · drag ground to adjust, Rotate to turn",
"所指太遠，已夾到最遠 12 單位": "point too far, clamped to 12 units",
"所指太近，已夾到最近 3 單位": "point too near, clamped to 3 units",
"太近角色（距離 ": "Too close to you (distance ", "／最少 3 單位），拖遠一點": " / minimum 3), drag farther",
"太遠（距離 ": "Too far (distance ", "／最多 12 單位），拖近一點或走近": " / maximum 12), drag closer or walk nearer",
"水面不可放置，換去岸邊陸地": "Cannot place on water; choose land by the shore",
"地面太陡／不可行走，換平坦位置": "Ground too steep / unwalkable; choose a flatter spot",
"與": "Overlaps ", "重疊，移開一點": "; move it aside",
"阻擋道路／廣場中心，移到廣場邊緣以外": "Blocks the road / plaza centre; move beyond the plaza edge",
"有角色阻擋，等佢行開或換位置": "A character is in the way; wait or choose another spot",
"，未有損失材料。": ". No materials lost.",
"未在放置": "Not placing",
"樹木": "tree", "松樹": "pine", "棕櫚": "palm", "岩石": "rock", "房屋": "house",
"攤檔": "stall", "水井": "well", "路石": "waystone", "寶箱": "chest", "帳篷": "tent",
"石柱": "stone pillar", "水晶": "crystal", "燈塔": "lighthouse", "風車": "windmill",
"墨窟入口": "Ink Cave entrance", "草垛": "haystack", "蘑菇": "mushroom", "巨菇": "giant mushroom",
"障礙物": "an obstacle",
"營火": "Campfire", "火把": "Torch", "木箱": "Wooden Chest", "圍牆": "Wall",
"木質圍牆": "Wooden Wall", "荒野製圖台": "Wilderness Drafting Table", "製圖台": "Drafting Table",
"陶土燉鍋": "Clay Stew Pot", "簡易帳篷": "Simple Tent", "精煉工坊": "Refining Workshop",
"風乾架": "Drying Rack", "炭窯": "Charcoal Kiln", "竹刺陷阱": "Bamboo Spike Trap",
"陰涼儲藏窖": "Cool Storage Cellar", "路標": "Signpost",
"木頭": "Wood", "石頭": "Stone", "漿果": "Berries", "烤漿果": "Roasted Berries",
"生肉": "Raw Meat", "烤肉": "Grilled Meat", "熟肉": "Cooked Meat",
"異變獸肉": "Mutant Beast Meat", "生命果實": "Life Fruit", "野味肉丸": "Game Meatballs",
"肉丸": "Meatballs", "肉乾": "Dried Meat", "發光蘑菇": "Glowing Mushroom",
"鮮魚": "Fresh Fish", "金礦石": "Gold Ore", "蘆葦": "Reeds", "木炭": "Charcoal",
"精密機芯": "Precision Mechanism", "濃墨結晶": "Dense Ink Crystal",
"腐敗物": "Spoiled Matter", "果醬": "Jam", "基礎雜燴": "Basic Stew",
"鮮菇湯": "Mushroom Soup", "異變盛宴": "Mutant Feast", "高能大餐": "Hearty Feast",
"木片護甲": "Wooden Armour", "石片護甲": "Stone Armour", "巨獸墨甲": "Beast Ink Armour",
"墨骨長矛": "Ink-Bone Spear", "巨獸墨核長槍": "Beast-Core Ink Lance",
"荒野巨獸墨皮": "Beast Ink Hide", "荒野巨獸墨核": "Beast Ink Core", "墨核": "Ink Core",
"金工具": "Gold Tools", "強效治療藥": "Potent Healing Draught", "保暖衣": "Warm Clothing",
"降溫護符": "Cooling Charm", "紅藥劑": "Red Potion",
"生命": "Health", "決意": "Resolve", "飽食": "Hunger", "飽食度": "Hunger",
"心神": "Sanity", "體溫": "Body Temperature", "耐久": "Durability",
"等級": "Level", "經驗": "XP", "閃金": "Glint", "傷害": "Damage", "護甲": "Armour",
"減傷": "damage reduction", "狀態": "Status", "閒置": "Idle", "運作中": "Working",
"燃燒中": "Burning", "烹煮中": "Cooking", "已煮好": "Ready", "已熄滅": "Out",
"待收成": "Ready to harvest", "冷卻中 ": "Cooling down ", "需修復": "Needs repair",
"修復": "Repair", "領取": "Collect", "進入": "Enter", "離開": "Leave",
"開啟": "Open", "採集": "Gather", "進食": "Eat", "攻擊": "Attack", "閃避": "Evade",
"交談": "Talk", "互動": "Interact", "跳過": "Skip", "開始": "Start",
"春季": "Spring", "夏季": "Summer", "秋季": "Autumn", "冬季": "Winter",
"黎明": "Dawn", "上午": "Morning", "正午": "Noon", "下午": "Afternoon",
"黃昏": "Dusk", "夜晚": "Night",
"晨光草原": "Dawnlight Grassland", "幽暗沼澤": "Gloomy Swamp",
"焦土黑岩區": "Scorched Blackrock", "迷霧真菌林": "Misty Fungal Forest",
"墨窟": "Ink Cave", "墨窟出口": "Ink Cave Exit", "高價值寶箱": "Valuable Chest",
"稀有礦點": "Rare Ore Node", "金礦脈": "Gold Vein", "漿果叢": "Berry Bush",
"蘆葦叢": "Reed Bed", "起點傳送陣": "Starting Teleport Circle",
"遠古傳送石": "Ancient Teleport Stone",
"荒野巨獸": "Wilderness Beast", "夜襲野狼": "Night Wolf", "古銅機兵": "Bronze Automaton",
"噬血藤蔓": "Bloodthirsty Vine", "墨影遊魂": "Ink-Shadow Wraith", "泥沼蜥人": "Swamp Lizardfolk",
"狂暴樹精": "Frenzied Treant", "野生小獸": "small wild beast", "敵人": "Enemy",
"流浪商販": "Wandering Merchant", "基地": "Base",
"第一步": "First Steps", "推搖桿走向圓環，或點按那裏的地面。": "Push the stick toward the ring, or tap the ground there.",
"走近樹木、岩石或漿果叢，撳「採集」取得物資。": "Walk up to trees, rocks or berry bushes and tap “Gather” for supplies.",
"已存活": "Survived ", "天": " days", "野狼倒數": "Wolves in ", "附近未有營火": "no campfire nearby",
"附近有營火": "campfire nearby",
"材料不足，未有扣除任何材料：": "Not enough materials; nothing was deducted: ",
"材料不足，未有扣除任何物資：": "Not enough materials; nothing was deducted: ",
"未有扣除任何物資。": "Nothing was deducted.", "未有扣除任何材料。": "No materials were deducted.",
"未有扣除材料。": "No materials were deducted.", "未有扣除任何物資": "nothing was deducted",
"（現有 ": " (have ", "（耐久 ": " (durability ", "，耐久 ": ", durability ",
"還差 ": "still need ", "沒有": "No ", "現有": "have ",
"尚未解鎖：需靠近荒野製圖台（15 單位內）解鎖。": "locked: stand near a Wilderness Drafting Table (within 15 units) to unlock. ",
"尚未解鎖：需靠近精煉工坊（15 單位內）解鎖。": "locked: stand near a Refining Workshop (within 15 units) to unlock. ",
"・需靠近荒野製圖台解鎖": " · unlock near a Drafting Table",
"・需靠近精煉工坊解鎖": " · unlock near a Refining Workshop",
"正在放置建築，先確認或取消放置，未有扣除材料。": "You are placing a building; confirm or cancel first. No materials deducted.",
"已扣除材料，正在放置": "Materials deducted; now placing ",
"取消並退回材料": "Cancel and refund materials",
"放置後照明、烤食與回復": "Lights the area, cooks food and restores you",
"放置後有 8 格儲存": "8 storage slots once placed",
"生命 150，阻擋玩家與敵人": "150 health; blocks players and enemies",
"放置後 3 格烹煮野味肉丸": "3 slots for cooking game meatballs",
"大範圍照明，夜晚與冬季提供安全光圈": "Wide light; a safe circle at night and in winter",
"敵人踩中受傷減速，冷卻充能，可補充": "Enemies that step on it are hurt and slowed; recharges and can be refilled",
"附近食物腐敗速度降至 30%": "Nearby food spoils at 30% speed",
"標記地點，互動切換標籤": "Marks a place; interact to change the label",
"投入木頭 ×2，25 秒燒成木炭 ×2": "Put in 2 wood; burns into 2 charcoal in 25s",
"投入生肉，20 秒製成耐放肉乾": "Put in raw meat; makes long-lasting dried meat in 20s",
"精煉工坊解鎖：減傷 55%，耐久 140，可修復": "Refining Workshop unlock: 55% damage reduction, 140 durability, repairable",
"精煉工坊解鎖：長距離、傷害 ×1.35、擊退 ×1.5，耐久 180": "Refining Workshop unlock: long reach, damage ×1.35, knockback ×1.5, 180 durability",
"首領裝備：減傷 70%，耐久 220，可修復": "Boss gear: 70% damage reduction, 220 durability, repairable",
"首領裝備：長距離、傷害 ×2、擊退 ×2.2，耐久 240": "Boss gear: long reach, damage ×2, knockback ×2.2, 240 durability",
"快攻、短距離、低傷害與弱擊退，耐久 90": "Fast, short reach, low damage and weak knockback; 90 durability",
"慢攻、長距離、高傷害與強擊退，耐久 160": "Slow, long reach, high damage and strong knockback; 160 durability",
"裝備後減傷 40%，有耐久": "40% damage reduction while worn; has durability",
"食用恢復 50 生命": "Eat to restore 50 health",
"肉乾食用飽食 +45，而且很耐放。": "Dried meat: +45 hunger and keeps for ages.",
"木炭可在營火旁添火延長 60 秒。": "Charcoal refuels a campfire for 60 more seconds.",
"首領・墨窟・進階裝備": "Boss · Ink Cave · Advanced Gear",
"建築狀態：": "Buildings: ", "新鮮度：": "Freshness: ", "目前武器：": "Current weapon: ",
"料理・新鮮度・耐久": "Cooking · Freshness · Durability",
"陶土燉鍋預覽：": "Stew pot preview: ", "木箱內的": "In the chest: ",
"箱內／背包": "Chest / Bag", "生存物品欄": "Survival Items", "隨身物品欄": "Quick Items",
"合成鎚": "Craft Hammer", "缺料": "No mats", "可建": "Build", "備用": "spare",
"已裝備": "Equipped", "已卸下": "Unequipped", "尚未合成": "Not crafted yet",
"尚未裝備": "Not equipped", "已完成，走近互動領取": "Done — walk up and interact to collect",
"已建立（生命 ": "Built (health ", "需要修復（生命 ": "Needs repair (health ",
"，狀態：閒置）。走近按 E 或點按互動。": ", idle). Walk up and press E or tap to interact.",
"運作中，還剩 ": "Working, ", "運作中 ": "Working ",
"・上限 ": " · cap ", "・下次首領第 ": " · next boss on day ",
"荒野巨獸生命": "Beast health", "第一階段": "Phase One", "狂暴階段": "Enrage Phase",
"重擊預警中：離開紅色範圍": "Slam incoming: leave the red area",
"危險": "Danger", "過熱危險！遠離火源、到夜晚或使用降溫護符降溫。": "Overheating! Move away from fire, wait for night, or use a Cooling Charm.",
"體溫歸零！嚴寒正在侵蝕生命，快靠近營火或點燃火把回溫。": "Body temperature at zero! The cold is draining your health — get to a campfire or light a torch.",
"心神崩潰邊緣——墨影遊魂從黑暗中爬出，主動追擊你！": "Sanity collapsing — Ink-Shadow Wraiths crawl from the dark and hunt you!",
"地面傳來沉重震動……荒野巨獸今晚將會現身，先準備食物、護甲與營火。": "The ground trembles heavily… the Wilderness Beast comes tonight. Prepare food, armour and a campfire.",
"荒野巨獸在夜色中現身！留意地面紅色預警圈，離開範圍再反擊。": "The Wilderness Beast appears in the night! Watch the red warning circle, leave its area, then strike back.",
"荒野巨獸舉起巨臂，地面出現紅色預警圈——立即離開範圍！": "The Beast raises its huge arm; a red circle appears — leave the area now!",
"荒野巨獸進入狂暴階段！攻擊加快、預警圈擴大": "The Beast enrages! Faster attacks, wider warning circle",
"荒野巨獸重擊命中！下次在預警圈完成前離開範圍或閃避。": "The slam hit you! Next time leave the circle or evade before it completes.",
"你離開了荒野巨獸的重擊範圍，地面被砸出裂痕。": "You escaped the slam; the ground cracks where it landed.",
"荒野巨獸咆哮召喚 ": "The Beast roars and summons ", "，並召喚了 ": " and summons ",
"隻夜襲野狼。": " Night Wolves.", "隻夜襲野狼（同屏敵人上限 10）。": " Night Wolves (max 10 enemies on screen).",
"遠方傳來低沉咆哮：荒野巨獸將在第 ": "A deep roar in the distance: the Beast will appear on day ",
"天夜晚現身。": " at night.", "天夜晚，已擊敗 ": " at night; defeated ",
"荒野巨獸：下次第 ": "Wilderness Beast: next on day ",
"護甲：木片減傷 40%、石片減傷 55%、巨獸墨甲減傷 70%。墨骨長矛與巨獸墨核長槍在合成清單以精煉工坊解鎖。": "Armour: wood 40%, stone 55%, Beast Ink 70% damage reduction. Ink-Bone Spear and Beast-Core Lance unlock in crafting at the Refining Workshop.",
"你推開墨色石門，進入墨窟。地下怪物更強，留意出口、高價值寶箱與稀有礦點。": "You push open the ink-stone door into the Ink Cave. Monsters below are stronger; watch for the exit, valuable chests and rare ore.",
"你沿著墨窟出口返回地表。": "You return to the surface through the Ink Cave exit.",
"已返回地表，位置、背包、建築與墨窟進度已保存。": "Back on the surface; position, bag, buildings and cave progress saved.",
"墨窟首領已被擊敗，地下寶藏與出口仍可使用；離開後進度會保存。": "The cave boss is defeated; the treasure and exit remain usable, and progress saves when you leave.",
"墨窟高價值寶箱今日已開啟，明日會重新封存。": "Today's valuable cave chest is opened; it reseals tomorrow. ",
"開啟墨窟高價值寶箱：金礦石 ×3、精密機芯 ×1、烤肉 ×3、生命果實 ×1、濃墨結晶 ×2。": "Opened the valuable cave chest: Gold Ore ×3, Precision Mechanism ×1, Grilled Meat ×3, Life Fruit ×1, Dense Ink Crystal ×2.",
"開啟可疑廢棄寶箱：得到金礦石 ×2 與烤肉 ×2。": "Opened a suspicious abandoned chest: Gold Ore ×2 and Grilled Meat ×2.",
"寶箱是陷阱！2 隻夜襲野狼伏擊撲來，留意地面預警圈。": "The chest is a trap! 2 Night Wolves ambush you — watch the warning circles.",
"採集墨窟稀有礦點：金礦石 ×2、濃墨結晶 ×1（現有金礦石 ": "Mined a rare cave node: Gold Ore ×2, Dense Ink Crystal ×1 (Gold Ore have ",
"採集・稀有礦點": "Gather · Rare Ore", "開啟・高價值寶箱": "Open · Valuable Chest",
"進入・墨窟": "Enter · Ink Cave", "離開・墨窟": "Leave · Ink Cave",
"生物緊追在後時不能進入墨窟，先拉開距離。": "Creatures are right behind you; make some distance before entering the cave. ",
"荒野巨獸正在追擊，先擊敗或逃離它再進入墨窟。": "The Beast is chasing you; defeat or escape it before entering the cave. ",
"一位友善的流浪商販在附近出現，走近可交換物資。": "A friendly wandering merchant is nearby; walk up to trade supplies.",
"流浪商販": "Wandering Merchant", "友善地向你招手": "waves at you warmly",
"以漿果 ×3 交換隨機基礎物資": "Trade 3 berries for random basic supplies",
"以異變獸肉 ×1 交換隨機基礎物資": "Trade 1 mutant beast meat for random basic supplies",
"商販笑著交換：你得到": "The merchant trades with a smile: you receive ",
"漿果不足：需要 3 粒（現有 ": "Not enough berries: need 3 (have ",
"異變獸肉不足：需要 1 塊（現有 ": "Not enough mutant beast meat: need 1 (have ",
"季節更替：": "Season changed: ", "來臨（剩餘 ": " is coming (",
"傳送光芒閃過，你回到起點傳送陣。": "Teleport light flashes; you return to the starting circle.",
"傳送光芒閃過，你抵達遠古傳送石。": "Teleport light flashes; you arrive at the Ancient Teleport Stone.",
"遠古傳送石啟動！與起點傳送陣相連，再次互動可傳送回起點。": "Ancient Teleport Stone activated! Linked to the starting circle; interact again to teleport back.",
"起點傳送陣尚未啟動，先到遠方以金礦石 ×3 啟動遠古傳送石。": "The starting circle is not active yet; activate the Ancient Teleport Stone far away with 3 Gold Ore first.",
"金礦石不足：啟動遠古傳送石需要 3 塊（現有 ": "Not enough Gold Ore: activating the stone needs 3 (have ",
"古銅機兵倒下，掉落精密機芯 ×1（現有 ": "Bronze Automaton falls, dropping a Precision Mechanism (have ",
"金礦脈震動——古銅機兵被喚醒了！它防禦很高，擊敗可得精密機芯。": "The gold vein shakes — a Bronze Automaton awakens! Its defence is high; defeat it for a Precision Mechanism.",
"噬血藤蔓縮回泥沼，拾取稀有蘆葦 ×2（現有 ": "The vine retreats into the swamp; picked Rare Reeds ×2 (have ",
"墨影遊魂消散，掉落濃墨結晶 ×1（現有 ": "The wraith dissolves, dropping a Dense Ink Crystal (have ",
"墨跡幻象在你靠近時消散，心神 -3。": "An ink illusion dissolves as you approach. Sanity -3.",
"泥沼蜥人倒下，拾取鮮魚 ×1 與稀有蘆葦 ×1。": "Swamp Lizardfolk falls; picked Fresh Fish ×1 and Rare Reeds ×1.",
"拾取鮮魚 ×1（現有 ": "Picked Fresh Fish ×1 (have ",
"採集到發光蘑菇 ×2（現有 ": "Gathered Glowing Mushrooms ×2 (have ",
"採集到稀有蘆葦 ×2（現有 ": "Gathered Rare Reeds ×2 (have ",
"採集到金礦石 ×": "Gathered Gold Ore ×",
"稀有礦點尚未再生，還需等待一段時間。": "The rare ore node has not regrown yet; wait a while. ",
"心神偏低（": "Sanity low (",
"）：墨影在視野邊緣蠢動，靠近營火或食用烤漿果、野味肉丸恢復。": "): ink shadows stir at the edge of sight; rest by a campfire or eat roasted berries / meatballs.",
"食下": "Ate ", "，飽食度 +": ", hunger +",
"飽食度與生命都已全滿，不用浪費": "Hunger and health are full; no need to waste ",
"沒有食物可食，先採集漿果或打獵野生小獸。": "No food to eat; gather berries or hunt small beasts first. ",
"沒有食物，先採集漿果或打獵": "No food; gather berries or hunt first",
"腐敗物不可食用，可在已採集植物附近作肥料加速重生。": "Spoiled matter is not edible; use it as fertiliser near harvested plants to speed regrowth. ",
"使用腐敗物作肥料：附近植物與漿果重生提前 360 秒（腐敗物現有 ": "Used spoiled matter as fertiliser: nearby plants and berries regrow 360s sooner (spoiled have ",
"附近沒有已採集植物可施肥，先採集漿果叢或樹木。未有扣除腐敗物。": "No harvested plants nearby to fertilise; gather a berry bush or tree first. No spoiled matter deducted.",
"沒有腐敗物可作肥料。": "No spoiled matter for fertiliser. ",
"暫無可腐敗食物": "No perishable food",
"已腐敗，轉成腐敗物 ×1。": "spoiled and became Spoiled Matter ×1.",
"已腐敗，轉成腐敗物 ×1（現有 ": "spoiled and became Spoiled Matter ×1 (have ",
"），可作肥料加速植物重生。": "), usable as fertiliser to speed plant regrowth.",
"），食用回復 25 飽食。": "), eat for +25 hunger.",
"），食用恢復心神與飽食。": "), eat to restore sanity and hunger.",
"），先打獵野生小獸。": "), hunt small wild beasts first. ",
"），先採集樹木。": "), gather trees first. ",
"添了一塊木炭，營火還可燃燒 ": "Added charcoal; the campfire will burn for ",
"營火添木炭": "Refuel Campfire", "附近沒有營火，先走近營火再添木炭。": "No campfire nearby; walk up to one before adding charcoal.",
"要在營火旁才可添木炭，先走近營火。": "You must be beside a campfire to add charcoal. ",
"沒有木炭，先用炭窯燒製。": "No charcoal; burn some in a Charcoal Kiln first. ",
"炭窯開始燒炭，25 秒後可領取木炭 ×2（木頭現有 ": "Kiln started; collect Charcoal ×2 in 25s (wood have ",
"炭窯需要木頭 ×2（現有 ": "Kiln needs Wood ×2 (have ",
"秒（木炭現有 ": "s (charcoal have ",
"風乾架開始風乾生肉，20 秒後可領取肉乾（生肉現有 ": "Drying rack started; collect Dried Meat in 20s (raw meat have ",
"風乾架需要生肉 ×1（現有 ": "Drying rack needs Raw Meat ×1 (have ",
"竹刺陷阱觸發！": "Bamboo Spike Trap triggered!",
"竹刺陷阱待命：充能 3／3，敵人踩中會受傷並減速，觸發後冷卻 4 秒。": "Spike trap ready: 3/3 charges; enemies stepping on it are hurt and slowed; 4s cooldown after triggering.",
"竹刺陷阱充能不足（": "Spike trap charges low (",
"／3）：補充需要木頭 ×1（現有 ": "/3): refilling needs Wood ×1 (have ",
"補充竹刺陷阱：木頭 -1，充能 ": "Refilled spike trap: Wood -1, charges ",
"受傷並減速，陷阱充能剩 ": "hurt and slowed; trap charges left ",
"／3，冷卻 4 秒。": "/3, 4s cooldown.",
"路標已改為「": "Signpost changed to “", "」": "”", "「": "“",
"需要木頭 ×2、石頭 ×1（現有木頭 ": "Needs Wood ×2, Stone ×1 (wood have ",
"：木頭 -1、石頭 -1，生命回復至 ": ": Wood -1, Stone -1, health restored to ",
"完成：生命回復至 ": "Done: health restored to ", "完成：耐久 ": "Done: durability ",
"修復木片護甲": "Repair Wooden Armour", "修復石片護甲": "Repair Stone Armour",
"修復巨獸墨甲": "Repair Beast Ink Armour", "修復武器": "Repair Weapon",
"修復金工具": "Repair Gold Tools",
"修復木片護甲完成：耐久 100／100。": "Wooden Armour repaired: durability 100/100.",
"修復木片護甲需要木頭 ×2（現有 ": "Repairing Wooden Armour needs Wood ×2 (have ",
"修復金工具完成：耐久 80／80，採集金礦脈產量加倍。": "Gold Tools repaired: durability 80/80; gold vein yield doubled.",
"修復金工具需要金礦石 ×1（現有 ": "Repairing Gold Tools needs Gold Ore ×1 (have ",
"木片護甲耐久已滿，不用修復。": "Wooden Armour durability is full; no repair needed. ",
"金工具耐久已滿，不用修復。": "Gold Tools durability is full; no repair needed. ",
"耐久已滿，不用修復。": "Durability is full; no repair needed. ",
"尚未裝備木片護甲，先合成並裝備後才可修復。": "Wooden Armour is not equipped; craft and equip it before repairing. ",
"尚未合成金工具，": "Gold Tools not crafted yet; ",
"沒有木片護甲，先在合成清單製作。": "No Wooden Armour; craft it in the crafting list first. ",
"已裝備木片護甲，減傷 40%（耐久 ": "Equipped Wooden Armour, 40% damage reduction (durability ",
"已卸下木片護甲（耐久 ": "Unequipped Wooden Armour (durability ",
"耐久耗盡，已損壞；請在生存背包修復或改穿其他護甲。": "Durability spent and broken; repair it in the survival bag or wear other armour.",
"耐久耗盡，已損壞；請在生存面板修復。": "Durability spent and broken; repair it in the survival panel.",
"已損壞，傷害大幅下降；請在生存面板修復。": "Broken; damage greatly reduced. Repair it in the survival panel.",
"金工具已損壞，採集產量回復正常；可在生存面板用金礦石修復。": "Gold Tools broken; gathering yield back to normal. Repair with Gold Ore in the survival panel.",
"金工具耐久耗盡，已損壞；請在生存面板用金礦石修復。": "Gold Tools durability spent and broken; repair with Gold Ore in the survival panel.",
"，可在生存背包裝備。": "; equip it in the survival bag.",
"，先在合成清單製作。": "; craft it in the crafting list first. ",
"，先靠近精煉工坊在合成清單製作。": "; craft it in the crafting list near a Refining Workshop first. ",
"基礎近戰": "Basic Melee", "快攻輕武": "Fast Light Weapon", "長柄重武": "Long Heavy Weapon",
"、傷害 ×": ", damage ×", "、擊退 ×": ", knockback ×", "、距離 ×": ", reach ×",
"、心神 ": ", sanity ", "、生命 ": ", health ", "、石頭 ": ", stone ",
"：攻速 ×": ": attack speed ×", "：距離 ×": ": reach ×",
"可食，先用陶土燉鍋或風乾架製作。": "edible; prepare it with a stew pot or drying rack first. ",
"燈塔運作中：大範圍照明，夜晚靠近可穩定心神，冬季靠近可回溫（生命 ": "Lighthouse working: wide light; nearby at night steadies sanity, in winter warms you (health ",
"陰涼儲藏窖運作中：附近食物腐敗速度降至 30%（生命 ": "Cool cellar working: nearby food spoils at 30% speed (health ",
"筆繪荒野的鉛筆手繪世界": "The pencil-drawn world of Brushwild",
"筆繪荒野基礎版：鉛筆手繪開放世界動作 RPG，加入飽食度、四季生態、荒野巨獸、墨窟地牢、進階裝備與營火生存循環。原作 kevintngo，MIT 授權。": "Brushwild base edition: a pencil-drawn open-world action RPG with hunger, four seasons, the Wilderness Beast, Ink Cave dungeon, advanced gear and campfire survival. Original by kevintngo, MIT licence.",
"正在繪製荒野……": "Drawing the wilderness…",
"筆繪荒野無法啟動": "Brushwild could not start",
"需要 JavaScript 與 WebGL 2 才能繪製世界。": "needs JavaScript and WebGL 2 to draw the world.",
"第": "Day ", "天・": " · ", "已切換": "Switched ", "回家": "Home",
"開始烹煮": "Start Cooking", "取出料理": "Take Dish", "取出": "Take",
"存入": "Store", "放入倉庫": "Put in Stash", "出售雜物": "Sell Junk",
"出售材料": "Sell Materials", "分解": "Salvage", "丟棄": "Discard",
"穿上": "Equip", "卸下": "Unequip", "補充": "Refill", "釀製": "Brew",
"全部退回": "Refund All", "加一點": "Add Point", "退回": "Refund",
"點按選擇；雙擊穿上。": "Tap to select; double-tap to equip.",
"你的背包已滿。": "Your bag is full.", "不行。": "Not possible.",
"不能在戰鬥中進行。": "Cannot do that in combat.",
"生物緊追在後時不能這樣做。": "Creatures are right behind you; you cannot do that now.",
"已暫停": "Paused", "正在休息……": "Resting…", "你鑽進帳篷休息……": "You crawl into the tent to rest…",
"簡易帳篷只可在黃昏或夜晚休息，天亮後不能入睡。": "The tent is only for resting at dusk or night; you cannot sleep after dawn. ",
"飽食度太低，先進食再休息。": "Too hungry to rest; eat first. ",
"天亮了。荒野平靜下來。": "Dawn breaks. The wilderness calms.",
"夜幕降臨": "Night falls", "夜聲漸起": "Night sounds rise",
"入夜後荒野更兇猛，也更富饒。": "After dark the wilderness is fiercer, and richer.",
"木質圍牆被夜襲野狼攻破了！": "A Night Wolf broke through the wooden wall!",
"營火已熄滅。": "The campfire has gone out.", "營火熄滅了。": "The campfire went out.",
"火把熄滅了。": "The torch went out.", "已熄滅火把。": "Torch extinguished.",
"沒有火把，先在合成面板用木頭 ×2、漿果 ×1 合成。": "No torch; craft one in the crafting panel with Wood ×2 and Berries ×1. ",
"隨身照明 120 秒，驅趕近身敵人": "Personal light for 120s; keeps nearby enemies back",
"營火旁烤製，食用 +35 飽食、+5 心神": "Roast by a campfire; eat for +35 hunger, +5 sanity",
"營火旁烤製，食用 +50 飽食與少量生命": "Grill by a campfire; eat for +50 hunger and a little health",
"生肉不可直接食用，先到營火旁撳「烤肉」烤成熟肉，未有扣除任何物資。": "Raw meat cannot be eaten directly; grill it at a campfire first. Nothing deducted.",
"沒有熟肉可食，先打獵野生小獸取得生肉，再到營火烤製。": "No cooked meat; hunt small beasts for raw meat, then grill it at a campfire. ",
"沒有生命果實，擊敗狂暴樹精才會掉落。": "No Life Fruit; Frenzied Treants drop them. ",
"沒有異變獸肉，夜襲野狼才會掉落。": "No mutant beast meat; Night Wolves drop it. ",
"你強忍著食下異變獸肉，飽食度 +15，但腹痛扣血！異變獸肉可保留作誘餌／材料，別再亂食。（現有 ": "You force down the mutant meat: hunger +15, but stomach pain costs health! Keep it as bait/material instead. (have ",
"食下": "Ate ", "飽食度 +": "hunger +", "，但腹痛扣血": ", but stomach pain costs health",
"附近沒有可採集的樹木、岩石或漿果叢，先走近一點再採集。": "No gatherable tree, rock or berry bush nearby; walk closer first.",
"前往": "Heading to ", "採集": "gather ", "採集到": "Gathered ",
"這處": "This ", "已被採集，要等一個遊戲日才會重生。": " has been harvested; it regrows after one game day.",
"附近沒有營火，先走近營火再添柴。": "No campfire nearby; walk up to one before adding wood.",
"沒有木頭可添柴，先採集樹木。": "No wood to add; gather trees first. ",
"營火已生起（木頭 -": "Campfire lit (Wood -", "、石頭 -": ", Stone -",
"），可燃燒 ": "), burns for ", " 秒。": "s.",
"附近地面不適合生火（可能太近水邊或另一座營火），換個位置再試，未有扣除材料。": "Ground nearby is not fit for a fire (too close to water or another campfire); try elsewhere. No materials deducted.",
"材料不足，未有扣除任何物資：": "Not enough materials; nothing deducted: ",
"。採集樹木得木頭、岩石得石頭。": ". Gather trees for wood and rocks for stone.",
"木箱不在附近，先走近木箱再開啟。": "The chest is not nearby; walk up to it first.",
"已關閉木箱。": "Chest closed.", "已關閉陶土燉鍋。": "Stew pot closed.",
"烹煮中不可取回食材。": "Cannot take ingredients back while cooking.",
"野味肉丸尚未煮好。": "The meatballs are not ready yet.",
"野味肉丸已煮好，先取出。": "Meatballs are ready; take them out first.",
"已取回食材到背包。": "Ingredients returned to your bag.",
"目前沒有正在放置的建築。": "No building is being placed right now.",
"它不能放在那裏。": "It cannot be placed there.",
"這一格是空的。": "This slot is empty.",
"此倉庫分頁已滿。": "This stash tab is full.",
"你的藥劑已滿。": "Your potions are full.", "你的藥劑已補滿。": "Your potions are refilled.",
"你的藥劑已釀至最強。": "Your potion is already at its strongest.",
"沒有藥劑了。路石可補充。": "No potions left. Waystones refill them.",
"喝藥劑。路石會補充藥劑。": "Drink a potion. Waystones refill potions.",
"閃金不足。": "Not enough Glint.", "未知物品。": "Unknown item.",
"沒有該技能。": "No such skill.", "沒有該詞綴。": "No such affix.",
"沒有這個配方。": "No such recipe.", "沒有點數可退回。": "No points to refund.",
"先學習該技能。": "Learn that skill first.", "已達最高階級。": "Already at max rank.",
"至少保留一個基礎技能。": "Keep at least one basic skill.",
"獨特裝備無法更改。": "Unique gear cannot be altered.",
"穿戴帶詞綴的物品才能附魔。": "Wear an item with affixes to enchant it.",
"鐵匠沒有那類東西給你。": "The smith has nothing of that kind for you.",
"要出售這個嗎？": "Sell this?", "要丟棄這個嗎？": "Discard this?",
"要分解它嗎？": "Salvage it?", "退回所有點數？": "Refund all points?",
"此舉無法復原。": "This cannot be undone.",
"該動作需要一個按鍵。": "That action needs a key.",
"請按…": "Press a key…", "請按一個按鍵或滑鼠按鈕。": "Press a key or mouse button.",
"請按手把上的一個按鈕。": "Press a button on the controller.",
"重置所有控制": "Reset All Controls", "重置你所有冷卻。": "Resets all your cooldowns.",
"存檔已載入": "Save loaded", "可在標題畫面管理存檔。": "Manage saves on the title screen.",
"此瀏覽器無法保存你的旅途": "This browser cannot save your journey",
"儲存並回到標題畫面": "Save and Return to Title",
"儲存副本到檔案": "Save a Copy to File", "從檔案載入": "Load from File",
"要取代你的存檔嗎？": "Replace your save?",
"再次顯示第一步教學": "Show First Steps Tutorial Again",
"該做甚麼": "What to do", "那裏甚麼都沒有。": "There is nothing there.",
"你在這裏": "You are here", "一塊路石在此": "A waystone is here",
"你已共鳴的路石": "Waystones you have attuned", "地圖與地點": "Map and Places",
"尋找並擊殺墨縛者": "Find and slay the Inkbound",
"回到任一守望者處領取報酬。": "Return to any Warden to claim your reward.",
"懸賞完成。回到守望者處。": "Bounty complete. Return to the Warden.",
"完成：回到守望者處": "Complete: return to the Warden",
"幹得好。這是你的報酬。": "Well done. Here is your reward.",
"還在忙嗎？完成後再回來。": "Still busy? Come back when it is done.",
"鐘聲響起：某件稀有之物已掉落": "A bell tolls: something rare has dropped",
"你心跳加速：生命偏低": "Your heart races: health is low",
"訊息": "Messages", "訊息停留時間": "Message Duration",
"傷害數字": "Damage Numbers", "傷害數字大小": "Damage Number Size",
"生物生命條": "Creature Health Bars", "地面警告顏色": "Ground Warning Colour",
"畫面震動": "Screen Shake", "手把震動": "Controller Vibration",
"減少動態": "Reduce Motion", "跟隨裝置": "Follow Device",
"動態與閃爍": "Motion and Flashes", "攻擊命中時短暫定格": "Brief Hit-Stop on Hits",
"生物受擊時閃爍": "Creatures Flash When Hit",
"穩定鉛筆線條": "Steady Pencil Lines", "流暢人物動作": "Smooth Figure Motion",
"聲音字幕": "Sound Captions", "畫面外攻擊箭頭": "Off-Screen Attack Arrows",
"單聲道": "Mono Audio", "環境音": "Ambience", "音樂": "Music", "音效": "Sound Effects",
"遊戲隱藏時靜音": "Mute When Game Hidden", "遊戲速度": "Game Speed",
"放慢一切，包括戰鬥。": "Slows everything, including combat.",
"選單暫停遊戲": "Menus Pause the Game", "暫停選單與設定一律暫停。": "Pause menu and settings always pause.",
"瞄準輔助": "Aim Assist", "無游標施放技能時，轉向面對生物的強度。": "How strongly you turn toward creatures when casting without a cursor.",
"介面大小": "Interface Size", "文字大小": "Text Size", "介面不透明度": "Interface Opacity",
"字體": "Font", "手寫字體": "Handwritten Font",
"面板、提示與訊息的字體。": "Font for panels, hints and messages.",
"高對比介面": "High-Contrast Interface", "純白面板與黑色文字。": "White panels with black text.",
"色覺": "Colour Vision", "紅色盲": "Red-Blind", "綠色盲": "Green-Blind", "藍色盲": "Blue-Blind",
"全螢幕開關": "Fullscreen Toggle", "幀率上限": "Frame Rate Cap",
"顯示幀率": "Show Frame Rate", "自動": "Auto", "高": "High", "輕": "Light", "無": "None",
"視覺": "Visual", "聽覺": "Audio", "節奏": "Pacing", "劇情": "Story",
"難度": "Difficulty", "名稱": "Name", "職業": "Class", "主要屬性": "Main Attribute",
"擅用武器": "Favoured Weapon", "起始技能": "Starting Skill", "起始於": "Starts in",
"選擇英雄": "Choose a Hero", "你的英雄": "Your Heroes", "新英雄": "New Hero",
"踏上旅途": "Begin a Journey", "回到遊戲": "Back to the Game",
"玩法說明": "How to Play", "地圖與路石": "Map and Waystones",
"以鋼筆與鉛筆繪成的開放世界": "An open world drawn in pen and pencil",
"點按移動與戰鬥 · 搖桿行走 · 拖曳畫面轉動視角": "Tap to move and fight · stick to walk · drag to turn the view",
"點擊移動與戰鬥 · WASD 行走 · 空格閃避 · 1–4 與右鍵施放技能": "Click to move and fight · WASD to walk · Space to evade · 1–4 and right-click for skills",
"之後可在城鎮更改。": " It can be changed later, in a town.",
"並穿上找到的裝備。": " and wear what you find.",
"為故事與漫遊而設。生物弱得多，預警時間更長。": "For the tale and the wandering. Creatures are far weaker and warn longer.",
"生物更強，經驗更多，收穫更精良。": "Tougher creatures, more experience and finer finds.",
"墨色深沉。一切都更多，預警更少。": "The ink runs deep. Much more of everything, and less warning.",
"守望者": "Warden", "燼火術士": "Emberwright", "疾行者": "Strider", "生化人": "Cyborg",
"元素師": "Elementalist", "普通": "Common", "魔法": "Magic", "稀有": "Rare",
"精良": "Fine", "傳奇": "Legendary", "獨特": "Unique", "精英": "Elite", "首領": "Boss",
"力量": "Strength", "靈巧": "Dexterity", "體魄": "Vitality", "心智": "Mind",
"敏捷": "Agility", "堅韌": "Toughness", "專注": "Focus", "氣息": "Breath",
"算力": "Compute", "抗性": "Resistance", "暴擊機率": "Critical Chance",
"暴擊傷害": "Critical Damage", "攻擊速度": "Attack Speed", "移動速度": "Movement Speed",
"冷卻": "Cooldown", "基礎": "Basic", "核心": "Core", "終極": "Ultimate", "被動": "Passive",
"關鍵被動": "Key Passive", "關鍵被動（選一）": "Key Passive (choose one)",
"升級（二選一）": "Upgrade (choose one)", "階級": "Rank", "已學習": "Learned",
"給予": "Grants", "消耗": "Costs", "每階：傷害增加 10%。": "Each rank: +10% damage.",
"沒有技能點可用。提升等級吧。": "No skill points available. Gain a level.",
"放到技能欄": "Put on Skill Bar", "技能欄": "Skill Slot",
"空欄位": "Empty slot", "從技能樹把技能放進來": "put a skill here from the skill tree",
"下一個目標": "Next Target", "按鍵": "key", "空格鍵": "Space",
"滑鼠右鍵": "right mouse button", "滑鼠左鍵": "left mouse button", "滑鼠中鍵": "middle mouse button",
"左鍵": "Left Mouse", "右鍵": "Right Mouse", "中鍵": "Middle Mouse",
"搖桿": "Stick", "手把": "Controller", "觸摸": "Touch", "視角": "Camera",
"鏡頭": "Camera", "轉動速度": "Turn Speed", "反向轉動": "Invert Turn",
"反向俯仰": "Invert Pitch", "向左轉視角": "Turn Camera Left", "向右轉視角": "Turn Camera Right",
"向上俯仰視角": "Pitch Camera Up", "向下俯仰視角": "Pitch Camera Down",
"拉近": "Zoom In", "拉遠": "Zoom Out", "向前走": "Walk Forward", "向後走": "Walk Back",
"向左走": "Walk Left", "向右走": "Walk Right", "左轉": "Turn Left", "右轉": "Turn Right",
"攻擊最近敵人／交談／使用": "Attack Nearest / Talk / Use",
"持續攻擊已點擊的生物": "Keep Attacking Clicked Creature",
"站定（原地攻擊）": "Stand Ground (attack in place)",
"選單／關閉": "Menu / Close", "地圖與路石、日誌、選單。": "Map and waystones, journal, menu.",
"左拇指行走。推一半可漫步。": "Left thumb walks. Push halfway to stroll.",
"拖曳／雙指縮放": "Drag / pinch to zoom",
"轉動與俯仰視角，並縮放。": "Turn and pitch the camera, and zoom.",
"從更高處看": "Look from higher", "從更低處看": "Look from lower",
"在英雄身後": "Behind the hero",
"鐵匠": "Smith", "煉金師": "Alchemist", "修補匠": "Tinker", "倉庫管理員": "Stash Keeper",
"守爐人守護": "Hearthwarden", "旅人": "Traveller", "長老": "Elder",
"新鮮藥劑，價格公道。": "Fresh potions, fair prices.",
"零碎與瓶罐，童叟無欺。": "Oddments and bottles, honest prices for all.",
"把你不要的帶來。我能把它變成有用的東西。": "Bring me what you do not want. I can make it useful.",
"選擇背包中的物品以出售或分解。": "Choose items in your bag to sell or salvage.",
"補充你的藥劑": "Refill Your Potions",
"支。任何城鎮免費補充。": " carried. Free in any town.",
"出售或丟棄精良物品前先詢問": "Ask before selling or discarding fine items",
"僅傳奇": "Legendary only", "僅精英": "Elites only", "僅顯示暴擊": "Criticals only",
"全部": "All", "一般": "Normal", "戰鬥": "Combat", "戰鬥中": "In combat",
"旅途": "Journey", "擊倒生物": "Creatures felled", "清除地牢": "Dungeons cleared",
"倒下次數": "Times fallen", "遊玩時間": "Play time", "小時": "h", "分": "m",
"地牢": "Dungeon", "地窖": "Cellar", "洞窟": "Cave", "廢墟": "Ruins",
"寶藏": "Treasure", "藏匿點": "Cache", "一處藏匿點": "A cache",
"某種古老之物居於此": "Something ancient dwells here",
"通往黑暗深處的路": "A road into the dark below",
"安全的爐心": "Safe Hearth", "爐心鎮": "Hearth Town", "爐心": "Hearth",
"墨縛者": "Inkbound", "墨縛": "Inkbound", "墨石": "Inkstone", "墨井": "Ink Well",
"鐵屑": "Iron Scrap", "線": "Thread", "鍍金線": "Gilded Thread",
"芽葉": "Sprout Leaf", "噴孢": "Puff Spore", "豬鬃": "Hog Bristle",
"咬合爪": "Snap Claw", "岩片": "Rock Shard", "獸皮": "Hide", "毛皮襯裡": "Fur Lining",
"劍": "Sword", "斧": "Axe", "錘": "Mace", "巨劍": "Greatsword", "巨斧": "Greataxe",
"法杖": "Staff", "魔杖": "Wand", "弓": "Bow", "匕首": "Dagger", "盾": "Shield",
"專注法器": "Focus", "箭袋": "Quiver", "臂炮": "Arm Cannon", "副手": "Offhand",
"頭盔": "Helm", "兜帽": "Hood", "冠": "Crown", "胸甲": "Chest Armour", "外衣": "Coat",
"束腰外衣": "Tunic", "長袍": "Robe", "手套": "Gloves", "腿甲": "Leggings",
"長褲": "Trousers", "靴子": "Boots", "鞋跟": "Heels", "戒指": "Ring",
"護符": "Amulet", "吊墜盒": "Locket", "披風": "Cloak", "信物": "Keepsake",
"物品強度": "Item power", "雙手": "Two-handed", "可裝備": "Can equip",
"若已裝備": "If worn", "來自裝備": "from gear",
"近乎完美的數值": "a near-perfect roll",
"更改「": "Change “", "）。選擇要更改的詞綴：": "). Choose the line to change:",
"所有技能滿階": "every skill maxed", "點於上方分支以開啟": "more points above to open",
"處地點已發現": "places found", "已在地圖上以紅色標記": "marked in red on your map",
"長途跋涉": "The Long Walk", "踏足每個地區完成長途跋涉（": "Walk every country for the Long Walk (",
"長途跋涉已完成": "The Long Walk complete", "你已踏足所有地區。": "You have walked every country.",
"你已熟悉道路": "You know the roads",
"變強：在": "Grow stronger: spend skill points in the ",
"一個技能": "a skill", "你的第一個技能": "your first skill", "你的第二個技能": "your second skill",
"野外": "the open air", "繼續 · ": "Continue · ",
"護甲。守望者憑它打得更重。": "Armour. The Warden hits harder with it.",
"閃避與暴擊。疾行者憑它打得更重": "Evasion and criticals. The Strider hits harder with it",
"生命及其回復，人人適用。": "Health and its recovery, for everyone.",
"元素抗性。燼火術士憑它打得更重": "Elemental resistance. The Emberwright hits harder with it",
"承受更少傷害，獲得更多決意。": "Take less damage, gain more Resolve.",
"造成更多傷害，承受更少。": "Deal more damage, take less.",
"移動與攻擊更快。": "Move and attack faster.", "移動與打擊更快。": "Move and strike faster.",
"移動更慢。": "Move slower.", "暴擊大幅增加。": "Criticals greatly increased.",
"護盾會在生命之前吸收傷害。": "Shield absorbs damage before health.",
"從稀有裝備中取出。用於附魔。": "Taken from rare gear. Used for enchanting.",
"包裹好的一件 · ": "A wrapped one · ",
"別在它附近打噴嚏。": "Do not sneeze near it.", "仍有點扭動。": "Still wriggling a bit.",
"敲擊時會嗡鳴。": "Hums when tapped.", "硬如釘子。": "Hard as nails.",
"小心手指。": "Mind your fingers.", "觸手冰涼。": "Cold to the touch.",
"學習率": "Learning Rate", "梯度下降": "Gradient Descent", "局部最小值": "Local Minimum",
"分支邏輯": "Branch Logic", "效果順序錯誤": "Effect Order Error",
"偵測到循環": "Cycle Detected", "無限上下文": "Infinite Context",
"長上下文": "Long Context", "詞元風暴": "Token Storm", "自注意力": "Self-Attention",
"多頭注意力": "Multi-Head Attention", "預訓練權重": "Pretrained Weights",
"過充電池": "Overcharged Battery", "過載": "Overload", "過壓": "Overvoltage",
"液冷": "Liquid Cooling", "散熱片": "Heatsink", "曲速核心": "Warp Core",
"融合核心": "Fusion Core", "鈦合金框架": "Titanium Frame", "伺服雙腿": "Servo Legs",
"神經上行鏈路": "Neural Uplink", "防火牆": "Firewall", "量子穿隧": "Quantum Tunnelling",
"零日漏洞": "Zero-Day Exploit", "自我修復": "Self-Repair", "無人機群": "Drone Swarm",
"生化裝甲": "Bio-Armour", "生化人頭部不可用：": "Cyborg head unavailable: ",
"頭部體積大小錯誤": "Head volume size error", "頭髮": "Hair",
"渲染目標不完整：0x": "Render target incomplete: 0x",
"音效不可用：": "Audio unavailable: ",
"冬季體溫下降減半": "Winter body-temperature loss halved",
"夏季過熱上升減半": "Summer overheating halved",
"：冬季體溫下降減半。": ": winter temperature loss halved.",
"：夏季過熱上升減半。": ": summer overheating halved.",
"：採集金礦脈產量加倍。": ": doubles gold vein yield.",
"：沼澤稀有材料，保暖衣材料。": ": rare swamp material; for warm clothing.",
"：金工具與精煉工坊材料。": ": material for Gold Tools and the Refining Workshop.",
"：古銅機兵掉落，煉金材料。": ": dropped by Bronze Automatons; alchemy material.",
"：墨影遊魂掉落，煉金材料。": ": dropped by Ink-Shadow Wraiths; alchemy material.",
"採集金礦脈產量加倍": "Doubles gold vein yield",
"食用恢復心神與飽食": "Eat to restore sanity and hunger",
"生命大幅回復": "greatly restores health",
"、生命大幅回復": ", greatly restores health",
"目前已發現": "Places discovered so far: ", "處地點": " places",
"發現": "Discovered",
"下次": "next ", "現身": "appears", "已擊敗": "defeated",
"入口座標": "entrance at", "已探索": "explored", "清除": "cleared",
"座標": "at", "次": " times",
"暫時沒有留言，成為第一位留下足跡的旅人吧。": "No messages yet — be the first traveller to leave a footprint.",
"正在載入留言……": "Loading messages…",
"已載入最新留言（最多 25 則）。": "Loaded the latest messages (up to 25).",
"。留言未有送出，也不會影響單機存檔。": ". The message was not sent and your offline save is unaffected.",
"留言未有送出": "message not sent",
"建造": "Build ", "添柴": "Add Wood", "烤製": "Roast ", "使用": "Use ",
"裝備": "Equip ", "攻速": "attack speed", "未": "not yet ",
"施肥": " Fertiliser", "墨皮": "Ink Hide", "配方": "recipes",
"放置後 15 單位內解鎖": "Place to unlock within 15 units: ",
"休息至天亮": "rest until dawn", "恢復": "restore ",
"附近腐敗速度降至": "nearby spoilage drops to",
"尚未建立加工": "No processing", "防禦": "defence", "建築": "buildings",
"秋": "Autumn", "春": "Spring", "夏": "Summer", "冬": "Winter",
"剩": "left ", "野狼": "wolves in ", "倒數": "in ",
"加工": "processing", "單位": "units", "單位內": "units",
"解鎖": "unlock ", "後": "after ", "至": "until ", "內": "within ",
};
/* 英文→印尼文：先片語、後單詞（套用於英文譯文之上） */
var EN_ID_PHRASE = {
"Brushwild": "Brushwild", "Survival Bag": "Tas Survival", "Survival Crafting": "Pembuatan Survival",
"Message Board": "Papan Pesan", "Wilderness Message Board": "Papan Pesan Alam Liar",
"Open message board": "Buka papan pesan", "Close message board": "Tutup papan pesan",
"Message list": "Daftar pesan", "Power Saving": "Hemat Daya",
"Quality First": "Utamakan Kualitas", "Balanced Saving": "Hemat Seimbang",
"Extreme Saving": "Hemat Ekstrem", "Graphics Quality": "Kualitas Grafis",
"Confirm Placement": "Konfirmasi Penempatan", "Place Building": "Tempatkan Bangunan",
"Tap or drag the ground to choose a spot": "Ketuk atau seret tanah untuk memilih tempat",
"Tap or drag the ground to choose freely (3–12 units). Tap “Confirm Placement” to build; “Cancel” refunds all materials.":
"Ketuk atau seret tanah untuk memilih bebas (3–12 satuan). Ketuk “Konfirmasi Penempatan” untuk membangun; “Batal” mengembalikan semua bahan.",
"Can place here": "Bisa ditempatkan di sini",
"drag ground to adjust, Rotate to turn": "seret tanah untuk menyesuaikan, Putar untuk memutar arah",
"point too far, clamped to 12 units": "titik terlalu jauh, dibatasi ke 12 satuan",
"point too near, clamped to 3 units": "titik terlalu dekat, dibatasi ke 3 satuan",
"Too close to you": "Terlalu dekat denganmu", "Too far": "Terlalu jauh",
"minimum 3": "minimum 3", "maximum 12": "maksimum 12",
"drag farther": "seret lebih jauh", "drag closer or walk nearer": "seret lebih dekat atau berjalan mendekat",
"Cannot place on water; choose land by the shore": "Tidak bisa di air; pilih daratan di tepi pantai",
"Ground too steep / unwalkable; choose a flatter spot": "Tanah terlalu curam / tidak bisa dilalui; pilih tempat yang lebih datar",
"Blocks the road / plaza centre; move beyond the plaza edge": "Menghalangi jalan / tengah alun-alun; pindah ke luar tepi alun-alun",
"A character is in the way; wait or choose another spot": "Ada karakter menghalangi; tunggu atau pilih tempat lain",
"No materials lost": "Tidak ada bahan yang hilang", "Not placing": "Tidak sedang menempatkan",
"Overlaps ": "Bertumpuk dengan ", "move it aside": "geser ke samping",
"Campfire": "Api Unggun", "Torch": "Obor", "Wooden Chest": "Peti Kayu", "Wall": "Dinding",
"Wooden Wall": "Dinding Kayu", "Wilderness Drafting Table": "Meja Gambar Alam Liar",
"Drafting Table": "Meja Gambar", "Clay Stew Pot": "Panci Tanah Liat",
"Simple Tent": "Tenda Sederhana", "Refining Workshop": "Bengkel Pemurnian",
"Drying Rack": "Rak Pengering", "Charcoal Kiln": "Tungku Arang",
"Bamboo Spike Trap": "Perangkap Bambu Runcing", "Cool Storage Cellar": "Gudang Bawah Tanah Sejuk",
"Signpost": "Papan Penunjuk", "Wooden Armour": "Zirah Kayu", "Stone Armour": "Zirah Batu",
"Beast Ink Armour": "Zirah Tinta Buas", "Ink-Bone Spear": "Tombak Tulang Tinta",
"Beast-Core Ink Lance": "Tombak Inti Buas", "Beast Ink Hide": "Kulit Tinta Buas",
"Beast Ink Core": "Inti Tinta Buas", "Ink Core": "Inti Tinta", "Gold Tools": "Alat Emas",
"Potent Healing Draught": "Ramuan Penyembuh Kuat", "Warm Clothing": "Pakaian Hangat",
"Cooling Charm": "Jimat Pendingin", "Red Potion": "Ramuan Merah",
"Roasted Berries": "Buah Panggang", "Raw Meat": "Daging Mentah",
"Grilled Meat": "Daging Panggang", "Cooked Meat": "Daging Matang",
"Mutant Beast Meat": "Daging Buas Mutant", "Life Fruit": "Buah Kehidupan",
"Game Meatballs": "Bakso Buruan", "Meatballs": "Bakso", "Dried Meat": "Daging Kering",
"Glowing Mushroom": "Jamur Bercahaya", "Fresh Fish": "Ikan Segar", "Gold Ore": "Bijih Emas",
"Precision Mechanism": "Mekanisme Presisi", "Dense Ink Crystal": "Kristal Tinta Pekat",
"Spoiled Matter": "Bahan Busuk", "Basic Stew": "Rebusan Dasar", "Mushroom Soup": "Sup Jamur",
"Mutant Feast": "Jamuan Mutant", "Hearty Feast": "Jamuan Mengenyangkan",
"Wilderness Beast": "Buas Alam Liar", "Night Wolf": "Serigala Malam",
"Night Wolves": "Serigala Malam", "Bronze Automaton": "Automaton Perunggu",
"Bloodthirsty Vine": "Tanaman Rambat Haus Darah", "Ink-Shadow Wraith": "Hantu Bayangan Tinta",
"Swamp Lizardfolk": "Manusia Kadal Rawa", "Frenzied Treant": "Treant Mengamuk",
"Wandering Merchant": "Pedagang Keliling", "Dawnlight Grassland": "Padang Rumput Fajar",
"Gloomy Swamp": "Rawa Suram", "Scorched Blackrock": "Batu Hitam Hangus",
"Misty Fungal Forest": "Hutan Jamur Berkabut", "Ink Cave": "Gua Tinta",
"Ink Cave Exit": "Pintu Keluar Gua Tinta", "Ink Cave entrance": "pintu masuk Gua Tinta",
"Valuable Chest": "Peti Berharga", "Rare Ore Node": "Titik Bijih Langka",
"Gold Vein": "Urat Emas", "Berry Bush": "Semak Buah", "Reed Bed": "Rumpun Alang-alang",
"Starting Teleport Circle": "Lingkaran Teleport Awal",
"Ancient Teleport Stone": "Batu Teleport Kuno", "Hearth Town": "Kota Perapian",
"First Steps": "Langkah Pertama", "Skill Tree": "Pohon Keahlian",
"Quest Journal": "Jurnal Misi", "How to Play": "Cara Bermain",
"Map and Waystones": "Peta dan Batu Jalan", "Map and Places": "Peta dan Tempat",
"Choose a Hero": "Pilih Pahlawan", "Your Heroes": "Pahlawanmu", "New Hero": "Pahlawan Baru",
"Begin a Journey": "Mulai Perjalanan", "Back to the Game": "Kembali ke Permainan",
"An open world drawn in pen and pencil": "Dunia terbuka yang digambar dengan pena dan pensil",
"Tap to move and fight · stick to walk · drag to turn the view": "Ketuk untuk bergerak dan bertarung · tongkat untuk berjalan · seret untuk memutar pandangan",
"Click to move and fight · WASD to walk · Space to evade · 1–4 and right-click for skills": "Klik untuk bergerak dan bertarung · WASD untuk berjalan · Spasi untuk menghindar · 1–4 dan klik kanan untuk keahlian",
"For the tale and the wandering. Creatures are far weaker and warn longer.": "Untuk cerita dan pengembaraan. Makhluk jauh lebih lemah dan memberi peringatan lebih lama.",
"Tougher creatures, more experience and finer finds.": "Makhluk lebih tangguh, pengalaman lebih banyak, temuan lebih bagus.",
"The ink runs deep. Much more of everything, and less warning.": "Tintanya dalam. Segalanya lebih banyak, peringatan lebih sedikit.",
"It can be changed later, in a town.": "Bisa diubah nanti, di kota.",
"and wear what you find.": "dan kenakan yang kamu temukan.",
"Not enough materials; nothing was deducted": "Bahan tidak cukup; tidak ada yang dikurangi",
"Not enough materials; nothing deducted": "Bahan tidak cukup; tidak ada yang dikurangi",
"Nothing was deducted": "Tidak ada yang dikurangi",
"No materials were deducted": "Tidak ada bahan yang dikurangi",
"No materials deducted": "Tidak ada bahan yang dikurangi",
"nothing was deducted": "tidak ada yang dikurangi",
"locked: stand near a Wilderness Drafting Table (within 15 units) to unlock": "terkunci: berdiri dekat Meja Gambar Alam Liar (dalam 15 satuan) untuk membuka",
"locked: stand near a Refining Workshop (within 15 units) to unlock": "terkunci: berdiri dekat Bengkel Pemurnian (dalam 15 satuan) untuk membuka",
"unlock near a Drafting Table": "buka dekat Meja Gambar",
"unlock near a Refining Workshop": "buka dekat Bengkel Pemurnian",
"You are placing a building; confirm or cancel first. No materials deducted.": "Kamu sedang menempatkan bangunan; konfirmasi atau batalkan dulu. Tidak ada bahan yang dikurangi.",
"Materials deducted; now placing": "Bahan dikurangi; sekarang menempatkan",
"Cancel and refund materials": "Batal dan kembalikan bahan",
"Lights the area, cooks food and restores you": "Menerangi area, memasak makanan, dan memulihkanmu",
"8 storage slots once placed": "8 slot penyimpanan setelah ditempatkan",
"150 health; blocks players and enemies": "150 nyawa; menghalangi pemain dan musuh",
"3 slots for cooking game meatballs": "3 slot untuk memasak bakso buruan",
"Wide light; a safe circle at night and in winter": "Cahaya luas; lingkaran aman di malam hari dan musim dingin",
"Enemies that step on it are hurt and slowed; recharges and can be refilled": "Musuh yang menginjaknya terluka dan melambat; mengisi ulang dan bisa diisi kembali",
"Nearby food spoils at 30% speed": "Makanan di dekatnya membusuk dengan kecepatan 30%",
"Marks a place; interact to change the label": "Menandai tempat; berinteraksi untuk mengubah label",
"Put in 2 wood; burns into 2 charcoal in 25s": "Masukkan 2 kayu; menjadi 2 arang dalam 25 detik",
"Put in raw meat; makes long-lasting dried meat in 20s": "Masukkan daging mentah; menjadi daging kering awet dalam 20 detik",
"Boss · Ink Cave · Advanced Gear": "Bos · Gua Tinta · Perlengkapan Lanjutan",
"Cooking · Freshness · Durability": "Memasak · Kesegaran · Daya Tahan",
"Stew pot preview": "Pratinjau panci", "In the chest": "Di dalam peti",
"Chest / Bag": "Peti / Tas", "Survival Items": "Barang Survival", "Quick Items": "Barang Cepat",
"Craft Hammer": "Palu Pembuatan", "No mats": "Bahan kurang",
"Done — walk up and interact to collect": "Selesai — dekati dan berinteraksi untuk mengambil",
"Walk up to trees, rocks or berry bushes and tap “Gather” for supplies.": "Dekati pohon, batu, atau semak buah dan ketuk “Kumpulkan” untuk persediaan.",
"Push the stick toward the ring, or tap the ground there.": "Dorong tongkat ke arah lingkaran, atau ketuk tanah di sana.",
"no campfire nearby": "tidak ada api unggun di dekat", "campfire nearby": "api unggun di dekat",
"Your bag is full.": "Tasmu penuh.", "Not possible.": "Tidak bisa.",
"Cannot do that in combat.": "Tidak bisa saat bertarung.",
"Creatures are right behind you; you cannot do that now.": "Makhluk tepat di belakangmu; kamu tidak bisa sekarang.",
"Tap to select; double-tap to equip.": "Ketuk untuk memilih; ketuk dua kali untuk memakai.",
"Empty slot": "Slot kosong", "put a skill here from the skill tree": "letakkan keahlian di sini dari pohon keahlian",
"Next Target": "Target Berikutnya", "right mouse button": "tombol kanan mouse",
"left mouse button": "tombol kiri mouse", "middle mouse button": "tombol tengah mouse",
"Left Mouse": "Mouse Kiri", "Right Mouse": "Mouse Kanan", "Middle Mouse": "Mouse Tengah",
"Attack Nearest / Talk / Use": "Serang Terdekat / Bicara / Gunakan",
"Keep Attacking Clicked Creature": "Terus Serang Makhluk yang Diklik",
"Stand Ground (attack in place)": "Bertahan (serang di tempat)",
"Menu / Close": "Menu / Tutup", "Map and waystones, journal, menu.": "Peta dan batu jalan, jurnal, menu.",
"Left thumb walks. Push halfway to stroll.": "Ibu jari kiri berjalan. Dorong setengah untuk berjalan santai.",
"Drag / pinch to zoom": "Seret / cubit untuk memperbesar",
"Turn and pitch the camera, and zoom.": "Putar dan miringkan kamera, lalu perbesar.",
"Look from higher": "Lihat dari lebih tinggi", "Look from lower": "Lihat dari lebih rendah",
"Behind the hero": "Di belakang pahlawan",
"Fresh potions, fair prices.": "Ramuan segar, harga adil.",
"Oddments and bottles, honest prices for all.": "Barang kecil dan botol, harga jujur untuk semua.",
"Bring me what you do not want. I can make it useful.": "Bawakan yang tidak kamu inginkan. Aku bisa membuatnya berguna.",
"Choose items in your bag to sell or salvage.": "Pilih barang di tasmu untuk dijual atau dibongkar.",
"Refill Your Potions": "Isi Ulang Ramuanmu", "carried. Free in any town.": "dibawa. Gratis di kota mana pun.",
"Ask before selling or discarding fine items": "Tanya sebelum menjual atau membuang barang bagus",
"Legendary only": "Hanya legendaris", "Elites only": "Hanya elit", "Criticals only": "Hanya kritis",
"In combat": "Dalam pertarungan", "Creatures felled": "Makhluk dikalahkan",
"Dungeons cleared": "Dungeon dibersihkan", "Times fallen": "Kali tumbang",
"Play time": "Waktu bermain", "A cache": "Sebuah simpanan",
"Something ancient dwells here": "Sesuatu yang kuno tinggal di sini",
"A road into the dark below": "Jalan menuju kegelapan di bawah",
"Safe Hearth": "Perapian Aman", "Find and slay the Inkbound": "Temukan dan bunuh Inkbound",
"Return to any Warden to claim your reward.": "Kembali ke Warden mana pun untuk mengambil hadiahmu.",
"Bounty complete. Return to the Warden.": "Sayembara selesai. Kembali ke Warden.",
"Complete: return to the Warden": "Selesai: kembali ke Warden",
"Well done. Here is your reward.": "Kerja bagus. Ini hadiahmu.",
"Still busy? Come back when it is done.": "Masih sibuk? Kembali setelah selesai.",
"A bell tolls: something rare has dropped": "Lonceng berbunyi: sesuatu yang langka telah jatuh",
"Your heart races: health is low": "Jantungmu berdegup: nyawa rendah",
"Message Duration": "Durasi Pesan", "Damage Numbers": "Angka Kerusakan",
"Damage Number Size": "Ukuran Angka Kerusakan", "Creature Health Bars": "Bilah Nyawa Makhluk",
"Ground Warning Colour": "Warna Peringatan Tanah", "Screen Shake": "Guncangan Layar",
"Controller Vibration": "Getaran Kontroler", "Reduce Motion": "Kurangi Gerakan",
"Follow Device": "Ikuti Perangkat", "Motion and Flashes": "Gerakan dan Kilatan",
"Brief Hit-Stop on Hits": "Jeda Singkat Saat Kena", "Creatures Flash When Hit": "Makhluk Berkilat Saat Kena",
"Steady Pencil Lines": "Garis Pensil Stabil", "Smooth Figure Motion": "Gerakan Figur Halus",
"Sound Captions": "Keterangan Suara", "Off-Screen Attack Arrows": "Panah Serangan di Luar Layar",
"Mono Audio": "Audio Mono", "Mute When Game Hidden": "Bisukan Saat Permainan Tersembunyi",
"Game Speed": "Kecepatan Permainan", "Slows everything, including combat.": "Memperlambat segalanya, termasuk pertarungan.",
"Menus Pause the Game": "Menu Menjeda Permainan", "Pause menu and settings always pause.": "Menu jeda dan pengaturan selalu menjeda.",
"Aim Assist": "Bantuan Bidik", "How strongly you turn toward creatures when casting without a cursor.": "Seberapa kuat kamu berbalik ke arah makhluk saat memakai keahlian tanpa kursor.",
"Interface Size": "Ukuran Antarmuka", "Text Size": "Ukuran Teks",
"Interface Opacity": "Opasitas Antarmuka", "Handwritten Font": "Font Tulisan Tangan",
"Font for panels, hints and messages.": "Font untuk panel, petunjuk, dan pesan.",
"High-Contrast Interface": "Antarmuka Kontras Tinggi", "White panels with black text.": "Panel putih dengan teks hitam.",
"Colour Vision": "Penglihatan Warna", "Red-Blind": "Buta Merah", "Green-Blind": "Buta Hijau",
"Blue-Blind": "Buta Biru", "Fullscreen Toggle": "Saklar Layar Penuh",
"Frame Rate Cap": "Batas Frame Rate", "Show Frame Rate": "Tampilkan Frame Rate",
"Main Attribute": "Atribut Utama", "Favoured Weapon": "Senjata Favorit",
"Starting Skill": "Keahlian Awal", "Starts in": "Mulai di",
"Save and Return to Title": "Simpan dan Kembali ke Judul",
"Save a Copy to File": "Simpan Salinan ke Berkas", "Load from File": "Muat dari Berkas",
"Replace your save?": "Ganti simpananmu?", "Show First Steps Tutorial Again": "Tampilkan Tutorial Langkah Pertama Lagi",
"What to do": "Apa yang harus dilakukan", "There is nothing there.": "Tidak ada apa-apa di sana.",
"You are here": "Kamu di sini", "A waystone is here": "Ada batu jalan di sini",
"Waystones you have attuned": "Batu jalan yang telah kamu selaraskan",
"Manage saves on the title screen.": "Kelola simpanan di layar judul.",
"This browser cannot save your journey": "Browser ini tidak bisa menyimpan perjalananmu",
"Save loaded": "Simpanan dimuat", "Reset All Controls": "Atur Ulang Semua Kontrol",
"Resets all your cooldowns.": "Mengatur ulang semua cooldown-mu.",
"Press a key…": "Tekan tombol…", "Press a key or mouse button.": "Tekan tombol atau tombol mouse.",
"Press a button on the controller.": "Tekan tombol pada kontroler.",
"That action needs a key.": "Aksi itu membutuhkan tombol.",
"Sell this?": "Jual ini?", "Discard this?": "Buang ini?", "Salvage it?": "Bongkar ini?",
"Refund all points?": "Kembalikan semua poin?", "This cannot be undone.": "Ini tidak bisa dibatalkan.",
"Your potions are full.": "Ramuanmu penuh.", "Your potions are refilled.": "Ramuanmu telah diisi ulang.",
"Your potion is already at its strongest.": "Ramuanmu sudah yang terkuat.",
"No potions left. Waystones refill them.": "Ramuan habis. Batu jalan mengisinya kembali.",
"Drink a potion. Waystones refill potions.": "Minum ramuan. Batu jalan mengisi ulang ramuan.",
"Not enough Glint.": "Glint tidak cukup.", "Unknown item.": "Barang tidak dikenal.",
"No such skill.": "Keahlian itu tidak ada.", "No such affix.": "Afiks itu tidak ada.",
"No such recipe.": "Resep itu tidak ada.", "No points to refund.": "Tidak ada poin untuk dikembalikan.",
"Learn that skill first.": "Pelajari keahlian itu dulu.", "Already at max rank.": "Sudah peringkat maksimum.",
"Keep at least one basic skill.": "Pertahankan setidaknya satu keahlian dasar.",
"Unique gear cannot be altered.": "Perlengkapan unik tidak bisa diubah.",
"Wear an item with affixes to enchant it.": "Kenakan barang berafiks untuk menyihirnya.",
"The smith has nothing of that kind for you.": "Pandai besi tidak punya barang seperti itu untukmu.",
"This slot is empty.": "Slot ini kosong.", "This stash tab is full.": "Tab gudang ini penuh.",
"It cannot be placed there.": "Tidak bisa ditempatkan di sana.",
"No building is being placed right now.": "Tidak ada bangunan yang sedang ditempatkan sekarang.",
"Chest closed.": "Peti ditutup.", "Stew pot closed.": "Panci ditutup.",
"Cannot take ingredients back while cooking.": "Tidak bisa mengambil bahan kembali saat memasak.",
"The meatballs are not ready yet.": "Bakso belum matang.",
"Meatballs are ready; take them out first.": "Bakso sudah matang; keluarkan dulu.",
"Ingredients returned to your bag.": "Bahan dikembalikan ke tasmu.",
"The chest is not nearby; walk up to it first.": "Peti tidak dekat; dekati dulu.",
"No gatherable tree, rock or berry bush nearby; walk closer first.": "Tidak ada pohon, batu, atau semak buah yang bisa dikumpulkan di dekat; dekati dulu.",
"has been harvested; it regrows after one game day.": "sudah dipanen; tumbuh kembali setelah satu hari permainan.",
"No campfire nearby; walk up to one before adding wood.": "Tidak ada api unggun di dekat; dekati dulu sebelum menambah kayu.",
"No wood to add; gather trees first.": "Tidak ada kayu untuk ditambah; kumpulkan pohon dulu.",
"Campfire lit": "Api unggun dinyalakan", "burns for": "menyala selama",
"Ground nearby is not fit for a fire (too close to water or another campfire); try elsewhere. No materials deducted.": "Tanah di dekat tidak cocok untuk api (terlalu dekat air atau api unggun lain); coba di tempat lain. Tidak ada bahan yang dikurangi.",
"Gather trees for wood and rocks for stone.": "Kumpulkan pohon untuk kayu dan batu untuk batu.",
"Raw meat cannot be eaten directly; grill it at a campfire first. Nothing deducted.": "Daging mentah tidak bisa dimakan langsung; panggang dulu di api unggun. Tidak ada yang dikurangi.",
"No cooked meat; hunt small beasts for raw meat, then grill it at a campfire.": "Tidak ada daging matang; buru binatang kecil untuk daging mentah, lalu panggang di api unggun.",
"No Life Fruit; Frenzied Treants drop them.": "Tidak ada Buah Kehidupan; Treant Mengamuk menjatuhkannya.",
"No mutant beast meat; Night Wolves drop it.": "Tidak ada daging buas mutant; Serigala Malam menjatuhkannya.",
"Personal light for 120s; keeps nearby enemies back": "Cahaya pribadi 120 detik; menjauhkan musuh dekat",
"Roast by a campfire; eat for +35 hunger, +5 sanity": "Panggang di api unggun; makan untuk +35 lapar, +5 kewarasan",
"Grill by a campfire; eat for +50 hunger and a little health": "Panggang di api unggun; makan untuk +50 lapar dan sedikit nyawa",
"No torch; craft one in the crafting panel with Wood ×2 and Berries ×1.": "Tidak ada obor; buat di panel pembuatan dengan Kayu ×2 dan Buah ×1.",
"Torch extinguished.": "Obor dipadamkan.", "The torch went out.": "Obor padam.",
"The campfire has gone out.": "Api unggun telah padam.", "The campfire went out.": "Api unggun padam.",
"A Night Wolf broke through the wooden wall!": "Serigala Malam menerobos dinding kayu!",
"After dark the wilderness is fiercer, and richer.": "Setelah gelap alam liar lebih ganas, dan lebih kaya.",
"Night falls": "Malam tiba", "Night sounds rise": "Suara malam terdengar",
"Dawn breaks. The wilderness calms.": "Fajar tiba. Alam liar tenang.",
"You crawl into the tent to rest…": "Kamu masuk ke tenda untuk beristirahat…",
"The tent is only for resting at dusk or night; you cannot sleep after dawn.": "Tenda hanya untuk beristirahat saat senja atau malam; kamu tidak bisa tidur setelah fajar.",
"Too hungry to rest; eat first.": "Terlalu lapar untuk beristirahat; makan dulu.",
"Resting…": "Beristirahat…", "Paused": "Dijeda",
"Hunger and health are full; no need to waste": "Lapar dan nyawa penuh; tidak perlu membuang",
"No food to eat; gather berries or hunt small beasts first.": "Tidak ada makanan; kumpulkan buah atau buru binatang kecil dulu.",
"No food; gather berries or hunt first": "Tidak ada makanan; kumpulkan buah atau berburu dulu",
"Spoiled matter is not edible; use it as fertiliser near harvested plants to speed regrowth.": "Bahan busuk tidak bisa dimakan; gunakan sebagai pupuk dekat tanaman yang dipanen untuk mempercepat pertumbuhan kembali.",
"No harvested plants nearby to fertilise; gather a berry bush or tree first. No spoiled matter deducted.": "Tidak ada tanaman yang dipanen di dekat untuk dipupuk; kumpulkan semak buah atau pohon dulu. Bahan busuk tidak dikurangi.",
"No spoiled matter for fertiliser.": "Tidak ada bahan busuk untuk pupuk.",
"No perishable food": "Tidak ada makanan yang mudah busuk",
"spoiled and became Spoiled Matter": "membusuk dan menjadi Bahan Busuk",
"usable as fertiliser to speed plant regrowth": "bisa digunakan sebagai pupuk untuk mempercepat pertumbuhan tanaman",
"eat for +25 hunger": "makan untuk +25 lapar",
"eat to restore sanity and hunger": "makan untuk memulihkan kewarasan dan lapar",
"hunt small wild beasts first": "buru binatang liar kecil dulu",
"gather trees first": "kumpulkan pohon dulu",
"Added charcoal; the campfire will burn for": "Arang ditambahkan; api unggun akan menyala selama",
"Refuel Campfire": "Isi Ulang Api Unggun",
"No campfire nearby; walk up to one before adding charcoal.": "Tidak ada api unggun di dekat; dekati dulu sebelum menambah arang.",
"You must be beside a campfire to add charcoal.": "Kamu harus di samping api unggun untuk menambah arang.",
"No charcoal; burn some in a Charcoal Kiln first.": "Tidak ada arang; bakar dulu di Tungku Arang.",
"Charcoal refuels a campfire for 60 more seconds.": "Arang mengisi ulang api unggun selama 60 detik lagi.",
"Dried meat: +45 hunger and keeps for ages.": "Daging kering: +45 lapar dan awet lama.",
"Eat to restore 50 health": "Makan untuk memulihkan 50 nyawa",
"40% damage reduction while worn; has durability": "Pengurangan kerusakan 40% saat dikenakan; punya daya tahan",
"Refining Workshop unlock: 55% damage reduction, 140 durability, repairable": "Buka Bengkel Pemurnian: pengurangan kerusakan 55%, daya tahan 140, bisa diperbaiki",
"Refining Workshop unlock: long reach, damage ×1.35, knockback ×1.5, 180 durability": "Buka Bengkel Pemurnian: jangkauan panjang, kerusakan ×1,35, dorongan ×1,5, daya tahan 180",
"Boss gear: 70% damage reduction, 220 durability, repairable": "Perlengkapan bos: pengurangan kerusakan 70%, daya tahan 220, bisa diperbaiki",
"Boss gear: long reach, damage ×2, knockback ×2.2, 240 durability": "Perlengkapan bos: jangkauan panjang, kerusakan ×2, dorongan ×2,2, daya tahan 240",
"Fast, short reach, low damage and weak knockback; 90 durability": "Cepat, jangkauan pendek, kerusakan rendah dan dorongan lemah; daya tahan 90",
"Slow, long reach, high damage and strong knockback; 160 durability": "Lambat, jangkauan panjang, kerusakan tinggi dan dorongan kuat; daya tahan 160",
"Basic Melee": "Jarak Dekat Dasar", "Fast Light Weapon": "Senjata Ringan Cepat",
"Long Heavy Weapon": "Senjata Berat Panjang",
"Repair Wooden Armour": "Perbaiki Zirah Kayu", "Repair Stone Armour": "Perbaiki Zirah Batu",
"Repair Beast Ink Armour": "Perbaiki Zirah Tinta Buas", "Repair Weapon": "Perbaiki Senjata",
"Repair Gold Tools": "Perbaiki Alat Emas",
"Wooden Armour repaired: durability 100/100.": "Zirah Kayu diperbaiki: daya tahan 100/100.",
"Gold Tools repaired: durability 80/80; gold vein yield doubled.": "Alat Emas diperbaiki: daya tahan 80/80; hasil urat emas berlipat ganda.",
"Durability is full; no repair needed.": "Daya tahan penuh; tidak perlu diperbaiki.",
"Not crafted yet": "Belum dibuat", "Not equipped": "Belum dikenakan",
"Built (health": "Dibangun (nyawa", "Needs repair (health": "Perlu diperbaiki (nyawa",
"idle). Walk up and press E or tap to interact.": "diam). Dekati dan tekan E atau ketuk untuk berinteraksi.",
"Working,": "Bekerja,", "Beast health": "Nyawa Buas", "Phase One": "Fase Pertama",
"Enrage Phase": "Fase Mengamuk", "Slam incoming: leave the red area": "Hantaman datang: tinggalkan area merah",
"Overheating! Move away from fire, wait for night, or use a Cooling Charm.": "Terlalu panas! Menjauh dari api, tunggu malam, atau gunakan Jimat Pendingin.",
"Body temperature at zero! The cold is draining your health — get to a campfire or light a torch.": "Suhu tubuh nol! Dingin menguras nyawamu — pergi ke api unggun atau nyalakan obor.",
"Sanity collapsing — Ink-Shadow Wraiths crawl from the dark and hunt you!": "Kewarasan runtuh — Hantu Bayangan Tinta merayap dari kegelapan dan memburumu!",
"The ground trembles heavily… the Wilderness Beast comes tonight. Prepare food, armour and a campfire.": "Tanah bergetar hebat… Buas Alam Liar datang malam ini. Siapkan makanan, zirah, dan api unggun.",
"The Wilderness Beast appears in the night! Watch the red warning circle, leave its area, then strike back.": "Buas Alam Liar muncul di malam hari! Perhatikan lingkaran peringatan merah, tinggalkan areanya, lalu serang balik.",
"The Beast raises its huge arm; a red circle appears — leave the area now!": "Buas mengangkat lengan besarnya; lingkaran merah muncul — tinggalkan area sekarang!",
"The Beast enrages! Faster attacks, wider warning circle": "Buas mengamuk! Serangan lebih cepat, lingkaran peringatan lebih lebar",
"The slam hit you! Next time leave the circle or evade before it completes.": "Hantaman mengenaimu! Lain kali tinggalkan lingkaran atau menghindar sebelum selesai.",
"You escaped the slam; the ground cracks where it landed.": "Kamu lolos dari hantaman; tanah retak di tempat jatuhnya.",
"The Beast roars and summons": "Buas mengaum dan memanggil",
"A deep roar in the distance: the Beast will appear on day": "Auman dalam di kejauhan: Buas akan muncul pada hari",
"at night; defeated": "di malam hari; dikalahkan", "at night.": "di malam hari.",
"Wilderness Beast: next on day": "Buas Alam Liar: berikutnya pada hari",
"Armour: wood 40%, stone 55%, Beast Ink 70% damage reduction. Ink-Bone Spear and Beast-Core Lance unlock in crafting at the Refining Workshop.": "Zirah: kayu 40%, batu 55%, Tinta Buas 70% pengurangan kerusakan. Tombak Tulang Tinta dan Tombak Inti Buas terbuka di pembuatan di Bengkel Pemurnian.",
"You push open the ink-stone door into the Ink Cave. Monsters below are stronger; watch for the exit, valuable chests and rare ore.": "Kamu mendorong pintu batu tinta ke Gua Tinta. Monster di bawah lebih kuat; perhatikan pintu keluar, peti berharga, dan bijih langka.",
"You return to the surface through the Ink Cave exit.": "Kamu kembali ke permukaan melalui pintu keluar Gua Tinta.",
"Back on the surface; position, bag, buildings and cave progress saved.": "Kembali di permukaan; posisi, tas, bangunan, dan kemajuan gua disimpan.",
"The cave boss is defeated; the treasure and exit remain usable, and progress saves when you leave.": "Bos gua dikalahkan; harta dan pintu keluar tetap bisa digunakan, dan kemajuan disimpan saat kamu pergi.",
"Today's valuable cave chest is opened; it reseals tomorrow.": "Peti berharga gua hari ini sudah dibuka; akan tersegel lagi besok.",
"Opened the valuable cave chest": "Membuka peti berharga gua",
"Opened a suspicious abandoned chest": "Membuka peti terbengkalai yang mencurigakan",
"The chest is a trap! 2 Night Wolves ambush you — watch the warning circles.": "Peti itu jebakan! 2 Serigala Malam menyergapmu — perhatikan lingkaran peringatan.",
"Mined a rare cave node": "Menambang titik langka gua",
"Gather · Rare Ore": "Kumpulkan · Bijih Langka", "Open · Valuable Chest": "Buka · Peti Berharga",
"Enter · Ink Cave": "Masuk · Gua Tinta", "Leave · Ink Cave": "Keluar · Gua Tinta",
"Creatures are right behind you; make some distance before entering the cave.": "Makhluk tepat di belakangmu; buat jarak sebelum masuk gua.",
"The Beast is chasing you; defeat or escape it before entering the cave.": "Buas mengejarmu; kalahkan atau lolos darinya sebelum masuk gua.",
"A friendly wandering merchant is nearby; walk up to trade supplies.": "Pedagang keliling yang ramah ada di dekat; dekati untuk berdagang persediaan.",
"waves at you warmly": "melambai padamu dengan hangat",
"Trade 3 berries for random basic supplies": "Tukar 3 buah dengan persediaan dasar acak",
"Trade 1 mutant beast meat for random basic supplies": "Tukar 1 daging buas mutant dengan persediaan dasar acak",
"The merchant trades with a smile: you receive": "Pedagang berdagang sambil tersenyum: kamu menerima",
"Not enough berries: need 3": "Buah tidak cukup: butuh 3",
"Not enough mutant beast meat: need 1": "Daging buas mutant tidak cukup: butuh 1",
"Season changed": "Musim berubah", "is coming": "akan datang",
"Teleport light flashes; you return to the starting circle.": "Cahaya teleport berkilat; kamu kembali ke lingkaran awal.",
"Teleport light flashes; you arrive at the Ancient Teleport Stone.": "Cahaya teleport berkilat; kamu tiba di Batu Teleport Kuno.",
"Ancient Teleport Stone activated! Linked to the starting circle; interact again to teleport back.": "Batu Teleport Kuno diaktifkan! Terhubung ke lingkaran awal; berinteraksi lagi untuk teleport kembali.",
"The starting circle is not active yet; activate the Ancient Teleport Stone far away with 3 Gold Ore first.": "Lingkaran awal belum aktif; aktifkan Batu Teleport Kuno yang jauh dengan 3 Bijih Emas dulu.",
"Not enough Gold Ore: activating the stone needs 3": "Bijih Emas tidak cukup: mengaktifkan batu butuh 3",
"Bronze Automaton falls, dropping a Precision Mechanism": "Automaton Perunggu tumbang, menjatuhkan Mekanisme Presisi",
"The gold vein shakes — a Bronze Automaton awakens! Its defence is high; defeat it for a Precision Mechanism.": "Urat emas bergetar — Automaton Perunggu terbangun! Pertahanannya tinggi; kalahkan untuk Mekanisme Presisi.",
"The vine retreats into the swamp; picked Rare Reeds ×2": "Tanaman rambat mundur ke rawa; mengambil Alang-alang Langka ×2",
"The wraith dissolves, dropping a Dense Ink Crystal": "Hantu larut, menjatuhkan Kristal Tinta Pekat",
"An ink illusion dissolves as you approach. Sanity -3.": "Ilusi tinta larut saat kamu mendekat. Kewarasan -3.",
"Swamp Lizardfolk falls; picked Fresh Fish ×1 and Rare Reeds ×1.": "Manusia Kadal Rawa tumbang; mengambil Ikan Segar ×1 dan Alang-alang Langka ×1.",
"Picked Fresh Fish ×1": "Mengambil Ikan Segar ×1",
"Gathered Glowing Mushrooms ×2": "Mengumpulkan Jamur Bercahaya ×2",
"Gathered Rare Reeds ×2": "Mengumpulkan Alang-alang Langka ×2",
"Gathered Gold Ore ×": "Mengumpulkan Bijih Emas ×",
"The rare ore node has not regrown yet; wait a while.": "Titik bijih langka belum tumbuh kembali; tunggu sebentar.",
"Sanity low": "Kewarasan rendah",
"ink shadows stir at the edge of sight; rest by a campfire or eat roasted berries / meatballs": "bayangan tinta bergerak di tepi pandangan; beristirahat di api unggun atau makan buah panggang / bakso",
"Signpost changed to": "Papan penunjuk diubah menjadi",
"Needs Wood ×2, Stone ×1": "Butuh Kayu ×2, Batu ×1",
"health restored to": "nyawa dipulihkan ke", "Done: durability": "Selesai: daya tahan",
"Spike trap ready: 3/3 charges; enemies stepping on it are hurt and slowed; 4s cooldown after triggering.": "Perangkap runcing siap: muatan 3/3; musuh yang menginjaknya terluka dan melambat; cooldown 4 detik setelah terpicu.",
"Spike trap charges low": "Muatan perangkap runcing rendah",
"refilling needs Wood ×1": "mengisi ulang butuh Kayu ×1",
"Refilled spike trap: Wood -1, charges": "Perangkap runcing diisi ulang: Kayu -1, muatan",
"hurt and slowed; trap charges left": "terluka dan melambat; sisa muatan perangkap",
"4s cooldown.": "cooldown 4 detik.", "Bamboo Spike Trap triggered!": "Perangkap Bambu Runcing terpicu!",
"Lighthouse working: wide light; nearby at night steadies sanity, in winter warms you": "Mercusuar bekerja: cahaya luas; di dekatnya pada malam hari menstabilkan kewarasan, di musim dingin menghangatkanmu",
"Cool cellar working: nearby food spoils at 30% speed": "Gudang sejuk bekerja: makanan di dekatnya membusuk dengan kecepatan 30%",
"The pencil-drawn world of Brushwild": "Dunia Brushwild yang digambar pensil",
"Drawing the wilderness…": "Menggambar alam liar…",
"Brushwild could not start": "Brushwild tidak bisa dimulai",
"needs JavaScript and WebGL 2 to draw the world.": "membutuhkan JavaScript dan WebGL 2 untuk menggambar dunia.",
"Start Cooking": "Mulai Memasak", "Take Dish": "Ambil Hidangan",
"Put in Stash": "Masukkan ke Gudang", "Sell Junk": "Jual Barang Rongsokan",
"Sell Materials": "Jual Bahan", "Refund All": "Kembalikan Semua",
"Add Point": "Tambah Poin", "Key Passive (choose one)": "Pasif Kunci (pilih satu)",
"Upgrade (choose one)": "Peningkatan (pilih satu)", "Put on Skill Bar": "Letakkan di Bilah Keahlian",
"Skill Slot": "Slot Keahlian", "No skill points available. Gain a level.": "Tidak ada poin keahlian. Naik level dulu.",
"Each rank: +10% damage.": "Setiap peringkat: kerusakan +10%.",
"Armour. The Warden hits harder with it.": "Zirah. Warden memukul lebih keras dengannya.",
"Evasion and criticals. The Strider hits harder with it": "Penghindaran dan kritis. Strider memukul lebih keras dengannya",
"Health and its recovery, for everyone.": "Nyawa dan pemulihannya, untuk semua orang.",
"Elemental resistance. The Emberwright hits harder with it": "Ketahanan elemen. Emberwright memukul lebih keras dengannya",
"Take less damage, gain more Resolve.": "Menerima kerusakan lebih sedikit, mendapat Tekad lebih banyak.",
"Deal more damage, take less.": "Memberi kerusakan lebih banyak, menerima lebih sedikit.",
"Move and attack faster.": "Bergerak dan menyerang lebih cepat.",
"Move and strike faster.": "Bergerak dan memukul lebih cepat.",
"Move slower.": "Bergerak lebih lambat.", "Criticals greatly increased.": "Kritis meningkat pesat.",
"Shield absorbs damage before health.": "Perisai menyerap kerusakan sebelum nyawa.",
"Taken from rare gear. Used for enchanting.": "Diambil dari perlengkapan langka. Digunakan untuk menyihir.",
"A wrapped one ·": "Satu yang terbungkus ·",
"Do not sneeze near it.": "Jangan bersin di dekatnya.", "Still wriggling a bit.": "Masih sedikit menggeliat.",
"Hums when tapped.": "Berdengung saat diketuk.", "Hard as nails.": "Keras seperti paku.",
"Mind your fingers.": "Jaga jarimu.", "Cold to the touch.": "Dingin saat disentuh.",
"Winter body-temperature loss halved": "Kehilangan suhu tubuh musim dingin berkurang setengah",
"Summer overheating halved": "Panas berlebih musim panas berkurang setengah",
"winter temperature loss halved": "kehilangan suhu musim dingin berkurang setengah",
"summer overheating halved": "panas berlebih musim panas berkurang setengah",
"doubles gold vein yield": "menggandakan hasil urat emas",
"Doubles gold vein yield": "Menggandakan hasil urat emas",
"rare swamp material; for warm clothing": "bahan rawa langka; untuk pakaian hangat",
"material for Gold Tools and the Refining Workshop": "bahan untuk Alat Emas dan Bengkel Pemurnian",
"dropped by Bronze Automatons; alchemy material": "dijatuhkan Automaton Perunggu; bahan alkimia",
"dropped by Ink-Shadow Wraiths; alchemy material": "dijatuhkan Hantu Bayangan Tinta; bahan alkimia",
"Eat to restore sanity and hunger": "Makan untuk memulihkan kewarasan dan lapar",
"greatly restores health": "memulihkan nyawa dengan banyak",
"Balanced (default): 30 FPS, 75% render resolution;": "Seimbang (bawaan): 30 FPS, resolusi render 75%;",
"frame rate drops further on panels, title and when idle. Extreme: 60% resolution, fewer particles and shadows.": "frame rate turun lebih jauh di panel, judul, dan saat diam. Ekstrem: resolusi 60%, partikel dan bayangan lebih sedikit.",
"Quality First: 60 FPS, full resolution. Interface text stays sharp.": "Utamakan Kualitas: 60 FPS, resolusi penuh. Teks antarmuka tetap tajam.",
"Switched to": "Beralih ke", "render resolution": "resolusi render",
"Interface stays sharp; choice saved.": "Antarmuka tetap tajam; pilihan disimpan.",
"measured about": "terukur sekitar", "canvas": "kanvas",
"Map seeds and progress differ; coordinates are for reference only.": "Benih peta dan kemajuan berbeda; koordinat hanya untuk referensi.",
"Offline mode: online messages cannot be loaded": "Mode offline: pesan daring tidak bisa dimuat",
"Status tag": "Label status", "Wilderness Traveller": "Pengembara Alam Liar",
"Up to 12 characters; blank uses “Wilderness Traveller”": "Hingga 12 karakter; kosong memakai “Pengembara Alam Liar”",
"Write what you saw (up to 80 characters)…": "Tulis yang kamu lihat (hingga 80 karakter)…",
"Include current coordinates": "Sertakan koordinat saat ini",
"Insert coordinates": "Masukkan koordinat", "Post message": "Kirim pesan",
"Current coordinates": "Koordinat saat ini",
"Message service failed to respond": "Layanan pesan gagal merespons",
"characters": "karakter", "First steps": "Langkah pertama",
"First Steps": "Langkah Pertama", "Keeper": "Penjaga",
"Base Edition": "Edisi Dasar", "Survival\nBag": "Tas\nSurvival",
"Survival\nCraft": "Buat\nSurvival", "Stash Keeper": "Penjaga Gudang"
};
var EN_ID_WORD = {
"Bag": "Tas", "Craft": "Buat", "Crafting": "Pembuatan", "Survival": "Survival",
"Message": "Pesan", "Board": "Papan", "Refresh": "Segarkan", "Close": "Tutup",
"Sort": "Urutkan", "Shop": "Toko", "Stash": "Gudang", "Character": "Karakter",
"Skills": "Keahlian", "Skill": "Keahlian", "Journal": "Jurnal", "Menu": "Menu",
"Settings": "Pengaturan", "Language": "Bahasa", "Place": "Tempatkan",
"Confirm": "Konfirmasi", "Cancel": "Batal", "Rotate": "Putar",
"distance": "jarak", "Distance": "Jarak", "tree": "pohon", "pine": "pinus",
"palm": "palem", "rock": "batu", "house": "rumah", "stall": "warung",
"well": "sumur", "waystone": "batu jalan", "chest": "peti", "tent": "tenda",
"crystal": "kristal", "lighthouse": "mercusuar", "windmill": "kincir angin",
"haystack": "tumpukan jerami", "mushroom": "jamur", "obstacle": "rintangan",
"Wood": "Kayu", "Stone": "Batu", "Berries": "Buah", "berries": "buah",
"Meat": "Daging", "Fish": "Ikan", "Ore": "Bijih", "Reeds": "Alang-alang",
"Charcoal": "Arang", "Jam": "Selai", "Health": "Nyawa", "health": "nyawa",
"Resolve": "Tekad", "Hunger": "Lapar", "hunger": "lapar", "Sanity": "Kewarasan",
"sanity": "kewarasan", "Durability": "Daya Tahan", "durability": "daya tahan",
"Level": "Level", "level": "level", "Damage": "Kerusakan", "damage": "kerusakan",
"Armour": "Zirah", "armour": "zirah", "Status": "Status", "Idle": "Diam",
"Working": "Bekerja", "Burning": "Menyala", "Cooking": "Memasak", "Ready": "Siap",
"Repair": "Perbaiki", "Collect": "Ambil", "Enter": "Masuk", "Leave": "Keluar",
"Open": "Buka", "Gather": "Kumpulkan", "Eat": "Makan", "Attack": "Serang",
"Evade": "Menghindar", "Talk": "Bicara", "Interact": "Berinteraksi",
"Skip": "Lewati", "Start": "Mulai", "Spring": "Musim Semi", "Summer": "Musim Panas",
"Autumn": "Musim Gugur", "Winter": "Musim Dingin", "Dawn": "Fajar",
"Morning": "Pagi", "Noon": "Siang", "Afternoon": "Sore", "Dusk": "Senja",
"Night": "Malam", "Enemy": "Musuh", "Base": "Basis", "Day": "Hari", "days": "hari",
"have": "punya", "Have": "Punya", "need": "butuh", "Need": "Butuh",
"still": "masih", "No": "Tidak ada", "not": "tidak", "Not": "Tidak",
"Equipped": "Dikenakan", "Unequipped": "Dilepas", "spare": "cadangan",
"cap": "batas", "next": "berikutnya", "boss": "bos", "Boss": "Bos",
"Danger": "Bahaya", "Home": "Rumah", "Take": "Ambil", "Store": "Simpan",
"Sell": "Jual", "Salvage": "Bongkar", "Discard": "Buang", "Equip": "Kenakan",
"Unequip": "Lepas", "Refill": "Isi Ulang", "Brew": "Racik", "Refund": "Kembalikan",
"All": "Semua", "Add": "Tambah", "Point": "Poin", "points": "poin",
"Rank": "Peringkat", "rank": "peringkat", "Learned": "Dipelajari",
"Grants": "Memberi", "Costs": "Biaya", "Basic": "Dasar", "Core": "Inti",
"Ultimate": "Ultimate", "Passive": "Pasif", "Strength": "Kekuatan",
"Dexterity": "Ketangkasan", "Vitality": "Vitalitas", "Mind": "Pikiran",
"Agility": "Kelincahan", "Toughness": "Ketangguhan", "Focus": "Fokus",
"Breath": "Napas", "Compute": "Komputasi", "Resistance": "Ketahanan",
"resistance": "ketahanan", "Critical": "Kritis", "Chance": "Peluang",
"Speed": "Kecepatan", "speed": "kecepatan", "Movement": "Gerakan",
"Cooldown": "Cooldown", "Warden": "Warden", "Emberwright": "Emberwright",
"Strider": "Strider", "Cyborg": "Cyborg", "Elementalist": "Elementalis",
"Common": "Biasa", "Magic": "Sihir", "Rare": "Langka", "Fine": "Bagus",
"Legendary": "Legendaris", "Unique": "Unik", "Elite": "Elit",
"Smith": "Pandai Besi", "Alchemist": "Alkemis", "Tinker": "Tukang Reparasi",
"Traveller": "Pengembara", "Elder": "Tetua", "Dungeon": "Dungeon",
"Cellar": "Gudang Bawah Tanah", "Cave": "Gua", "Ruins": "Reruntuhan",
"Treasure": "Harta", "Cache": "Simpanan", "Hearth": "Perapian",
"Inkbound": "Inkbound", "Inkstone": "Batu Tinta", "Sword": "Pedang",
"Axe": "Kapak", "Mace": "Gada", "Greatsword": "Pedang Besar",
"Greataxe": "Kapak Besar", "Staff": "Tongkat", "Wand": "Tongkat Sihir",
"Bow": "Busur", "Dagger": "Belati", "Shield": "Perisai", "Quiver": "Tabung Panah",
"Offhand": "Tangan Lain", "Helm": "Helm", "Hood": "Tudung", "Crown": "Mahkota",
"Coat": "Mantel", "Tunic": "Tunika", "Robe": "Jubah", "Gloves": "Sarung Tangan",
"Leggings": "Celana", "Trousers": "Celana", "Boots": "Sepatu Bot",
"Ring": "Cincin", "Amulet": "Jimat", "Locket": "Liontin", "Cloak": "Jubah",
"Keepsake": "Kenang-kenangan", "Item": "Barang", "power": "kekuatan",
"Two-handed": "Dua tangan", "worn": "dikenakan", "gear": "perlengkapan",
"Visual": "Visual", "Audio": "Audio", "Pacing": "Tempo", "Story": "Cerita",
"Difficulty": "Kesulitan", "Name": "Nama", "Class": "Kelas",
"Auto": "Otomatis", "High": "Tinggi", "Light": "Ringan", "None": "Tidak ada",
"Font": "Font", "Messages": "Pesan", "Camera": "Kamera", "Stick": "Tongkat",
"Controller": "Kontroler", "Touch": "Sentuh", "Zoom": "Perbesar",
"Forward": "Maju", "Back": "Mundur", "Left": "Kiri", "Right": "Kanan",
"Turn": "Putar", "Walk": "Berjalan", "Invert": "Balik", "Pitch": "Kemiringan",
"Journey": "Perjalanan", "Combat": "Pertarungan", "Normal": "Normal",
"Continue": "Lanjutkan", "Learn": "Pelajari", "Upgrade": "Peningkatan",
"Warning": "Peringatan", "warning": "peringatan", "circle": "lingkaran",
"area": "area", "ground": "tanah", "Ground": "Tanah", "water": "air",
"shore": "pantai", "land": "daratan", "road": "jalan", "plaza": "alun-alun",
"centre": "tengah", "edge": "tepi", "character": "karakter", "wait": "tunggu",
"choose": "pilih", "another": "lain", "spot": "tempat", "flatter": "lebih datar",
"steep": "curam", "unwalkable": "tidak bisa dilalui", "blocks": "menghalangi",
"Blocks": "Menghalangi", "beyond": "di luar", "move": "pindah", "Move": "Pindah",
"aside": "ke samping", "nearby": "di dekat", "near": "dekat", "far": "jauh",
"close": "dekat", "closer": "lebih dekat", "farther": "lebih jauh",
"walk": "berjalan", "drag": "seret", "Drag": "Seret", "tap": "ketuk",
"Tap": "Ketuk", "click": "klik", "Click": "Klik", "press": "tekan",
"Press": "Tekan", "key": "tombol", "button": "tombol", "mouse": "mouse",
"screen": "layar", "panel": "panel", "panels": "panel", "title": "judul",
"idle": "diam", "particles": "partikel", "shadows": "bayangan",
"resolution": "resolusi", "render": "render", "frame": "frame",
"rate": "kecepatan", "drops": "turun", "further": "lebih jauh",
"fewer": "lebih sedikit", "full": "penuh", "sharp": "tajam",
"text": "teks", "Interface": "Antarmuka", "choice": "pilihan",
"saved": "disimpan", "measured": "terukur", "about": "sekitar",
"canvas": "kanvas", "Now": "Sekarang", "Switched": "Beralih",
"Nickname": "Nama Panggilan", "characters": "karakter", "blank": "kosong",
"uses": "memakai", "Write": "Tulis", "what": "apa", "you": "kamu",
"You": "Kamu", "saw": "lihat", "Include": "Sertakan", "current": "saat ini",
"coordinates": "koordinat", "Insert": "Masukkan", "Post": "Kirim",
"Current": "Saat ini", "service": "layanan", "failed": "gagal",
"respond": "merespons", "Offline": "Offline", "mode": "mode",
"online": "daring", "messages": "pesan", "cannot": "tidak bisa",
"loaded": "dimuat", "seeds": "benih", "progress": "kemajuan",
"differ": "berbeda", "reference": "referensi", "only": "hanya",
"tag": "label", "Wilderness": "Alam Liar", "wild": "liar",
"beast": "buas", "Beast": "Buas", "small": "kecil", "creatures": "makhluk",
"Creatures": "Makhluk", "creature": "makhluk", "enemies": "musuh",
"enemy": "musuh", "attack": "serangan", "attacks": "serangan",
"faster": "lebih cepat", "wider": "lebih lebar", "red": "merah",
"leave": "tinggalkan", "Leave": "Tinggalkan", "evade": "menghindar",
"before": "sebelum", "completes": "selesai", "next": "berikutnya",
"time": "waktu", "hit": "kena", "slam": "hantaman", "Slam": "Hantaman",
"escaped": "lolos", "cracks": "retak", "where": "di mana", "landed": "jatuh",
"roars": "mengaum", "summons": "memanggil", "deep": "dalam",
"roar": "auman", "appear": "muncul", "defeated": "dikalahkan",
"defeat": "kalahkan", "escape": "lolos", "chasing": "mengejar",
"entering": "masuk", "cave": "gua", "monsters": "monster", "below": "di bawah",
"stronger": "lebih kuat", "watch": "perhatikan", "exit": "pintu keluar",
"valuable": "berharga", "rare": "langka", "ore": "bijih",
"return": "kembali", "surface": "permukaan", "through": "melalui",
"position": "posisi", "buildings": "bangunan", "building": "bangunan",
"treasure": "harta", "remain": "tetap", "usable": "bisa digunakan",
"saves": "disimpan", "when": "saat", "today": "hari ini",
"opened": "dibuka", "reseals": "tersegel lagi", "tomorrow": "besok",
"trap": "jebakan", "ambush": "menyergap", "circles": "lingkaran",
"friendly": "ramah", "wandering": "keliling", "merchant": "pedagang",
"trade": "berdagang", "supplies": "persediaan", "random": "acak",
"basic": "dasar", "smile": "tersenyum", "receive": "menerima",
"enough": "cukup", "season": "musim", "changed": "berubah",
"coming": "datang", "light": "cahaya", "flashes": "berkilat",
"arrive": "tiba", "activated": "diaktifkan", "linked": "terhubung",
"interact": "berinteraksi", "again": "lagi", "teleport": "teleport",
"active": "aktif", "yet": "belum", "activate": "aktifkan",
"falls": "tumbang", "dropping": "menjatuhkan", "shakes": "bergetar",
"awakens": "terbangun", "defence": "pertahanan", "high": "tinggi",
"retreats": "mundur", "swamp": "rawa", "picked": "mengambil",
"dissolves": "larut", "illusion": "ilusi", "approach": "mendekat",
"gathered": "mengumpulkan", "regrown": "tumbuh kembali", "wait": "tunggu",
"while": "sebentar", "shadows": "bayangan", "stir": "bergerak",
"sight": "pandangan", "rest": "beristirahat", "campfire": "api unggun",
"roasted": "panggang", "meatballs": "bakso", "ate": "makan",
"Ate": "Makan", "full": "penuh", "waste": "membuang", "food": "makanan",
"Food": "Makanan", "gather": "kumpulkan", "hunt": "berburu",
"edible": "bisa dimakan", "fertiliser": "pupuk", "harvested": "dipanen",
"plants": "tanaman", "speed": "mempercepat", "regrowth": "pertumbuhan kembali",
"perishable": "mudah busuk", "became": "menjadi", "usable": "bisa digunakan",
"restore": "memulihkan", "sanity": "kewarasan", "burn": "menyala",
"added": "ditambahkan", "charcoal": "arang", "beside": "di samping",
"first": "dulu", "refuels": "mengisi ulang", "more": "lagi",
"seconds": "detik", "keeps": "awet", "ages": "lama",
"reduction": "pengurangan", "worn": "dikenakan", "unlock": "buka",
"reach": "jangkauan", "long": "panjang", "short": "pendek",
"low": "rendah", "weak": "lemah", "knockback": "dorongan",
"slow": "lambat", "strong": "kuat", "repairable": "bisa diperbaiki",
"crafted": "dibuat", "equipped": "dikenakan", "built": "dibangun",
"charges": "muatan", "charge": "muatan", "triggered": "terpicu",
"ready": "siap", "stepping": "menginjak", "hurt": "terluka",
"slowed": "melambat", "triggering": "terpicu", "refilling": "mengisi ulang",
"refilled": "diisi ulang", "left": "sisa", "changed": "diubah",
"needs": "butuh", "restored": "dipulihkan", "done": "selesai",
"Done": "Selesai", "working": "bekerja", "nearby": "di dekat",
"steadies": "menstabilkan", "warms": "menghangatkan",
"spoils": "membusuk", "pencil-drawn": "digambar pensil",
"world": "dunia", "drawing": "menggambar", "could": "bisa",
"start": "mulai", "needs": "membutuhkan", "draw": "menggambar",
"cooking": "memasak", "dish": "hidangan", "put": "masukkan",
"junk": "rongsokan", "materials": "bahan", "material": "bahan",
"choose": "pilih", "one": "satu", "put": "letakkan", "bar": "bilah",
"available": "tersedia", "gain": "naik", "each": "setiap",
"hits": "memukul", "harder": "lebih keras", "evasion": "penghindaran",
"criticals": "kritis", "recovery": "pemulihan", "everyone": "semua orang",
"elemental": "elemen", "take": "menerima", "less": "lebih sedikit",
"more": "lebih banyak", "deal": "memberi", "attack": "menyerang",
"strike": "memukul", "slower": "lebih lambat", "greatly": "pesat",
"increased": "meningkat", "absorbs": "menyerap", "taken": "diambil",
"enchanting": "menyihir", "wrapped": "terbungkus", "sneeze": "bersin",
"wriggling": "menggeliat", "hums": "berdengung", "tapped": "diketuk",
"hard": "keras", "nails": "paku", "mind": "jaga", "fingers": "jari",
"cold": "dingin", "touch": "sentuh", "temperature": "suhu",
"loss": "kehilangan", "halved": "berkurang setengah",
"overheating": "panas berlebih", "doubles": "menggandakan",
"yield": "hasil", "vein": "urat", "gold": "emas", "Gold": "Emas", "Freshness": "Kesegaran",
"weapon": "senjata", "Weapon": "Senjata", "Durability": "Daya Tahan",
"Buildings": "Bangunan", "Defensive": "Pertahanan", "defence": "pertahanan",
"processing": "pengolahan", "recipes": "resep", "units": "satuan",
"unlock": "buka", "after": "setelah", "until": "sampai", "within": "dalam",
"rest": "beristirahat", "dawn": "fajar", "restore": "pulihkan",
"Build": "Bangun", "Roast": "Panggang", "Use": "Gunakan",
"Equip": "Kenakan", "attack": "serangan", "Fertiliser": "Pupuk",
"Hide": "Kulit", "Autumn": "Musim Gugur", "wolves": "serigala",
"left": "tersisa", "nearby": "di dekat", "spoilage": "pembusukan",
"drops": "turun", "yet": "belum", "not": "tidak", "in": "dalam", "next": "berikutnya",
"appears": "muncul", "defeated": "dikalahkan", "explored": "dijelajahi",
"cleared": "dibersihkan", "times": "kali", "entrance": "pintu masuk", "Discovered": "Ditemukan",
"Places discovered so far": "Tempat yang telah ditemukan", "places": "tempat"
};

/* 反向詞典：繁體→核心原文英文（EXACT／WORD／LABEL 的值→鍵） */
var REV_EN = {};
[LABEL, WORD, EXACT].forEach(function (dict) {
  Object.keys(dict).forEach(function (k) {
    var v = dict[k];
    if (v && /[\u4e00-\u9fff]/.test(v) && !REV_EN[v]) REV_EN[v] = k;
  });
});
var TW_EN_ALL = {};
Object.keys(REV_EN).forEach(function (k) { TW_EN_ALL[k] = REV_EN[k]; });
Object.keys(TW_EN).forEach(function (k) { TW_EN_ALL[k] = TW_EN[k]; });
var TW_EN_KEYS = Object.keys(TW_EN_ALL)
  .filter(function (k) { return k.length >= 2; })
  .sort(function (a, b) { return b.length - a.length; });
var EN_ID_KEYS = Object.keys(EN_ID_PHRASE)
  .sort(function (a, b) { return b.length - a.length; });
var EN_ID_WORD_KEYS = Object.keys(EN_ID_WORD)
  .sort(function (a, b) { return b.length - a.length; });

function replaceAll(s, dict, keys) {
  var out = s;
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (out.indexOf(k) >= 0) out = out.split(k).join(dict[k]);
  }
  return out;
}
function toEnglish(s) {
  var out = s;
  /* 先把殘留英文片段譯成繁體，再整體轉英文，令混合句一致 */
  if (/[A-Za-z]{3,}/.test(out)) out = tr(out);
  out = out.replace(/第\s*(\d+)\s*天/g, "Day $1")
    .replace(/剩\s*(\d+)\s*天/g, "$1 days left")
    .replace(/倒數\s*(\d+)\s*天/g, "in $1 days")
    .replace(/([春夏秋冬])剩\s*(\d+)/g, function (m, s2, n) {
      return ({ "春": "Spring", "夏": "Summer", "秋": "Autumn", "冬": "Winter" })[s2] +
        ", " + n + " days left";
    });
  out = replaceAll(out, TW_EN_ALL, TW_EN_KEYS);
  /* 單字繁體詞（名稱尾字等） */
  out = out.replace(/[\u4e00-\u9fff]+/g, function (run) {
    return TW_EN_ALL[run] || run;
  });
  out = out.replace(/（/g, " (").replace(/）/g, ")")
    .replace(/，。/g, ". ").replace(/。/g, ". ")
    .replace(/，/g, ", ").replace(/：/g, ": ").replace(/；/g, "; ")
    .replace(/、/g, ", ").replace(/「/g, "“").replace(/」/g, "”")
    .replace(/・/g, " · ").replace(/／/g, "/").replace(/～/g, "–")
    .replace(/！/g, "! ").replace(/？/g, "? ")
    .replace(/\s+([.,;:!?])/g, "$1").replace(/ {2,}/g, " ");
  return out;
}
function toIndonesian(s) {
  var out = toEnglish(s);
  out = replaceAll(out, EN_ID_PHRASE, EN_ID_KEYS);
  out = out.replace(/[A-Za-z][A-Za-z'-]*/g, function (w) {
    return EN_ID_WORD[w] || w;
  });
  return out;
}

var LANG_KEY = "brushwild.lang.v1";
var LANGS = [
  ["zh-TW", "繁體中文"], ["zh-CN", "简体中文"],
  ["en", "English"], ["id", "Bahasa Indonesia"]
];
var lang = "zh-TW";
try {
  var savedLang = window.localStorage && window.localStorage.getItem(LANG_KEY);
  if (savedLang && LANGS.some(function (l) { return l[0] === savedLang; }))
    lang = savedLang;
} catch (e) { /* 私密模式用預設繁體 */ }

function translate(orig) {
  if (!orig || !/[A-Za-z\u4e00-\u9fff]/.test(orig)) return orig;
  if (lang === "zh-TW") return tr(orig);
  if (lang === "zh-CN") return toSimplified(tr(orig));
  if (lang === "en") return toEnglish(orig);
  return toIndonesian(orig);
}

/* 原文保存：切換語言從原文重譯；遊戲更新文字時以新值為原文 */
var origText = new WeakMap(), lastOut = new WeakMap();
var origAttr = new WeakMap(), lastAttrOut = new WeakMap();
function skipNode(node) {
  var el = node.nodeType === 1 ? node : node.parentNode;
  while (el && el.nodeType === 1) {
    if (el.classList && el.classList.contains("sv-board-item") || el.hasAttribute("data-i18n-skip"))
      return true;
    if (/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/.test(el.nodeName)) return true;
    el = el.parentNode;
  }
  return false;
}
function walk(node) {
  if (!node || skipNode(node)) return;
  if (node.nodeType === 3) {
    var cur = node.nodeValue;
    if (lastOut.get(node) !== cur) origText.set(node, cur);
    var orig = origText.get(node);
    if (orig === undefined) { orig = cur; origText.set(node, orig); }
    var out = translate(orig);
    lastOut.set(node, out);
    if (out !== cur) node.nodeValue = out;
    return;
  }
  if (node.nodeType !== 1) return;
  ["aria-label", "title", "placeholder"].forEach(function (a) {
    var v = node.getAttribute && node.getAttribute(a);
    if (!v) return;
    var om = origAttr.get(node) || {}, lm = lastAttrOut.get(node) || {};
    if (lm[a] !== v) om[a] = v;
    var o = om[a] === undefined ? v : om[a];
    om[a] = o;
    var nv = translate(o);
    lm[a] = nv;
    origAttr.set(node, om); lastAttrOut.set(node, lm);
    if (nv !== v) node.setAttribute(a, nv);
  });
  for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
}
var origTitle = null;
function runAll() {
  if (!document.body) return;
  walk(document.body);
  if (document.title) {
    if (origTitle === null) origTitle = document.title;
    document.title = translate(origTitle);
  }
  document.documentElement.lang =
    lang === "zh-CN" ? "zh-Hans" : lang === "zh-TW" ? "zh-Hant" : lang;
  updateLangUI();
}
function setLang(next) {
  if (!LANGS.some(function (l) { return l[0] === next; })) return;
  lang = next;
  try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  runAll();
}

/* 語言切換介面：主畫面（片頭）、設定、選單 */
function langRow(id) {
  var row = document.createElement("div");
  row.className = "sv-lang-row";
  row.id = id;
  row.setAttribute("data-i18n-skip", "1");
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", "Language");
  LANGS.forEach(function (l) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = l[1];
    btn.setAttribute("data-lang", l[0]);
    btn.addEventListener("click", function () { setLang(l[0]); });
    row.appendChild(btn);
  });
  return row;
}
/* 創作署名與製作名單：片頭標題下方顯示改作署名；設定頁語言列之下
   完整顯示署名、聯絡電郵、遊戲介紹連結與原作授權。標籤四語同步，
   Siri Golden、電郵與網址保持原文；data-i18n-skip 避免翻譯層改寫。 */
var CREDIT = {
  "zh-TW": {
    head: "製作名單", by: "生存改作與企劃：Siri Golden",
    contact: "聯絡：", intro: "遊戲介紹：",
    orig: "原作《Brushwild》：kevintngo（MIT 授權）",
    license: "查看完整 MIT 授權文字"
  },
  "zh-CN": {
    head: "制作名单", by: "生存改作与企划：Siri Golden",
    contact: "联系：", intro: "游戏介绍：",
    orig: "原作《Brushwild》：kevintngo（MIT 授权）",
    license: "查看完整 MIT 授权文字"
  },
  "en": {
    head: "Credits", by: "Survival adaptation & planning: Siri Golden",
    contact: "Contact: ", intro: "Game introduction: ",
    orig: "Original Brushwild by kevintngo (MIT License)",
    license: "View the full MIT License text"
  },
  "id": {
    head: "Kredit", by: "Adaptasi survival & perencanaan: Siri Golden",
    contact: "Kontak: ", intro: "Pengenalan permainan: ",
    orig: "Brushwild asli oleh kevintngo (Lisensi MIT)",
    license: "Lihat teks lengkap Lisensi MIT"
  }
};
var CREDIT_EMAIL = "sirihkgolden@gmail.com";
var CREDIT_INTRO_URL = "https://sirihkgolden.blogspot.com/p/blog-page.html?m=1";
function creditSpan(key) {
  var s = document.createElement("span");
  s.setAttribute("data-credit", key);
  s.textContent = (CREDIT[lang] || CREDIT["zh-TW"])[key];
  return s;
}
function refreshCredits() {
  var dict = CREDIT[lang] || CREDIT["zh-TW"];
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-credit]"),
    function (el) {
      var key = el.getAttribute("data-credit");
      if (dict[key] !== undefined && el.textContent !== dict[key])
        el.textContent = dict[key];
    });
}
function injectCredits() {
  var titleCard = document.querySelector("#title .title-card");
  var titleCredit = document.getElementById("sv-credit-title");
  var tag = titleCard ? titleCard.querySelector(".tag") : null;
  if (titleCard && tag) {
    if (!titleCredit) {
      titleCredit = document.createElement("div");
      titleCredit.id = "sv-credit-title";
      titleCredit.className = "sv-credit-title";
      titleCredit.setAttribute("data-i18n-skip", "1");
      titleCredit.appendChild(creditSpan("by"));
    }
    if (titleCredit.parentNode !== titleCard ||
        titleCredit.previousSibling !== tag)
      titleCard.insertBefore(titleCredit, tag.nextSibling);
  } else if (titleCredit && titleCredit.parentNode) {
    titleCredit.parentNode.removeChild(titleCredit);
  }
  var settingsBody = document.querySelector(".overlay.settings .settings-body");
  var credits = document.getElementById("sv-credits");
  if (settingsBody) {
    if (!credits) {
      credits = document.createElement("div");
      credits.id = "sv-credits";
      credits.className = "sv-credits";
      credits.setAttribute("data-i18n-skip", "1");
      var head = document.createElement("div");
      head.className = "label";
      head.appendChild(creditSpan("head"));
      credits.appendChild(head);
      var byLine = document.createElement("p");
      byLine.appendChild(creditSpan("by"));
      credits.appendChild(byLine);
      var contactLine = document.createElement("p");
      contactLine.appendChild(creditSpan("contact"));
      var mail = document.createElement("a");
      mail.href = "mailto:" + CREDIT_EMAIL;
      mail.textContent = CREDIT_EMAIL;
      contactLine.appendChild(mail);
      credits.appendChild(contactLine);
      var introLine = document.createElement("p");
      introLine.appendChild(creditSpan("intro"));
      var intro = document.createElement("a");
      intro.href = CREDIT_INTRO_URL;
      intro.target = "_blank";
      intro.rel = "noopener noreferrer";
      intro.textContent = CREDIT_INTRO_URL;
      introLine.appendChild(intro);
      credits.appendChild(introLine);
      var origLine = document.createElement("p");
      origLine.appendChild(creditSpan("orig"));
      credits.appendChild(origLine);
      var licenseLine = document.createElement("p");
      var license = document.createElement("a");
      license.href = "assets/LICENSE.txt";
      license.target = "_blank";
      license.rel = "noopener noreferrer";
      license.appendChild(creditSpan("license"));
      licenseLine.appendChild(license);
      credits.appendChild(licenseLine);
    }
    /* 製作名單置於設定內容最頂（語言列之上），矮橫屏亦完整可見 */
    if (credits.parentNode !== settingsBody ||
        credits !== settingsBody.firstChild)
      settingsBody.insertBefore(credits, settingsBody.firstChild);
  }
  refreshCredits();
}
function injectLangUI() {
  var titleCard = document.querySelector("#title .title-card");
  if (titleCard && !document.getElementById("sv-lang-title")) {
    var actions = titleCard.querySelector(".title-actions");
    var row = langRow("sv-lang-title");
    if (actions && actions.parentNode === titleCard)
      titleCard.insertBefore(row, actions.nextSibling);
    else titleCard.appendChild(row);
  }
  var settingsBody = document.querySelector(".overlay.settings .settings-body");
  if (settingsBody && !document.getElementById("sv-lang-settings")) {
    var wrap = document.createElement("div");
    wrap.id = "sv-lang-settings-wrap";
    var label = document.createElement("div");
    label.className = "label";
    label.textContent = "語言";
    wrap.appendChild(label);
    wrap.appendChild(langRow("sv-lang-settings"));
    settingsBody.insertBefore(wrap, settingsBody.firstChild);
  }
  var menu = document.querySelector(".overlay.menu");
  if (menu && !document.getElementById("sv-lang-menu"))
    menu.appendChild(langRow("sv-lang-menu"));
  injectCredits();
  updateLangUI();
}
function updateLangUI() {
  refreshCredits();
  Array.prototype.forEach.call(
    document.querySelectorAll(".sv-lang-row button[data-lang]"),
    function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
}

if (document.body) {
  runAll();
  injectLangUI();
  var queue = [], queued = new Set(), scheduled = false;
  function flush() {
    scheduled = false;
    /* 手機／安全模式每批少啲，翻譯唔好同冷啟動搶主執行緒 */
    var batch = queue.splice(0, window.__svSafe ? 40 :
      (window.__svBootCaps && window.__svBootCaps.low && !window.__svBootCaps.userLifted ? 80 : 160));
    batch.forEach(function (n) {
      queued.delete(n);
      if (n.isConnected !== false) walk(n);
    });
    if (queue.length) schedule();
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    if (window.__svBootCaps && window.__svBootCaps.low && !window.__svBootCaps.userLifted)
      setTimeout(flush, window.__svSafe ? 60 : 30);
    else if (window.queueMicrotask) queueMicrotask(flush);
    else setTimeout(flush, 0);
  }
  function enqueue(n) {
    if (!n || queued.has(n)) return;
    if (n.nodeType === 1 && /^(CANVAS|SCRIPT|STYLE)$/.test(n.nodeName)) return;
    queued.add(n); queue.push(n); schedule();
  }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      if (ms[i].type === "characterData") enqueue(ms[i].target);
      else for (var j = 0; j < ms[i].addedNodes.length; j++)
        enqueue(ms[i].addedNodes[j]);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  setInterval(injectLangUI, 600);
}
window.__svLang = {
  get: function () { return lang; }, set: setLang,
  translate: translate, runAll: runAll
};
})();
