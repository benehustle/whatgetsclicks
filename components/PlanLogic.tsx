export type Industry = { slug: string; name: string }
export type Brief = {
  name: string
  industry: string
  market: string
  offer: string
  goal: 'leads' | 'sales' | 'organic'
  audience: 'search' | 'discover' | 'unknown'
  website: string
  budget: string
}
export const starter: Brief = {
  name: '', industry: '', market: '', offer: '', goal: 'leads',
  audience: 'unknown', website: '', budget: ''
}
export const goals = {
  leads: 'More enquiries or bookings',
  sales: 'More online orders',
  organic: 'More visits from unpaid search'
}
export const audiences = {
  search: 'They search for exactly what I sell',
  discover: 'They need to see it in action first',
  unknown: 'I’m still figuring that out'
}

export const channels = { google: 'Google Ads', meta: 'Meta Ads', seo: 'SEO' }
type Channel = keyof typeof channels
export const calculators = {
  google: { slug: 'google-ads-budget-calculator', name: 'Google Ads budget calculator' },
  meta: { slug: 'facebook-ads-cost-calculator', name: 'Facebook Ads cost calculator' },
  seo: { slug: 'seo-roi-calculator', name: 'SEO ROI calculator' }
}

export function websiteHost(value: string) {
  const text = value.trim()
  if (!text || /[\s@\\]/.test(text)) return ''
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text)
    return url.hostname.includes('.') && !url.hostname.startsWith('.') && !url.hostname.endsWith('.')
      ? url.hostname : ''
  } catch { return '' }
}

function channelFor(b: Brief): Channel {
  if (b.goal === 'organic' || !Number(b.budget)) return 'seo'
  if (b.audience === 'discover') return 'meta'
  if (b.audience === 'search') return 'google'
  return b.goal === 'sales' ? 'meta' : 'google'
}

const industryGuidance: [RegExp, string][] = [
  [/moving-companies/, 'List origin and destination coverage. Collect move date, stairs and load size before offering a quote.'],
  [/car-dealerships/, 'Check live stock and price for every promoted vehicle. Offer a test-drive request and retire listings for sold vehicles.'],
  [/local-businesses/, 'Confirm hours and coverage on the website and business listing. Test mobile directions and tap-to-call.'],
  [/small-businesses/, 'Answer the question that most often holds up a purchase. Give one team member responsibility for the first reply.'],
  [/med-spas/, 'Explain the consultation and who provides it. Avoid promised outcomes and keep health information out of tracking.'],
  [/saas/, 'Show a walkthrough of one task a new user can complete. Track sign-ups separately from users who finish that task.'],
  [/hotels/, 'Check availability and the total stay cost for real dates. Show cancellation terms before checkout.'],
  [/restaurants/, 'Check opening hours, the latest menu and dietary information. Test a reservation or pickup order on a phone.'],
  [/law|attorney|solicitor/, 'Identify the matters you handle and where you can act. Use a simple appointment request and keep sensitive case details out of tracking.'],
  [/dent|chiro|physio|therap|health|clinic|medic|doctor|veterin/, 'Explain the first appointment, who will attend and how fees work. Keep health information out of advertising events.'],
  [/real.estat|realtor|property/, 'Show a recent example from your area with permission. Ask prospects what they want to do and when they hope to move.'],
  [/e-?commerce|shopify|online.store|retail|fashion|jewel/, 'Show the product in use. Put delivery timing, returns and total costs next to the purchase decision.'],
  [/restaurant|cafe|hospitality|hotel|catering/, 'Check the menu or room rates, trading hours and booking availability on a phone before sending traffic.'],
  [/account|financ|broker|insurance/, 'Describe the first conversation, fee structure and documents required. Keep financial details in your private intake system.'],
  [/coach|consult|software|saas|b2b|agenc/, 'Show one customer workflow before and after your service, with a clear example of the handover or demo.'],
  [/contract|builder|roof|paint|construction|landscap|remodel|floor|solar|renov|install|carpen|window/, 'Show a completed project with permission. Explain the scope, what changed the price and when the next site visit is available.'],
  [/electric|plumb|pest|hvac|cooling|heat|garage|locksmith|mechanic|repair|clean|wash|air.cond/, 'List coverage and response hours beside the phone number. Distinguish urgent requests from planned work and test the missed-call process.'],
  [/fitness|gym|salon|hair|beauty|spa|barber|yoga/, 'Show the first visit from arrival to finish. State the time commitment, starting price and next available booking.'],
]
const money = (amount: number) => 'US$' + amount.toLocaleString('en-US',{maximumFractionDigits: 2})

export function buildPlan(b: Brief, industry?: Industry) {
  const channel = channelFor(b)
  const search = channel === 'google'
  const organic = channel === 'seo'
  const sales = b.goal === 'sales'
  const leads = b.goal === 'leads'
  const spend = Number(b.budget)
  const market = b.market
  const offer = '“' + b.offer + '”'
  const outcome = sales ? 'paid order' : leads ? 'qualified enquiry' : 'visit from unpaid search'
  const metric = sales ? 'Paid orders' : leads ? 'Qualified enquiries' : 'Organic visits'
  const target = sales ? 'a completed checkout' : leads ? 'a confirmed booking or qualified call' : 'a visit from search through to a useful next step'
  const practical = industryGuidance.find(([re]) => re.test((industry?.slug || '') + ' ' + (industry?.name || '').toLowerCase()))?.[1]
  const reason = organic
    ? b.goal === 'organic'
      ? 'You want people to find you in unpaid search. Start with one useful page and measure whether the right searches start bringing people to it.'
      : 'Your ad budget is zero. Build a page that answers a buying question and gives people a clear way to ' + (sales ? 'order online.' : 'book or get a quote.')
    : search
      ? b.audience === 'search'
        ? 'Your buyers already search for ' + offer + '. A focused Search campaign lets you test those precise searches in ' + market + '.'
        : 'You want enquiries and are still learning how customers find you. Test one high-intent search first and compare the actual requests with the work you want.'
      : b.audience === 'discover'
        ? 'Your buyers need to see ' + offer + ' in action. Use two short demonstrations on Facebook and Instagram to learn which one earns ' + (sales ? 'orders.' : 'qualified enquiries.')
        : 'You want online sales but are unsure how buyers find you. Test a product demonstration against a close-up and compare completed orders.'
  const budgetNote = organic
    ? (spend ? 'Keep your ' + money(spend) + ' monthly ad budget in reserve for this test.' : 'No paid ads in this plan.') + ' Allow time for writing and publishing. Search results can take longer than a month.'
    : 'Keep the first test within ' + money(spend) + ' for the month. ' + (spend >= 30 ? money(Math.floor(spend * 100 / 30) / 100) + ' per day is a planning average. ' : '') + 'Check likely costs before launch. If the budget can’t support a useful test, start with SEO.'
  const testTasks = organic ? [
    'Ask three customers what they searched for before choosing ' + offer + '. Pick one question and write a clear answer in their words.',
    'Publish that answer alongside a real example from ' + market + '. Use a descriptive page title and add a link from your most relevant existing page.',
    'Verify the site in Google Search Console. Inspect the published URL and check that Google can access it.'
  ] : search ? [
    'Write down three phrases a ready-to-buy customer might use for ' + offer + '. Check local volume and costs in Keyword Planner before committing spend.',
    'Set up one Search campaign for ' + market + '. Check location settings, search terms and exclusions. Keep one tightly related group of keywords.',
    'Write an ad that names the offer and next step. Check the destination, budget and tracking before launch. Set a reminder to review actual spend.'
  ] : [
    'Record two versions of ' + offer + ' in action. Open one with a common objection and the other with the result. Use footage you have permission to publish.',
    'Prepare a ' + (sales ? 'sales campaign with a purchase event' : 'leads campaign with a clear enquiry form') + ' for ' + market + '. Keep audience, offer and destination consistent across both versions.',
    'Preview both versions on a phone, including captions and links. Check the conversion event, budget and end date before launch.'
  ]
  const reviewTasks = organic ? [
    'Check indexing and relevant search impressions in Search Console. If the page has no data yet, check discovery and set another review date.',
    'Compare search phrases with the page title. Clarify what the page offers where the wording and search intent diverge.',
    'Add one missing detail from a real customer question. Link readers to the next useful page and test the route on mobile.'
  ] : [
    search ? 'Read the search terms alongside actual orders or enquiries. Exclude clearly unrelated searches and keep ambiguous ones under review.' : 'Compare the two openings by completed outcomes. If one has few views, record that the comparison is still inconclusive.',
    sales ? 'Check where people leave between the product page and payment. Test delivery costs, taxes and payment errors on a small screen.' : 'Compare response time and fit for each enquiry. Check missed calls and the gap between an enquiry and the first reply.',
    'Compare actual spend to your remaining monthly limit. Correct one issue at a time and record exactly what changed.'
  ]
  return {
    channel, reason, metric, budgetNote, outcome,
    weeks: [
      {
        days: 'Days 1–7', title: 'Prepare the offer',
        tasks: [
          'Focus on ' + offer + ' for customers in ' + market + '. ' + (sales ? 'Confirm stock and delivery coverage.' : 'Check which customers you can serve and when.'),
          (b.website ? 'Review the offer page on ' + b.website + '. ' : 'Publish one mobile-friendly offer page first. ') + (practical ?? 'Show what’s included, how pricing works and what to do next. Include one real example your customer can recognise.'),
          'Test ' + target + ' on your phone. Confirm it is recorded once, with its source. Write down last month’s ' + metric.toLowerCase() + ' as your starting point.'
        ]
      },
      { days: 'Days 8–14', title: organic ? 'Publish a useful answer' : search ? 'Test one search campaign' : 'Test two creative ideas', tasks: testTasks },
      { days: 'Days 15–21', title: 'Find what needs work', tasks: reviewTasks },
      {
        days: 'Days 22–30', title: 'Decide what to keep',
        tasks: [
          organic ? 'Record organic visits and ' + (sales ? 'orders' : leads ? 'qualified enquiries' : 'next-step actions') + ' from the new page separately. Distinguish branded searches from new discovery.' : 'Divide actual ad spend by the number of ' + metric.toLowerCase() + '. If there are none, record the spend and investigate before paying for more traffic.',
          sales ? 'Subtract product costs, fulfilment and refunds from collected sales. Compare what remains with your marketing costs.' : leads ? 'Follow enquiries through to booked work. Record open quotes separately so that long decisions do not look like lost sales.' : 'Compare search terms and visits with your baseline. Review which pages earned a booking, an order or a contact request.',
          organic ? 'Schedule another review in 30 days. Use the next distinct customer question to improve this page or justify a new one.' : 'Keep the test small until you can explain the cost per customer. Decide whether to repeat, change one thing or pause, and set a review date.'
        ]
      }
    ]
  }
}
