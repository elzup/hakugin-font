import { useMemo, useState } from 'react'
import { buildMetrics } from './font/metrics'
import { defaultParams, type FontParams } from './font/types'
import { glyphTable, definedChars } from './font/glyphs'
import { toPathD } from './render/glyphToSvg'

const SILVER = Math.SQRT2

export function App() {
  const [params, setParams] = useState<FontParams>(defaultParams)
  const [text, setText] = useState('HAKUGIN 1414')
  const m = useMemo(() => buildMetrics(params), [params])

  const set = <K extends keyof FontParams>(k: K, v: FontParams[K]) =>
    setParams((p) => ({ ...p, [k]: v }))

  const viewH = m.ascender - m.descender
  const stroke = { fill: 'none', stroke: '#1b2733', strokeWidth: m.weight, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  const renderRow = (chars: string[], keyPrefix: string) => (
    <svg
      className="line"
      viewBox={`0 0 ${m.advance * chars.length} ${viewH}`}
      style={{ height: 120, width: m.advance * chars.length * (120 / viewH) }}
    >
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

  return (
    <div className="app">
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

        <label className="text">
          <span>サンプル文字列</span>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
      </section>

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
      </section>

      <section className="preview">
        <h2>グリフ一覧 ({definedChars.length})</h2>
        <div className="grid">
          {definedChars.map((ch) => (
            <div className="cell" key={ch}>
              <svg viewBox={`0 0 ${m.advance} ${viewH}`}>
                <g transform={`matrix(1 0 0 -1 0 ${m.ascender})`}>
                  <path d={toPathD(glyphTable[ch](m))} {...stroke} />
                </g>
              </svg>
              <small>{ch}</small>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>骨格(skeleton)を weight で太らせて描画しています。OTF 書き出し(ストローク→アウトライン変換)は次のステップ。</p>
      </footer>
    </div>
  )
}
