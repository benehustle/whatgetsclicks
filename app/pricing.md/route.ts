import { address, channelNames, channels, price, services } from '@/lib/plans'
import { base, brand } from '@/lib/seo'

export const dynamic = 'force-static'

const usd = (amount: number) => 'US$' + amount.toLocaleString('en-US')

export function GET() {
  const names = channels.map(channel => channelNames[channel])
  const pairs = names.flatMap((name, i) => names.slice(i + 1).map(other => name + ' + ' + other))
  const options = new Intl.ListFormat('en-AU', { type: 'disjunction' })
  const plans = [
    ['1 channel', options.format(names)],
    ['Any 2 channels', options.format(pairs)],
    ['All 3 channels', names.join(' + ')],
  ]
  const lines = [
    '# ' + brand + ' — Marketing Management Pricing',
    '',
    'Choose one or more channels for a flat monthly management fee in USD. Advertising spend is separate and paid directly to Google or Meta.',
    '',
    '| Plan | Channel options | Monthly fee | Monthly saving vs separate plans |',
    '| --- | --- | ---: | ---: |',
    ...plans.map(([plan, selection], i) => {
      const fee = price(i + 1)
      const saving = price(1) * (i + 1) - fee
      return `| ${plan} | ${selection} | ${usd(fee)}/month | ${saving ? usd(saving) + '/month' : '—'} |`
    }),
    '',
    '## Ad spend and total monthly outlay',
    '',
    'You set the advertising budget. These illustrative monthly totals are before taxes or separately agreed work.',
    '',
    ...[1, 2].map(count =>
      `- ${names.slice(0, count).join(' + ')} management ${usd(price(count))} + ${usd(1000)} total ad spend = ${usd(price(count) + 1000)}/month.`),
    '',
    '## Inclusions by channel',
    ...channels.flatMap(channel => [
      '', '### ' + channelNames[channel], '', services[channel].line, '',
      ...services[channel].items.map(item => '- ' + item),
    ]),
    '',
    '## Scope, limits and terms',
    '',
    '- Website builds, custom development, photography and video production are outside the base monthly fee and scoped separately.',
    '- We do not guarantee lead volumes or rankings.',
    '- Your business retains account ownership. Never send passwords.',
    '- We confirm scope and terms before work starts.',
    '',
    '## Links',
    '',
    ...[
      ['Pricing', '/pricing'], ['Free 30-day plan', '/plan'], ['Get started', '/get-started'],
      ...channels.map(channel => [channelNames[channel], services[channel].path]),
      ['How it works', '/how-it-works'], ['Contact', '/contact'], ['About', '/about'],
    ].map(([label, path]) => `- [${label}](${base}${path})`),
    '', 'Email: ' + address, '',
  ]
  return new Response(lines.join('\n'), { headers: {
    'Content-Type': 'text/markdown; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  } })
}
