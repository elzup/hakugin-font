import type { SubPath } from '../font/types'

/** 骨格サブパス群を SVG path の d 文字列に変換 (フォント座標のまま, y は上向き)。 */
export function toPathD(paths: SubPath[]): string {
  const parts: string[] = []
  for (const sp of paths) {
    for (const c of sp) {
      if (c.t === 'M') parts.push(`M${r(c.x)} ${r(c.y)}`)
      else if (c.t === 'L') parts.push(`L${r(c.x)} ${r(c.y)}`)
      else parts.push(`C${r(c.x1)} ${r(c.y1)} ${r(c.x2)} ${r(c.y2)} ${r(c.x)} ${r(c.y)}`)
    }
  }
  return parts.join(' ')
}

const r = (n: number) => Math.round(n * 100) / 100
