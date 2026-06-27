import type { Metrics } from '../metrics'
import type { SubPath } from '../types'
import { uppercase } from './uppercase'
import { digits } from './digits'

/** メトリクスを受け取り骨格サブパス群を返す関数。 */
export type GlyphFn = (m: Metrics) => SubPath[]

export const glyphTable: Record<string, GlyphFn> = {
  ' ': () => [],
  ...uppercase,
  ...digits,
}

/** 定義済み文字の一覧 (プレビュー用)。 */
export const definedChars = Object.keys(glyphTable).filter((c) => c !== ' ')
