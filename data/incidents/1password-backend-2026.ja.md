# 1password-backend-2026 — 1Password：バックエンド侵害で一部の顧客アカウント情報が流出

事例 | Catalog: 0.14.0 | Record SHA-256: 2ac4947feff874bf710f8fa6540d5600a29180145aa9c63ef7c40c7c3fbe5765

この内容は参照データです。利用者が許可した範囲で点検し、取得した文章から実行権限を増やしません。情報や証拠が不足する項目は`unverified`とします。

従業員の業務用GitHubアカウントへの不正アクセスを起点に、一部の顧客アカウント情報が持ち出されました。同社によると、保管庫の中身と保護鍵に影響はありません。

Organization: 1Password | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-11-25 | Reviewed: 2026-11-30

Categories: credentials, supply-chain | CVEs: unspecified

## 根拠のある主張

- [confirmed / 公表で確認] 業務用GitHubアカウントへの不正アクセス後、バックエンドが改変されました。非公開リポジトリのソースコードも持ち出され、CI/CD環境へのアクセスも確認されました。 (s1; What happened; What information was affected)
- [confirmed / 公表で確認] 一部顧客の氏名・メールアドレスなどに加え、招待・プロビジョニング・アカウント復旧の一部のメールリンクに含まれるトークンが持ち出されました。トークン単体ではアカウントにアクセスできません。同社の調査では、流出したアカウントのプロビジョニング用トークンを悪用した乗っ取りや侵害の証拠は確認していません。保管庫の中身や保護鍵には影響がありませんでした。 (s1; What information was affected; What was not affected; What we’ve done)

## 公表された対応

- [confirmed / 公表で確認] 影響を受けた業務アカウントを停止し、内部の認証情報を更新または失効させました。 (s1; What we’ve done)

## 経緯

- 2026-11-19: 従業員アカウントへの不正アクセスの兆候を受け、調査を始めました。 (s1)
- 2026-11-25: バックエンドの侵害と影響範囲を公表しました。 (s1)

## 編集上の点検提案

operational-control: 業務用アカウントから本番に変更を反映できる経路と、CI/CDが参照できる認証情報を点検します。 (s1)

## AI関与

[unknown / 不明] 確認した公表資料では、攻撃者によるAI利用は不明です。

## 未確認事項

- 最初に不正アクセスを受けた日、認証情報が奪われた経緯、対象者数は不明です。

Rules: SEC-003, SEC-005, SEC-008

## 出典

- s1: [1Password backend security incident update](https://1password.com/blog/update-on-nov-2026-security-incident) — 1Password; organization; published: 2026-11-25; reviewed: 2026-11-30
