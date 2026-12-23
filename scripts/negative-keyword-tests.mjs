import assert from 'node:assert/strict'
import test from 'node:test'
import {formatNegative,uniqueTerms,keywordCsv} from '../lib/negative-keywords.ts'
import {categories,presets} from '../data/negative-keywords.ts'

test('merge custom lines with presets, ignoring wrappers, blank lines, spacing and case',()=>{
  assert.deepEqual(uniqueTerms(['jobs','  "Jobs" ', '[ JOBS ]', '“FREE  Sample”', '', '[]', 'free\tsample','job']),['jobs','free sample','job'])
})
test('negative match notation survives CSV quoting',()=>{
  const lines=['Phrase','Exact','Broad'].map(m=>formatNegative('free samples',m))
  assert.deepEqual(lines,['"free samples"','[free samples]','free samples'])
  assert.equal(keywordCsv([...lines,'one,two']),'Keyword\r\n"""free samples"""\r\n"[free samples]"\r\n"free samples"\r\n"one,two"')
})
test('every preset has one distinct suggestion per category',()=>{
  for(const preset of Object.values(presets)){
    assert.equal(preset.length,categories.length)
    const all=categories.flatMap(([, ...terms],i)=>[...terms,preset[i]])
    assert.equal(uniqueTerms(all).length,all.length)
  }
})
