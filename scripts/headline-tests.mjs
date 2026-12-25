import assert from 'node:assert/strict'
import test from 'node:test'
import {angles,characterCount,generateDrafts,exportDrafts} from '../lib/headlines.ts'

const brief={service:'Roof Repairs',location:'',offer:'',audience:''}
test('counts spaces, punctuation, composed accents and double-width characters',()=>{
  assert.equal(characterCount('Cafe\u0301! 東京한あ'),14)
})
test('blank service gives no drafts and optional fields leave no dangling phrases',()=>{
  assert.deepEqual(generateDrafts({...brief,service:'  '},'Direct'),[])
  for(const angle of angles){
    const drafts=generateDrafts(brief,angle)
    assert.equal(new Set(drafts.map(d=>d.kind)).size,3)
    assert.equal(new Set(drafts.map(d=>d.text)).size,drafts.length)
    assert.ok(drafts.every(d=>!d.over&&!/  |undefined/.test(d.text)))
  }
})
test('limits are inclusive and oversized ideas stay out of exports',()=>{
  for(const length of [30,31]){
    const service='x'.repeat(length)
    const drafts=generateDrafts({...brief,service},'Direct')
    assert.equal(drafts[0].over,length>30)
    assert.equal(drafts[0].limit,30)
    for(const format of ['csv','txt'])assert.doesNotMatch(exportDrafts(drafts,format),/Google headlines.*x{31}/)
  }
})
test('90 character descriptions fit and 91 character descriptions are flagged',()=>{
  const suffix='. Check availability.'
  for(const length of [90,91]){
    const service='a'.repeat(length-suffix.length)
    const drafts=generateDrafts({...brief,service},'Direct')
    const description=drafts.find(d=>d.text===service+suffix)
    assert.equal(description.count,length)
    assert.equal(description.over,length>90)
    for(const format of ['csv','txt'])assert.equal(exportDrafts(drafts,format).includes(description.text),length===90)
  }
})
test('CSV escapes quotes, commas and spreadsheet formulas',()=>{
  const drafts=generateDrafts({...brief,offer:'=SUM(1,2) "test"'},'Question')
  assert.ok(exportDrafts(drafts,'csv').includes('"\'=SUM(1,2) ""test"""'))
})
