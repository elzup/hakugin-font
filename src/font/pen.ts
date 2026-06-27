import type { Cmd, SubPath } from './types'

const KAPPA = 0.5522847498307936

/** 1 本のサブパス(骨格線)を組み立てるビルダ。 */
export class Pen {
  cmds: Cmd[] = []

  moveTo(x: number, y: number): this {
    this.cmds.push({ t: 'M', x, y })
    return this
  }

  lineTo(x: number, y: number): this {
    this.cmds.push({ t: 'L', x, y })
    return this
  }

  curveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): this {
    this.cmds.push({ t: 'C', x1, y1, x2, y2, x, y })
    return this
  }

  /**
   * 楕円弧を ≤90° の cubic bezier に分割して追加する。
   * 角度は度数。0°=右(+x), 90°=上(+y)。現在点が無ければ moveTo する。
   */
  arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): this {
    const start = (a0 * Math.PI) / 180
    const end = (a1 * Math.PI) / 180
    const dir = end >= start ? 1 : -1
    const total = Math.abs(end - start)
    const steps = Math.max(1, Math.ceil(total / (Math.PI / 2)))
    const seg = (end - start) / steps

    const px = cx + rx * Math.cos(start)
    const py = cy + ry * Math.sin(start)
    if (this.cmds.length === 0) this.moveTo(px, py)
    else this.lineTo(px, py)

    let theta = start
    for (let i = 0; i < steps; i++) {
      const next = theta + seg
      const k = (KAPPA * Math.abs(seg)) / (Math.PI / 2) * dir
      const c1x = cx + rx * (Math.cos(theta) - k * Math.sin(theta))
      const c1y = cy + ry * (Math.sin(theta) + k * Math.cos(theta))
      const c2x = cx + rx * (Math.cos(next) + k * Math.sin(next))
      const c2y = cy + ry * (Math.sin(next) - k * Math.cos(next))
      const ex = cx + rx * Math.cos(next)
      const ey = cy + ry * Math.sin(next)
      this.curveTo(c1x, c1y, c2x, c2y, ex, ey)
      theta = next
    }
    return this
  }

  done(): SubPath {
    return this.cmds
  }
}

export const pen = () => new Pen()

/** 完全な楕円(時計回りでない)を 1 サブパスで返す。 */
export function ellipse(cx: number, cy: number, rx: number, ry: number): SubPath {
  return pen().arc(cx, cy, rx, ry, 0, 360).done()
}
