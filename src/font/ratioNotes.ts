// 各グリフのどの部位に白銀比(√2)を効かせているかの設計メモ。
// silver=true が「√2 由来のアンカー」、false は「幾何中心 0.5 / 自由値」。
// このテーブルは glyphs/*.ts の実装と一致させること (可視化の正本)。

export type RatioPoint = {
  part: string // 部位
  anchor: string // 使っているアンカー値
  silver: boolean // √2 由来か
}

/** 全グリフ共通 (縦メトリクス) — ここが白銀比の基幹。 */
export const commonPoints: RatioPoint[] = [
  { part: 'x-height', anchor: 'cap / √2 ≈ 0.707·cap', silver: true },
  { part: 'descender', anchor: '−cap·(1 − 1/√2) ≈ −0.293·cap', silver: true },
  { part: '字面ボックス(任意)', anchor: 'cap : 幅 = √2 : 1', silver: true },
]

export const ratioPoints: Record<string, RatioPoint[]> = {
  A: [
    { part: 'クロスバー', anchor: 'capSilverLow = cap·(1−1/√2) ≈ 0.293', silver: true },
    { part: '頂点', anchor: '字幅中央', silver: false },
  ],
  B: [{ part: '上下ボウル分割', anchor: '下高 = cap·√2/(1+√2) ≈ 0.586 (下を大)', silver: true }],
  C: [{ part: '弧', anchor: '楕円 60°–300° (縦は cap/√2 上)', silver: false }],
  D: [{ part: 'ボウル', anchor: '全高半楕円', silver: false }],
  E: [{ part: '中央アーム', anchor: 'capWaist = cap·√2/(1+√2) ≈ 0.586', silver: true }],
  F: [{ part: '中央アーム', anchor: 'capWaist ≈ 0.586', silver: true }],
  G: [
    { part: 'スパー縦端', anchor: 'capSilverLow ≈ 0.293', silver: true },
    { part: '内バー', anchor: 'capWaist ≈ 0.586', silver: true },
  ],
  H: [{ part: 'クロスバー', anchor: 'capWaist ≈ 0.586', silver: true }],
  I: [{ part: '上下バー', anchor: '幅 0.22–0.78', silver: false }],
  J: [{ part: 'フック上端', anchor: 'capSilverLow ≈ 0.293', silver: true }],
  K: [{ part: '接合点', anchor: 'capWaist ≈ 0.586', silver: true }],
  L: [{ part: '直線', anchor: 'ステム + 底バー', silver: false }],
  M: [{ part: '谷の深さ', anchor: 'row(0.42) (自由値)', silver: false }],
  N: [{ part: '対角線', anchor: '対角のみ', silver: false }],
  O: [{ part: '輪郭', anchor: '楕円 rx=幅/2, ry=cap/2', silver: false }],
  P: [{ part: 'ボウル下端', anchor: 'capWaist ≈ 0.586', silver: true }],
  Q: [{ part: '本体', anchor: 'O + テール', silver: false }],
  R: [
    { part: 'ボウル下端', anchor: 'capWaist ≈ 0.586', silver: true },
    { part: '脚', anchor: 'capWaist → baseline', silver: true },
  ],
  S: [{ part: '上下スパイン分割', anchor: 'capMid, 半径 row(0.22)', silver: false }],
  T: [{ part: 'バー+中央ステム', anchor: '幾何', silver: false }],
  U: [{ part: '底弧の開始', anchor: 'row(0.30) (自由値)', silver: false }],
  V: [{ part: '対角線', anchor: '中央集約', silver: false }],
  W: [{ part: '内側ピーク', anchor: 'row(0.62) (自由値)', silver: false }],
  X: [{ part: '対角線', anchor: '交差', silver: false }],
  Y: [{ part: '接合点', anchor: 'capWaist ≈ 0.586', silver: true }],
  Z: [{ part: '対角線', anchor: 'バー+対角', silver: false }],
  '0': [{ part: '輪郭', anchor: '楕円', silver: false }],
  '1': [{ part: 'フラッグ', anchor: 'row(0.82)', silver: false }],
  '2': [{ part: '上弧/対角', anchor: 'row(0.72) (自由値)', silver: false }],
  '3': [{ part: '上下ボウル', anchor: 'row(0.75)/(0.25) 等分', silver: false }],
  '4': [{ part: '横棒', anchor: 'row(0.32)', silver: false }],
  '5': [{ part: '肩/ボウル', anchor: 'row(0.55)/(0.27)', silver: false }],
  '6': [{ part: 'ボウル中心', anchor: 'row(0.27)', silver: false }],
  '7': [{ part: '対角線', anchor: 'バー+対角', silver: false }],
  '8': [{ part: '上下リング', anchor: 'row(0.735)/(0.26)', silver: false }],
  '9': [{ part: 'ボウル中心', anchor: 'row(0.73)', silver: false }],
}

/** そのグリフが内部に √2 アンカーを使っているか。 */
export const usesSilver = (ch: string): boolean =>
  (ratioPoints[ch] ?? []).some((p) => p.silver)
