import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { loadCatalog } from './catalog.mjs'
import { loadIntakes } from './intake.mjs'

const { incidents } = loadCatalog()
const incident = id => incidents.find(row => row.id === id)
const claims = (record, lang) => record.claims.map(c => c.text[lang]).join(' ')

test('NHN separates confirmed credential leakage from possible MMDS exposure', () => {
  const record = incident('nhn-techorus-management-2026')
  assert.equal(record.occurredAt, '2026-12-06')
  assert.equal(record.disclosedAt, '2026-12-07')
  assert.match(claims(record, 'ja'), /一部の顧客.*認証情報.*漏えい/)
  assert.match(claims(record, 'en'), /MMDS.*personal data.*likely/)
  assert.equal(record.claims.find(c => c.text.en.includes('MMDS')).status, 'inferred')
})

test('HashiCorp keeps the CI detection separate from entry and scopes the release finding', () => {
  function verify(record) {
    assert.equal(record.occurredAt, null)
    assert.equal(record.disclosedAt, '2026-12-07')
    assert.ok(record.timeline.some(e => e.date === '2026-12-05' && e.text.en.includes('detected')))
    assert.match(claims(record, 'en'), /small subset of HCP Terraform customers/)
    assert.match(claims(record, 'ja'), /公開済み.*改ざん.*証拠.*確認していません/)
  }
  const record = incident('hashicorp-ci-hcp-terraform-2026')
  verify(record)
  assert.throws(() => verify({ ...record, occurredAt: '2026-12-05' }))
})

test('LG Energy Solution distinguishes containment from damage and partial reopening from full recovery', () => {
  const record = incident('lg-energy-solution-production-2026')
  const check = row => {
    assert.equal(row.occurredAt, null)
    assert.match(claims(row, 'ja'), /ネットワーク.*遮断.*全生産拠点/)
    assert.match(claims(row, 'en'), /most production sites/)
    assert.deepEqual(row.sources.map(s => s.publishedAt), ['2026-12-07', '2026-12-08'])
  }
  check(record)
  const full = structuredClone(record)
  for (const claim of full.claims) claim.text.en = claim.text.en.replace('most production sites', 'all production sites')
  assert.throws(() => check(full))
})

test('the e-Tax figure remains unverified and does not count as a breach', () => {
  const row = loadIntakes()[0].records.find(r => r.id === 'U2026-020')
  assert.equal(row.reviewedAt, '2026-12-14')
  assert.equal(row.supplied.count.value, 203)
  assert.equal(row.supplied.count.scope, 'unverified')
  assert.equal(row.status, 'awaiting-primary-source')
  assert.equal(row.retry, true)
  assert.deepEqual(row.catalogIncidentIds, [])
  assert.equal(row.verified.disclosedAt, null)
})

test('the filing uses different bases for affected sales and consolidated sales', () => {
  const report = readFileSync(new URL('../docs/maintenance-20261214.md', import.meta.url), 'utf8')
  assert.match(report, /生産停止分野の売上高は韓国法人の数値で、直近の売上高は連結ベース/)
})
