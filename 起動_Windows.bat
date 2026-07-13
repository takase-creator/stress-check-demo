@echo off
REM ── ストレスチェックシステム 起動ボタン（Windows用）──
REM このファイルをダブルクリックすると、ブラウザでシステムが開きます。
cd /d "%~dp0"
set PORT=5188

where python >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:%PORT%/home.html"
  echo 起動しました。ブラウザが自動で開きます。
  echo 終了するときは、このウィンドウを閉じてください。
  python -m http.server %PORT%
) else (
  echo 簡易モードで開きます（Pythonが見つかりませんでした）。
  start "" "home.html"
)
