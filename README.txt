TECHNOLOGY HUB — AUTH SEQUENCE v11

今回の変更:
- 1ページ目: 3タッチ → 約3秒待機 → 2タッチ → 第一認証課題
- 2ページ目: 3タッチ → 約3秒待機 → 4タッチ → 約2秒待機 → 2タッチ → 第二認証課題
- 第二認証成功後、すぐにパスワード画面へは進まず、第3・第4研究ノートの隠し文字ボタンを順番に押す
- 第3研究ノート(article-rc.html)の隠し文字ボタン → clue-04.html → 最後の研究ノート(field-notes.html)の隠し文字ボタン → terminal.html
- 8桁パスワード入力後にHideawayへ進む既存仕様は維持

アップロード:
ZIPを展開し、含まれる28ファイルをGitHubリポジトリのルートへすべてアップロードしてください。同名ファイルは置き換えます。GitHub PagesはZIPを自動展開しません。

注意:
GitHub Pagesは静的ホスティングです。JavaScriptとsessionStorageによる仕掛けはソース閲覧やブラウザー操作で回避可能な謎解き演出であり、本物のアクセス制御ではありません。


v11修正:
- 1ページ目のタッチ検出をclickイベントに統一し、iPad/Safariでのpointer/touch二重計測を回避
- 3回目のタッチ後は待機状態に入り、3秒後の2タッチが完了するまでページ遷移しない
- 第一認証課題の正解後だけarticle-esp32.htmlへ移動


AUTH FLOW UPDATE v12: puzzle progression keys are unified under *_v11; index hidden trigger opens clue-01 rather than bypassing to field-notes. This is a browser-side puzzle, not real authentication.


## v17 puzzle update
- FIRST SIGNAL uses the 012 trigger, an elapsed timer, and a 3×3 tile puzzle.
- Solving it enables the home CONTROL ROOM entry.
- CONTROL ROOM final key: HOPE; the transmission opens the lounge.
- Home ♦ opens BACKUP ACCESS with the shared recovery phrase BEYONDLIGHT.
- Lounge access persists in the same browser and has no 10-second auto-lock.
- This is a client-side puzzle experience, not secure authentication.
