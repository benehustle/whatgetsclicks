export type Match = 'Phrase' | 'Exact' | 'Broad'

export function uniqueTerms(lines: string[]) {
  const terms = lines.map(line => line.trim()
    .replace(/^(?:"(.*)"|“(.*)”|\[(.*)\])$/, '$1$2$3')
    .trim().replace(/\s+/g, ' ').toLowerCase())
  return [...new Set(terms.filter(Boolean))]
}

export function formatNegative(term: string, match: Match) {
  if (match === 'Phrase') return '"'+term+'"'
  if (match === 'Exact') return '['+term+']'
  return term
}

export function keywordCsv(lines: string[]) {
  return ['Keyword', ...lines.map(line => '"'+line.replaceAll('"','""')+'"')].join('\r\n')
}
