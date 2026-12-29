import {partnerMarkdown} from '@/lib/partners'
import {base} from '@/lib/seo'

export const dynamic = 'force-static'

export function GET() {
  const lines = [
    '# What Gets Clicks — Partner pricing','',
    'What Gets Clicks publishes free marketing guides and tools. Confirm scope and costs directly with the relevant business.','',
    ...partnerMarkdown('pricing-md'),
    '## Links','',
    ...[
      ['Pricing', '/pricing'], ['Free 30-day plan', '/plan'], ['Get started', '/get-started'],
      ['Services','/services'], ['How it works', '/how-it-works'], ['Contact', '/contact'], ['About', '/about'],
    ].map(([label, path]) => `- [${label}](${base}${path})`),
    '',
  ]
  return new Response(lines.join('\n'), { headers: {
    'Content-Type': 'text/markdown; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  } })
}
