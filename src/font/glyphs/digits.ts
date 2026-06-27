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

  '3': (m) => [
    pen().arc(m.left, m.row(0.75), m.drawnWidth * 0.9, m.row(0.25), 90, -90).done(),
    pen().arc(m.left, m.row(0.25), m.drawnWidth * 0.9, m.row(0.25), 90, -90).done(),
  ],

  '4': (m) => [
    pen().moveTo(m.col(0.72), m.capHeight).lineTo(m.col(0.08), m.row(0.32)).lineTo(m.col(0.96), m.row(0.32)).done(),
    line(m.col(0.72), m.capHeight, m.col(0.72), m.base),
  ],

  '5': (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.left, m.capHeight, m.left, m.row(0.55)),
    pen().arc(m.left, m.row(0.27), m.drawnWidth, m.row(0.27), 90, -90).done(),
  ],

  '6': (m) => [
    ellipse(m.center, m.row(0.27), m.drawnWidth * 0.42, m.row(0.27)),
    pen().arc(m.center, m.capMid, m.drawnWidth / 2, m.capHeight / 2, 90, 180).done(),
  ],

  '7': (m) => [
    line(m.left, m.capHeight, m.right, m.capHeight),
    line(m.right, m.capHeight, m.col(0.38), m.base),
  ],

  '8': (m) => [
    ellipse(m.center, m.row(0.735), m.drawnWidth * 0.38, m.row(0.265)),
    ellipse(m.center, m.row(0.26), m.drawnWidth * 0.42, m.row(0.26)),
  ],

  '9': (m) => [
    ellipse(m.center, m.row(0.73), m.drawnWidth * 0.42, m.row(0.27)),
    line(m.right, m.row(0.73), m.col(0.45), m.base),
  ],
}
