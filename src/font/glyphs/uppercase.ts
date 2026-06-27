import type { Metrics } from '../metrics'
import type { SubPath } from '../types'
import { pen, ellipse } from '../pen'

type Fn = (m: Metrics) => SubPath[]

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
    const waist = m.capWaist // √2 でボウル上下を分割 (下を大きく)
    const upper = pen().arc(m.left, (m.capHeight + waist) / 2, m.drawnWidth * 0.44, (m.capHeight - waist) / 2, 90, -90).done()
    const lower = pen().arc(m.left, waist / 2, m.drawnWidth * 0.56, waist / 2, 90, -90).done()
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
    line(m.left, m.capWaist, m.col(0.82), m.capWaist),
  ],

  F: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.left, m.capWaist, m.col(0.82), m.capWaist),
  ],

  // ほぼ閉じたリング(上右に小さな開口) + 右端→中央のジョーを連結
  G: (m) =>
    [
      pen()
        .arc(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2, 50, 360)
        .lineTo(m.center, m.capMid)
        .done(),
    ],

  H: (m) => [
    line(m.left, m.base, m.left, m.capHeight),
    line(m.right, m.base, m.right, m.capHeight),
    line(m.left, m.capWaist, m.right, m.capWaist),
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
    line(m.left, m.capWaist, m.right, m.capHeight),
    line(m.left, m.capWaist, m.right, m.base),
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
    const waist = m.capWaist
    return [
      line(m.left, m.base, m.left, m.capHeight),
      pen().arc(m.left, (m.capHeight + waist) / 2, m.drawnWidth * 0.5, (m.capHeight - waist) / 2, 90, -90).done(),
    ]
  },

  Q: (m) => [
    ellipse(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2),
    line(m.col(0.5), m.row(0.32), m.col(1.02), m.row(-0.08)),
  ],

  R: (m) => {
    const waist = m.capWaist
    return [
      line(m.left, m.base, m.left, m.capHeight),
      pen().arc(m.left, (m.capHeight + waist) / 2, m.drawnWidth * 0.5, (m.capHeight - waist) / 2, 90, -90).done(),
      line(m.left, waist, m.right, m.base),
    ]
  },

  // 上下の弧が (center,0.5cap) で接合。端点を 60°/−120° まで延ばし上右・下左へフレア
  S: (m) => {
    const ry = m.row(0.22)
    const rx = m.drawnWidth / 2
    return [
      pen().arc(m.center, m.row(0.72), rx, ry, 60, 270).done(),
      pen().arc(m.center, m.row(0.28), rx, ry, -120, 90).done(),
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
    line(m.left, m.capHeight, m.center, m.capWaist),
    line(m.right, m.capHeight, m.center, m.capWaist),
    line(m.center, m.capWaist, m.center, m.base),
  ],

  Z: (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.right, m.capHeight, m.left, m.base),
    line(m.left, m.base, m.right, m.base),
  ],
}
