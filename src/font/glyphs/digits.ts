import type { Metrics } from '../metrics'
import type { SubPath } from '../types'
import { pen, ellipse } from '../pen'

type Fn = (m: Metrics) => SubPath[]

const line = (x1: number, y1: number, x2: number, y2: number): SubPath =>
  pen().moveTo(x1, y1).lineTo(x2, y2).done()

export const digits: Record<string, Fn> = {
  '0': (m) => [ellipse(m.center, m.capMid, m.drawnWidth * 0.42, m.capHeight / 2)],

  '1': (m) => [
    line(m.center, m.base, m.center, m.capHeight),
    line(m.col(0.28), m.row(0.82), m.center, m.capHeight),
    line(m.col(0.25), m.base, m.col(0.75), m.base),
  ],

  '2': (m) => [
    pen().arc(m.center, m.row(0.72), m.drawnWidth / 2, m.row(0.24), 180, 0).done(),
    line(m.right, m.row(0.72), m.left, m.base),
    line(m.left, m.base, m.right, m.base),
  ],

  // 上下2ローブが中央(center,0.5cap)で接合、端点は左上/左下に巻き込む
  '3': (m) => [
    pen().arc(m.center, m.row(0.73), m.drawnWidth * 0.42, m.row(0.23), 130, -90).done(),
    pen().arc(m.center, m.row(0.27), m.drawnWidth * 0.42, m.row(0.23), 90, -130).done(),
  ],

  '4': (m) => [
    pen().moveTo(m.col(0.72), m.capHeight).lineTo(m.col(0.08), m.row(0.32)).lineTo(m.col(0.96), m.row(0.32)).done(),
    line(m.col(0.72), m.capHeight, m.col(0.72), m.base),
  ],

  // 肩(capWaist=√2)で折れ、下半分は左ステムに付くD型ボウル
  '5': (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.left, m.capHeight, m.left, m.capWaist),
    pen().arc(m.left, m.capWaist / 2, m.drawnWidth * 0.5, m.capWaist / 2, 90, -90).done(),
  ],

  // ボウル + 尻尾(同 rx の大楕円弧で左端を共有 → 滑らかに接合)
  '6': (m) => [
    ellipse(m.center, m.row(0.27), m.drawnWidth * 0.42, m.row(0.27)),
    pen().arc(m.center, m.row(0.27), m.drawnWidth * 0.42, m.row(0.73), 90, 180).done(),
  ],

  '7': (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.right, m.capHeight, m.col(0.38), m.base),
  ],

  // 上下リングが (center,0.5cap) で接する (重ならない)
  '8': (m) => [
    ellipse(m.center, m.row(0.735), m.drawnWidth * 0.36, m.row(0.235)),
    ellipse(m.center, m.row(0.25), m.drawnWidth * 0.42, m.row(0.25)),
  ],

  '9': (m) => [
    ellipse(m.center, m.row(0.73), m.drawnWidth * 0.42, m.row(0.27)),
    line(m.right, m.row(0.73), m.col(0.45), m.base),
  ],
}
