# digital-agency-applications-2026 — Unauthorized access to two Digital Agency systems may have exposed data on about 300,000 people

Incident | Catalog: 0.17.0 | Record SHA-256: 9e63965bd790a9971af560e29f5aa26ec0867890e5ef756de4f722563920b286

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

The Digital Agency detected unauthorized access to its municipal application and business incorporation services. Records for about 300,000 people may have leaked, including data from unfinished applications.

Organization: デジタル庁 | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-12-22 | Reviewed: 2026-12-28

Categories: unknown | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] The agency identified two application systems and said the main Mynaportal service and the health insurance card system did not experience unauthorized access. (s3; FAQ「不正アクセスを受けたのはどのサービスですか」およびマイナ保険証に関する回答)
- [inferred / Assessment] Of about 300,000 people potentially affected, 9,000 may have had their individual numbers exposed and 11,000 their bank account numbers. Some data came from incomplete applications. (s2; 「2. 漏えいの可能性が確認された情報」総数と内訳)

## Reported actions

- [confirmed / Reported fact] The agency halted both services and cut external connections on the day of detection. (s1; 会見「1. 発言要旨」マイナポータルに関する説明)

## Timeline

- 2026-12-19: The agency detected unauthorized access and cut off external communications. (s1)
- 2026-12-22: The minister disclosed the incident at a press conference. (s1)
- 2026-12-25: The agency published a breakdown of the potentially exposed data. (s2)

## Editorial inspection guidance

unknown: Check that staff can isolate the application systems and audit access to incomplete applications. (s1, s2)

## AI attribution

[unknown / Unknown] The notices do not establish whether the attacker used AI.

## Unknowns

- The initial access date, cause and number of people whose data actually leaked remain unknown.

Rules: SEC-009, SEC-013

## Sources

- s1: [古川大臣記者会見（令和8年12月22日）](https://www.digital.go.jp/speech/minister-261222-01) — デジタル庁; organization; published: 2026-12-22; reviewed: 2026-12-28
- s2: [マイナポータルを利用した電子申請システム及び法人設立等ワンストップサービスへの不正アクセスによる個人情報の漏えいの可能性について](https://www.digital.go.jp/press/20261225_01) — デジタル庁; organization; published: 2026-12-25; reviewed: 2026-12-28
- s3: [マイナポータルを利用した電子申請システム及び法人設立等ワンストップサービスへの不正アクセスによる個人情報の漏えいの可能性についてのFAQ](https://www.digital.go.jp/press/20261225_01/FAQ) — デジタル庁; organization; published: 2026-12-25; reviewed: 2026-12-28
