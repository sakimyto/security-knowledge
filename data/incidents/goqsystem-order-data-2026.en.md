# goqsystem-order-data-2026 — GoQSystem: order data taken from its order management system

Incident | Catalog: 0.14.0 | Record SHA-256: c70ee9fd6ad5785e0fc1c4257cfebe3d05a5c35118368bd274b008405e96320d

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

GoQSystem confirmed that some order data was taken from its order management system. The second report listed 1,694 affected stores/businesses, counted by GoQSystem account, and separately reported 4,984,595 orders and 4,367,390 people.

Organization: GoQSystem | Outcome: confirmed-breach

Occurred: 2026-11-10 | Disclosed: 2026-11-12 | Reviewed: 2026-11-30

Categories: implementation, supply-chain | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] GoQSystem attributed the access to a flaw in its own contact form, not any store’s configuration or actions. (s2; 原因について)
- [confirmed / Reported fact] The November 13 report listed 1,694 affected stores/businesses. The official FAQ clarifies that the count is by GoQSystem account, not by distinct legal entity. The report separately counted 4,984,595 orders and 4,367,390 people. Orders can predate the intrusion. GoQSystem did not hold credit card data, so it was out of scope. (s1, s2, s3; 初報「概要および漏えい対象の情報」、第2報「対象規模について」、公式FAQ「影響の規模」「複数のアカウント」)

## Reported actions

- [confirmed / Reported fact] The provider removed the form and restored service with restrictions on connecting clients. (s1, s2; 初報「当社の対応状況」、第2報「原因について」)

## Timeline

- 2026-11-10: First day of the stated November 10–11 intrusion period. (s1)
- 2026-11-11: Blocked the access route and temporarily suspended the service. (s1)
- 2026-11-12: Disclosed theft of order data. (s1)
- 2026-11-13: Published the cause and impact figures in its second notice. (s2)

## Editorial inspection guidance

operational-control: Review public form privileges and connections to operational data, and establish whether the form needs any access to order data. (s2)

## AI attribution

[unknown / Unknown] The cited disclosures do not establish attacker use of AI.

## Unknowns

- The cited notices do not establish the vulnerability type, technical details, or a final impact count.

Rules: SEC-006, SEC-008, SEC-009

## Sources

- s1: [GoQSystemの不正アクセス・個人情報漏えいの初報](https://goq.co.jp/security-incident.html) — 株式会社GoQSystem; organization; published: 2026-11-12; reviewed: 2026-11-30
- s2: [GoQSystem第2報：対象規模と原因](https://goq.co.jp/security-incident-2.html) — 株式会社GoQSystem; organization; published: 2026-11-13; reviewed: 2026-11-30
- s3: [GoQSystemの特設案内とよくあるご質問](https://goq.co.jp/security-incident/) — 株式会社GoQSystem; organization; published: 2026-11-17; reviewed: 2026-11-30
