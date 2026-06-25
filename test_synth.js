import { synthesize } from "./src/synthesize.js";
import { MATERIALS } from "./src/materials.js";
import { RECIPES } from "./src/recipes.js";

const vampire = RECIPES.find((r) => r.id === "vampire_bloodline");
console.log("真祖血脈門檻:", vampire.check.toString().match(/darkOthers >= \d+/)?.[0]);

// 場景 1: 玩家主動湊真祖血脈
const vampireRun = synthesize([
  "vampire_fang",
  ...Array(3).fill("swamp_blood"),
  ...Array(5).fill("forest_owl_claw"),
  ...Array(3).fill("deep_sea_anglerfish_lantern"),
  ...Array(5).fill("stabilizer_stone"),
  ...Array(3).fill("cleansing_spring"),
]);
console.log("\n=== 玩家湊真祖 ===");
console.log("dark:", vampireRun.debug.totals.tags["黑暗"]);
console.log("chaos:", vampireRun.debug.chaos.total);
console.log("traits:", vampireRun.creature.traits.map((t) => t.name));
console.log("race:", vampireRun.creature.race);

// 場景 2: 玩家漫遊林地系生態 → 觸發林地之主
const forestRun = synthesize([
  ...Array(3).fill("forest_fern_leaf"),
  ...Array(3).fill("forest_pine_resin"),
  ...Array(2).fill("forest_sika_deer_antler"),
  ...Array(2).fill("rainforest_mycelium"),
  ...Array(2).fill("rainforest_man_eater_vine"),
  ...Array(2).fill("verdant_hill_clover"),
  ...Array(2).fill("verdant_hill_treant_branch"),
  ...Array(2).fill("verdant_hill_acorn"),
  ...Array(2).fill("stabilizer_stone"),
]);
console.log("\n=== 玩家漫遊林地 (林地之主) ===");
console.log("林地:", forestRun.debug.totals.tags["林地"]);
console.log("chaos:", forestRun.debug.chaos.total);
console.log("traits:", forestRun.creature.traits.map((t) => t.name));
console.log("race:", forestRun.creature.race);

// 場景 3: 壓力測試 10000 次
const ids = Object.keys(MATERIALS);
const stats = { collapsed: 0, byTrait: {}, traitCounts: [0, 0, 0, 0, 0], byRace: {} };
const t0 = Date.now();
for (let i = 0; i < 10000; i++) {
  const s = [];
  for (let j = 0; j < 20; j++) s.push(ids[Math.floor(Math.random() * ids.length)]);
  const { creature, debug } = synthesize(s);
  if (creature.collapsed) stats.collapsed++;
  stats.byRace[creature.race] = (stats.byRace[creature.race] || 0) + 1;
  for (const t of debug.trait_recipes) stats.byTrait[t.id] = (stats.byTrait[t.id] || 0) + 1;
  stats.traitCounts[Math.min(creature.traits.length, 4)]++;
}
console.log("\n=== 壓力測試 10000 ===");
console.log("耗時:", (Date.now() - t0) / 1000, "s");
console.log("崩壞率:", (stats.collapsed / 100).toFixed(1) + "%");
console.log("詞條觸發:", stats.byTrait);
console.log("成品詞條分布:", { "0": stats.traitCounts[0], "1": stats.traitCounts[1], "2": stats.traitCounts[2], "3+": stats.traitCounts[3] + stats.traitCounts[4] });
console.log("種族 top:", Object.entries(stats.byRace).sort((a, b) => b[1] - a[1]).slice(0, 5));
