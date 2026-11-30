import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { loadCatalog, validateCatalog } from './catalog.mjs'

const catalog = loadCatalog()
const evidence = [
  ['gmo-pepabo-lolipop-2026', '2026-11-27', null, 'pepabo.com', /516,564 records/],
  ['1password-backend-2026', '2026-11-25', null, '1password.com', /no impact to vault contents and the keys|no impact to vault contents or the keys/],
  ['digital-agency-gss-file-sharing-2026', '2026-11-20', null, 'www.digital.go.jp', /file leakage remains unconfirmed/],
  ['goqsystem-order-data-2026', '2026-11-12', '2026-11-10', 'goq.co.jp', /1,694.*GoQSystem account.*4,984,595 orders.*4,367,390 people/],
]

function boundaryErrors(records) {
  return evidence.flatMap(([id, disclosedAt, occurredAt, origin, impact]) => {
    const item = records.find((record) => record.id === id)
    if (!item) return [`${id}: missing incident`]
    const errors = []
    if (item.disclosedAt !== disclosedAt || item.occurredAt !== occurredAt) errors.push(`${id}: dates`)
    if (item.ai.status !== 'unknown' || item.cves.length) errors.push(`${id}: unsubstantiated attribution`)
    if (!item.sources.some(s => s.kind !== 'secondary' && new URL(s.url).hostname === origin)) errors.push(`${id}: primary source`)
    if (!item.claims.some(c => c.topic === 'impact' && impact.test(c.text.en))) errors.push(`${id}: impact scope or units`)
    return errors
  })
}

test('November 30: release preserves dates, source identity, impact boundaries and unknown AI/CVEs', () => {
  assert.deepEqual(boundaryErrors(catalog.incidents), [])
  const vpn = catalog.incidents.find(x => x.id === 'digital-agency-gss-2026')
  assert.equal(vpn.disclosedAt, '2026-09-11')
  assert.deepEqual(validateCatalog(catalog), [])
})

test('November 30: detectors reject lost impact qualifier, shifted detection date and broken backlink', () => {
  const broken = structuredClone(catalog)
  const fileSharing = broken.incidents.find(x => x.id === 'digital-agency-gss-file-sharing-2026')
  assert.ok(fileSharing, 'file-sharing incident is required for negative tests')
  fileSharing.claims.find(x => x.topic === 'impact').text.en = 'Files were leaked.'
  fileSharing.occurredAt = '2026-11-12'
  assert.deepEqual(boundaryErrors(broken.incidents), [
    `${fileSharing.id}: dates`,
    `${fileSharing.id}: impact scope or units`,
  ])
  const rule = broken.rules.find(x => x.id === fileSharing.ruleIds[0])
  rule.incidentIds = rule.incidentIds.filter(id => id !== fileSharing.id)
  assert.match(validateCatalog(broken).join('\n'), /backlink/)
})

function scopeErrors(records) {
  const goq = records.find(x => x.id === 'goqsystem-order-data-2026')
  const one = records.find(x => x.id === '1password-backend-2026')
  const errors = []
  const goqImpact = goq.claims.find(x => x.topic === 'impact')
  const faq = goq.sources.find(s => s.url === 'https://goq.co.jp/security-incident/' && s.kind === 'organization')
  if (!faq || !goqImpact.sourceIds.includes(faq.id) ||
      ![goq.summary, goqImpact.text].every(t => (
        /対象店舗（企業）数.*1,694.*アカウント単位.*4,984,595注文.*4,367,390人/.test(t.ja) &&
        /1,694.*stores\/businesses.*GoQSystem account.*4,984,595 orders.*4,367,390 people/.test(t.en)))) {
    errors.push('GoQSystem scope must preserve the operator’s account unit and separate totals')
  }
  const oneImpact = one.claims.find(x => x.topic === 'impact').text
  if (!/招待.*復旧.*トークン.*単体.*アクセスできません.*プロビジョニング用トークン.*乗っ取り.*証拠.*確認していません/.test(oneImpact.ja) ||
      !/tokens.*invitation.*recovery.*could not grant account access on their own.*no internal evidence.*takeovers.*using the exposed account provisioning tokens/i.test(oneImpact.en)) {
    errors.push('1Password impact must include the exposure and limit of the affected tokens')
  }
  return errors
}

test('November 30: source scope is preserved in Japanese and English, including negative controls', () => {
  assert.deepEqual(scopeErrors(catalog.incidents), [])
  const broken = structuredClone(catalog.incidents)
  broken.find(x => x.id === 'goqsystem-order-data-2026').summary.ja = '1,694の法人が影響を受けました。'
  broken.find(x => x.id === '1password-backend-2026').claims.find(x => x.topic === 'impact').text.en = 'Some account information was copied.'
  assert.deepEqual(scopeErrors(broken), [
    'GoQSystem scope must preserve the operator’s account unit and separate totals',
    '1Password impact must include the exposure and limit of the affected tokens',
  ])
})

test('November 30: the review log distinguishes the collection interval, feed publication and annual reporting', () => {
  const log = readFileSync(new URL('../docs/maintenance-20261130.md', import.meta.url), 'utf8')
  assert.match(log, /11月16日08:35.*11月30日08:30.*JST/)
  assert.match(log, /11月20日.*フィード掲載/)
  assert.match(log, /11月19日は調査開始日で、初回侵入日は未公表/)
  assert.match(log, /公表日2025-11-30〜2026-11-30/)
})
