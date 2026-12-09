# technology-hub
Technology and Creative Laboratory


## v20 BACKUP ACCESS
- ホーム画面フッターの ♦ から `backup-access.html` を開きます。
- バックアップコード `BEYONDLIGHT` でラウンジへ進みます。
- 成功後は localStorage に保存され、次回以降もラウンジへ入れます。
- GitHub Pages上のクライアント側演出であり、本物のセキュリティ認証ではありません。


## v21 完成フロー
- ブログ一覧と3記事に、hunt.jsによる小さな数字を2つずつ表示（計8桁）。表示位置・数字の見た目は従来方式。
- ESP32記事から clue-01.html（FIRST SIGNAL）へ進みます。
- FIRST SIGNALは 2 を3回 → 約3秒待機 → 2回。成功後に3×3タイルを表示し、正解でCLEARとUNLOCKを表示。
- UNLOCK後はホームへ戻り、⌘が有効になります。
- ⌘から8桁キー入力（terminal.html）へ進み、正解するとCONTROL ROOMへ。
- CONTROL ROOMにはCLASSIFIED ARCHIVE、SIGNAL MONITOR、FINAL PUZZLE、FINAL TRANSMISSIONを実装。最終回答はHOPE。
- 最終メッセージ確認後、ラウンジへ進みます。
- ホームの♦からBACKUP ACCESSへ進み、BEYONDLIGHTでラウンジを解除できます。ラウンジ内にもコードを表示。
- ブラウザー内のlocalStorage/sessionStorageを使った謎解き演出であり、本物の認証ではありません。


## v28 修正
- 通常ルートのラウンジ解放は sessionStorage に統一し、タブ内でのページ移動を許可。
- ラウンジ内ページのアクセス判定は通常セッションまたはバックアップコードの解放状態を許可。
- 通常ルートでは10秒ロックを維持し、バックアップコード経由のみ継続利用可能。


## v30 lounge session guard
- Shared 10-second away-tab timeout now runs on all lounge pages.
- Internal movement between lounge pages keeps access.
- Backup-code access remains persistent and bypasses the normal timeout.


## v32 lounge lock
The shared lounge guard now checks hidden-tab elapsed time on visibility, pagehide/pageshow, and focus events. It applies the same 10-second away limit to normal and backup access. Script URL is cache-busted with v=32.


## HIDEAWAY CASINO prototype
- `hideaway.html` から `hideaway-casino.html` へ移動できます。
- HIDEAWAY COIN (HC) はゲーム内のスキルチャレンジ成績で獲得します。
- REFLEX CHALLENGEは20秒間のタップ数に応じて、2ポイントにつき1 HC（最大20 HC）を付与します。
- 交換ショップはプロフィール用バッジ・称号・コレクションマークの3種類です。
- 現金・課金・換金・賭けはありません。
- 残高と購入済みアイテムはlocalStorageに保存する試作です。クライアント側保存のため不正防止や端末間同期はありません。


## v40 修正
- LUCKY DRAWのクリック処理を独立して堅牢化。抽選結果・HC報酬・プレイ回数を表示し、保存処理も実行。
- ホームの⌘リンクはFIRST SIGNALクリア後のみ一時表示し、20秒後またはクリック後に自動で非表示。
