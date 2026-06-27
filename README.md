# hakugin-font

白銀比 (1:√2、大和比) を**字の構成**に使う、プロシージャル等幅フォント。
ブラウザ上で比率を入力するとグリフが即座に再生成される preview web tool 付き。

```bash
ni        # 依存インストール
nr dev    # http://hakugin.localhost:xxxx (portless)
```

## 設計コンセプト

等幅フォントは advance width が固定なので、「白銀比」は次の 2 系統で効かせている。

### 1. 縦メトリクスの分割 (常時)

```
xHeight   = capHeight / √2   ≈ 0.707 · cap   ← √2 由来かつ実用的な x-height に一致
descender = -(cap - xHeight) = -cap(1 - 1/√2)
```

### 2. 字の構成 (グリフ内部)

- ボウルの上下分割 (B など): 下を大きく `下高さ = cap · √2/(1+√2)`
- クロスバー位置 (A など): `capSilverLow = cap - cap/√2 ≈ 0.293·cap`
- ステム太さは weight として独立パラメータ

### 字面ボックス (任意トグル)

`silverBox` を on にすると `cap : 描画幅 = √2 : 1` の縦長ボックスになる。
off (既定) では `描画幅 = cap · widthFactor` でコード用途向けの可読性を優先。

> √2 長方形は半分に折ると同じ比率 (自己相似) を保つ。この性質をグリフ構成原理に使っている。

## 構成

```
src/font/metrics.ts    白銀比 → 全メトリクス派生
src/font/types.ts      パラメータ / パスコマンド型
src/font/pen.ts        サブパスビルダ (楕円弧 → bezier)
src/font/glyphs/       グリフ骨格定義 (uppercase, digits)
src/render/glyphToSvg.ts  骨格 → SVG path d
src/App.tsx            比率コントロール + ライブプレビュー
tools/sheet.ts         校正シート (SVG/PNG) 生成
```

## 状態

- [x] √2 メトリクスシステム + 比率プレビュー web tool
- [x] 英大文字 A–Z / 数字 0–9
- [ ] 英小文字 a–z
- [ ] 記号 (ASCII)
- [ ] OTF/TTF 書き出し (骨格ストローク → アウトライン変換 + opentype.js)
