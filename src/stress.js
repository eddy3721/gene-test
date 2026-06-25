import { synthesize, collapseProbability } from "./synthesize.js";
import { MATERIALS } from "./materials.js";
import { CHAOS_THRESHOLD, CHAOS_FULL } from "./races.js";
import { BIOMES, spawnCreature, harvest, dropLoot, listBiomeIds } from "./biomes.js";

// === 簡單 seedable RNG (mulberry32) ===
function makeRng(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// === 採樣器 ===
// 模式 a: random — 均勻隨機抽 20 個素材 (舊行為, 不模擬地圖)
// 模式 b: player — 模擬玩家在 3 個 biome 漫遊, 50% 採集 50% 戰鬥, 累積 20 個素材
function sampleRandom(rng) {
  const ids = Object.keys(MATERIALS);
  const out = [];
  for (let j = 0; j < 20; j++) out.push(ids[Math.floor(rng() * ids.length)]);
  return out;
}

function samplePlayer(rng, biomeCount = 3) {
  const biomeIds = listBiomeIds();
  const route = [];
  for (let i = 0; i < biomeCount; i++) {
    route.push(biomeIds[Math.floor(rng() * biomeIds.length)]);
  }
  const out = [];
  let safety = 0;
  while (out.length < 20 && safety++ < 200) {
    const bid = route[Math.floor(rng() * route.length)];
    const strNoise = rng();
    const abuNoise = rng();
    if (rng() < 0.5) {
      const h = harvest(bid, abuNoise, rng);
      if (h) out.push(h.id);
    } else {
      const c = spawnCreature(bid, strNoise, rng);
      if (c) {
        const drop = dropLoot(c, rng);
        if (drop) out.push(drop);
      }
    }
  }
  return out;
}

// === 壓力測試核心 ===
function runStress(n, seed, mode = "player") {
  const rng = seed === null ? Math.random : makeRng(seed);
  const sampler = mode === "random" ? sampleRandom : samplePlayer;

  const stats = {
    n,
    mode,
    collapsed: 0,
    byRace: {},
    bySpecies: {},
    byTrait: {},
    traitCounts: [0, 0, 0, 0, 0],
    chaosSamples: [],
    atks: [],
    hps: [],
    mps: [],
    chaosBuckets: new Array(25).fill(0),
    collapsedByBucket: new Array(25).fill(0),
  };

  const t0 = performance.now();
  for (let i = 0; i < n; i++) {
    const sample = sampler(rng);
    const { creature, debug } = synthesize(sample, { rng });

    const c = Math.max(0, debug.chaos.total);
    const bucket = Math.min(24, Math.floor(c / 25));
    stats.chaosBuckets[bucket]++;
    stats.chaosSamples.push(debug.chaos.total);

    if (creature.collapsed) {
      stats.collapsed++;
      stats.collapsedByBucket[bucket]++;
    }
    stats.byRace[creature.race] = (stats.byRace[creature.race] || 0) + 1;
    if (debug.species_recipe) {
      const id = debug.species_recipe.id;
      stats.bySpecies[id] = (stats.bySpecies[id] || 0) + 1;
    }
    for (const t of debug.trait_recipes) {
      stats.byTrait[t.id] = (stats.byTrait[t.id] || 0) + 1;
    }
    stats.traitCounts[Math.min(creature.traits.length, 4)]++;
    stats.atks.push(creature.stats.atk || 0);
    stats.hps.push(creature.stats.hp || 0);
    stats.mps.push(creature.stats.mp || 0);
  }
  stats.elapsed = (performance.now() - t0) / 1000;
  return stats;
}

// === SVG 工具 ===
function svg(tag, attrs = {}, text) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text != null) el.textContent = text;
  return el;
}
function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
function pct(arr, p) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length * p)];
}
function avg(arr) { return arr.reduce((s, v) => s + v, 0) / arr.length; }

// === 圖 1: Chaos 分布 + 崩壞率 ===
function renderChaosChart(container, stats) {
  clear(container);
  const W = 720, H = 280, pad = { top: 20, right: 50, bottom: 30, left: 40 };
  const innerW = W - pad.left - pad.right, innerH = H - pad.top - pad.bottom;
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}` });

  const maxBucket = Math.max(...stats.chaosBuckets);
  const bucketW = innerW / stats.chaosBuckets.length;

  // grid
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (innerH / 4) * i;
    root.appendChild(svg("line", { x1: pad.left, x2: pad.left + innerW, y1: y, y2: y, class: "grid-line" }));
  }

  // bars: 樣本數
  for (let i = 0; i < stats.chaosBuckets.length; i++) {
    const v = stats.chaosBuckets[i];
    if (v === 0) continue;
    const h = (v / maxBucket) * innerH;
    root.appendChild(svg("rect", {
      x: pad.left + bucketW * i + 1, y: pad.top + innerH - h,
      width: bucketW - 2, height: h, fill: "#5a8aca", opacity: "0.7",
    }));
  }

  // line: 崩壞率
  const pts = [];
  for (let i = 0; i < stats.chaosBuckets.length; i++) {
    const total = stats.chaosBuckets[i];
    if (total < 5) continue;
    const rate = stats.collapsedByBucket[i] / total;
    const x = pad.left + bucketW * (i + 0.5);
    const y = pad.top + innerH - rate * innerH;
    pts.push(`${x},${y}`);
    root.appendChild(svg("circle", { cx: x, cy: y, r: 3, fill: "#ff6a6a" }));
  }
  if (pts.length > 1) {
    root.appendChild(svg("polyline", { points: pts.join(" "), fill: "none", stroke: "#ff6a6a", "stroke-width": "1.5" }));
  }

  // 閾值線
  const thrX = pad.left + (CHAOS_THRESHOLD / 25) * bucketW;
  const fullX = pad.left + (CHAOS_FULL / 25) * bucketW;
  root.appendChild(svg("line", { x1: thrX, x2: thrX, y1: pad.top, y2: pad.top + innerH, stroke: "#ffd54a", "stroke-dasharray": "3,3" }));
  root.appendChild(svg("text", { x: thrX + 3, y: pad.top + 12, class: "label", fill: "#ffd54a" }, `閾值 ${CHAOS_THRESHOLD}`));
  root.appendChild(svg("line", { x1: fullX, x2: fullX, y1: pad.top, y2: pad.top + innerH, stroke: "#ff6a6a", "stroke-dasharray": "3,3" }));
  root.appendChild(svg("text", { x: fullX + 3, y: pad.top + 12, class: "label", fill: "#ff6a6a" }, `滿崩 ${CHAOS_FULL}`));

  // X 軸標籤
  for (let i = 0; i <= 4; i++) {
    const val = (i * 600 / 4);
    const x = pad.left + (val / 25) * bucketW;
    root.appendChild(svg("text", { x, y: H - 12, "text-anchor": "middle", class: "axis" }, val));
  }
  // Y 軸標籤
  root.appendChild(svg("text", { x: 8, y: pad.top + 8, class: "axis" }, "樣本"));
  root.appendChild(svg("text", { x: W - 8, y: pad.top + 8, "text-anchor": "end", class: "axis", fill: "#ff6a6a" }, "100%"));
  root.appendChild(svg("text", { x: W - 8, y: pad.top + innerH + 4, "text-anchor": "end", class: "axis", fill: "#ff6a6a" }, "0%"));

  container.appendChild(root);
}

// === 圖 2: 種族水平 bar ===
function renderRaceChart(container, stats) {
  clear(container);
  const entries = Object.entries(stats.byRace).sort((a, b) => b[1] - a[1]);
  const rows = entries.length;
  const rowH = 22;
  const labelW = 110, padR = 60;
  const W = 720, H = rows * rowH + 20;
  const barW = W - labelW - padR;
  const max = Math.max(...entries.map((e) => e[1]));
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}` });

  entries.forEach(([race, n], i) => {
    const y = 10 + i * rowH;
    const w = (n / max) * barW;
    const color = race === "不可名狀之畸形種" ? "#a85a5a" : "#7a9adc";
    root.appendChild(svg("text", { x: labelW - 6, y: y + 14, "text-anchor": "end", class: "label" }, race));
    root.appendChild(svg("rect", { x: labelW, y: y + 4, width: w, height: rowH - 8, fill: color, rx: 2 }));
    root.appendChild(svg("text", { x: labelW + w + 6, y: y + 14, class: "value" }, `${n}  (${(n / stats.n * 100).toFixed(1)}%)`));
  });
  container.appendChild(root);
}

// === 圖 3: 詞條 / 配方 bar ===
function renderRecipeChart(container, stats) {
  clear(container);
  const allEntries = [
    ...Object.entries(stats.bySpecies).map(([id, n]) => ({ id, n, kind: "species" })),
    ...Object.entries(stats.byTrait).map(([id, n]) => ({ id, n, kind: "trait" })),
  ];

  if (allEntries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "本次測試未觸發任何配方/詞條";
    container.appendChild(empty);
    return;
  }

  allEntries.sort((a, b) => b.n - a.n);
  const rows = allEntries.length;
  const rowH = 26;
  const labelW = 180, padR = 80;
  const W = 720, H = rows * rowH + 20;
  const barW = W - labelW - padR;
  const max = Math.max(...allEntries.map((e) => e.n));
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}` });

  allEntries.forEach((e, i) => {
    const y = 10 + i * rowH;
    const w = (e.n / max) * barW;
    const color = e.kind === "species" ? "#c4a8ff" : "#7adc9a";
    const tag = e.kind === "species" ? "物種" : "詞條";
    root.appendChild(svg("text", { x: labelW - 6, y: y + 16, "text-anchor": "end", class: "label" }, `[${tag}] ${e.id}`));
    root.appendChild(svg("rect", { x: labelW, y: y + 5, width: w, height: rowH - 10, fill: color, rx: 2 }));
    root.appendChild(svg("text", { x: labelW + w + 6, y: y + 16, class: "value" }, `${e.n}  (${(e.n / stats.n * 100).toFixed(2)}%)`));
  });
  container.appendChild(root);
}

// === 圖 4: 數值分布 (atk / hp / mp 並排) ===
function renderStatChart(container, stats) {
  clear(container);
  const W = 720, H = 220, pad = { top: 20, right: 10, bottom: 30, left: 30 };
  const colW = (W - pad.left - pad.right) / 3;
  const innerH = H - pad.top - pad.bottom;
  const root = svg("svg", { viewBox: `0 0 ${W} ${H}` });

  const series = [
    { name: "atk", data: stats.atks, color: "#ff8a5a" },
    { name: "hp", data: stats.hps, color: "#5adc7a" },
    { name: "mp", data: stats.mps, color: "#5aaadc" },
  ];

  series.forEach((s, idx) => {
    const x0 = pad.left + colW * idx;
    const max = Math.max(...s.data);
    const min = Math.min(0, Math.min(...s.data));
    const bins = 20;
    const range = (max - min) || 1;
    const binSize = range / bins;
    const hist = new Array(bins).fill(0);
    for (const v of s.data) {
      const b = Math.min(bins - 1, Math.floor((v - min) / binSize));
      hist[b]++;
    }
    const histMax = Math.max(...hist);
    const innerW = colW - 8;
    const barW = innerW / bins;

    // bars
    hist.forEach((v, i) => {
      const h = (v / histMax) * innerH;
      root.appendChild(svg("rect", {
        x: x0 + i * barW + 1, y: pad.top + innerH - h,
        width: barW - 1, height: h, fill: s.color, opacity: "0.75",
      }));
    });
    // 標題與統計
    root.appendChild(svg("text", { x: x0 + colW / 2, y: 14, "text-anchor": "middle", class: "value", fill: s.color }, s.name.toUpperCase()));
    root.appendChild(svg("text", { x: x0, y: H - 14, class: "axis" }, `min=${Math.round(min)}`));
    root.appendChild(svg("text", { x: x0 + colW / 2, y: H - 14, "text-anchor": "middle", class: "axis" },
      `avg=${Math.round(avg(s.data))}  p95=${Math.round(pct(s.data, 0.95))}`));
    root.appendChild(svg("text", { x: x0 + colW - 4, y: H - 14, "text-anchor": "end", class: "axis" }, `max=${Math.round(max)}`));
  });

  container.appendChild(root);
}

// === Summary 字串 ===
function renderSummaries(stats) {
  const cAvg = Math.round(avg(stats.chaosSamples));
  const cMax = Math.max(...stats.chaosSamples);
  const cP50 = pct(stats.chaosSamples, 0.5);
  document.getElementById("sum-chaos").innerHTML =
    `總崩壞率 <b>${(stats.collapsed / stats.n * 100).toFixed(1)}%</b> ｜ chaos avg=${cAvg} p50=${cP50} max=${cMax}`;

  const races = Object.keys(stats.byRace).length;
  const alive = stats.n - stats.collapsed;
  document.getElementById("sum-race").innerHTML =
    `共 <b>${races}</b> 種結果 ｜ 活下來 <b>${alive}</b> 隻 (${(alive / stats.n * 100).toFixed(1)}%)`;

  const speciesN = Object.values(stats.bySpecies).reduce((s, v) => s + v, 0);
  const traitN = Object.values(stats.byTrait).reduce((s, v) => s + v, 0);
  document.getElementById("sum-recipe").innerHTML =
    `物種配方 <b>${speciesN}</b> 次 ｜ 詞條觸發 <b>${traitN}</b> 次 ｜ ` +
    `成品 0/1/2/3+ 詞條: ${stats.traitCounts[0]} / ${stats.traitCounts[1]} / ${stats.traitCounts[2]} / ${stats.traitCounts[3] + stats.traitCounts[4]}`;

  document.getElementById("sum-stat").innerHTML =
    `atk avg=${Math.round(avg(stats.atks))} max=${Math.max(...stats.atks)} ｜ ` +
    `hp avg=${Math.round(avg(stats.hps))} max=${Math.max(...stats.hps)} ｜ ` +
    `mp avg=${Math.round(avg(stats.mps))} max=${Math.max(...stats.mps)}`;
}

// === 綁定 ===
async function runAndRender() {
  const btn = document.getElementById("run");
  const meta = document.getElementById("meta");
  btn.disabled = true;
  meta.textContent = "執行中…";

  await new Promise((r) => setTimeout(r, 30)); // 讓 UI 有時間更新

  const n = parseInt(document.getElementById("n").value, 10);
  const seedRaw = document.getElementById("seed").value.trim();
  const seed = seedRaw ? parseInt(seedRaw, 10) : null;
  const mode = document.getElementById("mode").value;

  const stats = runStress(n, seed, mode);

  renderChaosChart(document.getElementById("chart-chaos"), stats);
  renderRaceChart(document.getElementById("chart-race"), stats);
  renderRecipeChart(document.getElementById("chart-recipe"), stats);
  renderStatChart(document.getElementById("chart-stat"), stats);
  renderSummaries(stats);

  const modeName = mode === "player" ? "模擬玩家" : "均勻隨機";
  meta.textContent = `n=${n} ｜ ${modeName} ｜ seed=${seed ?? "random"} ｜ 耗時 ${stats.elapsed.toFixed(2)}s`;
  btn.disabled = false;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("run").onclick = runAndRender;
});
