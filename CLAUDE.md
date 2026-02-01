# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

シンプルなTODOアプリケーション。バニラJavaScriptで構築され、LocalStorageを使用してデータを永続化します。

## Tech Stack

- HTML5
- CSS3 (Flexbox, CSS Grid, アニメーション)
- Vanilla JavaScript (ES6+ クラス構文)
- LocalStorage (データ永続化)

## File Structure

```
todo/
├── index.html  - メインHTML、アプリケーションの構造
├── style.css   - スタイルシート、レスポンシブデザイン
├── app.js      - TodoAppクラス、すべてのロジック
└── CLAUDE.md   - プロジェクトガイド
```

## Architecture

`app.js` は単一の `TodoApp` クラスで構成されています：

- **状態管理**: `this.todos` 配列でタスクを管理
- **レンダリング**: `render()` メソッドでDOM更新
- **永続化**: `saveToStorage()` / `loadFromStorage()` でLocalStorage操作
- **セキュリティ**: `escapeHtml()` でXSS対策

## Development

ローカルサーバー不要。`index.html` をブラウザで直接開いて動作確認可能。

```bash
# ライブサーバーを使う場合
npx serve .
```

## Coding Conventions

- 日本語UIテキスト
- クラスベースのJavaScript
- BEM風のCSS命名（簡略化）
