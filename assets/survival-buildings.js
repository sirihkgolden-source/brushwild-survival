/* 合成建築實景模組：13 座可合成／放置建築、群落採集節點與寶箱，
   全部以原作 WebGL2 SDF 實體管線繪製（鉛筆／墨線手繪著色、接地影子、
   正確遮擋），不再用地面彩色圓圈冒充實物。
   - 建築實體由存檔 state.buildings 同步，舊存檔自動換新外觀。
   - 放置預覽顯示同一模型（染色＋光圈提示可否放置）。
   - 名稱標籤只在靠近（9 單位內）顯示，離開／開面板／死亡即移除。
   - 採集枯竭：樹／石／漿果／寶箱 prop 經 uDepleted uniform 換殘跡外觀，
     冷卻完成前逐步重生；碰撞同步縮細。
   只讀寫既有遊戲物件，不改配方、功能與存檔結構。 */
(function () {
  "use strict";

  var MAXHP = { campfire: 50, chest: 80, workbench: 100, pot: 80, tent: 80, wall: 150,
    alchemy: 120, dryingRack: 80, charcoalKiln: 100, spikeTrap: 90, lighthouse: 160,
    pantry: 120, signpost: 60 };
  var LABEL_H = { campfire: 1.15, chest: 1.05, workbench: 1.5, pot: 1.25, tent: 1.95,
    wall: 1.95, alchemy: 2.3, dryingRack: 1.9, charcoalKiln: 1.6, spikeTrap: 0.95,
    lighthouse: 4.9, pantry: 1.85, signpost: 2.1 };
  var RADIUS = { campfire: 0.62, chest: 0.62, workbench: 0.95, pot: 0.55, tent: 1.25,
    wall: 1.25, alchemy: 0.95, dryingRack: 0.85, charcoalKiln: 0.85, spikeTrap: 0.8,
    lighthouse: 0.95, pantry: 1.0, signpost: 0.35 };

  /* 共用 GLSL：受損裂紋（ePose.x = 生命比例）、木紋、石紋 */
  var COMMON = [
    "float dmgAmt() { return smoothstep(0.55, 0.28, ePose.x); }",
    "float crackInk(vec3 q) {",
    "  float c1 = penLine(sin(q.x * 7.0 + q.y * 11.0 + eLook.x * 43.0) * 0.09 + (fract(q.y * 1.7 + eLook.x * 3.0) - 0.5) * 0.24);",
    "  float c2 = penLine(sin(q.z * 9.0 - q.y * 13.0 + eLook.x * 29.0) * 0.07 + (fract(q.x * 1.3 + q.z) - 0.5) * 0.2);",
    "  return max(c1, c2) * dmgAmt();",
    "}",
    "float woodInk(vec3 q) {",
    "  return penLine((abs(fract(q.y * 5.0 + vnoise(q.xz * 3.0 + eLook.x * 8.0) * 0.7) - 0.5)) / 5.0) * 0.4;",
    "}",
    "vec3 tinted(vec3 c) { return c * eColA; }"
  ].join("\n");

  function arch(id, boundY, boundR, steps, glsl) {
    return { id: "sv_" + id, boundY: boundY, boundR: boundR, steps: steps,
      glsl: COMMON + "\n" + glsl };
  }

  var ARCHETYPES = [
    /* 營火：石圈、交叉木柴、火焰（燃燒時）／灰燼（熄滅時） */
    arch("campfire", 0.42, 0.88, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float sec = TAU / 8.0;
  float ca = floor(atan(q.z, q.x) / sec + 0.5) * sec;
  vec3 sp = vec3(cos(ca) * 0.52, 0.09, sin(ca) * 0.52);
  float stones = length((q - sp) * vec3(1.0, 1.35, 1.0)) - 0.15;
  float logs = min(sdCapsule(q, vec3(-0.32, 0.1, -0.13), vec3(0.3, 0.17, 0.15), 0.07),
                   sdCapsule(q, vec3(-0.15, 0.13, 0.3), vec3(0.17, 0.18, -0.3), 0.07));
  logs = min(logs, sdCapsule(q, vec3(-0.28, 0.16, 0.24), vec3(0.26, 0.12, -0.2), 0.06));
  float ash = sdCylinder(q, 0.42, 0.07);
  mat = 0.0;
  float d = stones;
  if (ash < d) { d = ash; mat = 3.0; }
  if (logs < d) { d = logs; mat = 1.0; }
  if (eExtra > 0.5) {
    float burn = 0.35 + 0.65 * clamp(ePose.y, 0.0, 1.0);
    float tk = floor(uTime * 12.0);
    float fl = (0.42 + 0.13 * sin(tk * 2.1 + eLook.x * 9.0)) * burn;
    vec3 f = q - vec3(0.04 * sin(tk * 1.7 + eLook.x * 20.0), 0.16, 0.03 * cos(tk * 1.3));
    float flame = sdEllipsoid(f - vec3(0.0, fl * 0.52, 0.0), vec3(0.19 * burn, fl * 0.58, 0.19 * burn));
    float core = sdEllipsoid(f - vec3(0.0, fl * 0.34, 0.0), vec3(0.1 * burn, fl * 0.36, 0.1 * burn));
    if (flame < d) { d = flame; mat = 2.0; }
    if (core < d) { d = core; mat = 4.0; }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_STONE); s.cover = 0.72;
    s.ink = penLine((abs(fract(atan(q.z, q.x) * 1.27) - 0.5)) / 1.27 * 0.5) * 0.5; }
  else if (mat < 1.5) { s.albedo = tinted(eExtra > 0.5 ? P_UMBER : P_CHARCOAL); s.cover = 0.9;
    s.ink = woodInk(q); if (eExtra > 0.5) s.glow = 0.25 * smoothstep(0.3, 0.05, length(q.xz)); }
  else if (mat < 2.5) { float rim = smoothstep(0.04, 0.2, length(q.xz));
    s.albedo = tinted(mix(P_SUN, P_POPPY, smoothstep(0.2, 0.85, q.y)));
    s.cover = mix(0.1, 0.85, rim); s.glow = 0.65 * (1.0 - rim); s.soft = 1.0; }
  else if (mat < 3.5) { s.albedo = tinted(eExtra > 0.5 ? P_CHARCOAL : P_STONE);
    s.cover = eExtra > 0.5 ? 0.85 : 0.45;
    s.glow = eExtra > 0.5 ? 0.3 * smoothstep(0.35, 0.0, length(q.xz)) : 0.0; }
  else { s.albedo = tinted(P_BUTTER); s.cover = 0.15; s.glow = 0.9; s.soft = 1.0; }
}`),

    /* 木箱：箱身、弧形蓋、鐵扣環、側提手；開啟時掀蓋 */
    arch("chest", 0.45, 0.88, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float box = sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.54, 0.29, 0.37), 0.03);
  float feet = sdBox(vec3(abs(q.x) - 0.42, q.y - 0.04, abs(q.z) - 0.26), vec3(0.09, 0.045, 0.09));
  vec3 l = q - vec3(0.0, 0.58, 0.0);
  if (eExtra > 2.5) { l = q - vec3(0.0, 0.58, -0.37); l.yz = rot2(1.25) * l.yz; l.z -= 0.37; }
  float lid = max(max(length(l.yz * vec2(1.0, 0.85)) - 0.32, -l.y), abs(l.x) - 0.56);
  float latch = sdRoundBox(q - vec3(0.0, 0.5, 0.39), vec3(0.08, 0.11, 0.035), 0.012);
  float ring = sdTorusY(vec3(q.x, q.y - 0.42, q.z - 0.42), 0.055, 0.016);
  float handles = sdTorusY(vec3(abs(q.x) - 0.57, q.y - 0.34, q.z), 0.07, 0.018);
  float d = min(box, min(feet, lid));
  mat = lid < min(box, feet) ? 1.0 : 0.0;
  float iron = min(latch, min(ring, handles));
  if (iron < d) { d = iron; mat = 2.0; }
  if (eExtra > 2.5) {
    float inner = sdRoundBox(q - vec3(0.0, 0.52, 0.0), vec3(0.46, 0.1, 0.3), 0.03);
    if (inner < d) { d = inner; mat = 3.0; }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat > 2.5) { s.albedo = tinted(P_HONEY); s.cover = 0.55; return; }
  if (mat > 1.5) { s.albedo = tinted(P_BUTTER); s.cover = 0.9; return; }
  s.albedo = tinted(mix(P_WOOD, P_BARK, 0.25 + 0.4 * mat)); s.cover = 0.82;
  s.ink = max(penLine(abs(abs(q.x) - 0.32) - 0.04),
              penLine((abs(fract(q.y * 5.5 + 0.2) - 0.5)) / 5.5) * 0.45 * (1.0 - mat));
  s.ink = max(s.ink, crackInk(q));
}`),

    /* 荒野製圖台：桌面、支架、圖紙、圓規、卷軸 */
    arch("workbench", 0.68, 1.18, 52, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  vec3 t = q - vec3(0.0, 0.92, 0.0);
  t.yz = rot2(0.1) * t.yz;
  float top = sdRoundBox(t, vec3(0.85, 0.05, 0.55), 0.02);
  float paper = sdBox(t - vec3(-0.12, 0.065, 0.02), vec3(0.52, 0.012, 0.36));
  float scroll = sdCapsule(t, vec3(0.55, 0.09, -0.32), vec3(0.55, 0.09, 0.3), 0.055);
  float compass = min(sdCapsule(t, vec3(0.28, 0.2, 0.18), vec3(0.1, 0.08, 0.3), 0.016),
                      sdCapsule(t, vec3(0.28, 0.2, 0.18), vec3(0.44, 0.08, 0.06), 0.016));
  compass = min(compass, length(t - vec3(0.28, 0.21, 0.18)) - 0.035);
  vec3 lp = vec3(abs(q.x) - 0.72, q.y, abs(q.z) - 0.42);
  float legs = sdCapsule(lp, vec3(0.06, 0.0, 0.04), vec3(-0.02, 0.9, -0.02), 0.045);
  float shelf = sdBox(q - vec3(0.0, 0.3, 0.0), vec3(0.7, 0.035, 0.4));
  float books = sdRoundBox(q - vec3(-0.4, 0.42, 0.05), vec3(0.2, 0.09, 0.15), 0.02);
  float d = min(top, min(legs, shelf));
  mat = 0.0;
  if (paper < d) { d = paper; mat = 1.0; }
  if (scroll < d) { d = scroll; mat = 1.0; }
  if (books < d) { d = books; mat = 3.0; }
  if (compass < d) { d = compass; mat = 2.0; }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_WOOD); s.cover = 0.78; s.ink = max(woodInk(q), crackInk(q)); return; }
  if (mat < 1.5) { s.albedo = tinted(P_CREAM); s.cover = 0.22;
    float contour = penLine(sin(q.x * 6.0 + sin(q.z * 8.0) * 1.6) * 0.05 + (fract(q.z * 3.2) - 0.5) * 0.16);
    float route = penLine(q.z - 0.25 * sin(q.x * 3.0)) * step(0.4, fract(q.x * 4.0));
    s.ink = max(contour * 0.55, route * 0.85) * step(0.85, q.y); return; }
  if (mat < 2.5) { s.albedo = tinted(P_BUTTER); s.cover = 0.9; return; }
  s.albedo = tinted(P_BRICK); s.cover = 0.85;
  s.ink = penLine((abs(fract(q.y * 9.0) - 0.5)) / 9.0) * 0.6;
}`),

    /* 陶土燉鍋：三腳架、陶鍋、鍋蓋、柴火、蒸氣 */
    arch("pot", 0.55, 0.82, 52, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float a1 = sdCapsule(q, vec3(-0.42, 0.0, 0.3), vec3(-0.1, 0.78, 0.06), 0.035);
  float a2 = sdCapsule(q, vec3(0.42, 0.0, 0.3), vec3(0.1, 0.78, 0.06), 0.035);
  float a3 = sdCapsule(q, vec3(0.0, 0.0, -0.48), vec3(0.0, 0.78, -0.08), 0.035);
  float legs = min(a1, min(a2, a3));
  float chain = sdCapsule(q, vec3(0.0, 0.78, 0.0), vec3(0.0, 0.62, 0.0), 0.018);
  vec3 p = q - vec3(0.0, 0.42, 0.0);
  float body = sdEllipsoid(p, vec3(0.36, 0.3, 0.36));
  body = max(body, q.y - 0.66);
  float rim = sdTorusY(q - vec3(0.0, 0.66, 0.0), 0.3, 0.045);
  float soup = sdCylinder(q - vec3(0.0, 0.6, 0.0), 0.28, 0.04);
  vec3 ld = q - vec3(eExtra > 0.5 ? 0.3 : 0.0, eExtra > 0.5 ? 0.72 : 0.7, 0.0);
  if (eExtra > 0.5) ld.xy = rot2(0.5) * ld.xy;
  float lid = max(sdEllipsoid(ld, vec3(0.32, 0.13, 0.32)), -(ld.y + 0.02));
  lid = min(lid, length(ld - vec3(0.0, 0.13, 0.0)) - 0.05);
  float logs = min(sdCapsule(q, vec3(-0.26, 0.07, -0.1), vec3(0.24, 0.1, 0.12), 0.055),
                   sdCapsule(q, vec3(-0.1, 0.09, 0.24), vec3(0.14, 0.08, -0.22), 0.055));
  float d = min(legs, chain);
  mat = 0.0;
  if (logs < d) { d = logs; mat = 4.0; }
  float pot = min(body, rim);
  if (pot < d) { d = pot; mat = 1.0; }
  if (eExtra > 0.5 && soup < d) { d = soup; mat = 3.0; }
  if (lid < d) { d = lid; mat = 2.0; }
  if (eExtra > 0.5) {
    float tk = uTime * 1.6 + eLook.x * 20.0;
    for (int i = 0; i < 3; i++) {
      float ph = fract(tk * 0.35 + float(i) * 0.33);
      vec3 sp = vec3(sin(tk + float(i) * 2.1) * 0.1, 0.78 + ph * 0.55, cos(tk * 0.8 + float(i)) * 0.08);
      float puff = length(q - sp) - (0.07 + ph * 0.09);
      if (puff < d) { d = puff; mat = 5.0; }
    }
    float fl = 0.2 + 0.05 * sin(floor(uTime * 12.0) * 2.3);
    float flame = sdEllipsoid(q - vec3(0.0, 0.1 + fl * 0.4, 0.0), vec3(0.14, fl * 0.55, 0.14));
    if (flame < d) { d = flame; mat = 6.0; }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_BARK); s.cover = 0.85; return; }
  if (mat < 1.5) { s.albedo = tinted(P_CLAY); s.cover = 0.8;
    s.ink = max(penLine((abs(fract(q.y * 6.0) - 0.5)) / 6.0) * 0.5, crackInk(q)); return; }
  if (mat < 2.5) { s.albedo = tinted(P_WOOD); s.cover = 0.75; s.ink = woodInk(q); return; }
  if (mat < 3.5) { s.albedo = tinted(eExtra > 1.5 ? P_HONEY : P_APRICOT); s.cover = 0.6;
    s.glow = eExtra > 1.5 ? 0.35 : 0.12; return; }
  if (mat < 4.5) { s.albedo = tinted(P_UMBER); s.cover = 0.9;
    s.glow = eExtra > 0.5 ? 0.3 * smoothstep(0.3, 0.0, length(q.xz)) : 0.0; return; }
  if (mat < 5.5) { s.albedo = tinted(P_CREAM); s.cover = 0.18; s.soft = 1.0; return; }
  s.albedo = tinted(mix(P_SUN, P_POPPY, smoothstep(0.05, 0.35, q.y)));
  s.cover = 0.5; s.glow = 0.6; s.soft = 1.0;
}`),

    /* 簡易帳篷：布面、支柱、入口、拉繩 */
    arch("tent", 0.78, 1.72, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float side = dot(vec2(abs(q.z), q.y) - vec2(1.02, 0.0), vec2(0.79, 0.61));
  float cloth = max(max(side, -q.y), abs(q.x) - 1.18);
  float poles = sdCylinder(vec3(abs(q.x) - 1.18, q.y, q.z), 0.04, 1.5);
  float ridge = sdCapsule(q, vec3(-1.3, 1.47, 0.0), vec3(1.3, 1.47, 0.0), 0.035);
  float ropes = min(sdCapsule(q, vec3(1.18, 1.42, 0.0), vec3(1.62, 0.02, 0.55), 0.014),
                    sdCapsule(q, vec3(1.18, 1.42, 0.0), vec3(1.62, 0.02, -0.55), 0.014));
  ropes = min(ropes, min(sdCapsule(q, vec3(-1.18, 1.42, 0.0), vec3(-1.62, 0.02, 0.55), 0.014),
                         sdCapsule(q, vec3(-1.18, 1.42, 0.0), vec3(-1.62, 0.02, -0.55), 0.014)));
  float pegs = sdCapsule(vec3(abs(q.x) - 1.62, q.y, abs(q.z) - 0.55), vec3(0.0, 0.0, 0.0), vec3(0.0, 0.16, 0.0), 0.03);
  float wood = min(poles, min(ridge, pegs));
  float d = cloth;
  mat = 0.0;
  if (wood < d) { d = wood; mat = 1.0; }
  if (ropes < d) { d = ropes; mat = 2.0; }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat > 1.5) { s.albedo = tinted(P_TAN); s.cover = 0.8; return; }
  if (mat > 0.5) { s.albedo = tinted(P_BARK); s.cover = 0.85; return; }
  float stripe = step(0.5, fract(q.x * 1.25 + 0.25));
  s.albedo = tinted(eLook.x < 0.4 ? P_BRICK : (eLook.x < 0.75 ? P_SLATE : P_SAGE));
  s.cover = mix(0.15, 0.82, stripe);
  s.ink = penLine((abs(fract(q.x * 2.5 + 0.5) - 0.5)) / 2.5) * 0.45;
  float side = dot(vec2(abs(q.z), q.y) - vec2(1.02, 0.0), vec2(0.79, 0.61));
  if (q.x > 1.16 && side < -0.3) { s.albedo = tinted(P_UMBER); s.cover = 0.94; s.ink = 0.0; }
  if (q.x > 1.16) s.ink = max(s.ink, penLine(side + 0.3) * 0.85);
  s.ink = max(s.ink, crackInk(q) * 0.7);
}`),

    /* 木質圍牆：直立尖木樁、橫木、受損裂紋與斷樁 */
    arch("wall", 0.82, 1.5, 56, `
void entPose() {}
float stake(vec3 q, float x, float h, float r) {
  vec3 p = q - vec3(x, 0.0, 0.0);
  float body = sdCylinder(p, r, h);
  float tip = sdConeUp(p - vec3(0.0, h, 0.0), r, 0.24);
  return min(body, tip);
}
float entMap(vec3 q, out float mat) {
  float d = 1e3;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float x = -1.08 + fi * 0.36;
    float h = 1.28 + 0.16 * fract(eLook.x * 7.0 + fi * 0.37);
    if (ePose.x < 0.35 && i == 4) h = 0.62;
    if (ePose.x < 0.18 && i == 1) h = 0.8;
    float zoff = 0.03 * sin(fi * 2.4 + eLook.x * 20.0);
    d = min(d, stake(q - vec3(0.0, 0.0, zoff), x, h, 0.145));
  }
  float rails = min(sdBox(q - vec3(0.0, 0.95, -0.17), vec3(1.22, 0.07, 0.045)),
                    sdBox(q - vec3(0.0, 0.42, -0.17), vec3(1.22, 0.07, 0.045)));
  float brace = sdCapsule(q, vec3(-0.9, 0.02, -0.55), vec3(-0.55, 0.95, -0.18), 0.05);
  brace = min(brace, sdCapsule(q, vec3(0.9, 0.02, -0.55), vec3(0.55, 0.95, -0.18), 0.05));
  mat = 0.0;
  if (rails < d) { d = rails; mat = 1.0; }
  if (brace < d) { d = brace; mat = 1.0; }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  s.albedo = tinted(mat > 0.5 ? P_BARK : mix(P_WOOD, P_BARK, 0.35 + 0.3 * fract(floor((q.x + 1.26) / 0.36) * 0.37 + eLook.x)));
  s.cover = 0.84;
  float grain = penLine((abs(fract(atan(q.z, q.x - floor((q.x + 1.26) / 0.36) * 0.36 + 1.08) * 1.6) - 0.5)) / 1.6 * 0.14);
  s.ink = max(grain * 0.5, crackInk(q));
  if (q.y > 1.3) s.albedo = tinted(mix(s.albedo / max(eColA, vec3(0.01)), P_TAN, 0.45));
}`),

    /* 精煉工坊：石爐、爐口火光、煙囪、風箱、藥瓶架 */
    arch("alchemy", 1.02, 1.34, 56, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float furnace = sdRoundBox(q - vec3(-0.25, 0.62, 0.0), vec3(0.58, 0.62, 0.55), 0.08);
  float chimney = sdCylinder(q - vec3(-0.45, 1.15, -0.2), 0.17, 0.95);
  float cap = sdConeUp(q - vec3(-0.45, 2.08, -0.2), 0.3, 0.28);
  float mouth = sdRoundBox(q - vec3(-0.25, 0.42, 0.5), vec3(0.3, 0.3, 0.18), 0.1);
  float fire = sdEllipsoid(q - vec3(-0.25, 0.36, 0.52), vec3(0.2, 0.22 + 0.04 * sin(floor(uTime * 12.0) * 2.0), 0.1));
  float bench = sdBox(q - vec3(0.72, 0.55, 0.15), vec3(0.42, 0.05, 0.4));
  float blegs = sdCapsule(vec3(abs(q.x - 0.72) - 0.34, q.y, abs(q.z - 0.15) - 0.32),
                          vec3(0.0, 0.0, 0.0), vec3(0.0, 0.54, 0.0), 0.04);
  float bellows = sdEllipsoid(q - vec3(0.55, 0.28, -0.45), vec3(0.3, 0.16, 0.2));
  float anvil = sdRoundBox(q - vec3(0.78, 0.72, 0.3), vec3(0.22, 0.11, 0.13), 0.03);
  float d = min(furnace, min(chimney, cap));
  mat = 0.0;
  float wood = min(bench, blegs);
  if (wood < d) { d = wood; mat = 1.0; }
  if (bellows < d) { d = bellows; mat = 3.0; }
  if (anvil < d) { d = anvil; mat = 4.0; }
  for (int i = 0; i < 3; i++) {
    float fx = 0.48 + float(i) * 0.24;
    float flask = length(q - vec3(fx, 0.72, -0.08)) - 0.1;
    flask = smin(flask, sdCylinder(q - vec3(fx, 0.78, -0.08), 0.035, 0.12), 0.03);
    if (flask < d) { d = flask; mat = 5.0 + float(i); }
  }
  if (mouth < d) { d = mouth; mat = 2.0; }
  if (fire < d) { d = fire; mat = 8.0; }
  float tk = uTime * 1.3 + eLook.x * 17.0;
  for (int i = 0; i < 3; i++) {
    float ph = fract(tk * 0.3 + float(i) * 0.33);
    vec3 sp = vec3(-0.45 + ph * 0.35, 2.25 + ph * 0.6, -0.2 + sin(tk + float(i) * 2.0) * 0.07);
    float puff = length(q - sp) - (0.1 + ph * 0.13);
    if (puff < d) { d = puff; mat = 9.0; }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(mix(P_STONE, P_CLAY, 0.35)); s.cover = 0.78;
    s.ink = max(penLine((abs(fract(q.y * 3.4) - 0.5)) / 3.4) * 0.55, crackInk(q)); return; }
  if (mat < 1.5) { s.albedo = tinted(P_WOOD); s.cover = 0.8; s.ink = woodInk(q); return; }
  if (mat < 2.5) { s.albedo = tinted(P_CHARCOAL); s.cover = 0.95; s.glow = 0.25; return; }
  if (mat < 3.5) { s.albedo = tinted(P_CLAY); s.cover = 0.8;
    s.ink = penLine((abs(fract(q.x * 6.0) - 0.5)) / 6.0) * 0.5; return; }
  if (mat < 4.5) { s.albedo = tinted(P_SLATE); s.cover = 0.85; return; }
  if (mat < 7.5) { s.albedo = tinted(mat < 5.5 ? P_TEAL : (mat < 6.5 ? P_POPPY : P_SUN));
    s.cover = 0.65; s.glow = 0.3; return; }
  if (mat < 8.5) { s.albedo = tinted(mix(P_SUN, P_POPPY, smoothstep(0.15, 0.6, q.y)));
    s.cover = 0.55; s.glow = 0.75; s.soft = 1.0; return; }
  s.albedo = tinted(P_STONE); s.cover = 0.22; s.soft = 1.0;
}`),

    /* 風乾架：A 形架、橫杆、吊掛肉條（運作中搖擺，完成變肉乾色） */
    arch("dryingRack", 0.85, 1.12, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float frame = 1e3;
  for (int i = 0; i < 2; i++) {
    float sx = i == 0 ? -0.85 : 0.85;
    frame = min(frame, sdCapsule(q, vec3(sx, 0.0, 0.42), vec3(sx, 1.55, 0.0), 0.045));
    frame = min(frame, sdCapsule(q, vec3(sx, 0.0, -0.42), vec3(sx, 1.55, 0.0), 0.045));
    frame = min(frame, sdCapsule(q, vec3(sx, 0.55, 0.28), vec3(sx, 0.55, -0.28), 0.03));
  }
  float bar = sdCapsule(q, vec3(-0.95, 1.52, 0.0), vec3(0.95, 1.52, 0.0), 0.04);
  float d = min(frame, bar);
  mat = 0.0;
  if (eExtra > 0.5) {
    float sway = sin(uTime * 1.8 + eLook.x * 20.0) * 0.05;
    for (int i = 0; i < 4; i++) {
      float fx = -0.6 + float(i) * 0.4;
      vec3 mp = q - vec3(fx + sway * (1.5 - q.y), 1.12, 0.0);
      float strip = sdRoundBox(mp, vec3(0.11, 0.34, 0.045), 0.04);
      float string = sdCapsule(q, vec3(fx, 1.52, 0.0), vec3(fx + sway * 0.1, 1.44, 0.0), 0.012);
      if (strip < d) { d = strip; mat = 1.0; }
      if (string < d) { d = string; mat = 2.0; }
    }
  }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_BARK); s.cover = 0.85; s.ink = crackInk(q); return; }
  if (mat < 1.5) { s.albedo = tinted(eExtra > 1.5 ? P_UMBER : P_BRICK); s.cover = 0.85;
    s.ink = penLine((abs(fract(q.y * 7.0) - 0.5)) / 7.0) * 0.45;
    if (eExtra > 1.5) s.glow = 0.12; return; }
  s.albedo = tinted(P_TAN); s.cover = 0.8;
}`),

    /* 炭窯：陶土窯體、窯口、煙、木柴堆、木炭（完成） */
    arch("charcoalKiln", 0.7, 1.14, 52, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  vec3 p = q - vec3(0.0, 0.1, 0.0);
  float dome = sdEllipsoid(p, vec3(0.72, 0.78, 0.72));
  dome = max(dome, -q.y);
  float mouth = sdRoundBox(q - vec3(0.0, 0.34, 0.62), vec3(0.26, 0.3, 0.22), 0.1);
  float chimney = sdCylinder(q - vec3(0.0, 0.82, -0.1), 0.13, 0.3);
  float wood = min(sdCapsule(q, vec3(0.78, 0.09, 0.3), vec3(1.05, 0.09, -0.15), 0.07),
                   sdCapsule(q, vec3(0.82, 0.22, 0.18), vec3(1.02, 0.22, -0.2), 0.065));
  float d = min(dome, chimney);
  mat = 0.0;
  if (wood < d) { d = wood; mat = 1.0; }
  if (mouth < d) { d = mouth; mat = eExtra > 0.5 && eExtra < 1.5 ? 3.0 : 2.0; }
  if (eExtra > 1.5) {
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      vec3 cp = vec3(-0.35 + fract(fi * 0.37 + eLook.x) * 0.5, 0.09, 0.78 + fract(fi * 0.61) * 0.25);
      float chunk = sdRoundBox(q - cp, vec3(0.11, 0.08, 0.09), 0.03);
      if (chunk < d) { d = chunk; mat = 4.0; }
    }
  }
  if (eExtra > 0.5 && eExtra < 1.5) {
    float tk = uTime * 1.4 + eLook.x * 13.0;
    for (int i = 0; i < 3; i++) {
      float ph = fract(tk * 0.32 + float(i) * 0.33);
      vec3 sp = vec3(ph * 0.3, 1.2 + ph * 0.55, -0.1 + sin(tk + float(i) * 2.2) * 0.06);
      float puff = length(q - sp) - (0.09 + ph * 0.12);
      if (puff < d) { d = puff; mat = 5.0; }
    }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(mix(P_CLAY, P_UMBER, 0.3)); s.cover = 0.82;
    s.ink = max(penLine((abs(fract(q.y * 4.2) - 0.5)) / 4.2) * 0.5, crackInk(q)); return; }
  if (mat < 1.5) { s.albedo = tinted(P_WOOD); s.cover = 0.85; s.ink = woodInk(q); return; }
  if (mat < 2.5) { s.albedo = tinted(P_CHARCOAL); s.cover = 0.95; return; }
  if (mat < 3.5) { s.albedo = tinted(mix(P_POPPY, P_SUN, 0.4)); s.cover = 0.7; s.glow = 0.8; return; }
  if (mat < 4.5) { s.albedo = tinted(P_CHARCOAL); s.cover = 0.92; s.glow = 0.15; return; }
  s.albedo = tinted(P_STONE); s.cover = 0.22; s.soft = 1.0;
}`),

    /* 竹刺陷阱：木框、竹刺（充能數／冷卻放平） */
    arch("spikeTrap", 0.36, 1.02, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  vec3 f = vec3(abs(q.x), q.y, abs(q.z));
  float frame = min(sdBox(f - vec3(0.0, 0.07, 0.78), vec3(0.85, 0.07, 0.09)),
                    sdBox(f - vec3(0.78, 0.07, 0.0), vec3(0.09, 0.07, 0.85)));
  float pit = sdBox(q - vec3(0.0, 0.02, 0.0), vec3(0.72, 0.03, 0.72));
  float d = frame;
  mat = 0.0;
  if (pit < d) { d = pit; mat = 2.0; }
  float up = eExtra > 2.5 ? 0.25 : 1.0;
  float charges = ePose.z;
  for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) {
    float idx = float(i * 3 + j);
    if (idx >= charges * 3.0) continue;
    vec3 base = vec3(-0.45 + float(i) * 0.45, 0.04, -0.45 + float(j) * 0.45);
    vec3 tip = base + vec3(0.1 * sin(idx * 2.7 + eLook.x * 9.0), 0.62 * up, 0.1 * cos(idx * 2.1));
    float spike = sdTaper(q, base, tip, 0.05, 0.008);
    if (spike < d) { d = spike; mat = 1.0; }
  }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_BARK); s.cover = 0.85; s.ink = crackInk(q); return; }
  if (mat < 1.5) { s.albedo = tinted(mix(P_SAGE, P_TAN, smoothstep(0.05, 0.6, q.y)));
    s.cover = 0.8; s.ink = penLine((abs(fract(q.y * 6.0) - 0.5)) / 6.0) * 0.5; return; }
  s.albedo = tinted(P_UMBER); s.cover = 0.9;
}`),

    /* 燈塔／防禦塔：石塔、條紋、燈室、錐頂、門 */
    arch("lighthouse", 2.2, 2.38, 64, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float tower = sdTaper(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 3.1, 0.0), 0.78, 0.56);
  float base = sdCylinder(q, 0.95, 0.35);
  float gallery = sdCylinder(q - vec3(0.0, 3.08, 0.0), 0.82, 0.16);
  float rail = sdTorusY(q - vec3(0.0, 3.62, 0.0), 0.78, 0.03);
  float posts = sdCapsule(vec3(abs(q.x) - 0.55, q.y, abs(q.z) - 0.55),
                          vec3(0.0, 3.24, 0.0), vec3(0.0, 3.62, 0.0), 0.03);
  float lamp = sdCylinder(q - vec3(0.0, 3.24, 0.0), 0.42, 0.62);
  float roof = sdConeUp(q - vec3(0.0, 3.92, 0.0), 0.72, 0.62);
  float door = sdRoundBox(q - vec3(0.0, 0.62, 0.68), vec3(0.26, 0.62, 0.16), 0.08);
  float win = sdRoundBox(q - vec3(0.0, 2.1, 0.55), vec3(0.16, 0.24, 0.14), 0.05);
  float d = min(tower, min(base, gallery));
  mat = 0.0;
  float iron = min(rail, posts);
  if (iron < d) { d = iron; mat = 3.0; }
  if (roof < d) { d = roof; mat = 2.0; }
  if (door < d) { d = door; mat = 4.0; }
  if (win < d) { d = win; mat = 5.0; }
  if (lamp < d) { d = lamp; mat = 1.0; }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) {
    float band = step(0.5, fract(q.y * 0.55 + 0.25));
    s.albedo = tinted(mix(P_CREAM, P_BRICK, band * step(q.y, 3.1)));
    s.cover = 0.72;
    s.ink = max(penLine((abs(fract(q.y * 1.8) - 0.5)) / 1.8) * 0.45, crackInk(q)); return; }
  if (mat < 1.5) { s.albedo = tinted(P_SUN); s.cover = mix(0.55, 0.12, uNight);
    s.glow = 0.45 + 0.55 * uNight; s.soft = 1.0; return; }
  if (mat < 2.5) { s.albedo = tinted(P_SLATE); s.cover = 0.85;
    s.ink = penLine((abs(fract(atan(q.z, q.x) * 2.2) - 0.5)) / 2.2 * 0.4) * 0.5; return; }
  if (mat < 3.5) { s.albedo = tinted(P_CHARCOAL); s.cover = 0.9; return; }
  if (mat < 4.5) { s.albedo = tinted(P_BARK); s.cover = 0.88; s.ink = woodInk(q); return; }
  s.albedo = tinted(P_SUN); s.cover = 0.5; s.glow = 0.35 + 0.5 * uNight;
}`),

    /* 陰涼儲藏窖：土丘、木門、石邊、草頂、木桶木箱 */
    arch("pantry", 0.82, 1.38, 52, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  vec3 p = q - vec3(0.0, 0.05, -0.15);
  float mound = sdEllipsoid(p, vec3(1.0, 0.95, 0.95));
  mound = max(mound, -q.y);
  float doorFrame = sdRoundBox(q - vec3(0.0, 0.55, 0.72), vec3(0.42, 0.58, 0.18), 0.08);
  float door = sdRoundBox(q - vec3(0.0, 0.52, 0.82), vec3(0.34, 0.5, 0.07), 0.05);
  float knob = length(q - vec3(0.22, 0.52, 0.92)) - 0.045;
  float stones = sdTorusY(q - vec3(0.0, 0.1, 0.55), 0.85, 0.12);
  stones = max(stones, -(q.z - 0.2));
  float barrel = sdCylinder(q - vec3(0.95, 0.0, 0.55), 0.3, 0.68);
  float crate = sdRoundBox(q - vec3(-0.98, 0.26, 0.5), vec3(0.28, 0.26, 0.28), 0.03);
  float d = mound;
  mat = 0.0;
  if (stones < d) { d = stones; mat = 3.0; }
  if (doorFrame < d) { d = doorFrame; mat = 3.0; }
  if (door < d) { d = door; mat = 1.0; }
  if (barrel < d) { d = barrel; mat = 2.0; }
  if (crate < d) { d = crate; mat = 2.0; }
  if (knob < d) { d = knob; mat = 4.0; }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) {
    float grass = smoothstep(0.45, 0.95, q.y);
    s.albedo = tinted(mix(P_UMBER, P_SAGE, grass));
    s.cover = mix(0.85, 0.65, grass);
    s.ink = max(step(0.75, vnoise(q.xz * 6.0 + eLook.x * 9.0)) * 0.35 * grass, crackInk(q)); return; }
  if (mat < 1.5) { s.albedo = tinted(P_BARK); s.cover = 0.88;
    s.ink = penLine((abs(fract(q.x * 4.5) - 0.5)) / 4.5) * 0.6; return; }
  if (mat < 2.5) { s.albedo = tinted(P_WOOD); s.cover = 0.82; s.ink = woodInk(q); return; }
  if (mat < 3.5) { s.albedo = tinted(P_STONE); s.cover = 0.75; return; }
  s.albedo = tinted(P_BUTTER); s.cover = 0.9;
}`),

    /* 路標：木柱、雙向箭頭牌、石基 */
    arch("signpost", 0.92, 1.02, 44, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float post = sdCylinder(q, 0.065, 1.78);
  float cap = sdConeUp(q - vec3(0.0, 1.78, 0.0), 0.1, 0.14);
  vec3 b1 = q - vec3(0.34, 1.52, 0.0);
  float board1 = max(sdBox(b1, vec3(0.44, 0.14, 0.035)),
                     (abs(b1.y) + (b1.x - 0.44) * 0.9) - 0.14);
  vec3 b2 = q - vec3(-0.3, 1.14, 0.0);
  float board2 = max(sdBox(b2, vec3(0.4, 0.13, 0.035)),
                     (abs(b2.y) - (b2.x + 0.4) * 0.9) - 0.13);
  float stones = length((q - vec3(0.16, 0.06, 0.12)) * vec3(1.0, 1.5, 1.0)) - 0.14;
  stones = min(stones, length((q - vec3(-0.15, 0.05, -0.1)) * vec3(1.0, 1.5, 1.0)) - 0.12);
  float d = min(post, cap);
  mat = 0.0;
  float boards = min(board1, board2);
  if (boards < d) { d = boards; mat = 1.0; }
  if (stones < d) { d = stones; mat = 2.0; }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_BARK); s.cover = 0.85; s.ink = crackInk(q); return; }
  if (mat < 1.5) { s.albedo = tinted(P_WOOD); s.cover = 0.6;
    float row = q.y > 1.33 ? q.y - 1.52 : q.y - 1.14;
    s.ink = penLine(row + 0.015 * sin(q.x * 34.0)) * step(0.32, fract(q.x * 3.4 + eLook.x)) * 0.85;
    s.ink = max(s.ink, crackInk(q)); return; }
  s.albedo = tinted(P_STONE); s.cover = 0.72;
}`),

    /* 群落節點：發光蘑菇叢（枯竭剩菇腳） */
    arch("nodeMushroom", 0.5, 0.85, 44, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float d = 1e3; mat = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 off = vec2(sin(fi * 2.4 + eLook.x * 20.0), cos(fi * 2.4 + eLook.x * 20.0)) * (0.14 + 0.3 * fract(fi * 0.37));
    float h = (0.34 + 0.3 * fract(fi * 0.53 + eLook.x)) * (eExtra > 0.5 ? 0.32 : 1.0);
    float stem = sdTaper(q, vec3(off.x, 0.0, off.y), vec3(off.x, h, off.y), 0.075, 0.055);
    if (stem < d) { d = stem; mat = 0.0; }
    if (eExtra < 0.5) {
      vec3 cp = q - vec3(off.x, h + 0.05, off.y);
      float cap = max(sdEllipsoid(cp, vec3(0.24, 0.15, 0.24)), -cp.y - 0.02);
      if (cap < d) { d = cap; mat = 1.0; }
    }
  }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(P_CREAM); s.cover = 0.5; return; }
  s.albedo = tinted(P_TEAL); s.cover = 0.6; s.glow = 0.55; s.soft = 1.0;
  vec2 v = voronoi(q.xz * 7.0 + eLook.x * 20.0);
  s.ink = smoothstep(0.12, 0.06, v.x) * step(0.55, v.y) * 0.5;
}`),

    /* 群落節點：金礦脈（枯竭剩灰石） */
    arch("nodeGold", 0.62, 1.05, 48, `
void entPose() {}
float rockChunk(vec3 c, float r, float seed) {
  float d = length(c * vec3(1.0, 1.25, 1.0)) - r;
  d = max(d, dot(c, vec3(0.83, 0.52, 0.21)) - r * (0.62 + 0.25 * fract(seed * 7.0)));
  d = max(d, dot(c, vec3(-0.61, 0.61, 0.51)) - r * (0.62 + 0.25 * fract(seed * 10.3)));
  d = max(d, dot(c, vec3(0.1, 0.7, -0.71)) - r * (0.62 + 0.25 * fract(seed * 13.6)));
  return d - 0.03;
}
float entMap(vec3 q, out float mat) {
  float shrink = eExtra > 0.5 ? 0.45 : 1.0;
  vec3 p = q / shrink;
  float d = rockChunk(p - vec3(0.0, 0.42, 0.0), 0.78, eLook.x);
  d = min(d, rockChunk(p - vec3(0.62, 0.2, 0.3), 0.42, eLook.x + 0.37));
  d = min(d, rockChunk(p - vec3(-0.58, 0.16, -0.28), 0.36, eLook.x + 0.71));
  mat = 0.0;
  return d * shrink * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  s.albedo = tinted(P_STONE); s.cover = 0.75; s.moss = 0.4;
  float strata = vnoise(vec2(q.y * 6.0 + vnoise(q.xz * 2.0) * 2.0, eLook.x * 9.0));
  s.ink = smoothstep(0.04, 0.0, abs(fract(strata * 2.0 + 0.25) - 0.5)) * 0.6;
  if (eExtra < 0.5) {
    vec2 v = voronoi(q.xy * 4.5 + q.z * 2.5 + eLook.x * 20.0);
    float vein = smoothstep(0.1, 0.04, v.x) * step(0.45, v.y);
    s.albedo = mix(s.albedo, tinted(P_SUN), vein);
    s.cover = mix(s.cover, 0.95, vein);
    s.glow = vein * 0.35;
  }
}`),

    /* 群落節點：蘆葦叢（枯竭剩短茬） */
    arch("nodeReed", 0.85, 0.9, 44, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  float d = 1e3; mat = 0.0;
  float sway = sin(uTime * 1.5 + eLook.x * 20.0) * 0.06;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 off = vec2(sin(fi * 2.9 + eLook.x * 30.0), cos(fi * 2.9 + eLook.x * 30.0)) * (0.1 + 0.34 * fract(fi * 0.41));
    float h = (1.15 + 0.55 * fract(fi * 0.57 + eLook.x)) * (eExtra > 0.5 ? 0.22 : 1.0);
    vec3 top = vec3(off.x + sway * h, h, off.y);
    float stalk = sdTaper(q, vec3(off.x, 0.0, off.y), top, 0.035, 0.016);
    if (stalk < d) { d = stalk; mat = 0.0; }
    if (eExtra < 0.5 && i < 4) {
      float head = sdCapsule(q, top - vec3(0.0, 0.34, 0.0), top, 0.055);
      if (head < d) { d = head; mat = 1.0; }
      vec3 leafTop = vec3(off.x + 0.4 * sin(fi * 4.0), h * 0.62, off.y + 0.4 * cos(fi * 4.0));
      float leaf = sdTaper(q, vec3(off.x, h * 0.3, off.y), leafTop, 0.03, 0.006);
      if (leaf < d) { d = leaf; mat = 2.0; }
    }
  }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat < 0.5) { s.albedo = tinted(mix(P_SAGE, P_TAN, smoothstep(0.0, 1.4, q.y)));
    s.cover = 0.7; s.ink = penLine((abs(fract(q.y * 3.5) - 0.5)) / 3.5) * 0.45; return; }
  if (mat < 1.5) { s.albedo = tinted(P_UMBER); s.cover = 0.9; return; }
  s.albedo = tinted(P_LEAF); s.cover = 0.65; s.soft = 1.0;
}`),

    /* 群落節點：鮮魚（躍出水面；枯竭消失） */
    arch("nodeFish", 0.55, 0.8, 40, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  mat = 0.0;
  if (eExtra > 0.5) return length(q - vec3(0.0, -2.0, 0.0)) - 0.01;
  float ph = fract(uTime * 0.45 + eLook.x);
  float jump = sin(ph * PI);
  vec3 p = q - vec3((ph - 0.5) * 1.1, 0.08 + jump * 0.55, 0.0);
  p.xy = rot2((ph - 0.5) * -1.6) * p.xy;
  float body = sdEllipsoid(p, vec3(0.34, 0.13, 0.07));
  float tail = sdRoundBox(p - vec3(-0.4, 0.0, 0.0), vec3(0.12, 0.16, 0.025), 0.02);
  tail = max(tail, (abs(p.y) - abs(p.x + 0.28) * 0.8) - 0.05);
  float fin = sdRoundBox(p - vec3(0.02, 0.14, 0.0), vec3(0.14, 0.07, 0.02), 0.015);
  float d = body;
  if (tail < d) { d = tail; mat = 1.0; }
  if (fin < d) { d = fin; mat = 1.0; }
  return d * 0.94;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  s.albedo = tinted(mat > 0.5 ? P_TEAL : P_SKY); s.cover = 0.65;
  s.ink = penLine((abs(fract(q.x * 7.0) - 0.5)) / 7.0) * 0.4;
}`),

    /* 寶箱（廢棄／墨窟）：完整寶箱 → 開蓋 → 空箱殘骸 */
    arch("lootChest", 0.45, 0.9, 48, `
void entPose() {}
float entMap(vec3 q, out float mat) {
  if (eExtra > 1.5) {
    float planks = sdRoundBox(q - vec3(0.0, 0.09, 0.0), vec3(0.5, 0.09, 0.34), 0.03);
    vec3 lp = q - vec3(0.25, 0.16, -0.3);
    lp.yz = rot2(0.7) * lp.yz;
    float lid = sdRoundBox(lp, vec3(0.48, 0.05, 0.3), 0.02);
    float d = min(planks, lid);
    mat = lid < planks ? 1.0 : 0.0;
    return d * 0.94;
  }
  float box = sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.54, 0.29, 0.37), 0.03);
  vec3 l = q - vec3(0.0, 0.58, 0.0);
  if (eExtra > 0.5) { l = q - vec3(0.0, 0.58, -0.37); l.yz = rot2(1.3) * l.yz; l.z -= 0.37; }
  float lid = max(max(length(l.yz * vec2(1.0, 0.85)) - 0.32, -l.y), abs(l.x) - 0.56);
  float latch = sdRoundBox(q - vec3(0.0, 0.5, 0.39), vec3(0.09, 0.12, 0.04), 0.012);
  float bands = sdBox(vec3(abs(q.x) - 0.34, q.y - 0.42, q.z), vec3(0.05, 0.44, 0.4));
  float d = min(box, lid);
  mat = lid < box ? 1.0 : 0.0;
  float iron = min(latch, bands);
  if (iron < d) { d = iron; mat = 2.0; }
  if (eExtra > 0.5) {
    float glow = sdEllipsoid(q - vec3(0.0, 0.58, 0.0), vec3(0.4, 0.12, 0.28));
    if (glow < d) { d = glow; mat = 3.0; }
  }
  return d * 0.92;
}
void entSurf(vec3 q, float mat, inout Surf s) {
  if (mat > 2.5) { s.albedo = tinted(P_SUN); s.cover = 0.4; s.glow = 0.8; return; }
  if (mat > 1.5) { s.albedo = tinted(P_BUTTER); s.cover = 0.92; return; }
  s.albedo = tinted(mix(P_UMBER, P_BARK, 0.3 + 0.4 * mat)); s.cover = 0.85;
  s.ink = max(penLine(abs(abs(q.x) - 0.34) - 0.055),
              penLine((abs(fract(q.y * 5.5 + 0.2) - 0.5)) / 5.5) * 0.45 * (1.0 - mat));
}`)
  ];

  /* ---------- 實體同步 ---------- */
  var entities = new Map();      // key -> entity
  var previewEnt = null;
  var registered = false;
  var labelBox = null;

  function hashYaw(x, z) {
    var h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
    return (h - Math.floor(h)) * Math.PI * 2;
  }
  function seedOf(x, z) {
    var h = Math.sin(x * 269.5 + z * 183.3) * 28001.8384;
    return h - Math.floor(h);
  }
  function makeEnt(kind, archId, x, y, z, radius, height) {
    return { id: 0, kind: kind, archetype: "sv_" + archId, x: x, y: y, z: z,
      yaw: hashYaw(x, z), scale: 1, grow: 1, radius: radius, height: height,
      move: 0, walk: 1, action: 0, actionT: 0, actionDur: 0.4, flash: 0,
      shade: 1, seed: seedOf(x, z), colors: [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
      extra: 0, lift: 0, ghost: false, hover: false, dead: false, gone: false,
      name: "", level: 1 };
  }
  function ensureEnt(g, key, kind, archId, x, y, z, radius, height) {
    var e = entities.get(key);
    if (e && (e.gone || e.archetype !== "sv_" + archId)) { e.gone = true; entities.delete(key); e = null; }
    if (!e) {
      e = makeEnt(kind, archId, x, y, z, radius, height);
      g.entities.add(e);
      entities.set(key, e);
    }
    e.x = x; e.y = y; e.z = z;
    return e;
  }
  function dropEnt(key) {
    var e = entities.get(key);
    if (e) { e.gone = true; entities.delete(key); }
  }

  function buildingMode(g, sv, b) {
    var st = b.state || {};
    switch (b.type) {
      case "campfire": return { mode: (st.left || 0) > 0 ? 1 : 0,
        prog: Math.max(0, Math.min(1, (st.left || 0) / 90)) };
      case "chest": {
        var idx = (sv.state.chests || []).indexOf(st);
        return { mode: sv.openChest !== null && sv.openChest !== undefined && sv.openChest === idx ? 3 : 0, prog: 0 };
      }
      case "pot": return st.ready ? { mode: 2, prog: 1 }
        : (st.cookLeft || 0) > 0 ? { mode: 1, prog: 0.5 } : { mode: 0, prog: 0 };
      case "dryingRack": case "charcoalKiln":
        return st.ready ? { mode: 2, prog: 1 }
          : (st.left || 0) > 0 ? { mode: 1, prog: 0.5 } : { mode: 0, prog: 0 };
      case "spikeTrap": return { mode: (st.cooldown || 0) > 0 ? 3 : 0,
        prog: 0, charges: st.charges === undefined ? 3 : st.charges };
      default: return { mode: 0, prog: 0 };
    }
  }

  /* ---------- 枯竭 prop（樹／石／漿果／原作寶箱） ---------- */
  var DEPLETED_MAX = 24;
  window.__svDepletedData = new Float32Array(DEPLETED_MAX * 4);
  window.__svDepletedCount = 0;
  window.__svDepletedMap = new Map();   // "tree:x,z" -> 碰撞縮放
  var harvestAnim = new Map();          // key -> 開始時間 ms
  var seenHarvested = null;
  var chestAnim = new Map();
  var seenOpenedChests = null;

  function updateDepleted(g, sv) {
    var st = sv.state, p = g.player;
    var played = p.char.played || 0;
    var entries = [];
    window.__svDepletedMap.clear();
    var harvested = st.harvested || {};
    if (!seenHarvested) seenHarvested = new Set(Object.keys(harvested));
    Object.keys(harvested).forEach(function (key) {
      var until = harvested[key];
      if (!(until > played)) { seenHarvested.delete(key); harvestAnim.delete(key); return; }
      var m = /^(tree|pine|palm|rock|bush):(-?[\d.]+),(-?[\d.]+)$/.exec(key);
      if (!m) return;
      var x = parseFloat(m[2]), z = parseFloat(m[3]);
      if (!seenHarvested.has(key)) {
        seenHarvested.add(key);
        if (Math.hypot(x - p.x, z - p.z) < 14) harvestAnim.set(key, performance.now());
      }
      var kind = m[1] === "rock" ? 1 : m[1] === "bush" ? 2 : 0;
      var total = 720 * (sv.seasonFactor || 1);
      var frac = Math.max(0, Math.min(1, 1 - (until - played) / total));
      var anim = harvestAnim.get(key);
      var w = frac;
      if (anim) {
        var t = (performance.now() - anim) / 900;
        if (t < 1) w = -Math.max(0.001, t); else harvestAnim.delete(key);
      }
      window.__svDepletedMap.set(key, kind === 2 ? 0 : kind === 1 ? 0.3 : 0.45);
      entries.push({ x: x, z: z, kind: kind, w: w, d: Math.hypot(x - p.x, z - p.z) });
    });
    /* 原作寶箱：開啟後 pal=1，換空箱殘骸 */
    if (g.world === g.overworld && g.world.forEachProp) {
      var openedNow = new Set();
      g.world.forEachProp(p.x, p.z, 70, function (prop) {
        if (!prop.def || prop.def.id !== "chest" || !(prop.pal > 0.5)) return;
        var key = "chest:" + prop.x.toFixed(1) + "," + prop.z.toFixed(1);
        openedNow.add(key);
        if (seenOpenedChests && !seenOpenedChests.has(key) &&
            Math.hypot(prop.x - p.x, prop.z - p.z) < 10) {
          chestAnim.set(key, performance.now());
        }
        var anim = chestAnim.get(key);
        var w = 1;
        if (anim) {
          var t = (performance.now() - anim) / 1300;
          if (t < 1) w = -Math.max(0.001, t); else chestAnim.delete(key);
        }
        window.__svDepletedMap.set(key, 0.25);
        entries.push({ x: prop.x, z: prop.z, kind: 3, w: w,
          d: Math.hypot(prop.x - p.x, prop.z - p.z) });
      });
      seenOpenedChests = openedNow;
    }
    entries.sort(function (a, b) { return a.d - b.d; });
    var n = Math.min(DEPLETED_MAX, entries.length);
    for (var i = 0; i < n; i++) {
      window.__svDepletedData[i * 4] = entries[i].x;
      window.__svDepletedData[i * 4 + 1] = entries[i].z;
      window.__svDepletedData[i * 4 + 2] = entries[i].kind;
      window.__svDepletedData[i * 4 + 3] = entries[i].w;
    }
    window.__svDepletedCount = n;
  }

  /* ---------- 標籤（只在靠近時） ---------- */
  function ensureLabelBox() {
    if (labelBox) return labelBox;
    labelBox = document.createElement("div");
    labelBox.id = "sv-bld-labels";
    labelBox.style.cssText = "position:fixed;inset:0;z-index:2;pointer-events:none;overflow:hidden";
    document.body.appendChild(labelBox);
    return labelBox;
  }
  function statusSuffix(b) {
    var st = b.state || {};
    if (b.type === "campfire") return (st.left || 0) > 0 ? "・燃燒中" : "・已熄滅";
    if (b.type === "pot") return st.ready ? "・已煮好" : (st.cookLeft || 0) > 0 ? "・烹煮中" : "";
    if (b.type === "dryingRack" || b.type === "charcoalKiln")
      return st.ready ? "・可領取" : (st.left || 0) > 0 ? "・運作中" : "";
    if (b.type === "spikeTrap")
      return (st.cooldown || 0) > 0 ? "・冷卻中" : "・充能 " + (st.charges === undefined ? 3 : st.charges) + "／3";
    if (b.type === "signpost") return "・" + (st.label || "基地");
    var max = MAXHP[b.type] || 100;
    if (b.hp < max * 0.35) return "・需修復";
    return "";
  }

  /* ---------- 主同步 ---------- */
  var lastSync = 0;
  function sync() {
    requestAnimationFrame(sync);
    var now = performance.now();
    /* 省電模式降頻建築／標籤同步；放置預覽保持即時 */
    var syncMs = 90;
    var g0 = window.__game;
    if (window.__svPower && !(g0 && g0.survival && g0.survival.placing))
      syncMs = window.__svPower.cfg().syncMs;
    if (now - lastSync < syncMs) return;
    lastSync = now;
    var g = window.__game;
    if (!g || !g.player || !g.survival || !g.entities) return;
    if (!registered) {
      if (!window.__svRegisterArchetype) return;
      ARCHETYPES.forEach(function (a) { window.__svRegisterArchetype(a); });
      registered = true;
    }
    var sv = g.survival, st = sv.state, p = g.player;
    var inWorld = g.world === g.overworld;
    var active = g.started && !p.dead;
    var seen = new Set();
    var labels = [];

    if (active && inWorld) {
      (st.buildings || []).forEach(function (b) {
        if (!MAXHP[b.type]) return;
        var key = "bld:" + b.id;
        seen.add(key);
        var y = g.world.surface(b.x, b.z) - 0.04;
        var e = ensureEnt(g, key, "building", b.type, b.x, y, b.z,
          RADIUS[b.type] || 0.7, LABEL_H[b.type] || 1.4);
        e.yaw = (b.yaw === undefined || b.yaw === null) ? hashYaw(b.x, b.z) : b.yaw;
        e.ghost = false; e.shade = 1;
        var m = buildingMode(g, sv, b);
        e.extra = m.mode;
        e.action = m.prog;
        e.actionT = m.charges === undefined ? 0 : m.charges;
        e.walk = Math.max(0.02, Math.min(1, b.hp / (MAXHP[b.type] || 100)));
        e.hover = sv.nearBuilding === b;
        e.colors[0] = [1, 1, 1];
        var d = Math.hypot(b.x - p.x, b.z - p.z);
        if (d < 9 && !sv.placing && !document.body.classList.contains("sv-modal-open") &&
            !document.body.classList.contains("sv-drawer-open")) {
          labels.push({ x: b.x, y: y + (LABEL_H[b.type] || 1.4), z: b.z,
            text: sv.bName(b.type) + statusSuffix(b) });
        }
      });

      /* 放置預覽：同一模型，染色提示可否放置 */
      if (sv.placing && sv.placePos && MAXHP[sv.placing]) {
        var key2 = "preview";
        seen.add(key2);
        var px = sv.placePos.x, pz = sv.placePos.z;
        var pe = ensureEnt(g, key2, "building", sv.placing, px,
          g.world.surface(px, pz) - 0.04, pz, RADIUS[sv.placing] || 0.7,
          LABEL_H[sv.placing] || 1.4);
        pe.yaw = (sv.placeYaw === undefined || sv.placeYaw === null)
          ? hashYaw(px, pz) : sv.placeYaw;
        pe.extra = sv.placing === "campfire" ? 1 : 0;
        pe.action = 1; pe.walk = 1;
        var valid = sv.placeValid ? sv.placeValid() : true;
        pe.hover = !valid;
        pe.ghost = true;
        pe.shade = 0.62;
        pe.colors[0] = valid ? [0.55, 1.15, 0.55] : [1.2, 0.45, 0.42];
        pe.flash = 0.5;
      }

      /* 群落採集節點（由 survival-ext 暴露，含枯竭狀態） */
      (window.__svNodes || []).forEach(function (n) {
        var archId = { mushroom: "nodeMushroom", gold: "nodeGold",
          reed: "nodeReed", fish: "nodeFish" }[n.kind];
        if (!archId) return;
        if (n.depleted && n.kind === "fish") return;
        var key3 = "node:" + n.key;
        seen.add(key3);
        var ne = ensureEnt(g, key3, "node", archId, n.x,
          g.world.surface(n.x, n.z) - 0.04, n.z, 0.55, 1.2);
        ne.extra = n.depleted ? 1 : 0;
        ne.walk = 1; ne.colors[0] = [1, 1, 1];
      });

      /* 廢棄寶箱 */
      (st.suspChests || []).forEach(function (c, i) {
        var key4 = "susp:" + i;
        seen.add(key4);
        var ce = ensureEnt(g, key4, "node", "lootChest", c.x,
          g.world.surface(c.x, c.z) - 0.04, c.z, 0.62, 1.0);
        if (c.opened) {
          if (!c._svOpenAt) c._svOpenAt = now;
          ce.extra = now - c._svOpenAt < 1400 ? 1 : 2;
        } else { ce.extra = 0; c._svOpenAt = 0; }
        ce.walk = 1; ce.colors[0] = [1, 1, 1];
      });

      updateDepleted(g, sv);
    } else if (active && !inWorld) {
      window.__svDepletedCount = 0;
      window.__svDepletedMap.clear();
      var dc2 = window.__svDungeonChest;
      if (dc2 && dc2.x !== undefined) {
        seen.add("dungeonChest");
        var de2 = ensureEnt(g, "dungeonChest", "node", "lootChest", dc2.x,
          g.world.surface(dc2.x, dc2.z) - 0.04, dc2.z, 0.62, 1.0);
        if (!dc2.available) {
          if (!dc2._openAt) dc2._openAt = now;
          de2.extra = now - dc2._openAt < 1400 ? 1 : 2;
        } else { de2.extra = 0; dc2._openAt = 0; }
        de2.walk = 1; de2.colors[0] = [1, 1, 1];
      }
      var dm2 = window.__svDungeonMineral;
      if (dm2 && dm2.x !== undefined) {
        seen.add("dungeonMineral");
        var me2 = ensureEnt(g, "dungeonMineral", "node", "nodeGold", dm2.x,
          g.world.surface(dm2.x, dm2.z) - 0.04, dm2.z, 0.6, 1.2);
        me2.extra = dm2.available ? 0 : 1;
        me2.walk = 1; me2.colors[0] = [1, 1, 1];
      }
    } else {
      window.__svDepletedCount = 0;
      window.__svDepletedMap.clear();
    }

    /* 移除已消失／切換區域的實體 */
    Array.from(entities.keys()).forEach(function (key) {
      if (!seen.has(key)) dropEnt(key);
    });

    /* 標籤渲染 */
    var box = ensureLabelBox();
    if (!active || !labels.length || !g.camera) {
      if (box.innerHTML) box.innerHTML = "";
      return;
    }
    var html = labels.map(function (l) {
      var pr = g.camera.project(l.x, l.y, l.z);
      if (!pr || pr.x < 0.02 || pr.x > 0.98 || pr.y < 0.04 || pr.y > 0.96) return "";
      return '<div class="sv-marker" style="left:' + (pr.x * innerWidth).toFixed(0) +
        "px;top:" + (pr.y * innerHeight).toFixed(0) + 'px">' + l.text + "</div>";
    }).join("");
    if (box._html !== html) { box.innerHTML = html; box._html = html; }
  }
  requestAnimationFrame(sync);
})();
