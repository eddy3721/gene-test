// 基礎種族列表 (對應 tags 中的種族標籤)
export const BASE_RACES = ["類人", "不死", "昆蟲", "元素", "野獸"];

// Tie-break 第二層: 設計師硬編優先級 (前面的優先)
export const RACE_PRIORITY = ["元素", "不死", "野獸", "昆蟲", "類人"];

// Tie-break 第一層: 種族與其他 tag 的親和度
// 平手時, 比較雙方對 "第二高 tag" 的親和度, 高者勝
export const RACE_AFFINITY = {
  元素: { 水: 2, 火: 2, 光: 2, 雷: 2, 木: 2, 金屬: 2, 黑暗: 1 },
  不死: { 黑暗: 3, 哺乳類: 1, 類人: 1 },
  野獸: { 哺乳類: 3, 飛行: 1, 火: 1 },
  昆蟲: { 飛行: 2, 光: 1, 黑暗: 1, 群體: 2 },
  類人: { 哺乳類: 2, 黑暗: 1, 金屬: 1 },
};

// Gene 觸發閾值: 大於等於 high 解鎖技能, 大於等於 low 僅文字描述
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
export const STACK_MULTIPLIERS = [1.0, 0.7, 0.5]; // 第 4 份起一律 0.3
export const STACK_TAIL = 0.3;

export const STAT_SOFT_CAP = 80;       // 正向 stat 超過此值的部分打折
export const STAT_OVERFLOW_RATE = 0.5;

export const CHAOS_LIMIT = 350;        // 超過則崩潰

// 詞條同時生效上限 (超過時保留 priority 最高的 N 個)
export const MAX_TRAITS = 3;
