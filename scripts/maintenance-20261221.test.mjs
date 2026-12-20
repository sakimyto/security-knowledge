import assert from 'node:assert/strict'
import test from 'node:test'
import { loadCatalog } from './catalog.mjs'
import { loadIntakes } from './intake.mjs'

const { incidents } = loadCatalog()
const incident = id => incidents.find(row => row.id === id)
const claims = (row, lang) => row.claims.map(c => c.text[lang]).join(' ')

test('Hatena distinguishes possible exposure, impersonation and precautionary logouts', () => {
  const row = incident('hatena-blog-2026')
  assert.equal(row.occurredAt, '2026-12-06')
  assert.equal(row.disclosedAt, '2026-12-11')
  assert.match(claims(row, 'ja'), /最大18,835人.*4,102人.*128人/)
  assert.match(claims(row, 'en'), /up to 18,835.*128 users/)
  assert.match(row.reportedActions[0].text.ja, /79,574人.*予防/)
  assert.doesNotMatch(claims(row, 'ja'), /79,574/)
})

test('NTT West counts people across nine universities and dates the initial notice', () => {
  const verify = row => {
    assert.equal(row.occurredAt, null)
    assert.equal(row.disclosedAt, '2026-12-11')
    assert.deepEqual(row.categories, ['unknown'])
    assert.deepEqual(row.cves, [])
    assert.ok(row.claims.some(c => c.topic === 'cause' && c.status === 'confirmed' && c.text.ja.includes('脆弱性')))
    assert.deepEqual(row.sources.map(s => s.publishedAt), ['2026-12-11', '2026-12-17'])
    assert.match(claims(row, 'ja'), /9大学.*約12万人/)
    assert.match(claims(row, 'en'), /about 120,000 people/)
  }
  const row = incident('ntt-west-certificates-2026')
  verify(row)
  const wrongUnit = structuredClone(row)
  for (const c of wrongUnit.claims) c.text.ja = c.text.ja.replace('約12万人', '約12万件')
  assert.throws(() => verify(wrongUnit))
})

test('Josys key exposure and COLOPL file names have separate evidence and scope', () => {
  const josys = incident('josys-integration-keys-2026')
  assert.equal(josys.occurredAt, '2026-11-30')
  assert.equal(josys.claims.find(c => c.text.ja.includes('可能性')).status, 'inferred')
  assert.match(claims(josys, 'en'), /OAuth/)
  const colopl = incident('colopl-endpoints-2026')
  assert.equal(colopl.occurredAt, null)
  assert.equal(colopl.disclosedAt, '2026-12-15')
  assert.match(claims(colopl, 'ja'), /ファイル名.*146件.*ファイルの内容.*含まれません/)
  assert.match(claims(colopl, 'en'), /146 entries/)
  assert.notEqual(josys.sources[0].publisher, colopl.sources[0].publisher)
})

test('Onamae hosting separates detection from access and server recovery from site health', () => {
  const row = incident('onamae-rental-server-2026')
  assert.equal(row.occurredAt, null)
  assert.equal(row.disclosedAt, '2026-12-14')
  assert.ok(row.timeline.some(e => e.date === '2026-12-12' && e.text.ja.includes('検知')))
  assert.ok(row.timeline.some(e => e.date === '2026-12-20' && e.text.ja.includes('全サーバー')))
  assert.match(claims(row, 'ja'), /一部のサイト.*不具合/)
  assert.match(row.reportedActions[0].text.en, /before 06:00/)
})

test('Seicomart preserves the supplied figure and attaches the initial disclosure to both records', () => {
  const row = incident('seicomart-app-2026')
  const entry = loadIntakes()[0].records.find(r => r.id === 'U2026-029')
  assert.equal(row.disclosedAt, '2026-09-29')
  assert.equal(entry.verified.disclosedAt, row.disclosedAt)
  assert.equal(entry.supplied.count.value, 572022)
  assert.equal(entry.supplied.count.scope, 'unverified')
  assert.match(entry.verified.summary.ja, /574,647人/)
  assert.equal(entry.status, 'catalogued')
  assert.equal(entry.retry, false)
  assert.deepEqual(entry.gaps, [])
  const first = row.sources.find(s => s.publishedAt === row.disclosedAt)
  assert.ok(entry.verified.sourceUrls.includes(first.url))
})
