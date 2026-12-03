TECHNOLOGY HUB - ARCADE EXPANSION V6

ONLINE ARCADEには、TECHNOLOGY HUBで制作したオリジナルゲーム9作品を収録しています。

001 NEON RELIC
002 BLOCK DROP
003 NEON DASH
004 PRECISION ARENA
005 WILD TRACKER
006 BLOCK BREAKER
007 MAZE RUNNER
008 STAR DRIFT
009 JUMP MASTER

追加した4作品はHTML/CSS/JavaScriptの単体ページで、iPadのタッチ操作に対応する設計です。
外部ゲームや外部AIサービスは使用していません。

公開方法：ZIPを展開し、ファイルをGitHubリポジトリ直下へアップロードしてください。
このZIPはGitHubへ自動公開していません。


SECURITY PUZZLE UPDATE V7
clue-02.html: fixed the burst-timer transition; tightened the first tap interval; added a timed tap-rhythm check. This remains a client-side puzzle gate, not real authentication.

SECURITY CHECK UPDATE (2026-12-03)
- clue-01 now asks a short text-riddle answer before opening article-esp32.html.
- clue-02 retains its timed multi-touch sequence before enabling article-3dprint.html.
- These are browser-side puzzle gates for a game-like hidden area, not secure authentication.
- GitHub Pages is static hosting; source code and client-side checks can be inspected or altered.
- No server-side authentication has been added.
