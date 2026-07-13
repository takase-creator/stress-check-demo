#!/bin/bash
# ── ストレスチェックシステム 起動ボタン（Mac用）──
# このファイルをダブルクリックすると、ブラウザでシステムが開きます。
cd "$(dirname "$0")"
PORT=5188

# すでに同じポートで動いていれば、それを使う
if command -v python3 >/dev/null 2>&1; then
  ( sleep 1.2; open "http://localhost:${PORT}/home.html" ) &
  echo "起動しました。ブラウザが自動で開きます。"
  echo "終了するときは、このウィンドウで Control + C を押してください。"
  python3 -m http.server ${PORT}
else
  # Python が無い場合は、ファイルを直接開く（簡易モード）
  echo "簡易モードで開きます（Pythonが見つかりませんでした）。"
  open "home.html"
fi
