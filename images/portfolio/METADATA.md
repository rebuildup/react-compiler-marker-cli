# Portfolio assets — react-compiler-marker-cli

メディア規約に従い `images/` 配下に格納（既存 `images/logo.jpeg`, `images/showcase.png` と同じ場所）。

## main.png（主画像）

- 種別: main（主画像）
- パス: `images/portfolio/main.png`
- 寸法: 3200×1800 px（16:9、@2x レンダリング）
- alt: `react-compiler-marker-cli のポートフォリオ主画像。React Compiler に最適化可能な ScoreBadge と props を変更してコンパイル不可となる DraftEditor を含むデモ TSX に対し、rcm check --all が ✓ / ✗ と理由を表示し、--fail で exit code 1 になることを示す。`
- caption: `rcm check でコンポーネントごとの React Compiler 最適化判定（✓/✗ + 理由）を一覧表示。--fail で CI 利用も可能。`
- 撮影対象版/SHA: rebuildup/react-compiler-marker-cli `main` @ `b7f414265308f2d947d0103964c13f5e57cc784a`（v1.0.0、`npm install && npm run build` 後の `out/cli.js`）
- 内容の真正性: 画像内の判定結果は実実行出力。
  - 判定対象 `images/portfolio/Demo.tsx` は本納品用に作成した公開デモ fixture（実プロジェクトのコードではない）。
  - 実行コマンド: `node out/cli.js check src/Demo.tsx --all` / `--fail`（cargo-compete ではなく同等の実行環境）。
  - 既知の問題: `bin/cli.js`（npm の `rcm` エントリ）が ESM 下で `require is not defined` によりクラッシュするため、画像ではビルド済み `out/cli.js` を直接実行した。これは実動作する同一 CLI コードであり、bin の不具合は Issue #41 として報告済み。
- 再現手順:
  1. `npm install && npm run build`
  2. `images/portfolio/Demo.tsx` を `src/Demo.tsx` として配置
  3. `node out/cli.js check src/Demo.tsx --all` → `✓ ScoreBadge:3` / `✗ anonymous:17 - This value cannot be modified` / `1 passed, 1 failed`
  4. `node out/cli.js check src/Demo.tsx --fail` → exit code 1
  5. 実出力を HTML に転記し headless Chrome `--force-device-scale-factor=2 --window-size=1600,900` で PNG 化。コードパネルは実ファイルを手動シンタックスハイライトで再現（行17をハイライト）。
- 権利・公開境界: 自作デモコードと公開版 CLI の実行結果のみ。第三者素材・秘密情報なし。repo は public（fork 元 blazejkustra/react-compiler-marker-cli、MIT）。

## compact.png（補足）

- 種別: supplement（補足）
- パス: `images/portfolio/compact.png`
- 寸法: 3200×840 px（@2x）
- alt: `react-compiler-marker-cli の --compact 出力サンプル。1行1関数のトークン効率フォーマットで AI エージェント向け。`
- caption: `--compact は LLM/エージェント消費向けの1行サマリ形式。`
- 出典: 同一バージョンで `node out/cli.js check src/Demo.tsx --compact` を実実行した出力を転記。
- 権利・公開境界: 同上。

## 再利用候補（未採用）

- `images/showcase.png`（1622×866）: 既存の IDE inlay hint ショーケース。CLI 判定結果ではないため主画像には不採用。LSP/拡張機能面の補足としては別途検討可。
