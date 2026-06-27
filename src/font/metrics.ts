import type { FontParams } from './types'

/**
 * 白銀比から派生する全メトリクス。
 *
 * 設計の肝: 縦方向の分割を √2 (= ratio) で行う。
 *   xHeight = capHeight / ratio  →  √2 のとき 0.707·cap (実用的な x-height にも一致)
 *   silverHigh / silverLow は cap を ratio で内分した点 (クロスバー・ボウル分割用)
 * これにより「字の構成」の至るところに白銀比が効く。
 */
export type Metrics = {
  upm: number
  ratio: number
  weight: number
  // 縦アンカー (baseline = 0, 上向き)
  base: number
  xHeight: number
  capHeight: number
  ascender: number
  descender: number
  capMid: number // cap の幾何中心
  capSilverHigh: number // baseline から cap/ratio (≈0.707·cap)
  capSilverLow: number // cap - cap/ratio (≈0.293·cap)
  capWaist: number // cap·r/(1+r) (≈0.586·cap) クロスバー/ボウル分割の √2 アンカー
  xMid: number // x-height の幾何中心
  // 横アンカー
  drawnWidth: number
  advance: number
  left: number
  right: number
  center: number
  // ヘルパ
  col: (f: number) => number // 描画幅の比率 f(0..1) → x
  row: (f: number) => number // capHeight の比率 f → y
  xrow: (f: number) => number // xHeight の比率 f → y
}

export function buildMetrics(p: FontParams): Metrics {
  const r = p.ratio
  const cap = p.capHeight
  const xHeight = cap / r
  const ascender = cap // caps とアセンダを揃える幾何学的ルック
  const descender = -(cap - xHeight) // = -cap(1 - 1/r)
  const drawnWidth = p.silverBox ? cap / r : cap * p.widthFactor
  const sidebearing = p.weight // 隣と触れない余白
  const advance = drawnWidth + sidebearing * 2
  const left = sidebearing
  const right = left + drawnWidth

  return {
    upm: 1000,
    ratio: r,
    weight: p.weight,
    base: 0,
    xHeight,
    capHeight: cap,
    ascender,
    descender,
    capMid: cap / 2,
    capSilverHigh: cap / r,
    capSilverLow: cap - cap / r,
    capWaist: (cap * r) / (1 + r),
    xMid: xHeight / 2,
    drawnWidth,
    advance,
    left,
    right,
    center: (left + right) / 2,
    col: (f) => left + drawnWidth * f,
    row: (f) => cap * f,
    xrow: (f) => xHeight * f,
  }
}
