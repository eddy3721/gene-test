import { MATERIALS } from "./materials.js";
import { RECIPES } from "./recipes.js";
import {
  BASE_RACES,
  ELEMENT_SUBTAGS,
  RACE_PRIORITY,
  RACE_AFFINITY,
  GENE_THRESHOLDS,
  STACK_MULTIPLIERS,
  STACK_TAIL,
  STAT_SOFT_CAP,
  STAT_OVERFLOW_RATE,
  CHAOS_THRESHOLD,
  CHAOS_FULL,
  CHAOS_MAX_PROB,
  MAX_TRAITS,
} from "./races.js";

// === 工具 ===

function stackSumMultiplier(count) {
  let sum = 0;
  for (let i = 0; i < count; i++) {
    sum += i < STACK_MULTIPLIERS.length ? STACK_MULTIPLIERS[i] : STACK_TAIL;
  }
  return sum;
}

function groupByCount(materialIds) {
  const map = new Map();
  for (const id of materialIds) {
    map.set(id, (map.get(id) || 0) + 1);
  }
  return [...map.entries()].map(([id, count]) => {
    const data = MATERIALS[id];
    if (!data) throw new Error(`未知素材: ${id}`);
    return { id, count, data };
  });
}

function addTo(target, key, value) {
  target[key] = (target[key] || 0) + value;
}

// === 階段一: Aggregate ===

function aggregate(materialList) {
  const totals = { tags: {}, stats: {}, genes: {}, chaos: 0 };

  for (const { data, count } of materialList) {
    const mult = stackSumMultiplier(count);

    for (const [k, v] of Object.entries(data.tags || {})) {
      addTo(totals.tags, k, v * mult);
    }
    for (const [k, v] of Object.entries(data.stats || {})) {
      // 負向 stat 永遠 100% 不打折 (副作用素材的代價要真實)
      const applied = v >= 0 ? v * mult : v * count;
      addTo(totals.stats, k, applied);
    }
    for (const [k, v] of Object.entries(data.genes || {})) {
      addTo(totals.genes, k, v * mult);
    }
    totals.chaos += data.chaos * count; // chaos 線性, 不遞減
  }

  // 正向 stat 軟上限
  for (const k in totals.stats) {
    const v = totals.stats[k];
    if (v > STAT_SOFT_CAP) {
      totals.stats[k] = STAT_SOFT_CAP + (v - STAT_SOFT_CAP) * STAT_OVERFLOW_RATE;
    }
  }

  // 取整, 方便閱讀
  for (const k in totals.tags) totals.tags[k] = Math.round(totals.tags[k]);
  for (const k in totals.stats) totals.stats[k] = Math.round(totals.stats[k]);
  for (const k in totals.genes) totals.genes[k] = Math.round(totals.genes[k]);
  totals.chaos = Math.round(totals.chaos);

  return totals;
}

// === 階段二: 配方檢定 (species 取一, traits 收集) ===

function checkRecipes(materialList, totals) {
  const species = [];
  const traits = [];
  for (const r of RECIPES) {
    try {
      if (r.check(materialList, totals)) {
        if (r.kind === "species") species.push(r);
        else if (r.kind === "trait") traits.push(r);
      }
    } catch (e) {
      console.warn(`Recipe ${r.id} check error:`, e);
    }
  }
  species.sort((a, b) => b.priority - a.priority);
  traits.sort((a, b) => b.priority - a.priority);
  return {
    speciesRecipe: species[0] || null,
    traitRecipes: traits.slice(0, MAX_TRAITS),
    truncatedTraits: traits.length > MAX_TRAITS ? traits.slice(MAX_TRAITS) : [],
  };
}

function applyTrait(creature, recipe, ctx) {
  const t = recipe.trait;
  creature.traits.push({ id: recipe.id, name: t.name, type: recipe.type });
  if (t.skills) creature.skills.push(...t.skills);
  if (t.passives) creature.passives.push(...t.passives);
  if (t.stats_bonus) {
    for (const [k, v] of Object.entries(t.stats_bonus)) {
      creature.stats[k] = (creature.stats[k] || 0) + v;
    }
  }
  if (t.text_tags) creature.text_tags.push(...t.text_tags);
  if (recipe.customApply) recipe.customApply(creature, ctx);
}

// === 階段三: 常規多數決 (含 tie-break) ===

function decideRace(totals) {
  const raceScores = {};
  for (const r of BASE_RACES) raceScores[r] = totals.tags[r] || 0;

  const maxScore = Math.max(...Object.values(raceScores));
  if (maxScore === 0) return { race: "無定形體", reason: "no_race_tag" };

  const tied = BASE_RACES.filter((r) => raceScores[r] === maxScore);
  if (tied.length === 1) {
    return { race: tied[0], reason: "majority", score: maxScore };
  }

  // Tie-break 第一層: 副 tag 親和度 (排除所有種族 tag)
  const raceSet = new Set(BASE_RACES);
  const otherTags = Object.entries(totals.tags)
    .filter(([k]) => !raceSet.has(k))
    .sort((a, b) => b[1] - a[1]);

  if (otherTags.length > 0) {
    const [topTag, topVal] = otherTags[0];
    const affinityScores = tied.map((r) => ({
      race: r,
      aff: (RACE_AFFINITY[r]?.[topTag] || 0) * topVal,
    }));
    affinityScores.sort((a, b) => b.aff - a.aff);
    if (affinityScores[0].aff > affinityScores[1].aff) {
      return {
        race: affinityScores[0].race,
        reason: "tiebreak_affinity",
        score: maxScore,
        breaker: topTag,
      };
    }
  }

  // Tie-break 第二層: 設計師硬編優先級
  for (const r of RACE_PRIORITY) {
    if (tied.includes(r)) {
      return { race: r, reason: "tiebreak_priority", score: maxScore };
    }
  }

  return { race: tied[0], reason: "tiebreak_fallback", score: maxScore };
}

function resolveGenes(totals) {
  const skills = [];
  const flavors = [];
  const details = {};

  for (const [gene, val] of Object.entries(totals.genes)) {
    const th = GENE_THRESHOLDS[gene];
    if (!th) continue;
    if (val >= th.high) {
      skills.push(th.skill);
      details[gene] = { level: "skill", value: val };
    } else if (val >= th.low) {
      flavors.push(th.flavor);
      details[gene] = { level: "flavor", value: val };
    }
  }

  return { skills, flavors, gene_details: details };
}

// === 階段四: 混亂值崩潰 (sigmoid 機率) ===

export function collapseProbability(chaos) {
  if (chaos <= CHAOS_THRESHOLD) return 0;
  if (chaos >= CHAOS_FULL) return CHAOS_MAX_PROB;
  const t = (chaos - CHAOS_THRESHOLD) / (CHAOS_FULL - CHAOS_THRESHOLD);
  return t * CHAOS_MAX_PROB;
}

function applyChaosPolicy(chaos, policy, rng) {
  if (policy === "bypass") {
    return { effectiveChaos: 0, prob: 0, roll: null, willCollapse: false };
  }
  const effective = policy === "absorb" ? chaos / 2 : chaos;
  const prob = collapseProbability(effective);
  const roll = rng();
  return {
    effectiveChaos: Math.round(effective),
    prob: Number(prob.toFixed(4)),
    roll: Number(roll.toFixed(4)),
    willCollapse: roll < prob,
  };
}

function applyCollapse(creature) {
  creature.race = "不可名狀之畸形種";
  creature.collapsed = true;
  for (const k in creature.stats) {
    creature.stats[k] = Math.round(creature.stats[k] * 0.2);
  }
  creature.skills = [];
  creature.passives = [];
  creature.traits = [];
  creature.text_tags = ["畸形", "崩壞"];
}

// === 文字模板 (簡版, 階段 4 再優化) ===

function buildText(creature, totals) {
  const chaosTier =
    totals.chaos > 250
      ? "暗紫色詭譎"
      : totals.chaos > 150
        ? "搖曳不穩"
        : totals.chaos > 50
          ? "柔和淡藍"
          : "純淨潔白";
  const elementPrefix = creature.text_tags.length
    ? `【${creature.text_tags.join("·")}】之`
    : "";
  const flavorText = creature.flavors.length
    ? `牠有著${creature.flavors.map((f) => `「${f}」`).join("、")}。`
    : "";
  const traitText = creature.traits.length
    ? `身上烙印著 ${creature.traits.map((t) => `【${t.name}】`).join("、")} 詞條。`
    : "";
  const skillText = creature.skills.length
    ? `天賦展現出 ${creature.skills.map((s) => `《${s}》`).join("、")}。`
    : "";
  const passiveText = creature.passives.length
    ? `特殊被動: ${creature.passives.join(" / ")}。`
    : "";

  return [
    `孵化池發出${chaosTier}的光芒……`,
    `你獲得了一隻 ${elementPrefix}『${creature.race}』！`,
    flavorText,
    traitText,
    skillText,
    passiveText,
  ]
    .filter(Boolean)
    .join("\n");
}

// === 主流程 ===

export function synthesize(materialIds, options = {}) {
  const rng = options.rng || Math.random;
  const materialList = groupByCount(materialIds);
  const totals = aggregate(materialList);

  const creature = {
    race: null,
    legendary: false,
    collapsed: false,
    stats: { ...totals.stats },
    skills: [],
    passives: [],
    flavors: [],
    text_tags: [],
    traits: [],
    gene_details: {},
  };

  const debug = {
    input_count: materialIds.length,
    unique_materials: materialList.length,
    totals,
    species_recipe: null,
    trait_recipes: [],
    truncated_traits: [],
    race_decision: null,
    chaos: null,
  };

  const { speciesRecipe, traitRecipes, truncatedTraits } = checkRecipes(materialList, totals);

  // 階段二 a: 物種覆蓋 (或常規多數決)
  if (speciesRecipe) {
    debug.species_recipe = {
      id: speciesRecipe.id,
      type: speciesRecipe.type,
      priority: speciesRecipe.priority,
    };
    speciesRecipe.apply(creature, { materialList, totals });
  } else {
    const decision = decideRace(totals);
    debug.race_decision = decision;
    creature.race = decision.race;
  }

  // 階段二 b: 詞條疊加
  let traitChaosCost = 0;
  for (const t of traitRecipes) {
    applyTrait(creature, t, { materialList, totals });
    traitChaosCost += t.chaos_cost || 0;
  }
  debug.trait_recipes = traitRecipes.map((t) => ({
    id: t.id,
    type: t.type,
    priority: t.priority,
    chaos_cost: t.chaos_cost,
  }));
  debug.truncated_traits = truncatedTraits.map((t) => ({ id: t.id, priority: t.priority }));

  // 基因閾值結算 (詞條與常規都跑)
  const g = resolveGenes(totals);
  creature.skills.push(...g.skills);
  creature.flavors.push(...g.flavors);
  creature.gene_details = g.gene_details;

  // 階段四: 混亂值檢定
  // policy: 物種配方優先；無物種配方時用 "enforce". 詞條 chaos_cost 加總後再套 policy.
  const policy = speciesRecipe ? speciesRecipe.chaos_policy : "enforce";
  const totalChaosWithTraits = totals.chaos + traitChaosCost;
  const chaosResult = applyChaosPolicy(totalChaosWithTraits, policy, rng);
  debug.chaos = {
    policy,
    base: totals.chaos,
    trait_cost: traitChaosCost,
    total: totalChaosWithTraits,
    ...chaosResult,
  };
  if (chaosResult.willCollapse) applyCollapse(creature);

  creature.text = buildText(creature, totals);

  return { creature, debug };
}
