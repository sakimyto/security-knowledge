import assert from 'node:assert/strict'
import test from 'node:test'
import { loadCatalog } from './catalog.mjs'
import { loadIntakes } from './intake.mjs'

const catalog = loadCatalog()
const nexcol = catalog.incidents.find(row => row.id === 'global-affairs-canada-nexcol-2026')
const medical = catalog.incidents.find(row => row.id === 'medical-note-services-2026')
const school = loadIntakes()[0].records.find(row => row.id === 'U2026-014')

function checkNexcol(record) {
  assert.equal(record.occurredAt, null)
  assert.equal(record.disclosedAt, '2026-11-30')
  assert.equal(record.ai.status, 'inferred')
  assert.match(record.claims.find(c => c.topic === 'impact').text.en, /4,600 affected individuals or organizations.*125,000 affected documents/)
}

test('NEXCOL preserves the discovery date, mixed population and tentative attribution', () => {
  checkNexcol(nexcol)
  assert.throws(() => checkNexcol({ ...nexcol, occurredAt: '2026-11-25' }))
  assert.throws(() => checkNexcol({ ...nexcol, ai: { status: 'confirmed' } }))
  const altered = structuredClone(nexcol)
  altered.claims.find(c => c.topic === 'impact').text.en = '4,600 people'
  assert.throws(() => checkNexcol(altered))
})

test('Medical Note dates and units match the operator and hospital disclosures', () => {
  assert.equal(medical.occurredAt, '2026-11-25')
  assert.equal(medical.disclosedAt, '2026-11-27')
  const attachments = medical.claims.find(c => c.text.ja.includes('予約に添付した画像'))
  assert.match(attachments.text.en, /images attached to reservations had not leaked/i)
  assert.match(attachments.text.en, /physician service remained potentially affected/)
  const impact = medical.claims.find(c => c.topic === 'impact')
  assert.match(impact.text.en, /possible exposure.*12,428 reservations.*5,858 private consultations from 3,684 people.*577,000 member records.*14,624 incoming emails/)
  assert.match(impact.text.ja, /おそれ.*予約12,428件.*5,858件（3,684人）.*会員情報約57.7万件.*受信メール14,624通/)
})

test('Fukuroi keeps the supplied figure and records the city’s physical-register finding', () => {
  assert.equal(school.supplied.count.value, 6631)
  assert.equal(school.supplied.provenance, 'user-supplied-unverified')
  assert.equal(school.status, 'excluded-non-cyber')
  assert.deepEqual(school.catalogIncidentIds, [])
  assert.equal(school.retry, false)
  assert.match(school.verified.summary.en, /physical graduation registers/)
  assert.equal(school.verified.disclosedAt, '2026-10-05')
  assert.ok(school.verified.sourceUrls.some(url => url.includes('/material/files/group/15/261101_all.pdf')))
  assert.ok(school.verified.sourceUrls.some(url => url.startsWith('https://web.archive.org/') && url.endsWith('/15016.html')))
})
