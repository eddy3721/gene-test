// 基礎種族列表
// - 9 個普通生物分類: 對應真實生態系生物學門類
// - 3 個稀有奇幻種族: 元素 / 龍裔 / 古神 (難贏多數決, 通常靠配方觸發)
// 元素 tag (火/水/雷/木/光/金屬) 不再是主種族, 只用於詞條條件與 affinity
export const BASE_RACES = [
  "獸", "爬蟲", "飛禽", "水族", "蟲", "植物", "真菌", "人形", "不死",
  "元素", "龍裔", "古神",
];

// 保留: 給未來「元素類詞條」「跨元素效果」識別用
export const ELEMENT_SUBTAGS = ["火", "水", "雷", "木", "光", "金屬"];

// Tie-break 第二層: 設計師硬編優先級 (前面的優先)
// 稀有種族放前面 (平手時讓稀有勝出, 強化彩蛋感)
export const RACE_PRIORITY = [
  "古神", "龍裔", "元素",
  "真菌", "植物", "人形", "蟲", "爬蟲", "不死",
  "水族", "飛禽", "獸",
];

// Tie-break 第一層: 種族與「副 tag (棲息地/食物鏈/元素/行為)」的親和度
// 平手時, 比較雙方對「第二高 tag (排除種族 tag)」的親和度, 高者勝
export const RACE_AFFINITY = {
  獸:   { 肉食: 3, 草食: 2, 撕咬: 2, 林地: 1, 山地: 1, 巨型: 1 },
  爬蟲: { 火: 1, 沙漠: 2, 寄生: 1, 肉食: 1 },
  飛禽: { 飛行: 4, 肉食: 2, 山地: 1, 群體: 1 },
  水族: { 水生: 3, 群體: 2, 巨型: 1, 寄生: 1 },
  蟲:   { 群體: 3, 寄生: 2, 飛行: 1, 林地: 1 },
  植物: { 林地: 3, 治癒: 2, 木: 1, 沼澤: 1 },
  真菌: { 腐食: 3, 寄生: 2, 沼澤: 2, 林地: 1 },
  人形: { 群體: 2, 林地: 1, 山地: 1, 金屬: 1 },
  不死: { 黑暗: 3, 腐食: 2, 沼澤: 2, 哺乳類: 1 },
  元素: { 治癒: 1, 山地: 1 },
  龍裔: { 飛行: 3, 巨型: 2, 火: 1, 雷: 1 },
  古神: { 巨型: 3, 寄生: 2, 黑暗: 2, 水生: 1 },
};

// Gene 觸發閾值
export const GENE_THRESHOLDS = {
  飛行: { low: 10, high: 20, skill: "雙翼展翅", flavor: "背部異生肉瘤" },
  再生: { low: 8, high: 18, skill: "迅速癒合", flavor: "皮膚潮濕黏滑" },
  吸血: { low: 8, high: 16, skill: "鮮血汲取", flavor: "犬齒微微外露" },
  夜視: { low: 6, high: 14, skill: "夜行者", flavor: "瞳孔在暗處反光" },
  群體: { low: 8, high: 18, skill: "群體召喚", flavor: "體表分泌費洛蒙" },
  撕咬: { low: 6, high: 14, skill: "猛咬", flavor: "顎骨異常發達" },
  火吐息: { low: 6, high: 14, skill: "焰息", flavor: "口中常有熱氣" },
  治癒: { low: 4, high: 10, skill: "治癒之光", flavor: "傷口會自行結痂" },
};

// 數值平衡常數
export const STACK_MULTIPLIERS = [1.0, 0.7, 0.5];
export const STACK_TAIL = 0.3;

export const STAT_SOFT_CAP = 80;
export const STAT_OVERFLOW_RATE = 0.5;

// 崩壞機率: 閾值 + 線性遞增 + 機率上限
export const CHAOS_THRESHOLD = 200;
export const CHAOS_FULL = 400;
export const CHAOS_MAX_PROB = 0.95;

// 詞條同時生效上限
export const MAX_TRAITS = 3;
