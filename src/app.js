import { MATERIALS } from "./materials.js";
import { synthesize } from "./synthesize.js";

const MAX_SLOTS = 20;
const state = {
  slots: [], // array of material ids
};

// === 渲染 ===

const SOURCE_LABEL = {
  pve_boss: "PvE Boss",
  pve_drop: "PvE 掉落",
  gather: "採集",
  pvp: "PvP",
  pvp_special: "PvP 特殊",
};

function renderMaterials() {
  const root = document.getElementById("materials");
  const groups = {};
  for (const [id, m] of Object.entries(MATERIALS)) {
    const g = m.source;
    (groups[g] ||= []).push({ id, ...m });
  }
  root.innerHTML = "";
  for (const [src, list] of Object.entries(groups)) {
    const section = document.createElement("div");
    section.className = "mat-section";
    section.innerHTML = `<h3>${SOURCE_LABEL[src] || src}</h3>`;
    const grid = document.createElement("div");
    grid.className = "mat-grid";
    for (const m of list) {
      const card = document.createElement("button");
      card.className = "mat-card";
      card.title = `tags: ${JSON.stringify(m.tags)}\nstats: ${JSON.stringify(m.stats)}\ngenes: ${JSON.stringify(m.genes)}\nchaos: ${m.chaos}`;
      card.innerHTML = `<div class="mat-name">${m.name}</div><div class="mat-chaos">混亂 ${m.chaos}</div>`;
      card.onclick = () => addSlot(m.id);
      grid.appendChild(card);
    }
    section.appendChild(grid);
    root.appendChild(section);
  }
}

function renderSlots() {
  const root = document.getElementById("slots");
  document.getElementById("slot-count").textContent = state.slots.length;

  // Group by id with counts
  const grouped = new Map();
  for (const id of state.slots) grouped.set(id, (grouped.get(id) || 0) + 1);

  root.innerHTML = "";
  if (grouped.size === 0) {
    root.innerHTML = '<div class="empty">(尚未放入素材)</div>';
    return;
  }
  for (const [id, count] of grouped) {
    const m = MATERIALS[id];
    const row = document.createElement("div");
    row.className = "slot-row";
    row.innerHTML = `
      <span class="slot-name">${m.name}</span>
      <span class="slot-count">×${count}</span>
      <button class="slot-minus">-</button>
      <button class="slot-plus">+</button>
    `;
    row.querySelector(".slot-minus").onclick = () => removeSlot(id);
    row.querySelector(".slot-plus").onclick = () => addSlot(id);
    root.appendChild(row);
  }
}

function renderResult(result) {
  const root = document.getElementById("result");
  if (!result) {
    root.textContent = "(尚未合成)";
    return;
  }
  const { creature, debug } = result;
  const txt = [
    "═══ 文本輸出 ═══",
    creature.text,
    "",
    "═══ 生物資料 ═══",
    JSON.stringify(creature, null, 2),
    "",
    "═══ Debug ═══",
    JSON.stringify(debug, null, 2),
  ].join("\n");
  root.textContent = txt;
}

// === 操作 ===

function addSlot(id) {
  if (state.slots.length >= MAX_SLOTS) return;
  state.slots.push(id);
  renderSlots();
}

function removeSlot(id) {
  const idx = state.slots.lastIndexOf(id);
  if (idx >= 0) state.slots.splice(idx, 1);
  renderSlots();
}

function clearSlots() {
  state.slots = [];
  renderSlots();
  renderResult(null);
}

function randomFill() {
  const ids = Object.keys(MATERIALS);
  state.slots = [];
  for (let i = 0; i < MAX_SLOTS; i++) {
    state.slots.push(ids[Math.floor(Math.random() * ids.length)]);
  }
  renderSlots();
}

function doSynthesize() {
  if (state.slots.length === 0) {
    alert("請至少放入一個素材");
    return;
  }
  try {
    const result = synthesize(state.slots);
    renderResult(result);
  } catch (e) {
    document.getElementById("result").textContent = `錯誤: ${e.message}\n${e.stack}`;
  }
}

// === 壓力測試 ===

function runStressTest(n = 10000) {
  const ids = Object.keys(MATERIALS);
  const stats = {
    total: 0,
    collapsed: 0,
    legendary: 0,
    byRace: {},
    bySpecies: {},
    byTrait: {},
    traitCounts: [0, 0, 0, 0], // 0, 1, 2, 3+ 詞條的合成數
    maxAtk: 0,
    maxHp: 0,
    maxMp: 0,
    chaosOver: 0,
  };

  const t0 = performance.now();
  for (let i = 0; i < n; i++) {
    const sample = [];
    for (let j = 0; j < MAX_SLOTS; j++) {
      sample.push(ids[Math.floor(Math.random() * ids.length)]);
    }
    const { creature, debug } = synthesize(sample);
    stats.total++;
    if (creature.collapsed) stats.collapsed++;
    if (creature.legendary) stats.legendary++;
    stats.byRace[creature.race] = (stats.byRace[creature.race] || 0) + 1;
    if (debug.species_recipe) {
      const k = debug.species_recipe.id;
      stats.bySpecies[k] = (stats.bySpecies[k] || 0) + 1;
    }
    for (const t of debug.trait_recipes) {
      stats.byTrait[t.id] = (stats.byTrait[t.id] || 0) + 1;
    }
    const tCount = Math.min(creature.traits.length, 3);
    stats.traitCounts[tCount]++;
    if ((creature.stats.atk || 0) > stats.maxAtk) stats.maxAtk = creature.stats.atk;
    if ((creature.stats.hp || 0) > stats.maxHp) stats.maxHp = creature.stats.hp;
    if ((creature.stats.mp || 0) > stats.maxMp) stats.maxMp = creature.stats.mp;
    if (debug.totals.chaos > 300) stats.chaosOver++;
  }
  const elapsed = ((performance.now() - t0) / 1000).toFixed(2);

  const summary = [
    `═══ 壓力測試 (${n} 次, 耗時 ${elapsed}s) ═══`,
    "",
    `崩壞率: ${((stats.collapsed / n) * 100).toFixed(1)}%  (${stats.collapsed}/${n})`,
    `傳說率: ${((stats.legendary / n) * 100).toFixed(2)}%  (${stats.legendary}/${n})`,
    `混亂值 >300 比率: ${((stats.chaosOver / n) * 100).toFixed(1)}%`,
    "",
    `數值上限: atk=${stats.maxAtk}  hp=${stats.maxHp}  mp=${stats.maxMp}`,
    "",
    "── 種族分布 ──",
    ...Object.entries(stats.byRace)
      .sort((a, b) => b[1] - a[1])
      .map(([r, c]) => `  ${r}: ${c}  (${((c / n) * 100).toFixed(1)}%)`),
  ];
  summary.push(
    "",
    "── 詞條數量分布 ──",
    `  0 詞條: ${stats.traitCounts[0]}  (${((stats.traitCounts[0] / n) * 100).toFixed(1)}%)`,
    `  1 詞條: ${stats.traitCounts[1]}  (${((stats.traitCounts[1] / n) * 100).toFixed(1)}%)`,
    `  2 詞條: ${stats.traitCounts[2]}  (${((stats.traitCounts[2] / n) * 100).toFixed(1)}%)`,
    `  3 詞條: ${stats.traitCounts[3]}  (${((stats.traitCounts[3] / n) * 100).toFixed(1)}%)`,
  );
  if (Object.keys(stats.bySpecies).length) {
    summary.push("", "── 物種配方觸發 ──");
    for (const [r, c] of Object.entries(stats.bySpecies)) {
      summary.push(`  ${r}: ${c}  (${((c / n) * 100).toFixed(3)}%)`);
    }
  }
  if (Object.keys(stats.byTrait).length) {
    summary.push("", "── 詞條觸發 ──");
    for (const [r, c] of Object.entries(stats.byTrait)) {
      summary.push(`  ${r}: ${c}  (${((c / n) * 100).toFixed(2)}%)`);
    }
  }

  document.getElementById("result").textContent = summary.join("\n");
}

// === 綁定 ===

document.addEventListener("DOMContentLoaded", () => {
  renderMaterials();
  renderSlots();
  renderResult(null);
  document.getElementById("btn-synthesize").onclick = doSynthesize;
  document.getElementById("btn-clear").onclick = clearSlots;
  document.getElementById("btn-random").onclick = randomFill;
  document.getElementById("btn-stress").onclick = () => runStressTest(10000);
});
