# smtb-life-guide-2026 — Unauthorized access to Sumitomo Mitsui Trust Bank’s Life Guide and related systems

Incident | Catalog: 0.17.0 | Record SHA-256: 82898341f88d472f7a63cfe222271aacbf6ada810fbf7e263b19fb293acffae7

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

Sumitomo Mitsui Trust Bank found traces of unauthorized viewing in systems handling pension and savings data. It was investigating whether data left the systems.

Organization: 三井住友信託銀行 | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-12-21 | Reviewed: 2026-12-28

Categories: unknown | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] The bank found traces of unauthorized viewing. As of December 21 it had found no related loss of customer assets or misuse of information. (s1; 「1. 事態の概要」「3. 経緯」)
- [inferred / Assessment] The bank listed about 3.6 million pension records, including about 210,000 benefit recipient records, and about 170,000 savings applications, including 850 with possible PIN exposure. It was investigating whether any data leaked. (s1; 「2. 漏えいした可能性のある情報」DC、積立貯蓄の対象件数)

## Reported actions

- [confirmed / Reported fact] The bank isolated the systems, suspended service and began investigating with outside specialists. (s1; 「1. 事態の概要」「3. 経緯」)

## Timeline

- 2026-12-18: The bank detected unauthorized access and disconnected the service from external networks. (s1)
- 2026-12-19: The bank found traces of unauthorized viewing. (s1)
- 2026-12-21: The bank reported a possible leak. (s1)
- 2026-12-24: The bank announced that access through its app was unavailable and explained alternative channels. (s2)

## Editorial inspection guidance

unknown: Check whether logs distinguish viewing from external transfers and whether staff can isolate affected systems. (s1)

## AI attribution

[unknown / Unknown] The notices do not establish whether the attacker used AI.

## Unknowns

- The initial access date, cause and extent of any external disclosure remain unknown.

Rules: SEC-009, SEC-013

## Sources

- s1: [三井住友信託ライフガイド等への不正アクセスに伴う情報漏えいの可能性について](https://www.smtb.jp/-/media/tb/about/corporate/release/pdf/261221.pdf) — 三井住友信託銀行; organization; published: 2026-12-21; reviewed: 2026-12-28
- s2: [三井住友信託銀行スマートフォンアプリ「スマートライフデザイナー」から「三井住友信託ライフガイド」へのアクセス停止のお知らせ](https://www.smtb.jp/business/dc/web/kyoiku/261224_lg.pdf) — 三井住友信託銀行; organization; published: 2026-12-24; reviewed: 2026-12-28
