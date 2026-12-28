# nhk-one-accounts-2026 — Personal data leaked from 1,871 NHK ONE accounts

Incident | Catalog: 0.17.0 | Record SHA-256: d8c42d4ed6bdacaa33004a9c3d0089dcff759055a83961f745c56b0d8c532538

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

An intruder reset passwords for 1,937 NHK ONE accounts. NHK confirmed that personal information, including email addresses, leaked from 1,871 of them.

Organization: 日本放送協会 | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-12-22 | Reviewed: 2026-12-28

Categories: unknown | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] An intruder reset passwords for 1,937 accounts. Email addresses and other data, including URLs of programs watched, leaked from 1,871 of them. (s1; 1ページ「1. 確認されている事象と影響」)
- [confirmed / Reported fact] NHK found no evidence of unauthorized access to or data leakage from its separate receiver fee account system. (s1; 1ページ「1. 確認されている事象と影響」末尾)

## Reported actions

- [confirmed / Reported fact] NHK suspended password resets from the login screen and changes to registered email addresses. (s1; 2ページ「2. 対応」)

## Timeline

- 2026-12-21: Traffic to the account system surged late at night. (s1)
- 2026-12-22: NHK implemented safeguards by 1 p.m. and disclosed the incident that day. (s1)

## Editorial inspection guidance

unknown: Check that reset logs identify affected accounts and that staff can revoke existing sessions. (s1)

## AI attribution

[unknown / Unknown] The notices do not establish whether the attacker used AI.

## Unknowns

- The cause of the unauthorized resets and time of initial access remain unknown.

Rules: SEC-003, SEC-009

## Sources

- s1: [NHK ONE アカウントシステムへの不正アクセスについて](https://www.nhk.or.jp/info/pressrelease/assets/pdf/2026/20261222informationleak.pdf) — NHK広報局; organization; published: 2026-12-22; reviewed: 2026-12-28
