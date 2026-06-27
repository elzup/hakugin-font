import type { Metrics } from '../metrics'
import type { SubPath } from '../types'
import { pen, ellipse } from '../pen'

type Fn = (m: Metrics) => SubPath[]

// 白銀比でボウルの上下を分割 (下を大きく): 下高さ = total * r/(1+r)
const lowerSplit = (total: number, r: number) => (total * r) / (1 + r)

const line = (x1: number, y1: number, x2: number, y2: number): SubPath =>
  pen().moveTo(x1, y1).lineTo(x2, y2).done()

export const uppercase: Record<string, Fn> = {
  A: (m) => {
    const apexX = m.center
    const barY = m.capSilverLow // √2 アンカー: クロスバーを低めに
    const t = barY / m.capHeight
    const lx = m.left + (apexX - m.left) * t
    const rx = m.right + (apexX - m.right) * t
    return [
      line(m.left, m.base, apexX, m.capHeight),
      line(m.right, m.base, apexX, m.capHeight),
      line(lx, barY, rx, barY),
    ]
  },

  B: (m) => {
    const waist = lowerSplit(m.capHeight, m.ratio) // 下ボウルを大きく
    const rxU = m.drawnWidth * 0.82
    const rxL = m.drawnWidth * 0.92
    const upper = pen().arc(m.left, (m.capHeight + waist) / 2, rxU, (m.capHeight - waist) / 2, 90, -90).done()
    const lower = pen().arc(m.left, waist / 2, rxL, waist / 2, 90, -90).done()
    return [line(m.left, m.base, m.left, m.capHeight), upper, lower]
  },

  C: (m) =>
    [pen().arc(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2, 60, 300).done()],

  D: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    pen().arc(m.left, m.capMid, m.drawnWidth * 0.96, m.capHeight / 2, 90, -90).done(),
  ],

  E: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.left, m.base, m.right, m.base),
    line(m.left, m.capMid, m.col(0.82), m.capMid),
  ],

  F: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.left, m.capMid, m.col(0.82), m.capMid),
  ],

  G: (m) => [
    pen().arc(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2, 60, 300).done(),
    line(m.center, m.capMid, m.right, m.capMid),
    line(m.right, m.capMid, m.right, m.capSilverLow),
  ],

  H: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.right, m.base, m.right, m.capHeight),
    line(m.left, m.capMid, m.right, m.capMid),
  ],

  I: (m) => [
    line(m.center, m.base, m.center, m.capHeight),
    line(m.col(0.22), m.capHeight, m.col(0.78), m.capHeight),
    line(m.col(0.22), m.base, m.col(0.78), m.base),
  ],

  J: (m) => {
    const hookTop = m.capSilverLow
    return [
      line(m.col(0.72), m.capHeight, m.col(0.72), hookTop),
      pen()
        .arc((m.left + m.col(0.72)) / 2, hookTop, (m.col(0.72) - m.left) / 2, hookTop * 0.85, 0, -180)
        .done(),
      line(m.col(0.4), m.capHeight, m.col(0.92), m.capHeight),
    ]
  },

  K: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.left, m.capMid, m.right, m.capHeight),
    line(m.left, m.capMid, m.right, m.base),
  ],

  L: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.left, m.base, m.right, m.base),
  ],

  M: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.right, m.base, m.right, m.capHeight),
    line(m.left, m.capHeight, m.center, m.row(0.42)),
    line(m.right, m.capHeight, m.center, m.row(0.42)),
  ],

  N: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.right, m.base, m.right, m.capHeight),
    line(m.left, m.capHeight, m.right, m.base),
  ],

  O: (m) => [ellipse(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2)],

  P: (m) => {
    const waist = m.capMid
    return [
      line(m.left, m.base, m.left, m.capHeight),
      pen().arc(m.left, (m.capHeight + waist) / 2, m.drawnWidth * 0.92, (m.capHeight - waist) / 2, 90, -90).done(),
    ]
  },

  Q: (m) => [
    ellipse(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2),
    line(m.col(0.55), m.row(0.35), m.col(0.98), m.row(-0.06)),
  ],

  R: (m) => {
    const waist = m.capMid
    return [
      line(m.left, m.base, m.left, m.capHeight),
      pen().arc(m.left, (m.capHeight + waist) / 2, m.drawnWidth * 0.86, (m.capHeight - waist) / 2, 90, -90).done(),
      line(m.left, waist, m.right, m.base),
    ]
  },

  S: (m) => {
    const ry = m.row(0.22)
    const rx = m.drawnWidth / 2
    return [
      pen().arc(m.center, m.row(0.72), rx, ry, 90, 270).done(),
      pen().arc(m.center, m.row(0.28), rx, ry, -90, 90).done(),
    ]
  },

  T: (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.center, m.base, m.center, m.capHeight),
  ],

  U: (m) => {
    const uY = m.row(0.3)
    return [
      line(m.left, m.capHeight, m.left, uY),
      line(m.right, m.capHeight, m.right, uY),
      pen().arc(m.center, uY, m.drawnWidth / 2, uY, 180, 360).done(),
    ]
  },

  V: (m) => [
    line(m.left, m.capHeight, m.center, m.base),
    line(m.right, m.capHeight, m.center, m.base),
  ],

  W: (m) =>
    [
      pen()
        .moveTo(m.left, m.capHeight)
        .lineTo(m.col(0.27), m.base)
        .lineTo(m.center, m.row(0.62))
        .lineTo(m.col(0.73), m.base)
        .lineTo(m.right, m.capHeight)
        .done(),
    ],

  X: (m) => [line(m.left, m.base, m.right, m.capHeight), line(m.left, m.capHeight, m.right, m.base)],

  Y: (m) => [
    line(m.left, m.capHeight, m.center, m.capMid),
    line(m.right, m.capHeight, m.center, m.capMid),
    line(m.center, m.capMid, m.center, m.base),
  ],

  Z: (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.right, m.capHeight, m.left, m.base),
    line(m.left, m.base, m.right, m.base),
  ],
}
