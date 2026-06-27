// 校正シート生成: 全グリフ + √2 ガイド + 比率適用箇所を SVG/PNG で出力 (目視確認用)。
import { writeFileSync } from 'node:fs'
import { buildMetrics } from '../src/font/metrics'
import { defaultParams } from '../src/font/types'
import { glyphTable, definedChars } from '../src/font/glyphs'
import { toPathD } from '../src/render/glyphToSvg'
import { ratioPoints, usesSilver } from '../src/font/ratioNotes'

const m = buildMetrics(defaultParams)
const pad = m.weight
const viewH = m.ascender - m.descender
const cols = 13
const cellW = m.advance + 56
const cellH = viewH + 90
const rows = Math.ceil(definedChars.length / cols)

const stroke = `fill="none" stroke="#1b2733" stroke-width="${m.weight}" stroke-linecap="round" stroke-linejoin="round"`

// √2 ガイド (実線=√2, 破線=参照)
const guides = [
  { y: m.capHeight, color: '#d24b4b', dash: '10 8' },
  { y: m.capWaist, color: '#8b5cf6', dash: '' },
  { y: m.xHeight, color: '#2b6fe0', dash: '' },
  { y: m.capSilverLow, color: '#e08a2b', dash: '' },
  { y: m.base, color: '#3a9d4e', dash: '10 8' },
]
const guideLines = (w: number) =>
  guides
    .map((g) => `<line x1="0" y1="${m.ascender - g.y}" x2="${w}" y2="${m.ascender - g.y}" stroke="${g.color}" stroke-width="3" opacity="0.45" ${g.dash ? `stroke-dasharray="${g.dash}"` : ''}/>`)
    .join('')

const cells = definedChars
  .map((ch, i) => {
    const cx = (i % cols) * cellW + 24
    const cy = Math.floor(i / cols) * cellH + 60
    const d = toPathD(glyphTable[ch](m))
    const silver = usesSilver(ch)
    const note = (ratioPoints[ch] ?? [])[0]?.part ?? ''
    const border = silver ? '#2b6fe0' : '#ddd'
    return `<g transform="translate(${cx} ${cy})">
      <rect x="${-pad}" y="${-pad}" width="${m.advance + pad * 2}" height="${viewH + pad * 2}" fill="#fff" stroke="${border}" stroke-width="${silver ? 3 : 1}"/>
      ${guideLines(m.advance)}
      <g transform="matrix(1 0 0 -1 0 ${m.ascender})"><path d="${d}" ${stroke}/></g>
      <text x="${m.advance / 2}" y="${viewH + 24}" text-anchor="middle" font-family="monospace" font-size="22" fill="#1b2733">${ch}${silver ? ' ●' : ''}</text>
      <text x="${m.advance / 2}" y="${viewH + 46}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#7a8a99">${note}</text>
    </g>`
  })
  .join('\n')

const legend = `<g transform="translate(24 24)" font-family="sans-serif" font-size="20">
  <text x="0" y="0" fill="#1b2733">白銀比ガイド:</text>
  <line x1="150" y1="-6" x2="200" y2="-6" stroke="#2b6fe0" stroke-width="3"/><text x="208" y="0" fill="#2b6fe0">x-height = cap/√2 (√2)</text>
  <line x1="470" y1="-6" x2="520" y2="-6" stroke="#e08a2b" stroke-width="3"/><text x="528" y="0" fill="#e08a2b">capSilverLow (√2)</text>
  <line x1="760" y1="-6" x2="810" y2="-6" stroke="#d24b4b" stroke-width="3" stroke-dasharray="8 6"/><text x="818" y="0" fill="#d24b4b">cap</text>
  <line x1="900" y1="-6" x2="950" y2="-6" stroke="#3a9d4e" stroke-width="3" stroke-dasharray="8 6"/><text x="958" y="0" fill="#3a9d4e">baseline</text>
  <text x="1180" y="0" fill="#2b6fe0">青枠+● = 字形内部に√2使用</text>
</g>`

const W = cols * cellW + 48
const H = rows * cellH + 90
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f6f4ee"/>
  ${legend}
  ${cells}
</svg>`

writeFileSync(process.argv[2] ?? 'sheet.svg', svg)
console.log('wrote', process.argv[2])
