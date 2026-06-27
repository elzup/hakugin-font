// 診断用: 指定文字を大きく + √2 ガイド付きで描画する。
import { writeFileSync } from 'node:fs'
import { buildMetrics } from '../src/font/metrics'
import { defaultParams } from '../src/font/types'
import { glyphTable } from '../src/font/glyphs'
import { toPathD } from '../src/render/glyphToSvg'

const chars = (process.argv[3] ?? '3568GPQRS').split('')
const m = buildMetrics(defaultParams)
const pad = m.weight
const viewH = m.ascender - m.descender
const cellW = m.advance + pad * 2 + 30
const cellH = viewH + pad * 2 + 30

const stroke = `fill="none" stroke="#1b2733" stroke-width="${m.weight}" stroke-linecap="round" stroke-linejoin="round"`
const guides = [
  { y: m.capHeight, c: '#d24b4b', d: '10 8' },
  { y: m.capWaist, c: '#8b5cf6', d: '' },
  { y: m.xHeight, c: '#2b6fe0', d: '' },
  { y: m.capSilverLow, c: '#e08a2b', d: '' },
  { y: m.base, c: '#3a9d4e', d: '10 8' },
]
const gl = guides
  .map((g) => `<line x1="0" y1="${m.ascender - g.y}" x2="${m.advance}" y2="${m.ascender - g.y}" stroke="${g.c}" stroke-width="3" opacity="0.5" ${g.d ? `stroke-dasharray="${g.d}"` : ''}/>`)
  .join('')

const cells = chars
  .map((ch, i) => {
    const fn = glyphTable[ch]
    if (!fn) return ''
    const x = i * cellW + 15
    return `<g transform="translate(${x} 15)">
      <rect x="${-pad}" y="${-pad}" width="${m.advance + pad * 2}" height="${viewH + pad * 2}" fill="#fff" stroke="#ccc"/>
      ${gl}
      <g transform="matrix(1 0 0 -1 0 ${m.ascender})"><path d="${toPathD(fn(m))}" ${stroke}/></g>
      <text x="${m.advance / 2}" y="${viewH + pad + 20}" text-anchor="middle" font-family="monospace" font-size="40">${ch}</text>
    </g>`
  })
  .join('\n')

const W = chars.length * cellW + 30
const H = cellH + 30
writeFileSync(
  process.argv[2] ?? 'diag.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#f6f4ee"/>${cells}</svg>`,
)
console.log('wrote', process.argv[2])
