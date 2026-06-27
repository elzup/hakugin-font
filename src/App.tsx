import { useMemo, useState } from 'react'
import { buildMetrics } from './font/metrics'
import { defaultParams, type FontParams } from './font/types'
import { glyphTable, definedChars } from './font/glyphs'
import { toPathD } from './render/glyphToSvg'
import { commonPoints, ratioPoints, usesSilver } from './font/ratioNotes'

const SILVER = Math.SQRT2

export function App() {
  const [params, setParams] = useState<FontParams>(defaultParams)
  const [text, setText] = useState('HAKUGIN 1414')
  const [showGuides, setShowGuides] = useState(true)
  const m = useMemo(() => buildMetrics(params), [params])

  const set = <K extends keyof FontParams>(k: K, v: FontParams[K]) =>
    setParams((p) => ({ ...p, [k]: v }))

  const pad = m.weight
  const viewH = m.ascender - m.descender
  const stroke = { fill: 'none', stroke: '#1b2733', strokeWidth: m.weight, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  // 白銀比ガイド (フォント座標の y 値)。silver=true は √2 由来。
  const guides = [
    { y: m.capHeight, color: '#d24b4b', label: 'cap height', silver: false },
    { y: m.capWaist, color: '#8b5cf6', label: 'capWaist = cap·√2/(1+√2)', silver: true },
    { y: m.xHeight, color: '#2b6fe0', label: 'x-height = cap/√2', silver: true },
    { y: m.capSilverLow, color: '#e08a2b', label: 'capSilverLow = cap·(1−1/√2)', silver: true },
    { y: m.base, color: '#3a9d4e', label: 'baseline', silver: false },
  ]

  const Guides = ({ width }: { width: number }) =>
    showGuides ? (
      <g transform={`matrix(1 0 0 -1 0 ${m.ascender})`}>
        {guides.map((g) => (
          <line key={g.label} x1={-pad} x2={width + pad} y1={g.y} y2={g.y}
            stroke={g.color} strokeWidth={3} opacity={0.45}
            strokeDasharray={g.silver ? undefined : '10 8'} />
        ))}
      </g>
    ) : null

  const renderRow = (chars: string[], keyPrefix: string) => {
    const W = m.advance * chars.length
    return (
      <svg viewBox={`${-pad} ${-pad} ${W + pad * 2} ${viewH + pad * 2}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}>
        <Guides width={W} />
        {chars.map((ch, i) => {
          const fn = glyphTable[ch] ?? glyphTable[ch.toUpperCase()]
          if (!fn) return null
          return (
            <g key={`${keyPrefix}-${i}`} transform={`translate(${i * m.advance} 0) matrix(1 0 0 -1 0 ${m.ascender})`}>
              <path d={toPathD(fn(m))} {...stroke} />
            </g>
          )
        })}
      </svg>
    )
  }

  return (
    <div className="layout">
      <aside className="sidebar">
      <header>
        <h1>hakugin-font</h1>
        <p className="sub">白銀比 (1:√2) を字の構成に使うプロシージャル等幅フォント</p>
      </header>

      <section className="controls">
        <label>
          <span>白銀比 ratio <b>{params.ratio.toFixed(4)}</b></span>
          <input type="range" min={1} max={2.6} step={0.0005} value={params.ratio}
            onChange={(e) => set('ratio', +e.target.value)} />
          <div className="presets">
            <button onClick={() => set('ratio', SILVER)}>白銀 √2</button>
            <button onClick={() => set('ratio', 1.618)}>黄金 φ</button>
            <button onClick={() => set('ratio', 1 + SILVER)}>第二白銀 1+√2</button>
          </div>
        </label>

        <label>
          <span>ステム太さ weight <b>{params.weight}</b></span>
          <input type="range" min={20} max={180} step={1} value={params.weight}
            onChange={(e) => set('weight', +e.target.value)} />
        </label>

        <label className="check">
          <input type="checkbox" checked={params.silverBox}
            onChange={(e) => set('silverBox', e.target.checked)} />
          <span>字面ボックスを白銀比 (cap : 幅 = ratio : 1) にする</span>
        </label>

        <label className={params.silverBox ? 'disabled' : ''}>
          <span>描画幅 widthFactor <b>{params.widthFactor.toFixed(2)}</b></span>
          <input type="range" min={0.4} max={1.0} step={0.01} value={params.widthFactor}
            disabled={params.silverBox}
            onChange={(e) => set('widthFactor', +e.target.value)} />
        </label>

        <label className="check">
          <input type="checkbox" checked={showGuides}
            onChange={(e) => setShowGuides(e.target.checked)} />
          <span>白銀比ガイドを表示 (実線=√2 由来, 破線=参照線)</span>
        </label>

        <label className="text">
          <span>サンプル文字列</span>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
      </section>
      </aside>

      <main className="content">
      <section className="metrics">
        {([
          ['cap height', m.capHeight],
          ['x-height', m.xHeight],
          ['x / cap', m.xHeight / m.capHeight],
          ['ascender', m.ascender],
          ['descender', m.descender],
          ['描画幅', m.drawnWidth],
          ['advance', m.advance],
        ] as const).map(([k, v]) => (
          <div key={k} className="metric"><span>{k}</span><b>{Math.round(v * 1000) / 1000}</b></div>
        ))}
      </section>

      <section className="preview">
        <h2>サンプル</h2>
        <div className="canvas">{renderRow([...text], 'sample')}</div>
        {showGuides && (
          <div className="legend">
            {guides.map((g) => (
              <span key={g.label} className="leg">
                <i style={{ background: g.color, borderStyle: g.silver ? 'solid' : 'dashed' }} />
                {g.label}{g.silver ? ' ✓√2' : ''}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="preview">
        <h2>白銀比の効かせ方 (共通・縦メトリクス)</h2>
        <div className="common">
          {commonPoints.map((p) => (
            <div key={p.part} className="cpoint">
              <b>{p.part}</b>
              <code>{p.anchor}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="preview">
        <h2>グリフ一覧 ({definedChars.length}) — ●=字形内部に√2を使用</h2>
        <div className="grid">
          {definedChars.map((ch) => {
            const pts = ratioPoints[ch] ?? []
            const silver = usesSilver(ch)
            return (
              <div className={`cell ${silver ? 'silver' : ''}`} key={ch}
                title={pts.map((p) => `${p.part}: ${p.anchor}`).join('\n')}>
                <svg viewBox={`${-pad} ${-pad} ${m.advance + pad * 2} ${viewH + pad * 2}`}>
                  <Guides width={m.advance} />
                  <g transform={`matrix(1 0 0 -1 0 ${m.ascender})`}>
                    <path d={toPathD(glyphTable[ch](m))} {...stroke} />
                  </g>
                </svg>
                <div className="cap">
                  <small className="ch">{ch}</small>
                  {silver && <span className="dot">●</span>}
                </div>
                {pts[0] && <small className="note">{pts[0].part}</small>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="preview">
        <details>
          <summary>全文字の比率適用ロジック表</summary>
          <table className="logic">
            <thead><tr><th>字</th><th>部位</th><th>アンカー</th><th>√2</th></tr></thead>
            <tbody>
              {definedChars.flatMap((ch) =>
                (ratioPoints[ch] ?? []).map((p, i) => (
                  <tr key={`${ch}-${i}`} className={p.silver ? 'is-silver' : ''}>
                    <td className="mono">{i === 0 ? ch : ''}</td>
                    <td>{p.part}</td>
                    <td className="mono">{p.anchor}</td>
                    <td>{p.silver ? '✓' : '–'}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </details>
      </section>

      <footer>
        <p>骨格(skeleton)を weight で太らせて描画。クロスバー・接合・ボウル分割を capWaist(≈0.586) にスナップし、字形内部にも √2 を適用済み。OTF 書き出しは次のステップ。</p>
      </footer>
      </main>
    </div>
  )
}
