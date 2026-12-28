import assert from 'node:assert/strict'
import test from 'node:test'
import { loadCatalog } from './catalog.mjs'
import { loadIntakes } from './intake.mjs'

const { incidents } = loadCatalog()
const incident = id => incidents.find(row => row.id === id)
const impact = row => row.claims.find(c => c.topic === 'impact')

test('NHK counts password resets and confirmed leaks by account', () => {
  const verify = row => {
    assert.equal(row.disclosedAt, '2026-12-22')
    assert.equal(impact(row).status, 'confirmed')
    assert.match(impact(row).text.ja, /1,937件.*再設定.*1,871件.*漏えい/)
    assert.match(impact(row).text.en, /1,937 accounts.*1,871 of them/)
    assert.match(row.summary.ja, /1,871件/)
    assert.match(row.claims.find(c => c.topic === 'scope').text.ja, /受信料.*確認していません/)
  }
  const nhk = incident('nhk-one-accounts-2026')
  verify(nhk)
  const wrong = structuredClone(nhk)
  impact(wrong).text.ja = impact(wrong).text.ja.replace('1,871件', '1,937件')
  assert.throws(() => verify(wrong), assert.AssertionError)
})

test('Digital Agency separates detection, disclosure and the later estimate', () => {
  const row = incident('digital-agency-applications-2026')
  assert.equal(row.occurredAt, null)
  assert.equal(row.disclosedAt, '2026-12-22')
  assert.ok(row.timeline.some(e => e.date === '2026-12-19' && e.text.ja.includes('検知')))
  assert.equal(impact(row).status, 'inferred')
  assert.match(impact(row).text.ja, /約30万人.*9,000人.*11,000人/)
  assert.match(impact(row).text.en, /300,000 people.*9,000.*11,000/)
  assert.equal(row.sources.find(s => s.id === impact(row).sourceIds[0]).publishedAt, '2026-12-25')
  assert.match(row.summary.ja, /電子申請.*法人設立/)
})

test('Life Guide states which records form subsets and keeps leakage unconfirmed', () => {
  const row = incident('smtb-life-guide-2026')
  assert.equal(row.occurredAt, null)
  assert.equal(row.disclosedAt, '2026-12-21')
  assert.equal(impact(row).status, 'inferred')
  assert.match(impact(row).text.ja, /約360万件.*うち約21万件.*約17万件.*うち850件/)
  assert.match(impact(row).text.en, /3.6 million.*including.*210,000.*170,000.*including 850/)
  assert.ok(row.timeline.some(e => e.date === '2026-12-19' && e.text.ja.includes('閲覧')))
})

test('Benesse limits detected access to some sites despite the broader shutdown', () => {
  const row = incident('benesse-members-2026')
  assert.equal(row.occurredAt, null)
  assert.equal(row.disclosedAt, '2026-12-24')
  assert.match(row.summary.ja, /一部の会員サイト.*個人向けと学校向け.*すべて/)
  assert.match(row.unknowns[0].ja, /漏えいの有無/)
  assert.deepEqual(row.categories, ['unknown'])
})

test('Orix Life keeps the supplied unit separate and excludes misdirected email', () => {
  const row = loadIntakes()[0].records.find(r => r.id === 'U2026-137')
  assert.equal(row.supplied.count.text, '6,316件')
  assert.equal(row.supplied.count.scope, 'unverified')
  assert.match(row.verified.summary.ja, /6,316人.*代理店3社.*誤送信/)
  assert.equal(row.verified.disclosedAt, '2026-07-07')
  assert.equal(row.status, 'excluded-non-cyber')
  assert.deepEqual(row.catalogIncidentIds, [])
  assert.equal(row.retry, false)
})

test('source references locate both the response and the affected application data', () => {
  const agency = incident('digital-agency-applications-2026')
  assert.match(agency.reportedActions[0].locator, /1\. 発言要旨/)
  const evidence = agency.prevention.sourceIds.map(id => agency.sources.find(s => s.id === id).url)
  assert.ok(evidence.includes('https://www.digital.go.jp/press/20261225_01'))
  const benesse = incident('benesse-members-2026')
  for (const claim of [...benesse.claims, ...benesse.reportedActions]) {
    assert.match(claim.locator, /12月24日/)
  }
})
