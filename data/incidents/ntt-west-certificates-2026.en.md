# ntt-west-certificates-2026 — Certificates from nine universities leaked through NTT West’s issuance service

Incident | Catalog: 0.16.0 | Record SHA-256: 34d0961e82114c4f81e2e22384a5d7f10cd07445c502b9a15e1a8f905a51ad64

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

NTT West confirmed that unauthorized access to its certificate service exposed some certificate PDFs concerning about 120,000 people at nine universities.

Organization: NTT西日本 | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-12-11 | Reviewed: 2026-12-21

Categories: implementation | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] NTT West attributed the unauthorized access to exploitation of a vulnerability in the service. (s2; 第二報 p.1 第1項 12月14日以降)
- [confirmed / Reported fact] Some certificate PDFs concerning about 120,000 people at nine universities leaked. They included enrollment certificates and transcripts. (s2; 第二報 pp.1–2 第2項 \(1\)・\(3\))

## Reported actions

- [confirmed / Reported fact] NTT West suspended the service and reported its findings to affected universities in stages. (s2; 第二報 p.1 第1項)

## Timeline

- 2026-12-10: NTT West found suspicious log entries and suspended the service. (s2)
- 2026-12-11: The first notice reported a possible leak. (s1)
- 2026-12-17: The second notice confirmed the leak. (s2)

## Editorial inspection guidance

unknown: Check whether retrieval logs identify the requester, document and time for each download. (s1, s2)

## AI attribution

[unknown / Unknown] The disclosures do not establish attacker use of AI.

## Unknowns

- The initial access date, specific vulnerability and number of leaked PDF files remain unknown.

Rules: SEC-009

## Sources

- s1: [【初報】「証明書発行サービス」への不正アクセスについて](https://www.ntt-west.co.jp/newscms/news/15628/1.20261211.pdf) — NTT西日本; organization; published: 2026-12-11; reviewed: 2026-12-21
- s2: [【第二報】「証明書発行サービス」への不正アクセスについて](https://www.ntt-west.co.jp/newscms/news/15635/2_20261217.pdf) — NTT西日本; organization; published: 2026-12-17; reviewed: 2026-12-21
