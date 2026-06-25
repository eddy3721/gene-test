// 素材庫
// 設計原則:
//   - 採集物: 主種族 tag 0-2 (低), 棲息地+元素 tag 為主
//   - 怪物掉落: 同隻怪的多個部位共享主種族 tag (4-6), 部位副 tag 差異化
//   - 「植物 / 真菌」主種族出現在草/苔/葉採集 (低值 1-2) + 主動植物怪物 (高值 5-6)
// 每生態 6 種素材 (2 採 + 2 隻怪 × 2 部位), 稀有生態 (⭐) 8 種
export const MATERIALS = {
  // ==================== 特殊類 ====================
  moonlight_grass: { name: "月光草", source: "special", tags: { 植物: 1, 光: 3 }, stats: { mp: 4 }, genes: {}, chaos: 2 },
  pure_iron_ore: { name: "純鐵礦", source: "special", tags: { 金屬: 5 }, stats: { atk: 3, hp: 4 }, genes: {}, chaos: 3 },
  ancient_root: { name: "古樹根", source: "special", tags: { 植物: 2, 木: 7, 林地: 2 }, stats: { hp: 12 }, genes: { 再生: 3 }, chaos: 4 },
  stabilizer_stone: { name: "穩定之石", source: "special", tags: { 金屬: 3 }, stats: { hp: 6 }, genes: {}, chaos: -25 },
  cleansing_spring: { name: "淨化泉水", source: "special", tags: { 水: 4, 光: 2 }, stats: { hp: 5, mp: 4 }, genes: { 治癒: 1 }, chaos: -20 },
  serenity_lotus: { name: "寧靜蓮", source: "special", tags: { 植物: 1, 木: 3, 光: 3 }, stats: { mp: 8 }, genes: {}, chaos: -18 },
  void_crystal: { name: "虛空結晶", source: "special", tags: { 古神: 2, 黑暗: 4 }, stats: { atk: 8, hp: 8, mp: 8 }, genes: {}, chaos: 60 },
  planar_fragment: { name: "位面碎屑", source: "special", tags: { 元素: 2, 黑暗: 2 }, stats: { atk: 5, hp: 5, mp: 5 }, genes: {}, chaos: 25 },
  lost_civ_gear: { name: "失落文明齒輪", source: "special", tags: { 金屬: 6, 火: 3, 水: 3 }, stats: { atk: 6, hp: 10 }, genes: {}, chaos: 22 },

  // ==================== 稀有怪物部位 (歸入稀有生態強度 4) ====================
  // 遠古海魘 @ 漩渦海溝
  vampire_fang: { name: "遠古海魘之牙", source: "trench_4", tags: { 不死: 8, 黑暗: 12, 水族: 2 }, stats: { atk: 15, hp: -10, mp: 20 }, genes: { 吸血: 10, 夜視: 5 }, chaos: 45 },
  abyss_progenitor_blood: { name: "海魘黑血", source: "trench_4", tags: { 不死: 5, 黑暗: 6, 水族: 2, 水: 2 }, stats: { mp: 14, hp: 8, atk: 4 }, genes: { 吸血: 6 }, chaos: 40 },
  abyss_progenitor_heart: { name: "海魘搏動之心", source: "trench_4", tags: { 不死: 5, 黑暗: 5, 水族: 2, 巨型: 2 }, stats: { atk: 12, hp: 12, mp: 14 }, genes: { 吸血: 8, 再生: 4 }, chaos: 48 },
  // 上古火鳳凰 @ 鳳凰巢
  phoenix_feather: { name: "鳳凰之羽", source: "phoenix_nest_4", tags: { 龍裔: 4, 飛禽: 3, 火: 9, 飛行: 5 }, stats: { atk: 12, hp: 15, mp: 12 }, genes: { 飛行: 8, 再生: 4 }, chaos: 40 },
  phoenix_heart: { name: "鳳凰之心", source: "phoenix_nest_4", tags: { 龍裔: 3, 飛禽: 3, 火: 8 }, stats: { atk: 10, mp: 14, hp: 6 }, genes: { 火吐息: 8, 再生: 5 }, chaos: 38 },
  phoenix_tail: { name: "鳳凰尾羽", source: "phoenix_nest_4", tags: { 龍裔: 3, 飛禽: 4, 火: 6, 飛行: 4 }, stats: { atk: 8, hp: 8, mp: 10 }, genes: { 飛行: 6, 火吐息: 3 }, chaos: 32 },
  // 鳳凰巢採集
  phoenix_nest_lava_rock: { name: "鳳凰巢火山岩", source: "phoenix_nest_2", tags: { 火: 5, 山地: 2 }, stats: { hp: 4, atk: 3 }, genes: {}, chaos: 8 },
  phoenix_nest_ash: { name: "鳳凰餘燼", source: "phoenix_nest_4", tags: { 火: 8, 光: 3, 山地: 1 }, stats: { mp: 12, atk: 6 }, genes: { 火吐息: 4 }, chaos: 28 },
  // 龍鱗碎片 — 併入雷霆龍 (歸雷霆絕壁強度 4)
  dragon_scale: { name: "龍鱗碎片", source: "thunder_cliff_4", tags: { 龍裔: 4, 爬蟲: 3, 火: 5, 飛行: 2 }, stats: { atk: 14, hp: 20 }, genes: { 飛行: 3 }, chaos: 35 },

  // ==================== 沙漠 (低+乾) — 爬蟲 / 蟲(不死) ====================
  desert_dry_grass: { name: "沙漠枯草", source: "desert_1", tags: { 植物: 1, 火: 2, 沙漠: 3 }, stats: { hp: 2 }, genes: {}, chaos: 3 },
  desert_quartz_sand: { name: "沙漠石英砂", source: "desert_2", tags: { 金屬: 5, 火: 2, 沙漠: 2 }, stats: { atk: 3, hp: 3 }, genes: {}, chaos: 6 },
  // 沙漠角蜥
  desert_horned_lizard_scale: { name: "沙漠角蜥之鱗", source: "desert_2", tags: { 爬蟲: 5, 沙漠: 3, 火: 3 }, stats: { atk: 5, hp: 5 }, genes: {}, chaos: 10 },
  desert_horned_lizard_claw: { name: "沙漠角蜥之爪", source: "desert_3", tags: { 爬蟲: 5, 沙漠: 2, 肉食: 3, 火: 2 }, stats: { atk: 8, hp: 3 }, genes: { 撕咬: 2 }, chaos: 12 },
  // 沙漠骨蠍 (蟲+不死)
  desert_bone_scorpion_tail: { name: "沙漠骨蠍之尾", source: "desert_3", tags: { 蟲: 5, 寄生: 3, 沙漠: 3, 不死: 2 }, stats: { atk: 8, mp: 3 }, genes: {}, chaos: 18 },
  desert_bone_scorpion_shell: { name: "沙漠骨蠍外殼", source: "desert_2", tags: { 蟲: 5, 沙漠: 2, 不死: 2, 巨型: 1 }, stats: { hp: 9, atk: 2 }, genes: {}, chaos: 14 },
  // 富饒 3 + 強度 3 (沙海巨蛇)
  desert_yang_yan_essence: { name: "沙漠陽炎精華", source: "desert_3", tags: { 植物: 2, 火: 6, 沙漠: 3, 治癒: 2 }, stats: { mp: 10, hp: 5 }, genes: { 治癒: 3 }, chaos: 18 },
  desert_sand_serpent_fang: { name: "沙海巨蛇之牙", source: "desert_3", tags: { 爬蟲: 6, 肉食: 4, 巨型: 2, 沙漠: 2 }, stats: { atk: 12, hp: 6 }, genes: { 撕咬: 5 }, chaos: 24 },
  desert_sand_serpent_belly_plate: { name: "沙海巨蛇腹甲", source: "desert_3", tags: { 爬蟲: 6, 巨型: 3, 沙漠: 2 }, stats: { hp: 16, atk: 4 }, genes: {}, chaos: 22 },
  desert_sand_serpent_venom: { name: "沙海巨蛇毒囊", source: "desert_3", tags: { 爬蟲: 5, 寄生: 4, 沙漠: 1 }, stats: { atk: 8, mp: 10 }, genes: { 火吐息: 4 }, chaos: 28 },

  // ==================== 草原 (低+半乾) — 獸 ====================
  plain_wild_wheat: { name: "草原野麥", source: "plain_1", tags: { 植物: 1, 木: 2, 草食: 1 }, stats: { hp: 3, mp: 2 }, genes: {}, chaos: 2 },
  plain_wild_berry: { name: "草原野莓", source: "plain_2", tags: { 植物: 1, 木: 3, 光: 1, 治癒: 1 }, stats: { mp: 4, hp: 3 }, genes: { 治癒: 1 }, chaos: 4 },
  // 草原獵犬
  plain_hound_fang: { name: "草原獵犬獠牙", source: "plain_2", tags: { 獸: 5, 肉食: 3 }, stats: { atk: 7, hp: 4 }, genes: { 撕咬: 3 }, chaos: 10 },
  plain_hound_pelt: { name: "草原獵犬絨毛", source: "plain_2", tags: { 獸: 5, 哺乳類: 2 }, stats: { hp: 6, mp: 2 }, genes: {}, chaos: 8 },
  // 草原野牛
  plain_bison_horn: { name: "草原野牛角", source: "plain_3", tags: { 獸: 6, 草食: 4, 巨型: 2 }, stats: { atk: 6, hp: 12 }, genes: {}, chaos: 14 },
  plain_bison_hide: { name: "草原野牛皮", source: "plain_2", tags: { 獸: 5, 草食: 2, 巨型: 2, 哺乳類: 2 }, stats: { hp: 14 }, genes: {}, chaos: 12 },
  // 富饒 3 + 強度 3 (草原獸人領主)
  plain_morning_dew_honey: { name: "草原朝露蜂蜜", source: "plain_3", tags: { 植物: 2, 木: 5, 光: 2, 治癒: 3 }, stats: { hp: 8, mp: 8 }, genes: { 治癒: 4 }, chaos: 12 },
  plain_orc_leader_warhammer: { name: "草原獸人領主戰錘", source: "plain_3", tags: { 人形: 6, 肉食: 3, 金屬: 4 }, stats: { atk: 14, hp: 8 }, genes: {}, chaos: 22 },
  plain_orc_leader_pelt: { name: "草原獸人領主獸皮", source: "plain_3", tags: { 人形: 6, 哺乳類: 3, 肉食: 2 }, stats: { hp: 14, atk: 4 }, genes: {}, chaos: 18 },
  plain_orc_leader_totem: { name: "草原獸人領主圖騰", source: "plain_3", tags: { 人形: 6, 木: 4, 群體: 3 }, stats: { mp: 12, atk: 5 }, genes: { 群體: 5 }, chaos: 20 },

  // ==================== 森林 (低+潮濕) — 獸 / 飛禽 ====================
  forest_fern_leaf: { name: "森林蕨葉", source: "forest_1", tags: { 植物: 1, 木: 3, 林地: 3 }, stats: { hp: 3 }, genes: {}, chaos: 2 },
  forest_pine_resin: { name: "森林松脂", source: "forest_2", tags: { 植物: 1, 木: 5, 林地: 2 }, stats: { hp: 5, mp: 3 }, genes: {}, chaos: 5 },
  // 森林梅花鹿
  forest_sika_deer_antler: { name: "森林梅花鹿茸", source: "forest_2", tags: { 獸: 5, 草食: 3, 林地: 2 }, stats: { atk: 4, hp: 6 }, genes: {}, chaos: 8 },
  forest_sika_deer_pelt: { name: "森林梅花鹿皮", source: "forest_2", tags: { 獸: 5, 哺乳類: 2, 林地: 2 }, stats: { hp: 9 }, genes: {}, chaos: 9 },
  // 森林貓頭鷹
  forest_owl_claw: { name: "森林貓頭鷹之爪", source: "forest_3", tags: { 飛禽: 5, 肉食: 3, 飛行: 4, 夜行: 2 }, stats: { atk: 7, mp: 4 }, genes: { 飛行: 3 }, chaos: 15 },
  forest_owl_plume: { name: "森林貓頭鷹翎", source: "forest_2", tags: { 飛禽: 5, 飛行: 4, 夜行: 2, 林地: 2 }, stats: { atk: 3, hp: 5, mp: 5 }, genes: { 飛行: 4, 夜視: 2 }, chaos: 12 },
  // 富饒 3 + 強度 3 (森林女王蜂)
  forest_lingzhi: { name: "森林靈芝", source: "forest_3", tags: { 真菌: 3, 木: 4, 林地: 3 }, stats: { hp: 8, mp: 8 }, genes: { 再生: 4 }, chaos: 14 },
  forest_queen_bee_stinger: { name: "森林女王蜂之刺", source: "forest_3", tags: { 蟲: 6, 寄生: 4, 飛行: 4, 林地: 2 }, stats: { atk: 11, mp: 5 }, genes: { 撕咬: 3 }, chaos: 22 },
  forest_queen_bee_wing: { name: "森林女王蜂翅翼", source: "forest_3", tags: { 蟲: 6, 飛行: 6, 群體: 4, 林地: 2 }, stats: { atk: 5, hp: 6, mp: 7 }, genes: { 飛行: 6, 群體: 4 }, chaos: 20 },
  forest_queen_bee_royal_jelly: { name: "森林女王蜂王漿", source: "forest_3", tags: { 蟲: 5, 群體: 4, 治癒: 3 }, stats: { mp: 12, hp: 10 }, genes: { 再生: 4, 治癒: 3 }, chaos: 24 },

  // ==================== 沼澤 (低+極濕) — 水族 / 蟲 / 不死 ====================
  swamp_rotten_grass: { name: "沼澤腐草", source: "swamp_1", tags: { 植物: 1, 沼澤: 3, 腐食: 2 }, stats: { hp: 2, mp: 1 }, genes: {}, chaos: 5 },
  swamp_blood: { name: "沼澤腐殖瘴血", source: "swamp_2", tags: { 不死: 2, 黑暗: 6, 沼澤: 2 }, stats: { atk: 4, hp: -2, mp: 3 }, genes: {}, chaos: 12 },
  // 沼澤毒蛙 (兩棲, 歸水族)
  swamp_toad_skin: { name: "沼澤毒蛙皮", source: "swamp_2", tags: { 水族: 5, 沼澤: 3, 寄生: 2 }, stats: { hp: 5, mp: 4 }, genes: {}, chaos: 10 },
  swamp_toad_venom_gland: { name: "沼澤毒蛙毒腺", source: "swamp_3", tags: { 水族: 5, 沼澤: 2, 寄生: 4 }, stats: { atk: 7, mp: 6 }, genes: {}, chaos: 16 },
  // 沼澤巨蛭 (蟲, 寄生)
  swamp_leech_blood_sac: { name: "沼澤巨蛭血囊", source: "swamp_3", tags: { 蟲: 5, 寄生: 5, 沼澤: 3 }, stats: { atk: 5, hp: 8 }, genes: { 吸血: 6 }, chaos: 18 },
  swamp_leech_sucker: { name: "沼澤巨蛭吸盤", source: "swamp_2", tags: { 蟲: 5, 寄生: 4, 沼澤: 2 }, stats: { atk: 6, hp: 5 }, genes: { 吸血: 4 }, chaos: 14 },
  // 富饒 3 + 強度 3 (沼澤食屍鬼)
  swamp_will_o_wisp: { name: "沼澤鬼火", source: "swamp_3", tags: { 黑暗: 6, 雷: 3, 沼澤: 2 }, stats: { atk: 4, mp: 12 }, genes: { 夜視: 3 }, chaos: 20 },
  swamp_ghoul_claw: { name: "沼澤食屍鬼之爪", source: "swamp_3", tags: { 不死: 6, 人形: 3, 肉食: 4, 沼澤: 2 }, stats: { atk: 11, hp: 5 }, genes: { 撕咬: 4 }, chaos: 24 },
  swamp_ghoul_flesh: { name: "沼澤食屍鬼腐肉", source: "swamp_3", tags: { 不死: 6, 人形: 2, 腐食: 4, 沼澤: 2, 黑暗: 3 }, stats: { hp: 12, atk: 3 }, genes: { 再生: 3 }, chaos: 22 },
  swamp_ghoul_skull: { name: "沼澤食屍鬼頭骨", source: "swamp_3", tags: { 不死: 6, 人形: 3, 黑暗: 4 }, stats: { atk: 5, hp: 6, mp: 10 }, genes: { 夜視: 4 }, chaos: 26 },

  // ==================== 雪原 (高+乾) — 獸 / 飛禽 ====================
  snow_cold_moss: { name: "雪原寒苔", source: "snow_1", tags: { 植物: 1, 水: 3, 光: 1, 山地: 2 }, stats: { hp: 3, mp: 2 }, genes: {}, chaos: 4 },
  snow_ice_crystal: { name: "雪原冰晶", source: "snow_2", tags: { 水: 6, 光: 2 }, stats: { mp: 6, hp: 3 }, genes: {}, chaos: 8 },
  // 雪原狼
  snow_wolf_fang: { name: "雪原狼獠牙", source: "snow_2", tags: { 獸: 6, 肉食: 4 }, stats: { atk: 8, hp: 5 }, genes: { 撕咬: 4 }, chaos: 12 },
  snow_wolf_pelt: { name: "雪原狼皮", source: "snow_2", tags: { 獸: 5, 肉食: 2, 哺乳類: 2 }, stats: { hp: 10, mp: 2 }, genes: {}, chaos: 10 },
  // 雪原雪鴞
  snow_owl_feather: { name: "雪原雪鴞之羽", source: "snow_3", tags: { 飛禽: 5, 肉食: 3, 飛行: 5, 光: 2 }, stats: { atk: 5, hp: 6, mp: 6 }, genes: { 飛行: 5 }, chaos: 16 },
  snow_owl_claw: { name: "雪原雪鴞之爪", source: "snow_2", tags: { 飛禽: 5, 肉食: 3, 飛行: 4 }, stats: { atk: 7, hp: 4 }, genes: { 飛行: 3 }, chaos: 12 },
  // 富饒 3 + 強度 3 (雪原冰巨人)
  snow_eternal_ice: { name: "雪原永凍水晶", source: "snow_3", tags: { 水: 8, 光: 3, 山地: 1 }, stats: { mp: 12, hp: 6 }, genes: {}, chaos: 16 },
  snow_ice_giant_fist: { name: "雪原冰巨人之拳", source: "snow_3", tags: { 人形: 6, 巨型: 3, 水: 4 }, stats: { atk: 14, hp: 8 }, genes: { 撕咬: 3 }, chaos: 24 },
  snow_ice_giant_armor: { name: "雪原冰巨人冰甲", source: "snow_3", tags: { 人形: 6, 巨型: 3, 水: 6, 光: 2 }, stats: { hp: 18, atk: 4 }, genes: {}, chaos: 22 },
  snow_ice_giant_heart: { name: "雪原冰巨人之心", source: "snow_3", tags: { 人形: 5, 水: 8, 光: 3 }, stats: { atk: 8, mp: 14 }, genes: { 再生: 4 }, chaos: 28 },

  // ==================== 雷霆絕壁 ⭐ (高+極濕) — 飛禽 / 龍裔 ====================
  thunder_cliff_moss: { name: "雷霆苔", source: "thunder_cliff_2", tags: { 植物: 1, 雷: 5, 山地: 2 }, stats: { mp: 5, hp: 3 }, genes: {}, chaos: 10 },
  thunder_cliff_crystal: { name: "雷霆絕壁雷晶", source: "thunder_cliff_3", tags: { 雷: 8, 金屬: 3 }, stats: { mp: 8, atk: 4 }, genes: {}, chaos: 18 },
  // 雷霆鷹
  thunder_eagle_claw: { name: "雷霆鷹之獠爪", source: "thunder_cliff_3", tags: { 飛禽: 6, 肉食: 4, 飛行: 5, 雷: 3 }, stats: { atk: 10, hp: 6, mp: 4 }, genes: { 飛行: 5 }, chaos: 22 },
  thunder_eagle_plume: { name: "雷霆鷹翎", source: "thunder_cliff_3", tags: { 飛禽: 6, 飛行: 5, 雷: 4, 山地: 2 }, stats: { atk: 6, hp: 5, mp: 8 }, genes: { 飛行: 5 }, chaos: 20 },
  thunder_eagle_heart: { name: "雷霆鷹心臟", source: "thunder_cliff_4", tags: { 飛禽: 5, 雷: 8, 飛行: 3 }, stats: { atk: 10, mp: 12 }, genes: { 飛行: 4 }, chaos: 30 },
  // 雷霆龍
  thunder_dragon_scale: { name: "雷霆龍鱗", source: "thunder_cliff_4", tags: { 龍裔: 4, 爬蟲: 3, 雷: 6, 飛行: 3 }, stats: { atk: 12, hp: 10, mp: 6 }, genes: { 飛行: 6 }, chaos: 35 },
  thunder_dragon_claw: { name: "雷霆龍爪", source: "thunder_cliff_4", tags: { 龍裔: 4, 爬蟲: 3, 雷: 4, 肉食: 4, 巨型: 2 }, stats: { atk: 15, hp: 8 }, genes: { 撕咬: 5 }, chaos: 38 },
  thunder_dragon_fire_gland: { name: "雷霆龍火腺", source: "thunder_cliff_4", tags: { 龍裔: 4, 爬蟲: 2, 雷: 5, 火: 6 }, stats: { atk: 14, mp: 14 }, genes: { 火吐息: 8 }, chaos: 40 },
  // 4 級採集 (稀有生態額外)
  thunder_cliff_star_dust: { name: "雷霆星屑", source: "thunder_cliff_4", tags: { 雷: 10, 光: 4, 飛行: 3 }, stats: { mp: 14, atk: 6 }, genes: { 飛行: 3 }, chaos: 30 },

  // ==================== 雲杉林 (高+潮濕) — 獸 / 飛禽 ====================
  spruce_needle: { name: "雲杉針葉", source: "spruce_1", tags: { 植物: 1, 木: 4, 山地: 2 }, stats: { hp: 3, mp: 2 }, genes: {}, chaos: 3 },
  spruce_resin: { name: "雲杉樹脂", source: "spruce_2", tags: { 植物: 1, 木: 6, 光: 1, 山地: 2 }, stats: { hp: 5, mp: 5 }, genes: { 治癒: 1 }, chaos: 6 },
  // 雲杉棕熊
  spruce_bear_claw: { name: "雲杉棕熊之爪", source: "spruce_3", tags: { 獸: 6, 肉食: 4, 山地: 2, 巨型: 2 }, stats: { atk: 10, hp: 10 }, genes: { 撕咬: 5 }, chaos: 18 },
  spruce_bear_gallbladder: { name: "雲杉棕熊膽", source: "spruce_3", tags: { 獸: 5, 巨型: 2, 山地: 2, 哺乳類: 2 }, stats: { hp: 8, mp: 8 }, genes: { 再生: 3 }, chaos: 16 },
  // 雲杉森鴞
  spruce_owl_plume: { name: "雲杉森鴞翎", source: "spruce_3", tags: { 飛禽: 5, 肉食: 3, 飛行: 5, 山地: 2 }, stats: { atk: 6, hp: 5, mp: 6 }, genes: { 飛行: 5 }, chaos: 15 },
  spruce_owl_claw: { name: "雲杉森鴞之爪", source: "spruce_2", tags: { 飛禽: 5, 肉食: 3, 飛行: 4, 山地: 1 }, stats: { atk: 6, hp: 4 }, genes: { 飛行: 3 }, chaos: 11 },
  // 富饒 3 + 強度 3 (雲杉真菌領主)
  spruce_holy_sap: { name: "雲杉聖樹液", source: "spruce_3", tags: { 植物: 2, 木: 7, 光: 3, 治癒: 3 }, stats: { hp: 12, mp: 10 }, genes: { 治癒: 5, 再生: 3 }, chaos: 14 },
  spruce_fungal_lord_cap: { name: "雲杉真菌領主孢菇", source: "spruce_3", tags: { 真菌: 6, 腐食: 4, 林地: 2, 山地: 1 }, stats: { hp: 10, mp: 8 }, genes: { 群體: 4 }, chaos: 18 },
  spruce_fungal_lord_spores: { name: "雲杉真菌領主孢子", source: "spruce_3", tags: { 真菌: 6, 寄生: 4, 腐食: 3, 林地: 1 }, stats: { atk: 6, mp: 12 }, genes: { 群體: 5 }, chaos: 22 },
  spruce_fungal_lord_mycelium: { name: "雲杉真菌領主根系", source: "spruce_3", tags: { 真菌: 6, 木: 4, 林地: 3, 治癒: 2 }, stats: { hp: 14, mp: 6 }, genes: { 再生: 4 }, chaos: 20 },

  // ==================== 雨林 (丘+極濕) — 植物 / 飛禽 / 真菌 ====================
  rainforest_mycelium: { name: "雨林菌絲", source: "rainforest_1", tags: { 真菌: 2, 木: 2, 林地: 2, 腐食: 2 }, stats: { hp: 3, mp: 3 }, genes: {}, chaos: 4 },
  rainforest_toxic_flower: { name: "雨林毒花", source: "rainforest_2", tags: { 植物: 1, 木: 4, 水: 2, 寄生: 3 }, stats: { mp: 6, atk: 2 }, genes: {}, chaos: 9 },
  // 雨林食人花藤 (主動植物)
  rainforest_man_eater_vine: { name: "雨林食人花藤", source: "rainforest_3", tags: { 植物: 5, 肉食: 3, 木: 3, 林地: 2 }, stats: { atk: 8, hp: 8 }, genes: { 群體: 2 }, chaos: 16 },
  rainforest_man_eater_seed: { name: "雨林食人花種子", source: "rainforest_2", tags: { 植物: 5, 木: 4, 寄生: 2 }, stats: { atk: 4, mp: 5 }, genes: { 群體: 2 }, chaos: 12 },
  // 雨林彩鸚
  rainforest_macaw_wing: { name: "雨林彩鸚翼", source: "rainforest_3", tags: { 飛禽: 5, 飛行: 5, 木: 2, 群體: 3 }, stats: { atk: 4, hp: 5, mp: 7 }, genes: { 飛行: 6 }, chaos: 14 },
  rainforest_macaw_crest: { name: "雨林彩鸚冠羽", source: "rainforest_2", tags: { 飛禽: 5, 飛行: 4, 木: 1, 光: 2 }, stats: { hp: 4, mp: 6 }, genes: { 飛行: 4 }, chaos: 10 },
  // 富饒 3 + 強度 3 (雨林巨蟒)
  rainforest_dawn_orchid: { name: "雨林晨光蘭", source: "rainforest_3", tags: { 植物: 2, 木: 5, 光: 4, 治癒: 2 }, stats: { mp: 12, hp: 6 }, genes: { 治癒: 4 }, chaos: 16 },
  rainforest_giant_python_fang: { name: "雨林巨蟒之牙", source: "rainforest_3", tags: { 爬蟲: 6, 肉食: 4, 寄生: 3, 林地: 2 }, stats: { atk: 12, mp: 4 }, genes: { 撕咬: 5 }, chaos: 22 },
  rainforest_giant_python_scale: { name: "雨林巨蟒之鱗", source: "rainforest_3", tags: { 爬蟲: 6, 巨型: 3, 林地: 2 }, stats: { hp: 14, atk: 4 }, genes: {}, chaos: 20 },
  rainforest_giant_python_heart: { name: "雨林巨蟒之心", source: "rainforest_3", tags: { 爬蟲: 5, 寄生: 3, 木: 4, 林地: 1 }, stats: { atk: 8, hp: 10, mp: 8 }, genes: { 再生: 4 }, chaos: 26 },

  // ==================== 鹽湖 (海+乾) — 水族 ====================
  saltlake_rock_salt: { name: "鹽湖石鹽", source: "saltlake_1", tags: { 金屬: 4, 水: 2 }, stats: { hp: 3 }, genes: {}, chaos: 4 },
  saltlake_brine_algae: { name: "鹽湖鹽藻", source: "saltlake_2", tags: { 植物: 1, 水: 5, 金屬: 3 }, stats: { mp: 5, hp: 4 }, genes: {}, chaos: 7 },
  // 鹽湖鹵蝦 (群體小水族)
  saltlake_brine_shrimp_shell: { name: "鹽湖鹵蝦殼", source: "saltlake_2", tags: { 水族: 4, 蟲: 2, 群體: 3 }, stats: { hp: 5, mp: 4 }, genes: { 群體: 3 }, chaos: 9 },
  saltlake_brine_shrimp_egg: { name: "鹽湖鹵蝦卵", source: "saltlake_2", tags: { 水族: 4, 群體: 4 }, stats: { mp: 6, hp: 3 }, genes: { 群體: 4 }, chaos: 8 },
  // 鹽湖巨蚌
  saltlake_giant_clam_pearl: { name: "鹽湖巨蚌珠", source: "saltlake_3", tags: { 水族: 5, 群體: 2, 巨型: 2 }, stats: { mp: 8, hp: 6 }, genes: {}, chaos: 16 },
  saltlake_giant_clam_meat: { name: "鹽湖巨蚌肉", source: "saltlake_2", tags: { 水族: 5, 巨型: 2 }, stats: { hp: 10, mp: 4 }, genes: { 再生: 2 }, chaos: 12 },
  // 富饒 3 (鹽湖不加強度 3)
  saltlake_crystal_lump: { name: "鹽湖晶塊", source: "saltlake_3", tags: { 水: 7, 金屬: 4 }, stats: { mp: 10, hp: 6 }, genes: {}, chaos: 14 },

  // ==================== 淺海 (海+半乾) — 水族 ====================
  shallow_sea_kelp: { name: "淺海海藻", source: "shallow_sea_1", tags: { 植物: 1, 水: 4, 水生: 2 }, stats: { mp: 4, hp: 2 }, genes: {}, chaos: 3 },
  shallow_sea_coral: { name: "淺海珊瑚枝", source: "shallow_sea_2", tags: { 水: 5, 金屬: 2, 水生: 2 }, stats: { hp: 5, mp: 3 }, genes: {}, chaos: 7 },
  // 淺海鯖魚 (群體水族)
  shallow_sea_mackerel_scale: { name: "淺海鯖魚鱗", source: "shallow_sea_2", tags: { 水族: 5, 群體: 3, 水生: 2 }, stats: { hp: 4, mp: 4 }, genes: { 群體: 3 }, chaos: 8 },
  shallow_sea_mackerel_bone: { name: "淺海鯖魚骨", source: "shallow_sea_2", tags: { 水族: 5, 群體: 2, 水生: 1 }, stats: { atk: 5, hp: 4 }, genes: {}, chaos: 7 },
  // 淺海章魚
  shallow_sea_octopus_tentacle: { name: "淺海章魚之觸", source: "shallow_sea_3", tags: { 水族: 6, 肉食: 3, 寄生: 2, 水生: 2 }, stats: { atk: 6, mp: 6 }, genes: { 群體: 2 }, chaos: 14 },
  shallow_sea_octopus_ink: { name: "淺海章魚墨囊", source: "shallow_sea_2", tags: { 水族: 5, 黑暗: 3, 水生: 1 }, stats: { mp: 8, atk: 3 }, genes: { 夜視: 2 }, chaos: 12 },
  // 富饒 3 (淺海不加強度 3)
  shallow_sea_pearl_dust: { name: "淺海珍珠塵", source: "shallow_sea_3", tags: { 水: 5, 光: 4, 水生: 2 }, stats: { mp: 10, hp: 5 }, genes: {}, chaos: 13 },

  // ==================== 深海 (海+潮濕) — 水族 / 不死 ====================
  deep_sea_glow_algae: { name: "深海冷光藻", source: "deep_sea_2", tags: { 植物: 1, 水: 5, 光: 2, 黑暗: 1 }, stats: { mp: 6, hp: 3 }, genes: {}, chaos: 10 },
  deep_sea_black_iron: { name: "深海玄鐵礦", source: "deep_sea_3", tags: { 金屬: 7, 水: 3, 黑暗: 2 }, stats: { atk: 5, hp: 8 }, genes: {}, chaos: 18 },
  // 深海鮟鱇
  deep_sea_anglerfish_lantern: { name: "深海鮟鱇之燈", source: "deep_sea_3", tags: { 水族: 6, 肉食: 4, 光: 3, 黑暗: 2 }, stats: { atk: 7, mp: 7 }, genes: { 夜視: 4 }, chaos: 20 },
  deep_sea_anglerfish_teeth: { name: "深海鮟鱇利齒", source: "deep_sea_3", tags: { 水族: 6, 肉食: 5, 黑暗: 2 }, stats: { atk: 11, mp: 3 }, genes: { 撕咬: 5 }, chaos: 18 },
  // 深海骸骨魚 (不死水族)
  deep_sea_bone_fish_eye: { name: "深海骸骨魚之眼", source: "deep_sea_3", tags: { 水族: 4, 不死: 4, 黑暗: 4 }, stats: { atk: 6, hp: 4, mp: 8 }, genes: { 夜視: 5 }, chaos: 24 },
  deep_sea_bone_fish_spine: { name: "深海骸骨魚脊骨", source: "deep_sea_3", tags: { 水族: 4, 不死: 5, 黑暗: 3, 巨型: 1 }, stats: { atk: 8, hp: 6 }, genes: {}, chaos: 22 },
  // 富饒 3 + 強度 3 (深海骸骨領主)
  deep_sea_hot_spring: { name: "深海熱泉水", source: "deep_sea_3", tags: { 水: 6, 火: 4, 黑暗: 2 }, stats: { mp: 10, atk: 5, hp: 5 }, genes: {}, chaos: 18 },
  deep_sea_bone_lord_crown: { name: "深海骸骨領主冠骨", source: "deep_sea_3", tags: { 不死: 6, 水族: 3, 黑暗: 5, 巨型: 2 }, stats: { atk: 8, hp: 10, mp: 8 }, genes: { 夜視: 5 }, chaos: 28 },
  deep_sea_bone_lord_ribcage: { name: "深海骸骨領主肋骨", source: "deep_sea_3", tags: { 不死: 6, 水族: 3, 黑暗: 4, 巨型: 3 }, stats: { hp: 16, atk: 5 }, genes: {}, chaos: 24 },
  deep_sea_bone_lord_soulflame: { name: "深海骸骨領主靈火", source: "deep_sea_3", tags: { 不死: 5, 黑暗: 6, 水: 4, 光: 3 }, stats: { atk: 6, mp: 16 }, genes: { 夜視: 4 }, chaos: 30 },

  // ==================== 漩渦海溝 ⭐ (海+極濕) — 古神 / 水族 ====================
  trench_phantom_algae: { name: "海溝幽藻", source: "trench_3", tags: { 植物: 1, 水: 6, 黑暗: 3, 雷: 2 }, stats: { mp: 8, hp: 4 }, genes: {}, chaos: 20 },
  trench_ancient_bronze_slag: { name: "海溝古銅渣", source: "trench_3", tags: { 金屬: 6, 雷: 4, 水: 2 }, stats: { atk: 5, hp: 6, mp: 4 }, genes: {}, chaos: 22 },
  // 海溝古魚 (古老水族, 帶古神元素)
  trench_ancient_fish_bone: { name: "海溝古魚刺骨", source: "trench_4", tags: { 水族: 5, 古神: 3, 巨型: 3, 黑暗: 3 }, stats: { atk: 12, hp: 12, mp: 8 }, genes: {}, chaos: 38 },
  trench_ancient_fish_scale: { name: "海溝古魚之鱗", source: "trench_3", tags: { 水族: 5, 古神: 2, 巨型: 2, 水: 4 }, stats: { hp: 14, mp: 6 }, genes: {}, chaos: 28 },
  trench_ancient_fish_heart: { name: "海溝古魚之心", source: "trench_4", tags: { 水族: 4, 古神: 4, 水: 6 }, stats: { mp: 15, hp: 8 }, genes: { 再生: 4 }, chaos: 42 },
  // 海溝克蘇 (古神)
  trench_cthulhu_tentacle: { name: "海溝克蘇之觸", source: "trench_4", tags: { 古神: 5, 水族: 3, 寄生: 5, 黑暗: 5, 雷: 3 }, stats: { atk: 14, hp: 8, mp: 14 }, genes: { 群體: 3 }, chaos: 50 },
  trench_cthulhu_eye: { name: "海溝克蘇之眼", source: "trench_4", tags: { 古神: 5, 黑暗: 6, 寄生: 3 }, stats: { mp: 18, atk: 6 }, genes: { 夜視: 6 }, chaos: 48 },
  trench_cthulhu_tumor: { name: "海溝克蘇瘤", source: "trench_4", tags: { 古神: 6, 寄生: 5, 黑暗: 4, 巨型: 2 }, stats: { hp: 16, atk: 8, mp: 8 }, genes: { 再生: 5, 群體: 4 }, chaos: 52 },
  // 4 級採集 (稀有生態額外)
  trench_god_eye_stone: { name: "海溝古神之眼", source: "trench_4", tags: { 古神: 4, 黑暗: 8, 水: 5 }, stats: { mp: 18, atk: 6, hp: 6 }, genes: { 夜視: 5 }, chaos: 38 },

  // ==================== 荒蕪丘陵 (丘+乾) — 爬蟲 / 不死 ====================
  barren_hill_rubble: { name: "荒丘碎石", source: "barren_hill_1", tags: { 金屬: 3, 火: 1 }, stats: { atk: 2, hp: 3 }, genes: {}, chaos: 3 },
  barren_hill_brass_ore: { name: "荒丘黃銅礦", source: "barren_hill_2", tags: { 金屬: 6, 火: 2 }, stats: { atk: 4, hp: 5 }, genes: {}, chaos: 8 },
  // 荒丘響尾蛇
  barren_hill_rattlesnake_fang: { name: "荒丘響尾蛇之牙", source: "barren_hill_2", tags: { 爬蟲: 5, 肉食: 3, 寄生: 2 }, stats: { atk: 7, mp: 3 }, genes: {}, chaos: 12 },
  barren_hill_rattlesnake_skin: { name: "荒丘響尾蛇蛻皮", source: "barren_hill_2", tags: { 爬蟲: 5, 寄生: 2 }, stats: { hp: 6, atk: 3 }, genes: { 再生: 2 }, chaos: 10 },
  // 荒丘骨骸戰士 (不死人形)
  barren_hill_skeleton_skull: { name: "荒丘骨骸戰士頭骨", source: "barren_hill_3", tags: { 不死: 5, 人形: 3, 金屬: 2 }, stats: { atk: 6, hp: 4, mp: 6 }, genes: {}, chaos: 18 },
  barren_hill_skeleton_armor: { name: "荒丘骨骸戰士骨甲", source: "barren_hill_3", tags: { 不死: 5, 人形: 3, 金屬: 3 }, stats: { hp: 10, atk: 4 }, genes: {}, chaos: 16 },
  // 富饒 3 + 強度 3 (荒丘骷髏巨人)
  barren_hill_meteorite: { name: "荒丘隕鐵", source: "barren_hill_3", tags: { 金屬: 8, 火: 3 }, stats: { atk: 8, hp: 8 }, genes: {}, chaos: 18 },
  barren_hill_skeleton_giant_femur: { name: "荒丘骷髏巨人股骨", source: "barren_hill_3", tags: { 不死: 6, 人形: 3, 巨型: 3, 金屬: 2 }, stats: { atk: 14, hp: 10 }, genes: {}, chaos: 24 },
  barren_hill_skeleton_giant_skull: { name: "荒丘骷髏巨人頭骨", source: "barren_hill_3", tags: { 不死: 6, 人形: 3, 金屬: 2 }, stats: { atk: 6, hp: 4, mp: 12 }, genes: { 夜視: 4 }, chaos: 26 },
  barren_hill_skeleton_giant_blade: { name: "荒丘骷髏巨人鏽刃", source: "barren_hill_3", tags: { 不死: 5, 人形: 3, 金屬: 5, 肉食: 2 }, stats: { atk: 16, hp: 4 }, genes: { 撕咬: 4 }, chaos: 22 },

  // ==================== 灌木丘陵 (丘+半乾) — 獸 ====================
  shrub_hill_thorn_fruit: { name: "灌木刺果", source: "shrub_hill_1", tags: { 植物: 1, 木: 2, 火: 1 }, stats: { hp: 3, mp: 2 }, genes: {}, chaos: 3 },
  shrub_hill_wild_berry: { name: "灌木野莓", source: "shrub_hill_1", tags: { 植物: 1, 木: 3, 光: 1, 治癒: 1 }, stats: { mp: 4, hp: 3 }, genes: { 治癒: 1 }, chaos: 4 },
  // 灌木狐
  shrub_hill_fox_tail: { name: "灌木狐之尾", source: "shrub_hill_2", tags: { 獸: 5, 肉食: 2, 夜行: 3 }, stats: { atk: 5, hp: 5, mp: 3 }, genes: { 夜視: 3 }, chaos: 10 },
  shrub_hill_fox_pelt: { name: "灌木狐皮", source: "shrub_hill_2", tags: { 獸: 5, 哺乳類: 2, 夜行: 2 }, stats: { hp: 7, mp: 3 }, genes: { 夜視: 2 }, chaos: 9 },
  // 灌木豪豬
  shrub_hill_porcupine_quill: { name: "灌木豪豬之刺", source: "shrub_hill_2", tags: { 獸: 4, 草食: 3, 木: 2 }, stats: { atk: 6, hp: 7 }, genes: {}, chaos: 11 },
  shrub_hill_porcupine_pelt: { name: "灌木豪豬皮", source: "shrub_hill_2", tags: { 獸: 4, 草食: 2, 哺乳類: 2 }, stats: { hp: 9, atk: 2 }, genes: {}, chaos: 9 },
  // 富饒 3 (灌木丘陵不加強度 3)
  shrub_hill_rosemary: { name: "灌木迷迭香", source: "shrub_hill_3", tags: { 植物: 2, 木: 4, 光: 2, 治癒: 3 }, stats: { mp: 8, hp: 6 }, genes: { 治癒: 3 }, chaos: 10 },

  // ==================== 翠綠丘陵 (丘+潮濕) — 獸 / 植物 ====================
  verdant_hill_clover: { name: "翠綠苜蓿", source: "verdant_hill_1", tags: { 植物: 1, 木: 3, 林地: 1, 治癒: 1 }, stats: { hp: 4, mp: 2 }, genes: { 治癒: 1 }, chaos: 3 },
  verdant_hill_acorn: { name: "翠綠橡實", source: "verdant_hill_2", tags: { 植物: 1, 木: 5, 林地: 2 }, stats: { hp: 5, mp: 4 }, genes: {}, chaos: 6 },
  // 翠綠麋鹿
  verdant_hill_elk_antler: { name: "翠綠麋鹿角", source: "verdant_hill_2", tags: { 獸: 6, 草食: 4, 林地: 2 }, stats: { atk: 5, hp: 8 }, genes: {}, chaos: 12 },
  verdant_hill_elk_pelt: { name: "翠綠麋鹿皮", source: "verdant_hill_2", tags: { 獸: 6, 草食: 3, 哺乳類: 2, 林地: 1 }, stats: { hp: 11 }, genes: {}, chaos: 11 },
  // 翠綠樹靈 (主動植物)
  verdant_hill_treant_branch: { name: "翠綠樹靈枝", source: "verdant_hill_3", tags: { 植物: 6, 木: 5, 林地: 3 }, stats: { hp: 10, mp: 6 }, genes: { 再生: 4 }, chaos: 16 },
  verdant_hill_treant_heartwood: { name: "翠綠樹靈心材", source: "verdant_hill_3", tags: { 植物: 6, 木: 6, 林地: 2, 治癒: 2 }, stats: { hp: 8, mp: 10 }, genes: { 再生: 5, 治癒: 3 }, chaos: 18 },
  // 富饒 3 + 強度 3 (翠綠樹精長老)
  verdant_hill_life_water: { name: "翠綠生命水", source: "verdant_hill_3", tags: { 植物: 2, 木: 5, 水: 4, 治癒: 4 }, stats: { hp: 12, mp: 10 }, genes: { 再生: 5, 治癒: 4 }, chaos: 14 },
  verdant_hill_treant_elder_root: { name: "翠綠樹精長老根鬚", source: "verdant_hill_3", tags: { 植物: 6, 木: 6, 林地: 3, 治癒: 3 }, stats: { hp: 16, mp: 10 }, genes: { 再生: 5, 治癒: 4 }, chaos: 22 },
  verdant_hill_treant_elder_eye: { name: "翠綠樹精長老綠瞳", source: "verdant_hill_3", tags: { 植物: 6, 木: 4, 林地: 2, 光: 3 }, stats: { mp: 14, hp: 8 }, genes: { 治癒: 5 }, chaos: 24 },
  verdant_hill_treant_elder_bark: { name: "翠綠樹精長老樹皮", source: "verdant_hill_3", tags: { 植物: 6, 木: 6, 林地: 2, 巨型: 2 }, stats: { hp: 20, atk: 4 }, genes: { 再生: 3 }, chaos: 20 },

  // ==================== 山脊 (高+半乾) — 獸 / 飛禽 ====================
  ridge_lichen: { name: "山脊地衣", source: "ridge_1", tags: { 植物: 1, 木: 1, 山地: 3 }, stats: { hp: 3, mp: 2 }, genes: {}, chaos: 4 },
  ridge_silver_ore: { name: "山脊銀礦", source: "ridge_2", tags: { 金屬: 6, 光: 2, 山地: 2 }, stats: { atk: 4, hp: 5 }, genes: {}, chaos: 9 },
  // 山脊雪豹
  ridge_snow_leopard_claw: { name: "山脊雪豹之爪", source: "ridge_3", tags: { 獸: 6, 肉食: 4, 山地: 2 }, stats: { atk: 9, hp: 5, mp: 3 }, genes: { 撕咬: 4 }, chaos: 16 },
  ridge_snow_leopard_pelt: { name: "山脊雪豹皮", source: "ridge_2", tags: { 獸: 5, 肉食: 2, 哺乳類: 2, 山地: 2 }, stats: { hp: 10, atk: 3 }, genes: {}, chaos: 12 },
  // 山脊雷鵰
  ridge_thunder_eagle_wing: { name: "山脊雷鵰之翼", source: "ridge_3", tags: { 飛禽: 5, 肉食: 3, 飛行: 5, 雷: 3, 山地: 2 }, stats: { atk: 6, hp: 5, mp: 6 }, genes: { 飛行: 5 }, chaos: 18 },
  ridge_thunder_eagle_claw: { name: "山脊雷鵰之爪", source: "ridge_2", tags: { 飛禽: 5, 肉食: 4, 飛行: 4, 雷: 2, 山地: 1 }, stats: { atk: 9, hp: 4 }, genes: { 飛行: 4 }, chaos: 14 },
  // 富饒 3 (山脊不加強度 3)
  ridge_summit_snow: { name: "山脊雲頂雪", source: "ridge_3", tags: { 水: 5, 光: 4, 山地: 3 }, stats: { mp: 10, hp: 5 }, genes: {}, chaos: 14 },
};

export function getMaterial(id) {
  return MATERIALS[id];
}

export function listMaterialIds() {
  return Object.keys(MATERIALS);
}
