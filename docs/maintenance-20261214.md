# 2026年12月14日の週次確認

前回の収集は12月7日08:42、今回は12月14日08:43です（日本時間）。フィードの8項目と、国内受付と公開保留の各1項目を確認しました。同じ脆弱性を扱う3項目と同じ申告を扱う2項目は、それぞれまとめて照合しました。

## 追加した3事例

- [NHN テコラスの第1〜3報](https://nhn-techorus.com/support/detail/QsLiJWT9)によると、12月6日に管理サーバーへの不正アクセスがあり、同社は7日に公表しました。11日の第3報では、一部の顧客の認証情報が漏えいしたと説明しました。メール配信サービスでの個人情報の漏えいは可能性が高いとの判断です。
- [HashiCorpの公表と11日までの追記](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844)では、12月5日はCIで不審な活動を検知した日です。7日の初報に続き、9日にHCP Terraformへの不正アクセスを公表しました。公開済み製品が改ざんされた証拠は確認していません。CIからの侵入経路は不明です。
- LG Energy Solutionは12月6日にサイバー攻撃を確認し、被害拡大を防ぐためネットワークを遮断しました。[7日の開示](https://kind.krx.co.kr/external/2026/12/07/000244/20261207000421/61241.htm)によると全拠点で生産が止まり、[8日の訂正開示](https://kind.krx.co.kr/external/2026/12/08/000200/20261208000347/61241.htm)では大半の拠点が再開しました。訂正開示の第10項によると、生産停止分野の売上高は韓国法人の数値で、直近の売上高は連結ベースです。いずれも2025年の実績で、今回の被害額は分かりません。

## 事故件数に加えなかった7項目

- [Amadeus](https://amadeus.com/en/industry-messaging/amadeus-statement-dec)は12月9日に検知した障害をインフラ設定の変更に伴うものと説明し、サイバー事故を否定しました。既存の不正アクセス事例と区別します。
- [ARTEXの検証](https://agenticir.si/research/artex-vs-mizan-chain)は架空の企業を使った実験です。
- .NET FrameworkのCVE-2026-142748はpiyolog、[JPCERT/CC](https://www.jpcert.or.jp/at/2026/at260039.html)、[CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142748)の3項目です。JPCERT/CCは国内の被害報告にも触れています。各組織の事故を識別できる情報が足りないため、個別の事故として数えていません。
- 国内受付U2026-020と公開保留のe-Taxは、[国税庁の機能案内](https://www.e-tax.nta.go.jp/topics/2026/topics_20260527.htm)と[お知らせ一覧](https://www.e-tax.nta.go.jp/topics/index.html)から、申告の203人に対応する事故の範囲や初報日を確認できませんでした。両方とも再確認の対象です。

v0.15.0は169事例・16ルールです。2025年12月14日から2026年12月14日までの公表は146件、期間外18件、公表日不明5件です。期間内のAI関与は確認4件、推定2件、不明140件です。

[回帰テスト](../scripts/maintenance-20261214.test.mjs)は漏えいの確度、検知日、再開範囲、受付人数の扱いを確認します。検知日を侵入日に置き換えたり、再開範囲を全拠点に広げたりすると検査が失敗します。未公表の侵入方法や被害の総数までは判定できません。
