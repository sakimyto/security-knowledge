import assert from 'node:assert/strict'
import test from 'node:test'
import { loadCatalog, validateCatalog } from './catalog.mjs'

const catalog = loadCatalog()
const evidence = [
  ['gmo-pepabo-lolipop-2026', '2026-11-27', null, 'pepabo.com', /516,564 records/],
  ['1password-backend-2026', '2026-11-25', null, '1password.com', /Vault contents.*not affected/],
  ['digital-agency-gss-file-sharing-2026', '2026-11-20', null, 'www.digital.go.jp', /file leakage remains unconfirmed/],
  ['goqsystem-order-data-2026', '2026-11-12', '2026-11-10', 'goq.co.jp', /1,694 companies.*4,984,595 orders.*4,367,390 people/],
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
