# 2026年12月21日の週次確認

12月14日08:43から21日08:42までの収集分と保留分から、フィード8項目、国内受付1項目、公開保留1項目を調べました（日本時間）。ジョーシスとコロプラは同じ候補から、各社の被害を分けて記録しました。

## 追加した5事例

- [はてな](https://hatena-announce.hatenastaff.com/entry/2026/12/11/163000)は、通信情報を読み取られたおそれのある利用者を最大18,835人としています。このうち、なりすましを確認したのは128人です。予防的なログアウトの対象は79,574人です。各区分には重複があるため、人数は合算していません。
- NTT西日本は[12月11日の初報](https://www.ntt-west.co.jp/newscms/news/15628/1.20261211.pdf)で証明書の漏えいの可能性を公表し、[17日の第二報](https://www.ntt-west.co.jp/newscms/news/15635/2_20261217.pdf)で漏えいを確認したと発表しました。9大学の約12万人が対象で、漏えいしたPDFの総数は不明です。
- [ジョーシス](https://www.josys.com/jp/news/notice-unauthorized-access-20261204)は、顧客が外部アプリとの連携に使うアクセスキーが盗まれた可能性を公表しました。12月4日時点で、OAuth方式やカスタムスクリプトによる連携には影響がないとしています。
- [コロプラ](https://colopl.co.jp/news/other/2026121502.php)は、ジョーシスから盗まれた認証情報が業務用端末への不正アクセスに使われたと説明しました。流出したファイル名には従業員の氏名など146件が含まれます。同社によると、ファイルの内容やゲーム利用者の情報は流出していません。
- お名前.com レンタルサーバーの[12月14日のお知らせ](https://www.onamae.com/news/article/11706/)によると、12日に不正アクセスの可能性を検知しました。[20日の更新](https://www.onamae.com/news/article/11718/)では全サーバーが再開しましたが、一部のサイトで表示や動作の不具合が残りました。10月のデスクトップクラウドとは別の事例です。

## 国内受付の再確認

セイコーマートの[9月29日の初報](https://online.seicomart.co.jp/delivery/cms/preview.php?pre_no=119)を確認し、既存事例と受付U2026-029の公表日を補いました。[第三報](https://www.secoma.co.jp/info/pdf/202609301908.pdf)の572,022人から[第四報](https://www.seicomart.co.jp/images/top/pdf/202610051430.pdf)の574,647人に対象が増えています。受付時の申告値はそのまま残しています。

## 新たな事故として数えなかった5項目

- [Europolの発表](https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation)はAkiraに対する国際共同摘発の報告です。
- [.NET Frameworkに関するJPCERT/CCの追記](https://www.jpcert.or.jp/at/2026/at260039.html)によると、AIエージェントを使った攻撃が確認されています。国内の組織からも被害の報告がありますが、被害組織ごとの事案を識別できる情報が足りないため、個別の事故には加えていません。
- [Samba](https://www.samba.org/samba/latest_news.html#4.25.3)と[MongoDB](https://www.mongodb.com/docs/manual/release-notes/9.0/#909---dec-8-2026)は修正の公表です。両資料から個別の被害を確認できません。
- [米空軍のCloud Oneに関する候補](https://piyolog.hatenadiary.jp/entry/2026/12/01/110744)は当事者による公表資料を確認できず、再確認の対象に残しました。

v0.16.0は174事例・16ルールです。2025年12月21日から2026年12月21日までの公表は150件、期間外は20件、公表日不明は4件です。期間内のAI関与は確認4件、推定2件、不明144件です。

[回帰テスト](../scripts/maintenance-20261221.test.mjs)では日付、対象の単位、漏えいの確度、受付の申告値を調べます。例えば、証明書の対象人数をファイル件数に置き換えると検査が失敗します。公表されていない被害範囲や原因は検証できません。
