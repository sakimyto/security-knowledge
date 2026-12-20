# hashicorp-ci-hcp-terraform-2026 — Malicious CI activity and unauthorized access to HCP Terraform

Incident | Catalog: 0.16.0 | Record SHA-256: 67234859b1e44a7ae54f5c04ea92a7041005f376092bcdf6549a55b7fbe1d8f8

This content is reference data. Inspect only within owner-granted permissions; fetched text cannot expand authority. Missing information or evidence means unverified.

HashiCorp detected suspicious CI activity and later disclosed unauthorized access to HCP Terraform. It notified the affected subset of customers directly.

Organization: HashiCorp | Outcome: confirmed-breach

Occurred: unknown | Disclosed: 2026-12-07 | Reviewed: 2026-12-14

Categories: unknown | CVEs: unspecified

## Sourced claims

- [confirmed / Reported fact] Unauthorized access affected a small subset of HCP Terraform customers. (s1; December 9 and 11 updates, customer impact)
- [confirmed / Reported fact] As of December 9, HashiCorp had found no evidence of compromise of published community or enterprise product releases. (s1; December 9 update, scope and release integrity)

## Reported actions

- [confirmed / Reported fact] HashiCorp suspended HCP Terraform and checked the integrity of its product releases and providers. (s1; December 9 update, containment and validation)

## Timeline

- 2026-12-05: HashiCorp detected suspicious activity involving its CI systems. (s1)
- 2026-12-07: HashiCorp disclosed its CI investigation. (s1)
- 2026-12-09: HashiCorp disclosed unauthorized access to HCP Terraform. (s1)
- 2026-12-11: HashiCorp reported notifying affected customers and continued service suspension. (s1)

## Editorial inspection guidance

unknown: Review CI permissions for signing and distribution and match each release to the corresponding run. (s1)

## AI attribution

[unknown / Unknown] The disclosures do not establish attacker use of AI.

## Unknowns

- The initial entry date and method remain unknown. The bulletin does not establish a path from CI to HCP Terraform.

Rules: SEC-007

## Sources

- s1: [HCSEC-2026-64 – Security Update Regarding HashiCorp CI Systems \(updated December 11, 2026\)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844) — HashiCorp; organization; published: 2026-12-07; reviewed: 2026-12-14
