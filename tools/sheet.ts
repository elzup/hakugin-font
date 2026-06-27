// 校正シート生成: 全グリフ + サンプル行を SVG で出力する (ブラウザ無しの目視確認用)。
import { writeFileSync } from 'node:fs'
import { buildMetrics } from '../src/font/metrics'
import { defaultParams } from '../src/font/types'
import { glyphTable, definedChars } from '../src/font/glyphs'
import { toPathD } from '../src/render/glyphToSvg'

const m = buildMetrics(defaultParams)
const viewH = m.ascender - m.descender
const cols = 13
const cellW = m.advance + 40
const cellH = viewH + 40
const rows = Math.ceil(definedChars.length / cols)

const guide = (y: number, color: string) =>
  `<line x1="0" y1="${m.ascender - y}" x2="${m.advance}" y2="${m.ascender - y}" stroke="${color}" stroke-width="2"/>`

const stroke = `fill="none" stroke="#1b2733" stroke-width="${m.weight}" stroke-linecap="round" stroke-linejoin="round"`

const cells = definedChars
  .map((ch, i) => {
    const cx = (i % cols) * cellW + 20
    const cy = Math.floor(i / cols) * cellH + 20
    const d = toPathD(glyphTable[ch](m))
    return `<g transform="translate(${cx} ${cy})">
      <rect x="0" y="0" width="${m.advance}" height="${viewH}" fill="#fff" stroke="#ddd"/>
      ${guide(m.capHeight, '#e7c9c9')}${guide(m.xHeight, '#c9d6e7')}${guide(0, '#cfe7c9')}
      <g transform="matrix(1 0 0 -1 0 ${m.ascender})"><path d="${d}" ${stroke}/></g>
    </g>`
  })
  .join('\n')

// サンプル行
const sample = [...'HAKUGIN 1414 OQRSXZ']
const sy = rows * cellH + 30
const sample0 = sample
  .map((ch, i) => {
    const fn = glyphTable[ch]
    if (!fn) return ''
    return `<g transform="translate(${i * m.advance} 0) matrix(1 0 0 -1 0 ${m.ascender})"><path d="${toPathD(fn(m))}" ${stroke}/></g>`
  })
  .join('')

const W = cols * cellW + 40
const H = sy + viewH + 40
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f6f4ee"/>
  ${cells}
  <g transform="translate(20 ${sy})">${sample0}</g>
</svg>`

writeFileSync(process.argv[2] ?? 'sheet.svg', svg)
console.log('wrote', process.argv[2])
