import {industries} from '@/data/industries'

export const report = '/research/ads-benchmarks'
export const csv = report + '/data.csv'
export const markets = { us: 'United States', uk: 'United Kingdom', ca: 'Canada', au: 'Australia' }
export type Market = keyof typeof markets
export const codes = Object.keys(markets) as Market[]
export const families = ['Google Ads', 'SEO', 'Facebook Ads', 'Meta Ads']
export const format = (value: number) => value.toLocaleString('en-US')
export function leader(market: Market) {
  return industries.reduce((top, row) => row[market] > top[market] ? row : top)
}
