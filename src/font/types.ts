// グリフ骨格を表すパスコマンド。座標はフォント em 単位 (baseline = y0, y は上向き)。
export type Cmd =
  | { t: 'M'; x: number; y: number }
  | { t: 'L'; x: number; y: number }
  | { t: 'C'; x1: number; y1: number; x2: number; y2: number; x: number; y: number }

export type SubPath = Cmd[]

export type Glyph = {
  /** advance width (等幅なので全グリフ共通) */
  advance: number
  /** 骨格サブパス群。描画時に weight で太らせる。 */
  paths: SubPath[]
}

/** ユーザーが触る入力パラメータ。 */
export type FontParams = {
  /** 白銀比。default = √2 ≈ 1.41421356 */
  ratio: number
  /** ステム(骨格線)の太さ。em 単位。 */
  weight: number
  /** cap height。em 単位の基準寸法。 */
  capHeight: number
  /** 字面ボックスを cap:描画幅 = ratio:1 (縦長白銀) にするか。 */
  silverBox: boolean
  /** silverBox=false のときの 描画幅 = capHeight * widthFactor */
  widthFactor: number
}

export const defaultParams: FontParams = {
  ratio: Math.SQRT2,
  weight: 88,
  capHeight: 700,
  silverBox: false,
  widthFactor: 0.66,
}
