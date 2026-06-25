// 配方分兩類:
//   kind = "species" — 物種覆蓋型, 極稀有, 鎖死物種與技能. 同次合成只取 priority 最高的一個.
//   kind = "trait"   — 詞條注入型, 可疊加. base race 由多數決決定, 詞條附加技能/被動/數值.
//                     超過 MAX_TRAITS 時保留 priority 最高的 N 個. 每個詞條會增加 chaos_cost.
//
// trait 物件結構:
//   { name, skills?, passives?, stats_bonus?, text_tags? }
// customApply(creature, ctx) — 可選, 用於需要動態資料 (如 PvP 對手名稱) 的詞條.

function countOf(materialList, id) {
  const m = materialList.find((m) => m.id === id);
  return m ? m.count : 0;
}

function totalCount(materialList) {
  return materialList.reduce((s, m) => s + m.count, 0);
}

function stackSumMultiplier(count) {
  const ms = [1.0, 0.7, 0.5];
  let sum = 0;
  for (let i = 0; i < count; i++) sum += i < 3 ? ms[i] : 0.3;
  return sum;
}

export const RECIPES = [
  // ==================== A 類: 物種覆蓋型 ====================
  {
    id: "moonlight_steel_wolf",
    kind: "species",
    name: "月下鋼鐵魔狼",
    type: "古法秘方",
    priority: 1000,
    chaos_policy: "bypass",
    check(mats) {
      if (totalCount(mats) !== 20) return false;
      if (mats.length !== 3) return false;
      return (
        countOf(mats, "moonlight_grass") === 7 &&
        countOf(mats, "pure_iron_ore") === 5 &&
        countOf(mats, "swamp_blood") === 8
      );
    },
    apply(creature) {
      creature.race = "月下鋼鐵魔狼";
      creature.legendary = true;
      creature.stats.atk = (creature.stats.atk || 0) + 60;
      creature.stats.hp = (creature.stats.hp || 0) + 120;
      creature.stats.mp = (creature.stats.mp || 0) + 30;
      creature.skills.push("月蝕之嚎", "鋼鐵之軀");
      creature.text_tags.push("月下", "鋼鐵", "傳說");
    },
  },

  // ==================== B 類: 詞條注入型 ====================
  {
    id: "vampire_bloodline",
    kind: "trait",
    type: "催化劑",
    priority: 400,
    chaos_cost: 25,
    trait: {
      name: "深淵血脈",
      skills: ["不朽軀殼", "深淵汲取"],
      stats_bonus: { atk: 15, hp: 30 },
      text_tags: ["深淵", "古老"],
    },
    check(mats) {
      if (countOf(mats, "vampire_fang") < 1) return false;
      let darkOthers = 0;
      for (const m of mats) {
        if (m.id === "vampire_fang") continue;
        const tagVal = m.data.tags?.["黑暗"] || 0;
        darkOthers += tagVal * stackSumMultiplier(m.count);
      }
      return darkOthers >= 25;
    },
  },

  {
    id: "steam_core",
    kind: "trait",
    type: "元素共鳴",
    priority: 500,
    chaos_cost: 20,
    trait: {
      name: "蒸汽核心",
      skills: ["蒸氣裝甲", "高壓噴射"],
      stats_bonus: { hp: 50, atk: 10 },
      text_tags: ["蒸汽", "構造"],
    },
    check(_, totals) {
      return (totals.tags["水"] || 0) >= 22 && (totals.tags["火"] || 0) >= 22;
    },
  },

  {
    id: "forest_lord",
    kind: "trait",
    type: "棲息共鳴",
    priority: 450,
    chaos_cost: 15,
    trait: {
      name: "林地之主",
      skills: ["林中潛行", "翠葉迴響"],
      stats_bonus: { hp: 25, mp: 15 },
      text_tags: ["林地", "翠綠"],
    },
    check(_, totals) {
      return (totals.tags["林地"] || 0) >= 20;
    },
  },

  {
    id: "predator_instinct",
    kind: "trait",
    type: "食物鏈",
    priority: 420,
    chaos_cost: 12,
    trait: {
      name: "掠食者本能",
      skills: ["致命撲擊"],
      stats_bonus: { atk: 20 },
      text_tags: ["掠食", "凶猛"],
    },
    check(_, totals) {
      return (totals.tags["肉食"] || 0) >= 18;
    },
  },

  {
    id: "swamp_overlord",
    kind: "trait",
    type: "棲息共鳴",
    priority: 430,
    chaos_cost: 10,
    trait: {
      name: "沼澤之王",
      skills: ["瘴氣彌漫", "腐爛之觸"],
      stats_bonus: { hp: 15, mp: 15 },
      text_tags: ["沼澤", "瘴氣"],
    },
    check(_, totals) {
      return (totals.tags["沼澤"] || 0) >= 15;
    },
  },

  {
    id: "hive_mind",
    kind: "trait",
    type: "行為共鳴",
    priority: 440,
    chaos_cost: 12,
    trait: {
      name: "群體共生",
      skills: ["蜂群召喚", "群體意識"],
      stats_bonus: { mp: 20, hp: 10 },
      text_tags: ["群體", "蜂巢"],
    },
    check(_, totals) {
      return (totals.tags["群體"] || 0) >= 15;
    },
  },

  {
    id: "titan_force",
    kind: "trait",
    type: "體型共鳴",
    priority: 460,
    chaos_cost: 18,
    trait: {
      name: "巨型壓制",
      skills: ["大地踐踏"],
      stats_bonus: { hp: 30, atk: 15 },
      text_tags: ["巨型", "壓制"],
    },
    check(_, totals) {
      return (totals.tags["巨型"] || 0) >= 12;
    },
  },
];
