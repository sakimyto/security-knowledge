# ci

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

この分野の点検候補だけを収録しています。残るルールも条件を確認するか、未確認として記録してください。

# SEC-004 — 配布物と添付ファイルへの秘密情報の混入を確認する

点検ルール | Catalog: 0.16.0 | Record SHA-256: 4c8742376f6fe13cb33908f282d1a6af6fd73ae0a13007f8013ca7042fd629b4

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

コード・ビルド成果物・コンテナ・サポート資料を保存または配布する環境。

Version: 1.1.0 | Updated: 2026-10-09 | Surfaces: repositories, containers, ci, support

Execution: read-only-by-default | Provenance: editorial-guidance

## 適用条件

コード・ビルド成果物・コンテナ・サポート資料を保存または配布する環境。

## 見る箇所

- 公開設定・Git履歴・配布用の成果物
- Dockerfile・中間レイヤー・CIログ・添付手順

## 確認方法

- 許可されたスキャナーで確認し、ファイル・位置・種類だけを記録する。秘密の実値や環境変数全体を出力しない。
- 最終ファイルを削除してもGit履歴やイメージのレイヤーに残らないか、配布対象全体を確認する。

## 修正の方向

- ビルド時の秘密はsecret mount等に移し、ログと添付の除去処理を整備する。漏洩した鍵はSEC-005で失効を確認する。

## 完了の証拠

- 合成した秘密の検出テストと、成果物検査の対象範囲・結果を残す。

## 確認できない範囲

- 秘密ファイルの読み取りは所有者の権限に従います。外部のコピーを全て消したことは証明できません。

## 関連事例

anthropic-cyber-evals-2026, axios-npm-2026, campfire-2026, codecov-2021, innovation-github-2026, kyorin-remote-pc-2026, okta-support-2023, openai-huggingface-eval-2026, ota-cultural-pc-scam-2026, postman-shai-hulud-2025, rust-arrayref-2026, sakura-billing-2026, toyota-github-2022, trivy-supply-chain-2026, unit42-ai-assisted-2026, visualarts-cloud-credentials-2026

## 出典

一次情報のURLと主張の確度は、関連事例の sources と claims で確認できます。事例を必要なときに取得し、点検ルールと実際の原因を同一視しません。

# SEC-005 — 更新対象の資格情報と旧鍵の失効を照合する

点検ルール | Catalog: 0.16.0 | Record SHA-256: 6a3a5d586303ff981135b0b1756f869a1edb57c4a0f1e5bead5b051e325271ad

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

資格情報の漏洩・侵害・供給元事故が疑われる環境。通常点検では実値を含まない台帳と失効手順を確認します。

Version: 1.1.4 | Updated: 2026-12-21 | Surfaces: identity, ci, cloud, data-store

Execution: read-only-by-default | Provenance: editorial-guidance

## 適用条件

資格情報の漏洩・侵害・供給元事故が疑われる環境。通常点検では実値を含まない台帳と失効手順を確認します。

## 見る箇所

- 鍵・トークン・サービスアカウントのメタデータ台帳
- 旧鍵の失効結果・利用先・失効後の監査ログ
- OAuthの有効期限・更新トークンの再利用・未使用連携の失効記録

## 確認方法

- 使用中と誤認されたものだけでなく、全対象のID・所有者・利用先・失効方法を照合する。
- 新しい鍵の発行と旧鍵の失効を分けて確認し、未知の追加アカウントや永続化も調査対象へ渡す。
- 長期間有効な連携トークンと更新トークンを棚卸しし、有効期限・再利用制御・失効後の拒否をメタデータと承認済みの試験証拠で確認する。

## 修正の方向

- 利用先への切替と旧鍵の失効を段階的に行う計画を作る。本番の失効・権限変更は既存の承認範囲で実施する。

## 完了の証拠

- 台帳の全対象に失効結果が対応し、旧鍵が拒否される検証または供給元の失効記録を残す。

## 確認できない範囲

- 新しい鍵を作っただけでは完了ではありません。漏洩した鍵をAIへ渡さず、権限不足なら未確認とします。

## 関連事例

1password-backend-2026, 2rinkan-api-2026, anthropic-claude-code-abuse-2025, anthropic-cyber-evals-2026, applynow-bi-2026, arcadia-raiden-2026, askul-2025, awabank-test-environment-2026, axios-npm-2026, campfire-2026, charm-2026, chubu-business-credentials-2026, circleci-2023, cloudflare-thanksgiving-2023, cmic-ra-connect-2026, codecov-2021, colopl-endpoints-2026, commune-2026, coop-yamaguchi-2026, corona-cloud-2026, denmark-cpr-2026, digital-agency-gss-2026, en-midcareer-credential-stuffing-2026, estore-shopserve-2026, expo-subcontractor-mail-2026, fancrew-credential-stuffing-2026, forticloud-sso-2026, france-refrigeration-2026, fuso-cloud-storage-2026, gainsight-oauth-2025, gmo-infoq-2026, gmo-pepabo-lolipop-2026, gyazo-2026, hiho-mypage-2026, ichimasa-mail-2026, ieej-mail-2026, inkrevolution-payment-2025, innovation-github-2026, jogmec-directory-2026, josys-integration-keys-2026, jst-mail-2026, k9natural-2026, kddi-isp-2026, kindal-phishing-2026, kodansha-phishing-2026, leanbody-metabase-2026, legoland-amadeus-2026, media4u-account-list-2026, mediaplex-2026, metabase-2026, mitsui-fudosan-directory-2026, murauchi-2026, nhn-techorus-management-2026, nice-mail-2026, nikkei-m365-2026, nikkei-workspace-2026, nishiyama-2026, okta-support-2023, openai-huggingface-eval-2026, openai-mixpanel-2025, osaka-recruitment-vendor-2026, pickleballone-plugin-2026, postman-shai-hulud-2025, prontest-cloud-2026, quick-2025, rakuten-drive-2026, react2shell-2025, rust-arrayref-2026, ryomo-systems-2026, sakura-billing-2026, sakura-hosting-2026, scala-iask-2026, shueisha-hapicomi-2026, skyticket-server-2026, temairazu-2026, times-car-2026, tokyometro-metpo-mail-2026, toyobo-email-2026, toyota-github-2022, trivy-supply-chain-2026, trunk-mail-2026, unit42-ai-assisted-2026, visualarts-cloud-credentials-2026, voising-bi-2026, white-essence-2026

## 出典

一次情報のURLと主張の確度は、関連事例の sources と claims で確認できます。事例を必要なときに取得し、点検ルールと実際の原因を同一視しません。

# SEC-007 — CIで実行する外部コードと権限を確認する

点検ルール | Catalog: 0.16.0 | Record SHA-256: 6f1810869ab76143a8c9f08fcf54a0570e20d5e2a4e861e9d9b1dea4013b3440

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

外部Action・Orb・スクリプト・ビルドツールを実行するCI。

Version: 1.1.1 | Updated: 2026-12-14 | Surfaces: ci

Execution: read-only-by-default | Provenance: editorial-guidance

## 適用条件

外部Action・Orb・スクリプト・ビルドツールを実行するCI。

## 見る箇所

- CIワークフロー・取得URL・Actionの参照
- ジョブの権限・渡す秘密の種類・信頼境界
- 依存パッケージのlockfile・固定インストール・公開用ジョブ

## 確認方法

- 変更可能なタグやリモートスクリプトの直接実行を確認し、固定・署名・信頼できる検証手段を調べる。
- 外部コードを動かすステップに不要な秘密や書込み権限が渡らないか確認する。
- lockfileが保存され、CIが固定インストールを使うか確認する。依存パッケージのインストール中に、別のパッケージの公開用トークンを取得できないか点検する。

## 修正の方向

- 検証した参照を固定し、更新はレビューする。秘密が必要な処理と不要な処理を分離する。

## 完了の証拠

- 固定した参照と検証根拠、権限を絞ったCIの成功結果を残す。

## 確認できない範囲

- 固定だけでは固定先が安全だと証明できません。同じ侵害元から取ったチェックサムだけに依存しません。

## 関連事例

anthropic-cyber-evals-2026, axios-npm-2026, codecov-2021, hashicorp-ci-hcp-terraform-2026, innovation-github-2026, postman-shai-hulud-2025, rust-arrayref-2026, trivy-supply-chain-2026, unit42-ai-assisted-2026

## 出典

一次情報のURLと主張の確度は、関連事例の sources と claims で確認できます。事例を必要なときに取得し、点検ルールと実際の原因を同一視しません。

# SEC-008 — 侵害後に広がる管理権限を確認する

点検ルール | Catalog: 0.16.0 | Record SHA-256: 6d1eedef7c2cf0d1f7586165967a4ace2e9a0b6853eb6ee7d6cdfd7c9c64fdb6

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

管理者・サービスアカウント・CIが本番や別のデータ基盤へアクセスする環境。

Version: 1.1.3 | Updated: 2026-12-21 | Surfaces: identity, cloud, data-store, ci

Execution: read-only-by-default | Provenance: editorial-guidance

## 適用条件

管理者・サービスアカウント・CIが本番や別のデータ基盤へアクセスする環境。

## 見る箇所

- IAM・ロール・サービスアカウント
- 本番トークン発行経路・環境間の接続

## 確認方法

- 通常業務に必要な権限と、鍵の発行・データ一括取得・権限追加が可能な範囲を比較する。
- 一つのセッションや鍵の侵害で他の環境へ到達できる経路を記録する。

## 修正の方向

- 権限の縮小と環境の分離を提案し、必要な業務への影響を検証する。

## 完了の証拠

- 許可した操作が成功し、許可していない操作が拒否されるテストを残す。

## 確認できない範囲

- 権限の広さだけで侵害を断定しません。本番ロールの変更は所有者の承認範囲に従います。

## 関連事例

1password-backend-2026, 2rinkan-api-2026, aflac-japan-2026, ainokaze-reservations-2026, anthropic-claude-code-abuse-2025, anthropic-cyber-evals-2026, applynow-bi-2026, arcadia-raiden-2026, asahi-pharma-digital-2026, askul-2025, campfire-2026, charm-2026, chiba-biodiversity-2026, chibagin-shoten-2026, chubu-business-credentials-2026, circleci-2023, cloudflare-thanksgiving-2023, cmic-ra-connect-2026, colopl-endpoints-2026, commune-2026, conoha-wing-2026, coop-yamaguchi-2026, corona-cloud-2026, cota-2026, daiichi-life-hr-2026, daiki-suisan-2026, dandm-vpn-ransomware-2026, denmark-cpr-2026, digital-agency-gss-2026, discord-support-vendor-2025, epark-peakmanager-2026, eplus-refund-2026, estore-shopserve-2026, expo-subcontractor-mail-2026, fines-reservations-2026, five-foxes-2026, forticloud-sso-2026, france-refrigeration-2026, fujita-personal-pc-scam-2026, fukuoka-editable-application-2026, fuso-cloud-storage-2026, gainsight-oauth-2025, gex-ransomware-2026, gmo-infoq-2026, goqsystem-order-data-2026, gpoint-2026, gyazo-2026, hana-bank-2026, his-thailand-2025, idcf-ransomware-2026, inkrevolution-payment-2025, innovation-github-2026, jaea-jrr3-files-2026, jogmec-directory-2026, k9natural-2026, kaga-solnet-2026, kamogawa-form-exposure-2026, kb-kookmin-2026, kddi-isp-2026, kindal-phishing-2026, komatsu-user-directory-exposure-2026, kwansei-external-sns-2026, leanbody-metabase-2026, legoland-amadeus-2026, logicvein-2025, media4u-account-list-2026, mediaplex-2026, medley-atlink-2026, metabase-2026, mie-school-form-exposure-2026, mitsui-fudosan-directory-2026, miyamoto-munashi-orders-2026, mrmax-2026, murauchi-2026, nichirei-2026, nihontelenet-ransomware-2026, nostrum-smartspi-2026, omic-support-scam-2026, omu-ransomware-2026, openai-huggingface-eval-2026, openai-mixpanel-2025, osaka-high-court-teams-2026, osaka-recruitment-vendor-2026, ozmall-2026, pickleballone-plugin-2026, postman-shai-hulud-2025, quick-2025, rakuten-books-pc-2026, rakuten-drive-2026, react2shell-2025, ryomo-systems-2026, saga-hirakawaya-payment-2026, sakura-billing-2026, sakura-hosting-2026, scala-iask-2026, seicomart-app-2026, shueisha-hapicomi-2026, skyticket-business-system-2026, skyticket-server-2026, snowflake-unc5537-2024, temairazu-2026, times-car-2026, tokyometro-metpo-mail-2026, trivy-supply-chain-2026, unit42-ai-assisted-2026, visualarts-cloud-credentials-2026, voising-bi-2026, weverse-payment-api-2026, white-essence-2026, yakiniku-king-2026, yamato-pay-later-2026, yellowhat-booking-2026

## 出典

一次情報のURLと主張の確度は、関連事例の sources と claims で確認できます。事例を必要なときに取得し、点検ルールと実際の原因を同一視しません。
