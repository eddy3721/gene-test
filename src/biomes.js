// 生態 / 怪物 / 採集物對應表
// 每個生態:
//   - gather[tier]: 該富饒度 tier 的採集物 id 列表
//   - creatures[tier]: 該強度 tier 的怪物列表, 每隻怪有 id/name/race/drops
// tier 1-4: 1 普通, 2 中等, 3 高級, 4 傳說 (僅稀有生態)
// 並非所有 tier 都需要存在; spawn/harvest 會自動 fallback 到可用 tier

export const BIOMES = {
  desert: {
    name: "沙漠", height: "low", humidity: "dry",
    elements: ["火", "金屬"], rare: false,
    gather: {
      1: ["desert_dry_grass"],
      2: ["desert_quartz_sand"],
      3: ["desert_yang_yan_essence"],
    },
    creatures: {
      1: [{ id: "desert_horned_lizard", name: "沙漠角蜥", race: "爬蟲",
        drops: ["desert_horned_lizard_scale", "desert_horned_lizard_claw"] }],
      2: [{ id: "desert_bone_scorpion", name: "沙漠骨蠍", race: "蟲",
        drops: ["desert_bone_scorpion_tail", "desert_bone_scorpion_shell"] }],
      3: [{ id: "desert_sand_serpent", name: "沙海巨蛇", race: "爬蟲",
        drops: ["desert_sand_serpent_fang", "desert_sand_serpent_belly_plate", "desert_sand_serpent_venom"] }],
    },
  },

  plain: {
    name: "草原", height: "low", humidity: "semi_dry",
    elements: ["木"], rare: false,
    gather: {
      1: ["plain_wild_wheat"],
      2: ["plain_wild_berry"],
      3: ["plain_morning_dew_honey"],
    },
    creatures: {
      1: [{ id: "plain_hound", name: "草原獵犬", race: "獸",
        drops: ["plain_hound_fang", "plain_hound_pelt"] }],
      2: [{ id: "plain_bison", name: "草原野牛", race: "獸",
        drops: ["plain_bison_horn", "plain_bison_hide"] }],
      3: [{ id: "plain_orc_leader", name: "草原獸人領主", race: "人形",
        drops: ["plain_orc_leader_warhammer", "plain_orc_leader_pelt", "plain_orc_leader_totem"] }],
    },
  },

  forest: {
    name: "森林", height: "low", humidity: "humid",
    elements: ["木", "光"], rare: false,
    gather: {
      1: ["forest_fern_leaf"],
      2: ["forest_pine_resin"],
      3: ["forest_lingzhi"],
    },
    creatures: {
      1: [{ id: "forest_sika_deer", name: "森林梅花鹿", race: "獸",
        drops: ["forest_sika_deer_antler", "forest_sika_deer_pelt"] }],
      2: [{ id: "forest_owl", name: "森林貓頭鷹", race: "飛禽",
        drops: ["forest_owl_claw", "forest_owl_plume"] }],
      3: [{ id: "forest_queen_bee", name: "森林女王蜂", race: "蟲",
        drops: ["forest_queen_bee_stinger", "forest_queen_bee_wing", "forest_queen_bee_royal_jelly"] }],
    },
  },

  swamp: {
    name: "沼澤", height: "low", humidity: "wet",
    elements: ["水", "黑暗"], rare: false,
    gather: {
      1: ["swamp_rotten_grass"],
      2: ["swamp_blood"],
      3: ["swamp_will_o_wisp"],
    },
    creatures: {
      1: [{ id: "swamp_toad", name: "沼澤毒蛙", race: "水族",
        drops: ["swamp_toad_skin", "swamp_toad_venom_gland"] }],
      2: [{ id: "swamp_leech", name: "沼澤巨蛭", race: "蟲",
        drops: ["swamp_leech_blood_sac", "swamp_leech_sucker"] }],
      3: [{ id: "swamp_ghoul", name: "沼澤食屍鬼", race: "不死",
        drops: ["swamp_ghoul_claw", "swamp_ghoul_flesh", "swamp_ghoul_skull"] }],
    },
  },

  snow: {
    name: "雪原", height: "high", humidity: "dry",
    elements: ["水", "光"], rare: false,
    gather: {
      1: ["snow_cold_moss"],
      2: ["snow_ice_crystal"],
      3: ["snow_eternal_ice"],
    },
    creatures: {
      1: [{ id: "snow_wolf", name: "雪原狼", race: "獸",
        drops: ["snow_wolf_fang", "snow_wolf_pelt"] }],
      2: [{ id: "snow_owl", name: "雪原雪鴞", race: "飛禽",
        drops: ["snow_owl_feather", "snow_owl_claw"] }],
      3: [{ id: "snow_ice_giant", name: "雪原冰巨人", race: "人形",
        drops: ["snow_ice_giant_fist", "snow_ice_giant_armor", "snow_ice_giant_heart"] }],
    },
  },

  thunder_cliff: {
    name: "雷霆絕壁", height: "high", humidity: "wet",
    elements: ["雷", "金屬"], rare: true,
    gather: {
      2: ["thunder_cliff_moss"],
      3: ["thunder_cliff_crystal"],
      4: ["thunder_cliff_star_dust"],
    },
    creatures: {
      3: [{ id: "thunder_eagle", name: "雷霆鷹", race: "飛禽",
        drops: ["thunder_eagle_claw", "thunder_eagle_plume", "thunder_eagle_heart"] }],
      4: [{ id: "thunder_dragon", name: "雷霆龍", race: "龍裔",
        drops: ["thunder_dragon_scale", "thunder_dragon_claw", "thunder_dragon_fire_gland", "dragon_scale"] }],
    },
  },

  phoenix_nest: {
    name: "鳳凰巢", height: "high", humidity: "dry",
    elements: ["火", "光"], rare: true,
    // noise 觸發條件 (供未來 getBiomeId 邏輯參考):
    // height >= 0.85 && humidity < 0.25 && strength > 0.85 && abundance > 0.6
    gather: {
      2: ["phoenix_nest_lava_rock"],
      4: ["phoenix_nest_ash"],
    },
    creatures: {
      4: [{ id: "ancient_phoenix", name: "上古火鳳凰", race: "龍裔",
        drops: ["phoenix_feather", "phoenix_heart", "phoenix_tail"] }],
    },
  },

  spruce: {
    name: "雲杉林", height: "high", humidity: "humid",
    elements: ["木", "光"], rare: false,
    gather: {
      1: ["spruce_needle"],
      2: ["spruce_resin"],
      3: ["spruce_holy_sap"],
    },
    creatures: {
      1: [{ id: "spruce_owl", name: "雲杉森鴞", race: "飛禽",
        drops: ["spruce_owl_plume", "spruce_owl_claw"] }],
      2: [{ id: "spruce_bear", name: "雲杉棕熊", race: "獸",
        drops: ["spruce_bear_claw", "spruce_bear_gallbladder"] }],
      3: [{ id: "spruce_fungal_lord", name: "雲杉真菌領主", race: "真菌",
        drops: ["spruce_fungal_lord_cap", "spruce_fungal_lord_spores", "spruce_fungal_lord_mycelium"] }],
    },
  },

  rainforest: {
    name: "雨林", height: "hill", humidity: "wet",
    elements: ["木", "水"], rare: false,
    gather: {
      1: ["rainforest_mycelium"],
      2: ["rainforest_toxic_flower"],
      3: ["rainforest_dawn_orchid"],
    },
    creatures: {
      1: [{ id: "rainforest_macaw", name: "雨林彩鸚", race: "飛禽",
        drops: ["rainforest_macaw_wing", "rainforest_macaw_crest"] }],
      2: [{ id: "rainforest_man_eater", name: "雨林食人花", race: "植物",
        drops: ["rainforest_man_eater_vine", "rainforest_man_eater_seed"] }],
      3: [{ id: "rainforest_giant_python", name: "雨林巨蟒", race: "爬蟲",
        drops: ["rainforest_giant_python_fang", "rainforest_giant_python_scale", "rainforest_giant_python_heart"] }],
    },
  },

  saltlake: {
    name: "鹽湖", height: "sea", humidity: "dry",
    elements: ["水", "金屬"], rare: false,
    gather: {
      1: ["saltlake_rock_salt"],
      2: ["saltlake_brine_algae"],
      3: ["saltlake_crystal_lump"],
    },
    creatures: {
      1: [{ id: "saltlake_brine_shrimp", name: "鹽湖鹵蝦", race: "水族",
        drops: ["saltlake_brine_shrimp_shell", "saltlake_brine_shrimp_egg"] }],
      2: [{ id: "saltlake_giant_clam", name: "鹽湖巨蚌", race: "水族",
        drops: ["saltlake_giant_clam_pearl", "saltlake_giant_clam_meat"] }],
    },
  },

  shallow_sea: {
    name: "淺海", height: "sea", humidity: "semi_dry",
    elements: ["水"], rare: false,
    gather: {
      1: ["shallow_sea_kelp"],
      2: ["shallow_sea_coral"],
      3: ["shallow_sea_pearl_dust"],
    },
    creatures: {
      1: [{ id: "shallow_sea_mackerel", name: "淺海鯖魚", race: "水族",
        drops: ["shallow_sea_mackerel_scale", "shallow_sea_mackerel_bone"] }],
      2: [{ id: "shallow_sea_octopus", name: "淺海章魚", race: "水族",
        drops: ["shallow_sea_octopus_tentacle", "shallow_sea_octopus_ink"] }],
    },
  },

  deep_sea: {
    name: "深海", height: "sea", humidity: "humid",
    elements: ["水", "黑暗"], rare: false,
    gather: {
      2: ["deep_sea_glow_algae"],
      3: ["deep_sea_black_iron", "deep_sea_hot_spring"],
    },
    creatures: {
      2: [
        { id: "deep_sea_anglerfish", name: "深海鮟鱇", race: "水族",
          drops: ["deep_sea_anglerfish_lantern", "deep_sea_anglerfish_teeth"] },
        { id: "deep_sea_bone_fish", name: "深海骸骨魚", race: "水族",
          drops: ["deep_sea_bone_fish_eye", "deep_sea_bone_fish_spine"] },
      ],
      3: [{ id: "deep_sea_bone_lord", name: "深海骸骨領主", race: "不死",
        drops: ["deep_sea_bone_lord_crown", "deep_sea_bone_lord_ribcage", "deep_sea_bone_lord_soulflame"] }],
    },
  },

  trench: {
    name: "漩渦海溝", height: "sea", humidity: "wet",
    elements: ["水", "雷"], rare: true,
    gather: {
      3: ["trench_phantom_algae", "trench_ancient_bronze_slag"],
      4: ["trench_god_eye_stone"],
    },
    creatures: {
      4: [
        { id: "trench_ancient_fish", name: "海溝古魚", race: "水族",
          drops: ["trench_ancient_fish_bone", "trench_ancient_fish_scale", "trench_ancient_fish_heart"] },
        { id: "trench_cthulhu", name: "海溝克蘇", race: "古神",
          drops: ["trench_cthulhu_tentacle", "trench_cthulhu_eye", "trench_cthulhu_tumor"] },
        { id: "abyss_wraith", name: "遠古海魘", race: "不死",
          drops: ["vampire_fang", "abyss_progenitor_blood", "abyss_progenitor_heart"] },
      ],
    },
  },

  barren_hill: {
    name: "荒蕪丘陵", height: "hill", humidity: "dry",
    elements: ["金屬", "火"], rare: false,
    gather: {
      1: ["barren_hill_rubble"],
      2: ["barren_hill_brass_ore"],
      3: ["barren_hill_meteorite"],
    },
    creatures: {
      1: [{ id: "barren_hill_rattlesnake", name: "荒丘響尾蛇", race: "爬蟲",
        drops: ["barren_hill_rattlesnake_fang", "barren_hill_rattlesnake_skin"] }],
      2: [{ id: "barren_hill_skeleton", name: "荒丘骨骸戰士", race: "不死",
        drops: ["barren_hill_skeleton_skull", "barren_hill_skeleton_armor"] }],
      3: [{ id: "barren_hill_skeleton_giant", name: "荒丘骷髏巨人", race: "不死",
        drops: ["barren_hill_skeleton_giant_femur", "barren_hill_skeleton_giant_skull", "barren_hill_skeleton_giant_blade"] }],
    },
  },

  shrub_hill: {
    name: "灌木丘陵", height: "hill", humidity: "semi_dry",
    elements: ["木", "火"], rare: false,
    gather: {
      1: ["shrub_hill_thorn_fruit", "shrub_hill_wild_berry"],
      3: ["shrub_hill_rosemary"],
    },
    creatures: {
      1: [{ id: "shrub_hill_fox", name: "灌木狐", race: "獸",
        drops: ["shrub_hill_fox_tail", "shrub_hill_fox_pelt"] }],
      2: [{ id: "shrub_hill_porcupine", name: "灌木豪豬", race: "獸",
        drops: ["shrub_hill_porcupine_quill", "shrub_hill_porcupine_pelt"] }],
    },
  },

  verdant_hill: {
    name: "翠綠丘陵", height: "hill", humidity: "humid",
    elements: ["木"], rare: false,
    gather: {
      1: ["verdant_hill_clover"],
      2: ["verdant_hill_acorn"],
      3: ["verdant_hill_life_water"],
    },
    creatures: {
      1: [{ id: "verdant_hill_elk", name: "翠綠麋鹿", race: "獸",
        drops: ["verdant_hill_elk_antler", "verdant_hill_elk_pelt"] }],
      2: [{ id: "verdant_hill_treant", name: "翠綠樹靈", race: "植物",
        drops: ["verdant_hill_treant_branch", "verdant_hill_treant_heartwood"] }],
      3: [{ id: "verdant_hill_treant_elder", name: "翠綠樹精長老", race: "植物",
        drops: ["verdant_hill_treant_elder_root", "verdant_hill_treant_elder_eye", "verdant_hill_treant_elder_bark"] }],
    },
  },

  ridge: {
    name: "山脊", height: "high", humidity: "semi_dry",
    elements: ["金屬", "雷"], rare: false,
    gather: {
      1: ["ridge_lichen"],
      2: ["ridge_silver_ore"],
      3: ["ridge_summit_snow"],
    },
    creatures: {
      2: [{ id: "ridge_snow_leopard", name: "山脊雪豹", race: "獸",
        drops: ["ridge_snow_leopard_claw", "ridge_snow_leopard_pelt"] }],
      3: [{ id: "ridge_thunder_eagle", name: "山脊雷鵰", race: "飛禽",
        drops: ["ridge_thunder_eagle_wing", "ridge_thunder_eagle_claw"] }],
    },
  },
};

// ============================================================
// 遊戲邏輯函數
// ============================================================

// 強度三段 → tier 權重
function strengthWeights(strengthNoise) {
  if (strengthNoise < 0.33) return { 1: 0.70, 2: 0.25, 3: 0.05, 4: 0 };
  if (strengthNoise < 0.67) return { 1: 0.35, 2: 0.50, 3: 0.15, 4: 0 };
  return { 1: 0.10, 2: 0.25, 3: 0.50, 4: 0.15 };
}

// 富饒三段 → tier 權重
function abundanceWeights(abundanceNoise) {
  if (abundanceNoise < 0.33) return { 1: 0.80, 2: 0.18, 3: 0.02, 4: 0 };
  if (abundanceNoise < 0.67) return { 1: 0.40, 2: 0.50, 3: 0.10, 4: 0 };
  return { 1: 0.10, 2: 0.30, 3: 0.50, 4: 0.10 };
}

// 從權重表加權挑選一個 key
function weightedPick(weights, rng) {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  let r = rng() * total;
  for (const [k, w] of Object.entries(weights)) {
    r -= w;
    if (r <= 0) return k;
  }
  return Object.keys(weights)[Object.keys(weights).length - 1];
}

// 共用: 在可用 tier 上重新 normalize 權重後挑 tier
function pickAvailableTier(baseWeights, available, rng) {
  const adjusted = {};
  let sum = 0;
  for (const [t, w] of Object.entries(baseWeights)) {
    if (available.has(Number(t)) && w > 0) {
      adjusted[t] = w;
      sum += w;
    }
  }
  if (sum === 0) return null;
  for (const t in adjusted) adjusted[t] /= sum;
  return weightedPick(adjusted, rng);
}

// 遭遇怪物
export function spawnCreature(biomeId, strengthNoise, rng = Math.random) {
  const biome = BIOMES[biomeId];
  if (!biome) throw new Error(`未知生態: ${biomeId}`);
  const available = new Set(
    Object.entries(biome.creatures)
      .filter(([_, list]) => list.length > 0)
      .map(([t]) => Number(t))
  );
  if (available.size === 0) return null;
  const tier = pickAvailableTier(strengthWeights(strengthNoise), available, rng);
  if (!tier) return null;
  const pool = biome.creatures[tier];
  return { ...pool[Math.floor(rng() * pool.length)], tier: Number(tier) };
}

// 擊敗怪物 → 固定掉落 1 個部位
export function dropLoot(creature, rng = Math.random) {
  if (!creature || !creature.drops || creature.drops.length === 0) return null;
  return creature.drops[Math.floor(rng() * creature.drops.length)];
}

// 採集 → 固定掉落 1 個素材
export function harvest(biomeId, abundanceNoise, rng = Math.random) {
  const biome = BIOMES[biomeId];
  if (!biome) throw new Error(`未知生態: ${biomeId}`);
  const available = new Set(
    Object.entries(biome.gather)
      .filter(([_, list]) => list.length > 0)
      .map(([t]) => Number(t))
  );
  if (available.size === 0) return null;
  const tier = pickAvailableTier(abundanceWeights(abundanceNoise), available, rng);
  if (!tier) return null;
  const pool = biome.gather[tier];
  return { id: pool[Math.floor(rng() * pool.length)], tier: Number(tier) };
}

export function listBiomeIds() {
  return Object.keys(BIOMES);
}
