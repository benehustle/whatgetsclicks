export type Article = {
  category: 'guides' | 'compare'
  slug: string
  title: string
  hubTitle?: string
  seoTitle?: string
  sourcesAccessed?: string
  industryExamples?: string[]
  description: string
  intro: string
  datePublished?: string
  dateModified?: string
  sections: {
    heading: string
    body: string[]
    inlineLink?: [label: string, href: string]
    steps?: string[]
    table?: { caption: string; headers: string[]; rows: string[][] }
    links?: [string, string][]
  }[]
  faqs: [string, string][]
  sources: [string, string][]
  tool: string
  channels: import('@/lib/partners').Brand[]
}

const sources = {
  search: ['Google Ads Help · Create a Search campaign', 'https://support.google.com/google-ads/answer/9510373?hl=en'],
  budget: ['Google Ads Help · Average daily budgets', 'https://support.google.com/google-ads/answer/6385083?hl=en'],
  terms: ['Google Ads Help · Find negative keywords in the search terms report', 'https://support.google.com/google-ads/answer/7102466?hl=en'],
  leads: ['Google Ads Help · Qualified and converted leads', 'https://support.google.com/google-ads/answer/11459091?hl=en'],
  access: ['Google Ads Help · Account access levels', 'https://support.google.com/google-ads/answer/9978556?hl=en'],
  fees: ['Google Ads policies · Transparency and management fees', 'https://support.google.com/adspolicy/answer/16489093?hl=en'],
  forms: ['Meta Blueprint · Lead ads with forms, calls and messages', 'https://www.facebookblueprint.com/student/path/253057'],
  creative: ['Meta Blueprint · Measure the impact of ad creative', 'https://www.facebookblueprint.com/student/path/253050-ad-creative-testing-course'],
  tests: ['Meta Blueprint · Design A/B tests and lift studies', 'https://www.facebookblueprint.com/student/path/219763-ab-test-conversion-brand-lift-course'],
  starter: ['Google Search Central · SEO starter guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
  seo: ['Google Search Central · Choosing an SEO provider', 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo'],
  inspect: ['Google Search Console · URL inspection', 'https://support.google.com/webmasters/answer/9012289?hl=en'],
  performance: ['Google Search Console · Search performance report', 'https://support.google.com/webmasters/answer/7576553?hl=en'],
  spam: ['Google Search Central · Spam policies', 'https://developers.google.com/search/docs/essentials/spam-policies'],
} satisfies Record<string, [string, string]>

const auSources = {
  move: ['Google Search Central · Site moves with URL changes · accessed 30 December 2026', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
  hiring: ['Google Search Central · Hiring an SEO · accessed 30 December 2026', 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=en'],
  starter: ['Google Search Central · SEO starter guide · accessed 30 December 2026', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
  local: ['Google Business Profile · Local ranking · accessed 30 December 2026', 'https://support.google.com/business/answer/7091?hl=en'],
  profile: ['Google Business Profile · Representation guidelines · accessed 30 December 2026', 'https://support.google.com/business/answer/3038177?hl=en'],
  pricing: ['ACCC · Component pricing · accessed 30 December 2026', 'https://www.accc.gov.au/business/selling-products-and-services/small-business-toolkit/pricing-and-unfair-selling-practices/component-pricing'],
  business: ['business.gov.au · Set up a business website · accessed 30 December 2026', 'https://business.gov.au/online-and-digital/business-website/set-up-a-business-website'],
  domain: ['auDA · .au domain names · accessed 30 December 2026', 'https://www.auda.org.au/au-domain-names/'],
  guarantees: ['ACCC · Consumer guarantees relating to services · accessed 30 December 2026', 'https://www.accc.gov.au/business/selling-products-and-services/small-business-toolkit/consumer-rights-and-guarantees/consumer-guarantees-relating-to-services'],
  fees: ['Google Ads · Transparency requirements · accessed 30 December 2026', 'https://support.google.com/adspolicy/answer/16489093?hl=en'],
  budget: ['Google Ads · Average daily budgets · accessed 30 December 2026', 'https://support.google.com/google-ads/answer/6385083?hl=en'],
  access: ['Google Ads · Account access levels · accessed 30 December 2026', 'https://support.google.com/google-ads/answer/9978556?hl=en'],
  location: ['Google Ads · Geographic targeting · accessed 30 December 2026', 'https://support.google.com/google-ads/answer/2453995?hl=en-AU'],
  leads: ['Google Ads · Qualified and converted leads · accessed 30 December 2026', 'https://support.google.com/google-ads/answer/11459091?hl=en'],
} satisfies Record<string, [string, string]>

const seoOffer = 'SEO Guys serves businesses in Australia only. Basic SEO from A$299/month inc GST, no setup fee. Advanced Growth A$299/week inc GST. Month-to-month.'

export const articles: Article[] = [
  {
    category: 'guides',
    slug: 'google-ads',
    title: 'Google Ads for small businesses',
    description: 'Set a Google Search budget from your job margins, choose search terms, test lead tracking and decide what to change after the first inquiries.',
    intro: 'A customer searching for “garage door stuck open” needs someone who can come out. A customer searching for “new timber garage door” needs help choosing. Both could be excellent customers. Giving them the same ad, page and booking form makes life harder for both. Here’s how to build a first Search campaign around one of those jobs.',
    dateModified: '2026-12-30',
    sections: [
      {
        links: [['Plan a first Google Ads campaign for a small business','/guides/google-ads-for-small-business'], ['Interview a Google Ads consultant', '/guides/how-to-hire-a-google-ads-consultant'], ['Compare Australian Google Ads agency costs', '/guides/google-ads-agency-cost-australia']],
        heading: 'Decide what you can pay for the job',
        body: [
          'Take a recent invoice and subtract the labor, parts, travel and other costs you incur to deliver that job. From what remains, reserve enough to cover overhead and your desired profit. The balance is your maximum acquisition cost.',
          'Suppose a US$600 repair costs $350 to deliver. You want $150 left for overhead and profit, so you can spend $100 winning the job. If one in four inquiries becomes a paid repair, your total marketing allowance is $25 per inquiry.',
          'Allow for fixed costs before setting bids or budgets. Across 40 expected enquiries, that gives you $1,000 in total. An illustrative US$299 management fee leaves $701 for ads, or about $17.53 per enquiry. If 10% of clicks produce enquiries, you can afford an average click of about $1.75. These figures illustrate a spending limit. Replace every assumption with your own numbers.',
        ],
      },
      {
        heading: 'Build a campaign around one buying decision',
        body: [
          'For the repair business, start with the work the crew can take this week. Create a Search campaign with a lead goal, select the area you can reach and review the location options. For a local crew, people physically in the service area are usually the sensible starting audience.',
          'Group closely related searches together. If spring repairs and motor replacements need different explanations, give each its own ad group and destination. Separate campaigns make more sense when you need independent budgets, hours or service areas.',
        ],
        steps: [
          'List five ways recent customers described the problem on the phone. Start with those phrases and the service name.',
          'Choose the action that fits the job. An urgent repair may need a call. A replacement quote may need photos and measurements.',
          'Write an ad that names the job, the area and the next step. Only advertise availability your team can honor.',
          'Open the destination on a phone. Check that the service, coverage and call button are visible before the customer has to search for them.',
        ],
      },
      {
        heading: 'Set the budget and test the handoff',
        body: [
          'Google uses an average daily budget. For most campaigns with an unchanged budget, the monthly spending limit is 30.4 times that figure. In the example above, $701 divided by 30.4 gives a daily setting of $23.05 if you round down to the nearest cent. Individual days can run higher. Add up the budgets of every active campaign before publishing.',
          'Test a successful form submission and a failed one. A validation error should never count as a lead. Refresh the confirmation screen and check that it does not create a second record. Call the displayed number, then confirm which phone rings after hours.',
          'Record the source, service, lead date and outcome in your sales system. Distinguish a tap on a phone number from a connected call, a qualified job and a paid invoice. Google Ads supports importing qualified and converted lead outcomes when your tracking is ready.',
        ],
      },
      {
        heading: 'Read the actual searches behind the clicks',
        body: [
          'A keyword is an instruction you give Google. The search terms report shows queries people used when your ads appeared, subject to reporting limits. Read a selection alongside the jobs that came in.',
          'A company that only installs doors might exclude “garage door installer jobs” after checking recruiting traffic. Excluding the word “jobs” everywhere could also block “small garage door repair jobs.” Choose the narrowest exclusion that solves the waste and review its scope.',
        ],
        steps: [
          'For irrelevant searches, review the keyword and add a precise negative where appropriate.',
          'For relevant clicks with no inquiries, test the page, form and phone line before rewriting the campaign.',
          'For qualified inquiries with few sales, review response time, quote turnaround and reasons lost.',
          'For profitable jobs, check crew capacity before lifting the budget. Change one major variable at a time.',
        ],
      },
      {
        heading: 'Close the books on a group of leads',
        body: [
          'Choose inquiries received in the same period and give them enough time to reach a decision. Divide the associated media spend, fees and other acquisition costs by completed jobs. If five quotes are still open, label them as open and revisit the group after they close.',
          'Compare that total with the $100 ceiling from the example. If it costs $125 to win a job, work out whether you can recover $25 through a better close rate, less wasted spend or a better mix of repairs. That gives the next test a specific purpose.',
        ],
      },
    ],
    faqs: [
      ['How much should I spend on Google Ads each day?', 'Start with a monthly amount you can afford to test after fees. Divide by 30.4 for most Search campaigns with a steady budget. Check whether that amount can buy enough relevant clicks at your estimated cost per click to learn anything useful.'],
      ['Should I advertise my own business name?', 'Report brand searches separately. Existing customers and people who already know you may be easier to convert. If the budget is tight, test whether those ads produce additional bookings beyond what you would receive from organic search. Compare new customers across similar trading periods.'],
      ['Why do Google Ads conversions exceed the leads in my inbox?', 'Check which actions are included, how often each counts and whether calls are reported separately. Compare the same date range and time zone. Test for duplicate tags and confirm that successful submissions reach the right inbox. Check spam filters and any forwarding rules too.'],
    ],
    sources: [sources.search, sources.budget, sources.terms, sources.leads],
    tool: 'google-ads-budget-calculator',
    channels: ['google'],
  },
  {
    category: 'guides',
    slug: 'meta-ads',
    title: 'Meta Ads for small businesses',
    description: 'Plan a Facebook and Instagram lead campaign, brief the creative, choose a form and follow every inquiry through to a booked job.',
    intro: 'Imagine a homeowner scrolling past a photograph of a freshly painted kitchen. They might admire it and keep going. Show the same kitchen before the work, explain which cabinets stayed and invite them to send a photo for a resurfacing estimate. Now they can picture what they would be buying.',
    dateModified: '2026-12-31',
    sections: [
      {
        links: [['Choose a Facebook ads agency and check access','/guides/how-to-hire-a-facebook-ads-agency'], ['Compare Facebook lead forms with website enquiries', '/guides/facebook-lead-ads'], ['Compare Instagram boosts, placements and production costs', '/guides/how-much-do-instagram-ads-cost']],
        heading: 'Write the offer in one sentence',
        body: [
          'Start with a specific customer, a tangible outcome and a next step your team can deliver. For example, “Send us two photos of your kitchen and your postcode so we can check whether your cabinets are suitable for resurfacing.”',
          'Tell the customer what happens after the form. If the first step is a phone assessment, say so. Calling an assessment an instant quote can attract people who only wanted a number on screen.',
        ],
      },
      {
        heading: 'Choose where the conversation starts',
        body: [
          'For inquiries, start with the Leads objective in Meta Ads Manager. Choose a destination that fits the information you need and the way your team responds. For a store taking payment online, plan around a completed purchase instead.',
        ],
        steps: [
          'Use an instant form when contact details and a short qualifying question are enough to start a useful call.',
          'Use your website when the buyer needs a gallery, a price explanation, a file upload or an appointment calendar.',
          'Use messaging when a quick exchange can clarify the job and someone can keep up with replies.',
          'Choose calls when customers benefit from speaking directly to a person and your team can answer during the advertised hours.',
        ],
      },
      {
        heading: 'Give the camera three different jobs',
        body: [
          'Take one real project you have permission to show. Film it in a way that answers three things a potential customer might ask. Keep the offer and destination steady so the differences between the ads are easier to understand.',
        ],
        steps: [
          '“Will it look different?” Open with the finished kitchen, then cut to the original from the same angle. Identify exactly what changed.',
          '“What happens in my home?” Show a team member removing a door, preparing the surface and explaining which parts stay in place.',
          '“Is my kitchen suitable?” Show two materials your team can assess and explain what a homeowner should photograph for the estimate.',
          'Preview each placement on a phone. Keep essential text clear of interface controls and make the point understandable with the sound off.',
        ],
      },
      {
        heading: 'Rehearse the first reply before spending',
        body: [
          'Keep a form question only if the answer changes what you do next. A postcode can route a lead to the right branch. A question about the project stage can separate people ready for an estimate from people still collecting ideas.',
          'Submit a test inquiry from a phone. Confirm the source and ad name arrive with the contact details, the right team member gets an alert and the customer sees an accurate confirmation. Check that the form explains how the information will be used.',
          'A first reply can be simple. “Hi Sam, it’s Alex from the kitchen team. You asked us to assess your cabinet doors. Could you send one photo of the whole kitchen and one close-up of a door edge?” Match the request to the information already supplied.',
        ],
      },
      {
        heading: 'Compare the jobs each ad produces',
        body: [
          'Consider two hypothetical ads at US$600 each. The reveal video produces 30 inquiries and three bookings. The suitability video produces 15 inquiries and five bookings. The first costs $20 per inquiry and $200 per booking. The second costs $40 per inquiry and $120 per booking.',
          'Before moving money, compare cancellations, job margins and how long each group has had to book. A few sales can change the apparent winner. Include production and management costs when deciding whether the whole campaign pays for itself.',
          'For a controlled test, use a single clear question, such as whether opening with the finished kitchen improves qualified inquiries. Keep the audience, destination and offer consistent. Use a formal A/B test when the budget and volume support it. Ordinary ad delivery can favor one version early and makes a weaker comparison.',
        ],
      },
      {
        heading: 'Find the first place leads disappear',
        body: [
          'Track inquiries received, people reached, jobs in scope, estimates sent and work won. If most people are unreachable, check delivery delays, contact details and whether customers expected a call. If most are outside your area, bring the coverage information forward in the ad.',
          'When people qualify but decline estimates, ask the sales team what surprised them. A recurring misunderstanding about the materials included or the minimum job size is a useful brief for the next ad.',
        ],
      },
    ],
    faqs: [
      ['Do I need professional video for Facebook ads?', 'Start with clear, well-lit footage of a real job and permission to use it. A steady shot that shows how the work is done can answer a customer question more directly than a polished montage. Check that the demonstration still makes sense without sound.'],
      ['Should I use instant forms or a landing page?', 'Try the shortest route that still lets the customer make an informed request. Compare the cost per qualified enquiry and completed sale for both routes, using the same offer and follow-up process. Check whether people understood what would happen after submitting the form.'],
      ['When should I replace an ad?', 'Look for sustained deterioration in qualified enquiries at comparable spend. First check that tracking, response times, service capacity and the offer have stayed consistent. Then test a different opening or a different customer question. Keep the destination unchanged while you compare results.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [sources.forms, sources.creative, sources.tests],
    tool: 'facebook-ads-cost-calculator',
    channels: ['meta'],
  },
  {
    category: 'guides',
    slug: 'seo',
    title: 'SEO for small businesses',
    description: 'Use Search Console, customer questions and sales records to improve the pages that can bring your business more qualified organic inquiries.',
    intro: 'Ask the person who sends your quotes which question they answer every day. Then open the page that sells that service. If the answer is missing, you have a useful place to start improving your search visibility and the experience of the people who already find you.',
    dateModified: '2026-12-31',
    sections: [
      {
        links: [
          ['Compare Australian SEO quotes', '/guides/how-much-does-seo-cost-australia'],
          ['Prepare a brief for an SEO consultant', '/guides/how-to-hire-an-seo-consultant'],
          ['Scope ecommerce SEO services', '/guides/ecommerce-seo-services'],
          ['Check a local SEO package', '/guides/local-seo-services'],
        ],
        heading: 'Find the page closest to a sale',
        body: [
          'Start with a product or service you want to sell more often. In Google Search Console, open the search results performance report, select the page and examine the queries that bring it impressions and clicks. Filter by country when your audience spans several markets.',
          'An impression means your result was shown under Google’s reporting rules. A click brings someone toward your site. Neither tells you whether they hired you. Pair the report with landing-page visits, inquiries and orders from your analytics and sales records.',
        ],
        steps: [
          'Separate searches for your name from searches for a service. Keep both groups in the report.',
          'Group similar questions by what the buyer is trying to decide. “Water tank pump sizing” and “what size pump do I need” may belong together.',
          'Choose a group where the business has first-hand expertise, a relevant offer and room to take more work.',
          'Save the current page, the reporting period and the starting numbers so the next comparison has a baseline.',
        ],
      },
      {
        heading: 'Check that Google can find and index it',
        body: [
          'Use URL Inspection in Search Console for the exact address you want people to visit. Check whether Google has indexed it and which URL it treats as the main version. If another page was selected, compare the two before publishing a third version.',
          'When a page is missing, follow a link to it from your own navigation on a phone. Check for broken links, login screens, unexpected redirects and instructions that exclude the page from indexing. Ask your developer to review any technical restriction before removing it. Some pages should stay private.',
          'The live test checks the current page. The indexed result describes what Google last processed. A successful live test or a request to index a URL cannot guarantee inclusion or a particular position.',
        ],
      },
      {
        heading: 'Show how an expert makes the choice',
        body: [
          'Consider a shop selling rainwater pumps. A buyer choosing between two models wants to know which can handle the intended use. Give the page a specific title, explain which measurements matter and show where a buyer can find the relevant manufacturer specifications.',
          'A useful buying page might show a labeled photo of the information plate, a short comparison of supported uses and a checklist for requesting help. Explain when the buyer should ask an installer to assess the site. Link to the matching products and keep stock or delivery information current.',
          'For a service business, the equivalent might be a genuine project with a photo, the customer’s original constraint, the options considered and why one was chosen. Those details let a reader recognize their own situation.',
        ],
      },
      {
        heading: 'Decide when a second page earns its place',
        body: [
          'A pump selection guide and a replacement-parts finder solve different tasks. Give each a clear destination and link between them where it helps. Five pages that rephrase the same sizing question would leave a visitor choosing between near-identical answers.',
          'The same test works for international and local pages. Separate markets can justify different details about products, currencies, coverage, delivery or customer support. If only the place name changes, keep one useful page until there is more to say. Google’s spam policies address doorway pages and large-scale publishing that adds little value.',
        ],
      },
      {
        heading: 'Measure what happened after publication',
        body: [
          'Record what changed and compare periods with a similar mix of weekdays and seasonal demand. For a seasonal store, check the same period last year. Allow time for a new crawl and for customers to finish buying.',
          'Suppose a page receives 400 organic visits, 20 quote requests and four orders. The inquiry rate is 5%, the inquiry-to-order rate is 20% and the visit-to-order rate is 1%. If traffic doubles but orders stay flat, inspect which new queries and markets account for the extra visits.',
        ],
        steps: [
          'Few impressions? Check indexing, demand and whether the page actually answers the search.',
          'Many impressions but few clicks? Read the visible search results and compare the promises in competing titles with your own.',
          'Clicks but few inquiries? Test the next step on a phone and check whether essential pricing or coverage details are missing.',
          'More sales? Check the margin on those orders and whether paid campaigns, promotions or seasonality also changed.',
        ],
      },
    ],
    faqs: [
      ['How long does SEO take to work?', 'Google says changes can take anywhere from hours to several months to show an effect. Verify that the page was processed before evaluating it, then allow enough time for a useful sample of enquiries and sales. Compare periods with similar trading conditions.'],
      ['Do I need a blog?', 'A strong product or service page may be the best first project. Add a separate guide when customers need a detailed answer that would interrupt the buying process on that page. Link the guide back to the relevant product or booking form.'],
      ['Can I use automation to build pages?', 'Yes, where it helps people access genuinely useful information. A searchable catalogue built from verified specifications can be valuable. Review factual accuracy, remove duplicates and avoid publishing combinations that have no useful answer. Check a sample on mobile before releasing a new template.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [sources.starter, sources.inspect, sources.performance, sources.spam],
    tool: 'seo-roi-calculator',
    channels: ['seo'],
  },
  {
    category: 'guides',
    slug: 'how-much-does-google-ads-cost',
    title: 'How much does Google Ads cost?',
    description: 'Estimate Google Ads spend from clicks and job margins. Compare illustrative flat and percentage fees and calculate your break-even CPC.',
    datePublished: '2026-12-24',
    dateModified: '2026-12-30',
    tool: 'google-ads-budget-calculator',
    channels: ['google'],
    intro: 'Google Ads costs include the spend you pay directly to Google, plus any management and production fees. To decide how much to put into clicks, start with the jobs you can deliver this month.',
    sections: [
      {
        links: [['Compare Australian Google Ads agency costs', '/guides/google-ads-agency-cost-australia']],
        heading: 'What determines your monthly Google Ads cost?',
        body: [
          'For a Search campaign billed per click, monthly ad spend equals the number of clicks multiplied by the average cost per click (CPC). Your average daily budget sets spending limits. Competition in your industry, the search itself, your bid and ad quality influence the auction price.',
          'For most campaigns, Google can charge up to twice the average daily budget on a busy day. With an unchanged budget for a full month, the usual monthly limit is 30.4 times the daily setting. Add the limits across campaigns to check your total exposure.',
          'Quality Score helps diagnose expected click-through rate, ad relevance and landing page experience. The score itself is not an auction input. If a boiler repair search leads to a catalogue of new boilers, try sending that traffic to a repair booking page.',
        ],
      },
      {
        heading: 'How much should a small business budget for Google Ads?',
        body: [
          'Set a monthly budget by multiplying the number of new jobs you can handle by the amount you can afford to spend winning each one. Subtract management and other fixed campaign costs. The remainder is your ad spend ceiling, even if competitors can afford to bid more.',
          'The illustrative agency quote below charges 15% of ad spend with no minimum. It demonstrates a percentage fee structure and is not a market average. At the Starter level the percentage fee costs less. At Growth and Scale the flat fee costs less. Compare what each quote includes.',
        ],
        table: {
          caption: 'Illustrative monthly Google Ads budgets in USD, including management in both totals',
          headers: ['Tier', 'Paid to Google', 'Example flat fee', 'Flat fee total', 'Example 15% fee', 'Percentage total'],
          rows: [
            ['Starter', 'US$1,000', 'US$299', 'US$1,299', 'US$150', 'US$1,150'],
            ['Growth', 'US$3,000', 'US$299', 'US$3,299', 'US$450', 'US$3,450'],
            ['Scale', 'US$6,000', 'US$299', 'US$6,299', 'US$900', 'US$6,900'],
          ],
        },
      },
      {
        heading: 'How to calculate your break-even Google Ads budget',
        body: [
          'Work backwards from the margin available to cover marketing. Multiply that margin by the close rate to value each enquiry, then by the landing page conversion rate to value each click. Deduct management costs across the expected clicks before deciding what you can afford to pay Google.',
          'This illustrative monthly example assumes one service and no other marketing costs. At break-even the entire available margin goes to acquisition. Reserve your desired profit before repeating the calculation for a working budget.',
        ],
        steps: [
          'Subtract delivery costs and allocated overheads from the job price. Assume US$200 remains per job and you have room for five jobs.',
          'At a 25% close rate, five jobs require 20 enquiries. Each enquiry can support US$50 in total acquisition costs.',
          'At a 10% landing page conversion rate, plan for 200 clicks to generate those 20 enquiries.',
          'Five jobs leave US$1,000 for acquisition. Subtract an illustrative US$299 for management to get US$701 in available ad spend. Divide by 200 clicks and round down to a US$3.50 average CPC ceiling.',
        ],
        links: [['Model your Google Ads budget', '/tools/google-ads-budget-calculator'], ['Calculate your average CPC', '/tools/cpc-calculator'], ['Build a marketing plan', '/plan']],
      },
      {
        heading: 'What hidden costs affect Google Ads returns?',
        body: [
          'Irrelevant search terms consume budget, faulty conversion tracking rewards the wrong actions and a difficult landing page loses potential bookings after you have paid for the clicks. Agency minimums, setup charges and percentage fees can also raise your cost per job beyond the figure shown in Google Ads.',
          'Match search terms to enquiries before adding exclusions. Test a failed form, a successful submission and a page refresh to catch false or duplicate conversions. Try booking on a phone with a slow connection. Finally, divide the full invoice and ad spend by confirmed jobs, allowing time for open quotes to close.',
        ],
        links: [['Find negative keywords', '/tools/negative-keyword-generator'], ['Compare Google Ads management costs', '/compare/google-ads-management-cost'], ['View pricing', '/pricing'], ['Read pricing in Markdown', '/pricing.md']],
      },
    ],
    faqs: [
      ['Can I run Google Ads on US$500 a month?', 'Yes, if the clicks you can afford give you a useful test. In an illustrative US$500 total budget, US$299 for management leaves US$201 for Google. Divide that balance by your expected CPC and check whether the resulting clicks could reasonably produce a booking.'],
      ['Do I pay Google when someone calls from my ad?', 'A click on a call button can cost you money even if the caller hangs up before you answer. Compare billed interactions with connected calls and booked work. Schedule call assets for staffed hours if you regularly miss enquiries when the office is closed.'],
      ['How do I turn a monthly Google Ads limit into a daily budget?', 'For most campaigns running all month with a constant budget, divide the monthly ad spend allowance by 30.4 and round down to the nearest cent. Split that daily figure across your active campaigns. Recheck spending limits whenever you change budgets during the month.'],
      ['Does the management fee increase if I raise Google Ads spend?', 'A percentage fee rises with your budget unless a cap applies. A flat fee may stay the same within an agreed spending range. When comparing quotes, ask whether a higher budget changes the fee, triggers a minimum charge or adds work.'],
    ],
    sources: [sources.budget, ['Google Ads Help · Spending limits', 'https://support.google.com/google-ads/answer/10486637?hl=en'], ['Google Ads Help · Quality Score', 'https://support.google.com/google-ads/answer/6167118?hl=en'], sources.terms, sources.leads],
  },
  {
    category: 'guides',
    slug: 'how-much-do-facebook-ads-cost',
    title: 'How much do Facebook Ads cost?',
    description: 'Plan Meta Ads spend, see what drives Facebook CPM and CPL, and compare two illustrative monthly management fees.',
    datePublished: '2026-12-24',
    dateModified: '2026-12-31',
    tool: 'facebook-ads-cost-calculator',
    channels: ['meta'],
    intro: 'Facebook and Instagram share a Meta Ads budget when you run both placements in one campaign. You pay ad spend directly to Meta. The useful cost to track is what you spend to reach someone your sales team can actually help.',
    sections: [
      {
        links: [['Compare Facebook lead forms with website enquiries', '/guides/facebook-lead-ads'], ['Compare Instagram boosts, placements and production costs', '/guides/how-much-do-instagram-ads-cost']],
        heading: 'What drives your Facebook and Instagram Ads cost?',
        body: [
          'Meta’s auction weighs your bid, estimated likelihood of the chosen action and ad quality. Audience size and competition influence the cost per thousand impressions (CPM). Your conversion objective shapes who sees the ad, while creative fatigue can reduce click-through rate (CTR) and push up cost per lead (CPL).',
          'For a website campaign, divide spend by impressions and multiply by 1,000 for CPM. Divide link clicks by impressions for link CTR and spend by submitted enquiries for CPL. If CPM holds steady but fewer people click after repeated exposure, try a fresh opening. If clicks hold steady, check where visitors leave the form.',
        ],
      },
      {
        heading: 'How much do Facebook Ads cost per month with management?',
        body: [
          'Add your monthly Meta ad spend to an illustrative US$299 monthly management fee. Budget separately for any photography, video production or landing page work you commission. With an agency retainer, add the quoted monthly amount to the same media budget for a fair comparison.',
          'The illustrative retainer is a hypothetical quote for US$750/month, not an industry benchmark. Both totals exclude production. Ask each provider who supplies new footage and how often they will review lead quality with you.',
        ],
        table: {
          caption: 'Illustrative monthly Meta Ads budgets in USD, with a sample agency retainer',
          headers: ['Tier', 'Paid to Meta', 'Example flat fee', 'Flat fee total', 'Example retainer', 'Retainer total'],
          rows: [
            ['Starter', 'US$600', 'US$299', 'US$899', 'US$750', 'US$1,350'],
            ['Growth', 'US$1,500', 'US$299', 'US$1,799', 'US$750', 'US$2,250'],
            ['Scale', 'US$4,000', 'US$299', 'US$4,299', 'US$750', 'US$4,750'],
          ],
        },
      },
      {
        heading: 'How to set a realistic Meta Ads test budget',
        body: [
          'Choose a 14–30 day test window and multiply your target number of qualified leads by the media cost you can afford per qualified lead. Divide that spend by the days available. Keep prospecting separate from retargeting so returning visitors cannot disguise an expensive first introduction.',
        ],
        steps: [
          'Define a qualified lead before launch. For a venue, that might mean a reachable organiser with a suitable guest count and an available date.',
          'Size the test. In an illustrative 20-day trial, 12 qualified enquiries at a target media cost of US$50 each allow US$600 in spend, averaging US$30 a day.',
          'Compare two openings with the same offer and form for new prospects. Exclude recent visitors from prospecting if you run a separate retargeting campaign. Give that campaign its own allowance.',
          'Let the team follow up each lead. Divide each campaign’s spend by its qualified leads, then compare booked revenue with spend. Include management and production when checking profit.',
        ],
        links: [['Estimate Facebook Ads costs', '/tools/facebook-ads-cost-calculator'], ['Check return on ad spend', '/tools/roas-calculator'], ['Plan your first month', '/plan']],
      },
      {
        heading: 'How to lower your Facebook Ads cost per lead',
        body: [
          'Test a creative hook that shows the result a buyer wants, then compare an instant form with a landing page using the same offer. Ask one question that identifies a suitable buyer. Judge each version by qualified enquiries after follow-up and avoid premature edits based on a few early clicks.',
          'For a venue tour, open with the room set up for a particular guest count. Ask for the event date on both forms. An instant form saves typing, while a page can explain capacity and hire conditions. Keep the response time consistent and record why each unsuitable enquiry fell through.',
        ],
        links: [['Compare Meta Ads pricing', '/compare/meta-ads-pricing'], ['Read the Meta Ads guide', '/guides/meta-ads'], ['See partner pricing', '/pricing'], ['View pricing in Markdown', '/pricing.md']],
      },
    ],
    faqs: [
      ['Do Facebook and Instagram need separate advertising budgets?', 'You can use a shared campaign budget for Facebook and Instagram placements. Review the placement breakdown alongside qualified enquiries before splitting spend. Check that your creative works in each placement and that your team can follow up the enquiries promptly in each market.'],
      ['What is a good cost per Facebook lead for my business?', 'Multiply the amount you can spend acquiring a customer by the share of leads that become paying customers. That gives you an upper limit per lead. Deduct the management and production cost allocated to each lead before comparing the balance with the CPL in Ads Manager.'],
      ['Are Facebook instant forms cheaper than website leads?', 'Instant forms can reduce the effort of submitting an enquiry, but a lower submission cost can hide unreachable contacts. Compare the same offer through both routes, give each lead the same follow-up period and divide spend by the number of people who qualify for a quote.'],
      ['When should I stop a Facebook ad test?', 'Stop immediately if tracking fails, the offer expires or the campaign reaches your agreed spending limit. Otherwise, review results at the planned checkpoint after leads have had time to respond. If too few leads qualify to compare the ads confidently, record the result as inconclusive.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [sources.forms, sources.creative, sources.tests],
  },
  {
    category: 'compare',
    slug: 'google-ads-vs-meta-ads',
    title: 'Google Ads vs Meta Ads',
    description: 'Choose between Google Search and Facebook or Instagram ads using buyer intent, creative requirements and cost per completed job.',
    intro: 'A broken air conditioner and a planned upgrade can put the same technician to work. The first customer may be searching for help right now. The second may need to see how a quieter system would fit a bedroom. That difference is a better starting point for choosing a channel than the price of a click.',
    sections: [
      {
        heading: 'When Google Search is the stronger first test',
        body: [
          'Choose Search when people already know what to ask for and you can meet that request. A search for “air conditioner repair near me” gives you a service, a location signal and a reason to make the next step obvious. A clear repair page and a working phone line matter immediately.',
          'Review the searches you can afford to serve. If most available work is too far away, too small or outside your specialties, a high volume of searches does little for the business. This comparison covers Google Search specifically. Other Google Ads formats reach customers in different ways.',
        ],
      },
      {
        heading: 'When Facebook or Instagram deserves the budget',
        body: [
          'Choose Meta when a demonstration can bring a purchase forward. Show where a replacement unit fits, what the installation involves and what determines the quote. Invite interested homeowners to request an assessment through a form, call or message.',
          'This approach asks more of the person making the ad. You need examples that make sense to someone who was doing something else a moment ago. It also helps to have a follow-up process for people who are interested but still considering their options.',
        ],
      },
      {
        heading: 'Compare a paid invoice on each side',
        body: [
          'Imagine US$900 of media on each platform. Search brings 18 inquiries and six paid jobs. Meta brings 45 inquiries and five paid jobs. That puts Search at $50 per inquiry and $150 per job. Meta costs $20 per inquiry and $180 per job.',
          'Now allow for job mix. If each repair contributes $250 before marketing and each upgrade contributes $600, six repairs leave $600 after media while five upgrades leave $2,100. The jobs are different, so those figures cannot establish which platform works better for the same offer. They do show why margin belongs in the decision.',
        ],
      },
      {
        heading: 'Design a fair comparison',
        body: [
          'If you can only fund one meaningful test, start with the channel that fits how the last few good customers found you. When both channels run, one buyer can see an Instagram ad and later search the business name. Count the sale once in your records.',
        ],
        steps: [
          'Use the same offer, service area, qualification rules and follow-up standard for a direct comparison.',
          'Keep a unique inquiry or order ID and record any known earlier contact with the business.',
          'Allow both groups the same time to convert. Compare completed work after media, creative and management costs.',
          'If the result depends on a single large order, show the comparison with and without that order before changing the budget.',
        ],
      },
    ],
    faqs: [
      ['Which platform is cheaper?', 'The answer depends on what you buy. For a service business, divide all acquisition costs by new paying customers on each channel. Check the contribution from those customers as well as the cost.'],
      ['Should I split a small budget equally?', 'An equal split is useful only if both sides have enough spend and time to produce a useful comparison. Test one offer first when splitting the budget would leave each side with too little evidence.'],
      ['How much is management for both?', 'Add the quoted Google Ads and Meta Ads fees to your two media budgets. Check whether both quotes include tracking setup so you can spot overlapping work.'],
    ],
    sources: [sources.search, sources.forms, sources.leads, sources.tests],
    tool: 'booked-job-calculator',
    channels: ['google', 'meta'],
  },
  {
    category: 'compare',
    slug: 'google-ads-vs-seo',
    title: 'Google Ads vs SEO',
    description: 'Decide whether to pay for search traffic, improve organic pages or combine both using your deadlines, sales cycle and break-even point.',
    intro: 'If you have an empty installation slot next week, a Search campaign can put an offer in front of potential buyers while that slot is still available. If your team answers the same installation question every day, a useful page could keep helping buyers long after that week has passed.',
    sections: [
      {
        heading: 'Start with the deadline',
        body: [
          'Google Search ads compete for paid placements when searches match your targeting. You can change the budget, pause a campaign or advertise a time-limited offer. Showing an ad still depends on eligibility, competition and demand.',
          'SEO improves the pages people can find in unpaid results. Google needs to discover and process those changes, and the effect can vary over time. Buying Google Ads gives you no special treatment in organic rankings.',
        ],
      },
      {
        heading: 'Decide what the first investment needs to prove',
        body: [
          'Choose paid search when the question is whether a particular offer can win customers at a sustainable cost. Use a dedicated page and track qualified leads through to sales. A campaign with lots of relevant clicks and no inquiries gives you a reason to investigate the offer before expanding it.',
          'Choose SEO when evidence already points to an information gap. A product category getting impressions for “will it fit” questions could benefit from a compatibility table. A service page with steady visits could answer a recurring pricing question and make it easier to request a quote.',
        ],
      },
      {
        heading: 'Give both options a common time horizon',
        body: [
          'Take a hypothetical six-month period. At US$800 in monthly media and $299 in management, Search costs $6,594. Six months of SEO at $299 plus a one-off $600 website change costs $2,394. At $300 contribution per new customer before marketing, Search needs 22 additional customers and SEO needs eight to cover those costs.',
          'Use those counts as break-even targets. Actual sales will depend on demand and execution. Put each cost and completed sale in the month it occurs. A business that needs cash now may struggle to wait for a later payoff. If an improved page keeps earning after month six, record those sales and the cost of keeping it current.',
        ],
      },
      {
        heading: 'Use each channel to improve the other',
        body: [
          'Bring together paid search terms, organic queries and the questions sales staff hear. A phrase that produces good paid customers can suggest a useful page. The sales conversation tells you which details that page should cover. Organic rankings and profitability still need their own evaluation.',
        ],
        steps: [
          'Choose one service where you have capacity and a reliable estimate of job margin.',
          'Fix broken forms, confusing offers and missing information before sending more people to the page.',
          'Report paid and organic activity separately, then reconcile both against unique new customers.',
          'Review searches for your own name separately so existing demand does not obscure the cost of reaching new buyers.',
        ],
      },
    ],
    faqs: [
      ['Does advertising improve my organic ranking?', 'Google says buying ads has no effect on inclusion or ranking in organic search. Paid search can help you learn which offers and language customers respond to.'],
      ['Can I stop ads once I rank organically?', 'Try a measured reduction on a specific set of searches. Compare total qualified business before and after, allowing for seasonality and changes in demand. Keep an eye on inquiries you may lose as well as media savings.'],
      ['What does it cost to manage both?', 'Add Google Ads management, media spend and the cost of SEO over the same period. Include setup, content and any development work your site needs.'],
    ],
    sources: [sources.search, sources.starter, sources.seo, sources.performance],
    tool: 'seo-roi-calculator',
    channels: ['google', 'seo'],
  },
  {
    category: 'compare',
    slug: 'google-ads-management-cost',
    title: 'Google Ads management cost per month and pricing models',
    dateModified: '2026-12-30',
    description: 'Compare monthly Google Ads management fees by flat rate, percentage or hours. Calculate setup, ongoing costs and ad spend separately, with an Australian GST checklist.',
    intro: 'What will you pay each month to manage Google Ads, and how much goes to Google? An illustrative US$299 management fee plus US$1,000 in clicks costs US$1,299 before taxes or extras. Use the same split to check a quote or price your own management work.',
    sections: [
      {
        heading: 'How much does Google Ads management cost per month?',
        body: [
          'Google Ads management can cost a flat monthly fee, a percentage of advertising spend or an hourly rate. For example, an illustrative US$299 monthly fee stays fixed within the quoted scope. A percentage fee changes with spend. Add the advertising budget separately in each case.',
        ],
        table: {
          caption: 'How to compare monthly management quotes',
          headers: ['Fee model', 'Monthly calculation', 'What to check'],
          rows: [
            ['Flat monthly fee', 'Agreed fee for the scope of work', 'Which campaigns and reporting tasks are included?'],
            ['Percentage of ad spend', 'Billable spend multiplied by the agreed rate', 'Does a minimum, cap or higher spend tier change the fee?'],
            ['Hourly', 'Hours worked multiplied by the hourly rate', 'Who approves extra hours for setup or troubleshooting?'],
          ],
        },
        links: [['Compare channel pricing', '/pricing'], ['Plan your campaigns', '/plan'], ['Compare flat and percentage fees', '/compare/flat-fee-vs-percentage-of-ad-spend']],
      },
      {
        heading: 'How can an Australian business calculate total Google Ads management fees per month?',
        body: [
          'Calculate monthly management fees in Australian dollars by adding the base charge, any spend-linked adjustments and recurring extras such as call reporting. Confirm the GST-inclusive total with the provider. Keep setup costs on the first invoice and Google advertising spend on a separate line.'
        ],
        steps: [
          'Apply the quoted rate to the agreed billable spend or hours, checking minimums and caps. Use the quoted monthly amount for a fixed fee.',
          'Add separately billed recurring work. For weekly charges, multiply by 52 and divide by 12 to estimate a monthly average.',
          'Check whether GST is already included on each line. Request an itemised first invoice and an ongoing monthly total before adding your Google budget.'
        ],
        links: [['Interview a Google Ads consultant', '/guides/how-to-hire-a-google-ads-consultant'], ['Compare Australian Google Ads agency costs and inclusions', '/guides/google-ads-agency-cost-australia']]
      },
      {
        heading: 'Separate the charges on the quote',
        body: [
          'Media spend buys advertising through Google. Management pays a person or team to work on the account. Google’s third-party transparency policy covers how providers disclose management fees and distinguish them from the amount charged by Google.',
          'Ask the provider to show a first-month estimate and a normal ongoing month in the same currency. Keep one-time work separate so you can see both the initial cash requirement and the recurring cost.',
        ],
        steps: [
          'Write down the planned media budget and who will receive the platform invoice.',
          'Confirm the monthly fee, any minimum and whether the fee changes with spend.',
          'Ask about setup, conversion tracking, call reporting, landing pages and creative. Record any separate charges in writing.',
          'Check the billing currency, applicable taxes and what happens to fees when campaigns pause.',
        ],
      },
      {
        heading: 'Work out the price per new customer',
        body: [
          'Using the US$1,299 example, suppose 30 enquiries produce six new customers. The media cost per enquiry is $33.33. Including management raises it to $43.30. The customer acquisition cost for those two expenses is $216.50.',
          'At $300 contribution per customer before marketing, five customers cover the two charges. Six customers leave $501 for other overhead and profit. At only four customers you would be $99 short. Replace the job count and margin with figures from a group of leads that has finished buying.',
        ],
      },
      {
        heading: 'Measure the extra value of hiring someone',
        body: [
          'If you already spend $1,000 and intend to keep doing so, hiring a manager adds an illustrative US$299. At $150 contribution per extra job, two more jobs cover that fee by $1. Compare against the results you could reasonably expect running the account yourself.',
          'Count time savings separately. If managing campaigns takes four hours a month, the fee works out to $74.75 per hour freed up, assuming all four hours disappear. Include the time you will still spend approving changes and reviewing results.',
        ],
      },
      {
        heading: 'Ask to see one real decision',
        body: [
          'Give each provider the same situation. “We had 25 enquiries last month. Ten were outside our area and five were repeat customers. What would you look at first?” A useful answer should connect location settings, actual searches and your lead records to a specific action you can verify.',
          'Ask who can approve higher spend and how you will see changes. Keep access to your own account so you can compare the provider’s report with Google’s numbers.',
        ],
      },
    ],
    faqs: [
      ['Does the example fee include clicks?', 'The illustrative US$299 monthly fee covers management of one channel. Google charges separately for advertising. To estimate your total monthly outlay, add your planned Google Ads spend to the management fee, then check the quote for any additional work and applicable taxes.'],
      ['What happens if I add another channel?', 'Ask for a separate quote covering the extra work. Check which tasks overlap, particularly conversion tracking and reporting. Allow for creative production or website changes, then set aside a separate advertising budget for each paid platform you plan to use.'],
      ['Is management worth it on a small budget?', 'Management is worth considering when the extra profit or time saved can cover the fee. Divide the monthly fee by the contribution from one extra customer and round up. If that many additional sales would exceed your capacity, focus on improving the existing campaign yourself.'],
    ],
    sources: [auSources.fees, auSources.budget, auSources.access, auSources.pricing],
    tool: 'google-ads-budget-calculator',
    channels: ['google'],
  },
  {
    category: 'compare',
    slug: 'flat-fee-vs-percentage-of-ad-spend',
    title: 'Flat fee vs percentage of ad spend',
    description: 'Compare fixed and percentage management fees with a crossover calculation, minimum charges and a seasonal budget example.',
    intro: 'Divide the fixed monthly fee by the percentage written as a decimal. An illustrative US$299 flat fee and a hypothetical 15% fee cost the same at about US$1,993.33 in monthly ad spend. That shortcut works when the percentage plan has no minimum, cap or base fee and the scope is equivalent.',
    sections: [
      {
        heading: 'Price three different months',
        body: [
          'A flat fee stays the same within the agreed scope. A percentage moves with the amount used for billing. For a seasonal business, the cheapest structure in the slow month may cost more over the full year.',
          'At a hypothetical 15%, $800 of monthly media costs $120 to manage, $2,000 costs $300 and $5,000 costs $750. At an illustrative US$299 flat fee, the management bill for those three months totals $897. The percentage bills add up to $1,170. That is a $273 difference for the same $7,800 of media.',
        ],
      },
      {
        heading: 'Look for the minimum and the base fee',
        body: [
          'If a proposal says “15% with a $250 minimum,” the $800 month costs $250 to manage. The minimum replaces the lower figure. If it says “$250 plus 15%,” the same month costs $370. A single word changes the bill by $120.',
          'For a base fee plus a percentage, subtract the base from the flat fee before dividing by the percentage. A $99 base plus 10% meets an illustrative US$299 flat fee at $2,000 of media. If a proposal has tiers, run each month through the actual schedule.',
        ],
      },
      {
        heading: 'Check what changes when spend doubles',
        body: [
          'Doubling the budget on one campaign can be a small operational change. Opening another country with a new currency, offer and creative library can require substantial work at the same budget. Ask each provider how those two situations would be priced.',
        ],
        steps: [
          'Confirm whether the percentage applies to budgeted spend or actual billed media and how credits are treated.',
          'List the accounts, countries, campaigns, creative work and reporting covered at each price.',
          'Ask which changes need your approval and what happens when the business pauses advertising.',
          'Request a total for your quietest month, busiest month and expected year using the same scope.',
        ],
      },
      {
        heading: 'Put the fee difference in business terms',
        body: [
          'At $5,000 of spend the example percentage fee is $451 higher. If each additional sale contributes $200 before marketing, that provider would need to deliver the equivalent of three extra sales to cover the difference, assuming everything else stays equal.',
          'A provider may also save you production costs or staff time. Estimate those benefits separately and ask for evidence of the extra work. Keep media spend separate in both quotes.',
        ],
      },
    ],
    faqs: [
      ['Is 15% the going rate?', 'It is an example chosen to make the comparison easy to follow. Use the actual percentage, minimum and exclusions from your quote.'],
      ['Which option suits unpredictable spend?', 'A fixed fee makes the management bill more predictable. A percentage can fall during quieter periods if the agreement has a low minimum. Price both against your expected monthly spending pattern.'],
      ['Does a flat fee make budget increases free?', 'A fixed management fee may stay unchanged within scope, but the extra media still costs money. Confirm any account, spend or scope limits before increasing the budget.'],
    ],
    sources: [sources.fees, sources.budget],
    tool: 'booked-job-calculator',
    channels: ['google', 'meta'],
  },
  {
    category: 'compare',
    slug: 'agency-vs-freelancer',
    title: 'Marketing agency vs freelancer',
    description: 'Compare an agency and a freelancer on day-to-day ownership, specialist coverage, total cost and what stays with your business.',
    intro: 'Ask who would investigate if the website stopped sending leads on a Friday afternoon. Then ask who would fix the form, check for missed inquiries and tell you it was working again. The answers reveal more about the service than the size of the team.',
    sections: [
      {
        heading: 'Match the hire to the work you have',
        body: [
          'A freelancer can be a strong choice when one skill is missing. A retailer with a developer and photographer might need an experienced Google Ads specialist who can work directly with both. Ask how many hours they have available and who covers planned absences.',
          'An agency can make sense when you need several people to coordinate. For a launch involving search ads, video, landing pages and measurement, name the person accountable for each part. Check which specialists are actually included in the proposed fee.',
          'A single specialist with trusted partners may cover more ground than a large agency selling a narrow package. Insist on meeting the person doing the work before deciding.',
        ],
      },
      {
        heading: 'Give both candidates the same brief',
        body: [
          'Use a short example from your own business with identifying customer details removed. For instance, “We can fit six extra installations a month. We get good calls for repairs but very few installation quotes. What would you check before asking us for more budget?”',
        ],
        steps: [
          'Ask which records they need to distinguish repair leads from installation leads.',
          'Have them name the first change they would test and what result would make them reverse it.',
          'Request an example report with customer details removed. Look for costs, business outcomes, unresolved questions and the next decision.',
          'Ask who handles urgent issues, who can approve spend and which skills would require a separate quote.',
        ],
      },
      {
        heading: 'Add the work you will still have to do',
        body: [
          'For an illustrative comparison, suppose a specialist quotes US$450 a month and needs four hours of your time. A team quotes $650 and needs one hour. If you value the time at $75 an hour, the first option uses $750 of combined resources and the second uses $725.',
          'The cash bills are still $450 and $650. The value of your time only matters to this comparison if you can put the saved hours to good use. Add any production, software and development costs each candidate leaves out.',
        ],
      },
      {
        heading: 'Agree on the handover before the first change',
        body: [
          'Keep business-controlled access to your advertising accounts, website, analytics and source materials. Give each person the level of access their work requires. Check who owns commissioned files, what can be reused and how to retrieve the latest version.',
          'Ask for a handover list covering active campaigns, budgets, tracking, unpublished work, account permissions and outstanding bills. A good test is whether someone else could safely operate the account the following morning.',
        ],
      },
    ],
    faqs: [
      ['Is a freelancer always less expensive?', 'Compare the same deliverables and include your own coordination time, external specialists and backup coverage. Either model can be cheaper for a particular brief.'],
      ['Can one person handle Google Ads, Meta Ads and SEO?', 'A generalist may be a good fit for a focused account. Ask for a concrete example of their work in each area and clarify who handles specialist tasks such as site development or video production.'],
      ['How should I judge the first review?', 'Check whether the person can show what changed, how tracking was tested, what remains uncertain and which decision requires your input. Compare the work with the original brief.'],
    ],
    sources: [sources.access, sources.fees, sources.seo],
    tool: 'booked-job-calculator',
    channels: ['google', 'meta', 'seo'],
  },
  {
    category: 'compare',
    slug: 'seo-pricing',
    title: 'How much does SEO cost?',
    description: 'Compare SEO audits, projects and monthly retainers, estimate implementation costs and decide how much extra business would justify the work.',
    intro: 'To compare SEO quotes, choose one page on your website and ask each provider what they would investigate, who would make the changes and how you would know whether the work helped.',
    dateModified: '2026-12-31',
    sections: [
      {
        links: [
          ['Compare Australian SEO quotes', '/guides/how-much-does-seo-cost-australia'],
          ['Prepare a brief for an SEO consultant', '/guides/how-to-hire-an-seo-consultant'],
          ['Scope ecommerce SEO services', '/guides/ecommerce-seo-services'],
          ['Check a local SEO package', '/guides/local-seo-services'],
        ],
        heading: 'Choose a way to buy the work',
        body: [
          'An audit is useful when you have someone ready to implement changes but need help setting priorities. Ask for affected URLs, examples, likely impact, effort and a way to check each fix.',
          'A project suits a defined change such as moving a store to a new platform. Agree on the pages covered, redirect checks, testing before release and who monitors the site afterward.',
          'Ongoing work suits a business that can keep improving its website. Ask which decisions the provider will make each month, what will be published or changed and which people on your side need to contribute.',
        ],
      },
      {
        heading: 'Separate advice from implementation',
        body: [
          'Consider a store where a product filter creates hundreds of similar URLs. A recommendation to address duplicates is one deliverable. Deciding which filtered pages shoppers need, changing the template and checking the resulting pages are separate tasks. Get each assigned to a person.',
        ],
        steps: [
          'Ask for a sample finding with the affected page, proposed fix and reason it matters.',
          'Mark who writes, approves, uploads and tests each change. Check whether development or photography costs extra.',
          'Agree on access to Search Console and analytics, a record of changes and a way to reverse a release if needed.',
          'Get separate totals for the first month, an ordinary month and any one-off projects.',
        ],
      },
      {
        heading: 'Calculate the sales needed to cover the work',
        body: [
          'Suppose you plan for three months of service at an illustrative US$299 per month and a separately quoted $450 developer task. The total is $1,347. At $90 contribution per extra order after product, shipping and other variable costs, 15 additional orders would cover the investment.',
          'If 2% of comparable organic visits become orders, 15 orders would require about 750 additional visits at the same rate. A better product page might also convert existing visitors more often. Model those two effects separately so you do not count the same order twice.',
          'Three months is a budgeting example. Search visibility can take longer to change. Compare actual incremental contribution with all costs over a period that fits the buying cycle, and include ongoing costs if you extend the project.',
        ],
      },
      {
        heading: 'Recognize a proposal worth questioning',
        body: [
          'Ask a provider promising a specific ranking to explain what they control. Google cautions against guaranteed first-place rankings. A proposal for a large number of pages should explain what each will help a visitor do and how factual details will be checked.',
          'For recurring work, ask to review a small selection of changed pages alongside search queries, qualified inquiries and orders. A report showing only an overall visibility score gives you little help deciding what to fund next.',
        ],
      },
    ],
    faqs: [
      ['Does Google charge for organic listings?', 'Google does not charge for inclusion in ordinary organic search results. SEO fees pay for work such as research, writing, technical improvements and measurement. Check exactly which tasks your quote covers. Ask who publishes the changes and how you can verify them.'],
      ['How do I compare a fixed project with a retainer?', 'Choose the same evaluation period. Add implementation, review and maintenance costs to both quotes and compare the work that will actually be live by the end of that period. Include the time your staff spend approving changes and checking results.'],
      ['Should I buy a certain number of articles every month?', 'Start with the decisions customers need help making. Improving a product category or fixing a page that cannot be indexed may have a stronger business case than publishing another article. Ask which customer question each proposed article will answer and where readers should go next.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [sources.seo, sources.starter, sources.performance, sources.spam],
    tool: 'seo-roi-calculator',
    channels: ['seo'],
  },
  {
    category: 'compare',
    slug: 'meta-ads-pricing',
    datePublished: '2026-12-22',
    dateModified: '2026-12-31',
    title: 'Meta Ads pricing explained — how Facebook charges for ads',
    description: 'How much do Meta ads cost per month? Check how Facebook and Instagram bill for delivery, reconcile ad spend and add management fees to your monthly total.',
    intro: 'Meta has no single monthly price for Facebook or Instagram ads. To check what a month cost, start with the amount spent in Ads Manager for those dates. Then match it to billing activity and add management and production separately. Your reported cost per click can differ from the event you paid for.',
    sections: [
      {
        heading: 'How does Facebook charge for ads?',
        body: [
          'Facebook uses an auction to decide which ads to show. Your ad set’s billing event determines when you incur a charge, for example when someone sees your ad or clicks its link. Meta weighs the bid, estimated likelihood of action and ad quality when comparing competing ads.',
          'Check the billing event alongside the performance goal. For example, an ad set can aim for link clicks while you pay for impressions. Dividing spend by link clicks gives an average cost per link click in either case. That figure alone cannot tell you which event triggered a charge.',
        ],
        table: {
          caption: 'Meta billing events where available for your ad set',
          headers: ['Billing event', 'When a charge accrues', 'What to check'],
          rows: [
            ['Impressions', 'Meta shows the ad, even if nobody clicks', 'Compare spend per thousand impressions (CPM) with the enquiries those impressions produced'],
            ['Link clicks', 'Someone clicks the link in the ad', 'Check how many clicks become landing page views before counting enquiries'],
            ['Clicks (all)', 'Someone clicks anywhere on the ad', 'Separate link clicks from other interactions when estimating website traffic'],
          ],
        },
        links: [['Plan a monthly Facebook budget', '/guides/how-much-do-facebook-ads-cost'], ['Compare Instagram boosts and placements', '/guides/how-much-do-instagram-ads-cost'], ['Estimate Facebook advertising costs', '/tools/facebook-ads-cost-calculator']],
      },
      {
        heading: 'How much do Facebook ads cost per month on a shared Meta bill?',
        body: [
          'To isolate Facebook ad spend, select the month in Ads Manager and break down the amount spent by platform. Read the Facebook row and keep Instagram and other placements separate. Compare the full account total with billing activity before allocating shared creative costs or a management invoice.',
          'In an illustrative month, a campaign spends US$640 on Facebook and US$360 on Instagram. The media cost is US$1,000. Adding the Facebook row to the campaign total would count US$640 twice. If a payment covers delivery from an earlier month, record the difference when reconciling your bank statement.',
        ],
        steps: [
          'Match the account, currency, reporting dates and time zone across the reports.',
          'Add spend across platforms and compare it with the account total, including any other campaigns that ran during the month.',
          'Check payment dates, opening and closing balances, taxes and credits before investigating a discrepancy.',
          'Report media spend by platform and list shared fees once. Document any allocation you use to estimate the full cost of Facebook alone.',
        ],
      },
      {
        heading: 'How much does Meta Ads management cost each month?',
        body: [
          'Monthly management depends on the work you need and how the provider charges. Compare fixed quotes with hourly rates and percentage fees at your planned spend. Ask who supplies creative assets, checks lead quality and reviews the budget. Allow for payments to Meta separately.',
        ],
        table: {
          caption: 'Monthly management options, excluding ad spend',
          headers: ['Who manages the ads?', 'How to budget', 'What to check'],
          rows: [
            ['Self-managed', 'Allow for staff time and software', 'Who checks lead quality and adjusts budgets?'],
            ['Freelancer', 'Use the quoted hours and rate or project fee', 'Does the quote cover ongoing reviews?'],
            ['Percentage-of-spend agency', 'Multiply spend by the agreed rate', 'Check minimum fees and rate bands'],
            ['Traditional agency retainer', 'Use the monthly quote plus approved extras', 'Check creative revisions and reporting'],
            ['Flat-fee specialist', 'Allow for the agreed monthly scope', 'Which assets and placements does the quote cover?'],
          ],
        },
        links: [['Explore Meta Ads management', '/meta-ads-management'], ['Compare partner pricing', '/pricing']],
      },
      {
        heading: 'How do Meta ad spend and management fees stay separate?',
        body: [
          'Pay Meta directly for advertising through your business ad account and record the management invoice separately. For this example, add an illustrative US$299 management fee to the amount you expect Meta to bill each month, then allow for applicable taxes and separately agreed work.',
          'Reconcile the platform charges against the same campaign dates as the management invoice. If someone quotes a single monthly total, ask how much of it will reach Meta.',
        ],
        table: {
          caption: 'Illustrative monthly cash outlay before taxes and separately agreed work',
          headers: ['Paid to Meta', 'Management', 'Monthly total'],
          rows: [
            ['US$500', 'US$299', 'US$799'],
            ['US$1,000', 'US$299', 'US$1,299'],
            ['US$2,500', 'US$299', 'US$2,799'],
            ['US$5,000', 'US$299', 'US$5,299'],
          ],
        },
        links: [['Model your Facebook Ads budget', '/tools/facebook-ads-cost-calculator']],
      },
      {
        heading: 'What extra costs belong in a Facebook and Instagram Ads budget?',
        body: [
          'Allow for the work needed to turn an ad response into a booking. That can include photography, video production, landing page changes, conversion tracking and staff time to follow up enquiries. Ask who will test ad copy and creative using your assets. Confirm any production or development costs separately.',
          'Use these checks before signing a quote.',
        ],
        steps: [
          'Separate the platform budget, management fee, taxes and one-off charges.',
          'List the images and footage you already own. Ask who supplies replacements and what needs a separate quote.',
          'Walk through the landing page or instant form. Confirm who tests tracking and fixes broken submissions.',
          'Name the person who calls each lead and records whether the job was booked. Confirm account access and handover terms.',
        ],
        links: [['Compare Google Ads fees', '/compare/google-ads-management-cost'], ['Compare SEO pricing', '/compare/seo-pricing']],
      },
      {
        heading: 'How do you calculate break-even Meta Ads cost per lead?',
        body: [
          'Multiply the contribution from a completed job by the share of leads that become paid jobs. That gives the break-even cost per lead before overheads. Compare it with total acquisition costs divided by unique leads. Set a lower target to leave room for overheads and profit.',
          'Illustrative example. US$1,000 in ad spend plus US$299 in management comes to US$1,299 for the month. Suppose 20 leads produce four booked jobs, all completed and paid. That works out to US$64.95 per lead and US$324.75 per job.',
          'If each job contributes US$350 after labour and materials, the break-even allowance is US$350 × 4 ÷ 20 = US$70 per lead. Only US$101 remains across all four jobs for overheads and profit. A cancelled booking would wipe out that margin.',
        ],
        links: [['Check cost per booked job', '/tools/booked-job-calculator'], ['Build a 30-day plan', '/plan']],
      },
    ],
    faqs: [
      ['Do Facebook and Instagram count as two channels?', 'Facebook and Instagram are placements you can use in the same Meta campaign. Ask whether the management quote covers both placements, including creative variations and reporting. Check the breakdown by placement before deciding whether to split the budget or change the ads.'],
      ['Is US$500 a recommended starting budget?', 'US$500 is an illustrative advertising budget. Set a test limit using the contribution from a completed job, the share of enquiries that become bookings and the cash you can spare while waiting for payment. Allow room for management fees before committing money to Meta.'],
      ['Will my management fee rise if I increase ad spend?', 'A percentage fee generally rises as spend increases. A flat fee can stay the same within the agreed scope. Check for minimum charges, spending bands and extra creative work before increasing the budget. You still pay Meta for the additional advertising.'],
      ['Why is my cost per lead higher than the figure in Ads Manager?', 'Your cost per lead can be higher if you include management fees or remove duplicate and invalid enquiries. Match the campaign dates and lead definition first. Then divide advertising spend alone by the same lead count before adding fees and filtering for qualified enquiries.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [
      ['Meta for Business · Ad auctions', 'https://secure.facebook.com/business/ads/ad-auction'],
      ['Meta · Auction bids, estimated action rates and ad quality', 'https://business.secure.facebook.com/business/m/small-business/am-advertiser-success-center/ad-creation'],
      ['Meta Marketing API · Billing events and optimisation goals', 'https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-placement/'],
      sources.forms, sources.creative,
    ],
    tool: 'facebook-ads-cost-calculator',
    channels: ['meta'],
  },
  {
    category: 'compare',
    slug: 'meta-ads-vs-seo',
    datePublished: '2026-12-22',
    title: 'Meta Ads vs SEO: which channel fits first?',
    description: 'Compare Meta Ads and SEO on speed, demand capture, ongoing costs and payback period, with an illustrative side-by-side example for small businesses.',
    intro: 'A customer might discover a garden makeover in an Instagram feed, then search for a local landscaper weeks later. Which part of that decision can your business influence first?',
    sections: [
      {
        heading: 'What is the main difference between Meta Ads and SEO?',
        body: [
          'Meta Ads puts an offer in front of people browsing Facebook and Instagram. SEO helps people find your website when they search for something you offer. Choose based on whether customers need to see the idea first or already have a specific question they want answered.',
        ],
        table: {
          caption: 'How the channels work and what each requires',
          headers: ['Decision', 'Meta Ads', 'SEO'],
          rows: [
            ['Demand type', 'Introduce an offer while people browse', 'Answer existing search demand'],
            ['Speed to first enquiries', 'Enquiries can start once ads run', 'Discovery and indexing take time. Enquiries may follow later'],
            ['Costs to allow for', 'Ad spend, creative production and management', 'Technical fixes, content and ongoing reviews'],
            ['Creative and content', 'Images, footage, copy and a response path', 'Useful pages, technical access and subject expertise'],
            ['Compounding effect', 'Test findings can inform later campaigns. Paid delivery stops when paused', 'Useful pages can keep attracting searches as you improve the site'],
            ['Best fit', 'A visual offer with a clear next step', 'Recurring questions about services, products or locations'],
          ],
        },
        links: [['Explore Meta Ads management', '/meta-ads-management'], ['Explore SEO management', '/seo']],
      },
      {
        heading: 'When should you start with Meta Ads instead of SEO?',
        body: [
          'Start with Meta Ads when an offer has a short selling window, customers can recognise its value in a photo or video, and your team can follow up promptly. A paid test also suits a new service that prospective customers may struggle to describe in a search.',
          'For a garden makeover, show the finished space and explain which suburbs you serve. Ask for the suburb and preferred start date on the enquiry form. Review how many requests fit your work calendar before increasing spend.',
        ],
        links: [['Estimate Facebook Ads costs', '/tools/facebook-ads-cost-calculator'], ['Compare Google Ads and Meta Ads', '/compare/google-ads-vs-meta-ads']],
      },
      {
        heading: 'When does SEO deliver better long-term value than Meta Ads?',
        body: [
          'SEO can deliver better long-term value when customers repeatedly search for the same service and a useful page can help many of them decide. The investment pays back when the cumulative contribution from additional paid jobs covers the cost of improving and maintaining those pages.',
          'Check Search Console for queries that bring people to a general page. If customers then call to ask about drainage, access or project stages, answer those questions on the relevant service page. Track enquiries from that page through to completed work.',
        ],
        links: [['Estimate SEO payback', '/tools/seo-roi-calculator'], ['Compare Google Ads and SEO', '/compare/google-ads-vs-seo']],
      },
      {
        heading: 'How do you compare Meta Ads and SEO on a real budget?',
        body: [
          'Compare six months of management fees, advertising spend and implementation costs against the contribution from jobs won over the same period. Track the month each job pays back its acquisition cost. Give later enquiries time to convert before deciding which channel earned more for the business.',
          'Illustrative six-month budget. Assume US$1,000 a month in ad spend whenever Meta Ads runs. The totals exclude taxes and separately agreed work. Add your own production and website quotes before committing.',
        ],
        table: {
          caption: 'Illustrative six-month outlay in USD',
          headers: ['Plan', 'Management', 'Meta ad spend', 'Total'],
          rows: [
            ['Meta Ads alone', '6 × US$299', 'US$6,000', 'US$7,794'],
            ['SEO alone', '6 × US$299', 'US$0', 'US$1,794'],
          ],
        },
        steps: [
          'Choose one service and agree on what qualifies as an enquiry across both channels.',
          'Tag ad links and record the first known source and landing page for each enquiry.',
          'Match calls and forms to a single customer record so a return visit through search does not count as another job.',
          'Each month, subtract cumulative spend from the contribution on paid jobs. Review outstanding quotes separately.',
        ],
        links: [['Check partner pricing', '/pricing'], ['Plan your first month', '/plan']],
      },
    ],
    faqs: [
      ['Can I run Meta Ads while waiting for SEO work to take effect?', 'Yes. Use a separate ad budget and keep a record of page changes so you can interpret changes in enquiry quality.'],
      ['Does paying for Meta Ads improve Google rankings?', 'Buying Meta ads does not buy organic placement on Google. You can use questions from ad responses to improve your website.'],
      ['How much does adding SEO to Meta Ads cost?', 'Add the SEO quote, setup and any development costs to your existing Meta budget. Convert weekly and monthly charges to the same period first.'],
      ['Is six months a guaranteed payback period?', 'No. Six months is an illustrative budgeting window. Payback depends on costs, job margins and how long customers take to book and pay.'],
    ],
    sources: [sources.forms, sources.creative, sources.starter, sources.performance],
    tool: 'seo-roi-calculator',
    channels: ['meta', 'seo'],
  },
  {
    category: 'compare',
    slug: 'in-house-marketing-vs-agency',
    datePublished: '2026-12-22',
    dateModified:'2027-01-02', sourcesAccessed:'2 January 2027',
    title:'In-house marketing vs agency — costs and when to combine both',
    description:'Compare salary, tools, agency fees, production and staff time. Decide which tasks to keep in-house, when to outsource and how to budget for a hybrid team.',
    intro:'If Monday starts with changing stock, Tuesday with briefing a photographer and Wednesday with fixing tracking, one hire may cover only part of the job. Price the whole week, including the hours your team spends approving work, before comparing a salary with an agency fee.',
    sections: [
      {
        heading: 'How do in-house, agency and flat-fee marketing compare?',
        body: [
          'An in-house marketer can work closely with sales and operations every day. An agency retainer can bring several specialists together under an agreed brief. Flat-fee management suits a business that knows which channels it needs and can supply the assets, approvals and customer feedback to run them.',
        ],
        table: {
          caption: 'Marketing responsibilities and costs, with ad spend separate in every model',
          headers: ['Decision', 'In-house marketer', 'Traditional agency retainer', 'Flat-fee specialist'],
          rows: [
            ['Monthly cash cost', 'Pay, payroll on-costs and tools', 'Quoted retainer plus approved extras', 'Fixed fee for agreed tasks'],
            ['Ramp time', 'Recruitment, notice and induction', 'Briefing, access and team scheduling', 'Scope confirmation, access and asset checks'],
            ['Channel coverage', 'Depends on the hire’s skills', 'Depends on named specialists and scope', 'Google Ads, Meta Ads and SEO'],
            ['Day-to-day work', 'Coordinate offers and work with sales', 'Deliver work against the agreed brief', 'Manage selected campaigns or prioritise SEO improvements'],
            ['Management overhead', 'Supervision, training and leave cover', 'Briefing and reviewing deliverables', 'Approving budgets and sharing lead quality'],
            ['Account ownership', 'Keep access under business email addresses', 'Confirm ownership and handover in writing', 'Your business retains ownership'],
            ['Best fit', 'Daily cross-team decisions', 'Several specialist projects', 'Defined ongoing channel work'],
          ],
        },
        links: [['Review channel services', '/services'], ['Compare management fees', '/pricing']],
      },
      {
        heading: 'What is the true cost of hiring an in-house marketer?',
        body: [
          'Start with the salary for the role you intend to fill. Add employer payroll on-costs, recruiting, software, training and supervision. Include external help for specialist gaps and leave cover. Separate the cash needed to hire someone from the ongoing monthly cost of keeping the role productive.',
          'Illustrative first-year budget. Take your actual annual salary offer and employer on-costs, then divide their sum by 12. Suppose you also allow US$1,200 for recruitment, US$600 for training and US$100 a month for software. Those items add (US$1,200 + US$600) ÷ 12 + US$100 = US$250 a month on average.',
          'Add any specialist quotes and the value of supervision time. Keep the upfront invoices in the month they fall due when planning cash flow.',
        ],
        links: [['Compare an agency with a freelancer', '/compare/agency-vs-freelancer']],
      },
      {
        heading: 'When does an agency or flat-fee subscription make more sense?',
        body: [
          'Choose an agency when a project needs several specialists working to one deadline and the quote covers their work. Choose flat-fee management when your team can supply existing pages and creative assets but needs someone to manage ads, review lead quality or improve organic search visibility.',
          'Ask each provider to describe what happens when a campaign sends customers to a broken booking form. Who can diagnose the problem, who can edit the site and who approves the repair? Check whether website builds, custom development, photography and video production cost extra.',
        ],
        links: [['See how management works', '/how-it-works'], ['Compare flat fees and percentage fees', '/compare/flat-fee-vs-percentage-of-ad-spend']],
      },
      {
        heading:'When does a hybrid team make sense?',
        body:[
          'Use a hybrid team when offers change daily but specialist work comes in bursts. Give an internal lead authority over pricing, customer feedback and approvals. Contract out a defined job such as a website build, a tracking repair or a seasonal campaign with a clear finish date.',
          'For a retailer, the store manager can flag unavailable products and approve replacements each morning. A photographer supplies a batch of images and an ads specialist checks spend and enquiries. Include the manager’s time in every option and remove duplicate software charges before comparing totals.',
        ],
        links:[['Brief a Facebook ads agency','/guides/how-to-hire-a-facebook-ads-agency'],['Specify a small business website','/guides/small-business-website-design'],['Choose who can help','/get-started']],
      },
      {
        heading: 'How do you decide which marketing model to pick first?',
        body: [
          'Pick the model that covers your most important recurring work at a cost your job margins can support. Compare each option over the same period, name the person responsible for decisions and check that your business can keep operating if the employee or provider leaves.',
        ],
        steps: [
          'List the weekly tasks. Mark which require daily access to sales, stock or scheduling decisions.',
          'Price the same scope for each option. Include staff time, tools, ad spend and any work outside the quote.',
          'Divide the monthly cost by contribution per paid job and round up to find the extra jobs needed to cover it. Check capacity.',
          'Confirm business administrator access, billing control and a handover of files, tracking and change records. Invite users individually and never send passwords.',
        ],
        links: [['Calculate booked job costs', '/tools/booked-job-calculator'], ['Build your first 30-day plan', '/plan']],
      },
    ],
    faqs: [
      ['Can an in-house marketer work with a flat-fee provider?', 'Yes. Your marketer can own offers and sales feedback while the provider manages selected channels. Agree who can change budgets and publish edits. Keep a shared change log so both sides can see when an offer changed and which adverts need replacing.'],
      ['Does marketing management include a new website?', 'Check the scope in writing. Ask for a separate breakdown of design, development, hosting and maintenance before comparing quotes. Ask who writes the pages, pays for licences and handles changes after launch. Include your own approval time in the estimate.'],
      ['How can I compare two very different agency quotes?', 'Give both providers the same list of tasks. Ask them to identify the person responsible, the output, the approval process and any separate charges for each task. Price a busy launch month and a quieter maintenance month to expose different assumptions about production.'],
      ['What should I have before a provider leaves?', 'Confirm you can sign in as an administrator, access billing and export reports. Collect agreed assets and outstanding tasks, then remove access that is no longer needed. Test the booking form and check that enquiries still arrive after supplier integrations are disconnected.'],
    ],
    sources: [sources.access, sources.seo],
    tool: 'booked-job-calculator',
    channels: ['google', 'meta', 'seo'],
  },
  {
    category: 'guides', slug: 'how-much-does-seo-cost-australia',
    title: 'How much does SEO cost in Australia?',
    hubTitle: 'SEO costs in Australia',
    description: 'Compare Australian SEO quotes including GST. See what local, multi-location and national work involves, with monthly and weekly fees calculated over three and twelve months.',
    intro: 'Basic SEO from SEO Guys starts at A$299/month inc GST. Advanced Growth costs A$299/week inc GST. The billing interval makes a big difference to your annual budget. Start with the places you serve and the changes your team can actually publish.',
    datePublished: '2026-12-30', channels: ['seo'], tool: 'seo-roi-calculator',
    sections: [
      {
        heading: 'What does an Australian SEO quote cover?',
        body: [
          'An Australian SEO quote should identify the services and locations you want to promote, the work the provider will complete and the total price including GST. Ask who will edit the website, manage the Google Business Profile and check whether enquiries turn into paying customers.',
          'Consider a Newcastle electrician who wants more switchboard upgrades. A useful proposal might include reviewing the existing service page, interviewing the electrician about what happens during an inspection, rewriting the page and checking the quote form. “Optimise target keywords” leaves the buyer guessing which of those tasks will happen.',
          'Request an Australian dollar total for the initial work and another for an ordinary billing period. Mark anything the supplier bills separately, including developer time, copy approvals and travel for photography. If quotes use different GST conventions, ask each provider for the amount payable before comparing them.'
        ],
        links: [['See what SEO management involves', '/seo'], ['Compare international SEO pricing models', '/compare/seo-pricing']]
      },
      {
        heading: 'How does local SEO differ from statewide or national work?',
        body: [
          'Local SEO for a single suburb can focus on an accurate Google Business Profile and a service page that answers local booking questions. Statewide and national campaigns need a way to organise more services, explain regional differences and maintain useful content as coverage changes.',
          'A mobile locksmith based in Geelong can explain where the van travels, how customers arrange access and when the phone is staffed. Check Google’s eligibility and address guidelines before listing a home base. A suburb in the service area does not automatically qualify for a separate profile.',
          'A supplier shipping across Australia might instead need product categories that search engines can reach, clear freight restrictions and a way to retire discontinued stock. Ask to see a sample change to a category template before paying for individual product edits across the catalogue.'
        ],
        table: {
          caption: 'How coverage changes the brief', headers: ['Coverage', 'Work to price', 'Evidence to request'],
          rows: [
            ['Single service area', 'Profile details, local jobs and a booking route', 'Test call from the service page'],
            ['Multiple locations', 'Branch pages, eligible profiles and local phone numbers', 'Booking test for each branch'],
            ['Statewide', 'Regional availability, travel conditions and service comparisons', 'Coverage checked by operations staff'],
            ['National', 'Site structure, templates and editorial reviews', 'Sample pages checked after a template release']
          ]
        },
        links: [['Plan the work with the practical SEO guide', '/guides/seo']]
      },
      {
        heading: 'How much do monthly and weekly SEO fees add up to?',
        body: [
          'In this illustrative calculation from the quoted starting prices, three monthly Basic SEO payments total A$897 and thirteen weekly Advanced Growth payments total A$3,887. Over twelve months Basic SEO starts at A$3,588. Using fifty-two weeks as approximately twelve months gives A$15,548 for Advanced Growth, including GST.',
          'SEO Guys offers Basic SEO from A$299/month inc GST, no setup fee. Advanced Growth A$299/week inc GST. Month-to-month. For businesses across Australia. SEO Guys serves Australian businesses. If you are based overseas, use your local quotes in the calculations below.',
          'The illustrative calculations below assume continuous service at unchanged starting prices. Thirteen weeks approximates three months. A weekly direct debit can fall five times in a calendar month, so mark actual payment dates in your cash forecast. Ask how notice affects the final debit.'
        ],
        table: {
          caption: 'Illustrative totals calculated from SEO Guys starting prices including GST',
          headers: ['Service', 'About 3 months', 'About 12 months'],
          rows: [
            ['Basic SEO', '3 × A$299 = A$897 minimum', '12 × A$299 = A$3,588 minimum'],
            ['Advanced Growth', '13 × A$299 = A$3,887', '52 × A$299 = A$15,548']
          ]
        },
        links: [['Check partner prices and service areas', '/pricing']]
      },
      {
        heading: 'Who will put the SEO recommendations into practice?',
        body: [
          'The person with permission and time to change your website determines how much of an SEO proposal you can use. Give every recommendation an owner, an approval date and a way to check the live result. Include any outside development costs in your comparison.',
          'Illustrative planning example. A Brisbane practice has two clinics and one website editor available for half a day each month. Both location pages send visitors to the same booking calendar. Reception spends time redirecting callers to the other branch. Ask the supplier to fix that path before commissioning more articles.',
          'Have each clinic manager verify hours and appointment types. Let the editor publish the correct booking links and have reception test them on a phone. Record wrong-branch calls before and after the change. If the calendar supplier must change its software, obtain that estimate before accepting the SEO quote.'
        ],
        links: [['Allow for a website rebuild or migration', '/guides/how-much-does-a-website-cost-australia']]
      },
      {
        heading: 'How should you compare SEO quotes and spot red flags?',
        body: [
          'Compare SEO quotes against the same customer need, geographic coverage and delivery period. Ask each supplier to demonstrate a proposed fix and explain how you can verify it. Reject guaranteed rankings, requests to surrender account ownership and proposals that conceal where links will come from.',
          'Google explains that local results depend on relevance, distance and prominence. A provider can improve the information available to a customer but cannot move your workshop closer to every searcher. Ask how reports distinguish people searching for your business name from people discovering your service.'
        ],
        steps: [
          'Send each provider the same service list, branch details, website address and recent enquiry problems.',
          'Request a sample first month. Mark each task as advice, drafting, implementation or testing.',
          'Write down GST-inclusive payments over the same dates, then add outstanding work your staff or contractors must complete.',
          'Agree on access to Search Console, the website and business profiles using accounts your business controls.',
          'Schedule a review of published changes, qualified enquiries and booked work. Record what you keep on cancellation.'
        ],
        links: [['Set priorities in a free plan', '/plan'], ['Model the return on SEO', '/tools/seo-roi-calculator']]
      },
      {
        heading: 'When should you budget for paid search as well?',
        body: [
          'Consider paid search when you have appointments to fill now and can afford to test a specific service while website improvements are underway. Keep separate records for paid clicks and unpaid search visits. Compare the contribution from booked work after deducting the costs of each channel.',
          'For example, a flooring installer can advertise a cancellation slot while updating a guide to measuring rooms for a quote. Stop the short campaign when the slot fills. Keep checking whether readers of the measuring guide supply enough information for an accurate estimate.'
        ],
        links: [['Compare Google Ads with SEO', '/compare/google-ads-vs-seo'], ['Price Australian Google Ads agency help', '/guides/google-ads-agency-cost-australia']]
      }
    ],
    faqs: [
      ['Can I pay for an SEO audit alone?', 'Ask for a fixed scope that names the pages under review, the checks the auditor will perform and the format of the findings. Request a prioritised list with examples your developer can reproduce. Confirm whether the auditor will check fixes after publication.'],
      ['Does every suburb need a separate page?', 'Create a suburb page when you can explain something useful that changes there, such as access arrangements, delivery limits or relevant completed projects. If customers across neighbouring suburbs follow the same process, a clear coverage section on the service page may answer their questions better.'],
      ['How can I check whether an SEO report is useful?', 'Choose a change in the report and open the affected page. Check that the customer can find the promised information and complete the next step. Compare relevant searches and enquiries over similar trading periods, allowing for public holidays and changes in availability.'],
      ['What should I keep when switching providers?', 'Retain access to the domain, hosting, content management system, business profiles, analytics and Search Console. Ask for an export of work completed, redirects and outstanding issues. Confirm rights to reuse copy and images before removing the outgoing supplier’s access and inviting a replacement.']
    ],
    sources: [auSources.hiring, auSources.starter, auSources.local, auSources.profile, auSources.pricing]
  },
  {
    category: 'guides', slug: 'how-much-does-a-website-cost-australia',
    title: 'How much does a website cost in Australia?',
    hubTitle: 'Website costs in Australia',
    description: 'Compare DIY, freelance, agency and five-page website costs in Australia. Check GST, hosting, domain renewals, ownership and an illustrative A$847 first year.',
    intro: 'A five-page Web Guys website comes to A$847 including GST in an illustrative first year with eleven subsequent hosting payments. To compare that with a DIY build or a custom quote, list what you need customers to do and who will maintain it.',
    datePublished: '2026-12-30', dateModified: '2026-12-31', channels: ['web'], tool: 'conversion-rate-calculator',
    sections: [
      {
        heading: 'Which website build suits an Australian small business?',
        body: [
          'A DIY builder suits owners who have time to write, design and maintain the site. A freelancer can handle a defined project with direct feedback. Choose a done-for-you five-page build for a straightforward enquiry path or a custom agency when systems and approvals need coordination.',
          'Start with the last conversation that led to a sale. A fencing contractor might need customers to check the service area, see examples of gates, understand site access and submit a photo for an estimate. A useful brief describes that journey before specifying colours or page layouts.',
          'Give each supplier the same enquiry to demonstrate. Watch what happens when the customer leaves out a required field or uploads a large photo. Ask who receives the request and whether the office can reply directly. These details can change the work involved even if the page count stays the same.'
        ],
        table: {
          caption: 'Comparing website delivery options', headers: ['Option and fit', 'Your work', 'Control to check', 'Ongoing costs'],
          rows: [
            ['DIY builder for simple updates', 'Write copy, choose a template and test forms', 'Export limits and account recovery', 'Platform plan and paid extensions'],
            ['Freelancer for a defined build', 'Supply a brief and approve drafts', 'Admin access and design rights', 'Hosting, licences and support time'],
            ['Done-for-you five-page site for enquiries', 'Provide business details and review the preview', 'Editing rights and transfer terms', 'Hosting and changes outside scope'],
            ['Custom agency for integrated systems', 'Coordinate staff, testing and approvals', 'Code, data and supplier accounts', 'Maintenance, integrations and releases']
          ]
        },
        links: [['Write a brief for your first small business website','/guides/small-business-website-design'], ['Scope a redesign of your existing website', '/guides/website-redesign-services'], ['Plan marketing for a small business', '/industries/small-businesses'], ['Check local customer needs', '/industries/local-businesses']]
      },
      {
        heading: 'What does a five-page website cost in the first year?',
        body: [
          'The illustrative first-year cost for the Web Guys five-page offer is A$847 including GST, assuming approval and eleven monthly hosting payments after the first month. The initial payment covers the first month of hosting. Confirm any extra requirements in writing before you approve the preview.',
          'Web Guys charges A$29 to start, A$499 on approval, then A$29/month hosting from month two. GST included. The deposit secures the build and covers the first month of hosting. Review a live five-page preview before approving the build. Web Guys serves Australian small businesses only.',
          'Illustrative calculation for the first 12 months. A$29 + A$499 + 11 × A$29 = A$847. This includes only the listed payments. Ask whether your preferred domain, business email, content production and future edits need separate arrangements.'
        ],
        table: {
          caption: 'Illustrative payment schedule assuming eleven subsequent hosting payments',
          headers: ['When', 'Payment', 'Running total including GST'],
          rows: [
            ['Start', 'A$29 deposit including first month of hosting', 'A$29'],
            ['Approval', 'A$499', 'A$528'],
            ['Months two to twelve', '11 × A$29 = A$319', 'A$847']
          ]
        },
        links: [['Compare partner prices and coverage', '/pricing']]
      },
      {
        heading: 'Which website costs recur after launch?',
        body: [
          'Allow for domain renewal, hosting, maintenance and any paid software that keeps enquiries, bookings or sales running. Copywriting, photography and migration may appear on the initial invoice. Ask how changes to staff, services or stock will affect your ongoing bill and who authorises extra work.',
          'For a .com.au domain, check eligibility with auDA and confirm the proposed registrant with the registrar. Request the renewal price and expiry date. Find out where email is hosted before moving anything. An interruption to the inbox can make a functioning enquiry form look broken.',
          'For photography, list the images you need by page and record permission to reuse them in advertising. For copywriting, specify who interviews staff, checks service claims and approves revisions. Ask the maintenance provider to explain how they restore a backup and who tests the form after software updates.'
        ],
        table: {
          caption: 'Questions that reveal costs outside the build', headers: ['Item', 'Initial work', 'Later expense to check'],
          rows: [
            ['Domain and hosting', 'Registration and connection', 'Renewals, storage and recovery'],
            ['Copy and photography', 'Interviews, shoot and editing', 'New staff portraits and usage licences'],
            ['Booking system', 'Calendar rules and confirmations', 'Additional staff calendars and reminders'],
            ['Online shop', 'Product import and delivery rules', 'Transaction charges and stock synchronisation']
          ]
        }
      },
      {
        heading: 'When do bookings or ecommerce justify a custom quote?',
        inlineLink: ['custom web and mobile app development from App Foundry', 'https://appfoundry.com.au/?utm_source=whatgetsclicks&utm_medium=referral&utm_campaign=partner-handoff&utm_content=guide-how-much-does-a-website-cost-australia'],
        body: [
          'Request a custom quote when a booking or order changes what another system must do. Reserving equipment, checking stock across branches or taking a deposit can require additional configuration and testing. Give the developer a normal transaction and a cancellation to demonstrate before agreeing on scope.',
          'A website is usually enough if customers only need information or a simple enquiry form. If they need user accounts or regularly repeat tasks such as reordering supplies, a custom web or mobile app may be a better fit. If you are considering that route, explore custom web and mobile app development from App Foundry. App Foundry and What Gets Clicks are under common ownership.',
          'A surf school might sell lessons at different beaches. A place on the calendar also requires an instructor and a board in the right size. Ask what happens when the instructor changes beach, a class fills or weather forces a reschedule. Specify who contacts the customer and how the booking record changes.',
          'For a shop, test a basket containing a bulky item and a product available only for collection. Confirm that delivery choices, payment and confirmation emails agree. Include the time staff spend correcting orders when comparing a manual process with an integration.'
        ],
        links: [['Measure completed enquiries or sales', '/tools/conversion-rate-calculator']]
      },
      {
        heading: 'How do you protect search traffic during a rebuild?',
        body: [
          'Keep useful page addresses whenever possible. If addresses change, map each old URL to the closest relevant new page and budget for permanent redirects. Test the old links after launch, including those in ads, business listings and emails that customers may have saved.',
          'Suppose a landscaper replaces a general projects gallery with separate paving and planting sections. A link to an old courtyard paving project should take the reader to the replacement project or relevant paving page. Sending every visitor to the home page forces them to search again.'
        ],
        steps: [
          'Export existing URLs and identify pages that attract search visits, links or quote requests.',
          'Assign a destination to each page being replaced. Agree who will install redirects and maintain the old domain.',
          'Check mobile navigation, internal links and the form on the preview. Keep a backup of the existing site.',
          'After launch, follow old links, check indexing in Search Console and send a test enquiry through to the office.'
        ],
        links: [['Review search basics', '/guides/seo'], ['Budget for Australian SEO work', '/guides/how-much-does-seo-cost-australia']]
      },
      {
        heading: 'What belongs on a website ownership and handover checklist?',
        body: [
          'A website handover should let your business renew the domain, access hosting, update important content and move to another supplier. Agree on these rights before paying a deposit. Test the accounts yourself and keep recovery details somewhere the business can reach if a staff member leaves.'
        ],
        steps: [
          'Verify the domain registrant, registrar login, renewal contact and access to DNS settings.',
          'Sign in to hosting and website administration with business-controlled accounts. Confirm backup and restore procedures.',
          'Request a content export and copies of original assets. Check which layouts, fonts and extensions can move.',
          'Test calls, form delivery and booking confirmations. Record who handles faults and what support costs after launch.',
          'Write down cancellation terms, transfer assistance and the deadline to retrieve files before hosting ends.'
        ],
        links: [['Plan your launch', '/plan'], ['Allow for Google Ads agency costs in Australia', '/guides/google-ads-agency-cost-australia']]
      }
    ],
    faqs: [
      ['Is a domain name the same as hosting?', 'A domain is the address customers use to reach your site. Hosting provides the service that delivers the pages. The same supplier can bill for both. Check the renewal arrangements separately so you know how to keep the address if you move the site.'],
      ['What could fit on five pages?', 'A local painter might choose a home page, interior painting, exterior painting, a gallery and a quote page. Put contact details throughout the site. Confirm how the supplier counts privacy information, confirmation screens and individual project pages before agreeing to the page limit.'],
      ['Can I supply my own website copy?', 'Ask the builder for a page outline and a deadline for each draft. Supply recent customer questions, service boundaries and examples of completed work. Agree who edits the writing for clarity, checks the final layout on phones and updates details after launch.'],
      ['How do I compare a rebuild with repairing my current site?', 'List the tasks customers struggle to complete and ask for a repair estimate against each one. Compare that total with rebuilding, migrating content and retraining staff. If the main problem is a broken booking link, test a repair before committing to a larger project.']
    ],
    sources: [auSources.business, auSources.domain, auSources.starter, auSources.move, auSources.pricing, auSources.guarantees]
  },
  {
    category: 'guides', slug: 'google-ads-agency-cost-australia',
    title: 'How much does a Google Ads agency cost in Australia?',
    hubTitle: 'Google Ads agency fees in Australia',
    description: 'Compare Google Ads agency fees, freelancers and DIY in Australia. Add ad spend to a GST-inclusive fee and check landing pages, account access and call tracking.',
    intro: 'Google Ads Guys charges A$299/month inc GST for management, with Google ad spend separate. To compare an agency quote with a freelancer or running ads yourself, check who builds the landing page, answers missed calls and reports which quotes became jobs.',
    datePublished: '2026-12-30', channels: ['google'], tool: 'google-ads-budget-calculator',
    sections: [
      {
        heading: 'What does the agency fee include?',
        body: [
          'A Google Ads agency fee pays for agreed work on your campaigns. Check whether that covers initial keyword research, campaign setup, a landing page, conversion testing, ongoing management and reporting. Google charges separately for advertising, so ask for both amounts when setting a monthly limit.',
          'Google Ads Guys charges A$299/month inc GST. Landing page, campaign build and keyword research included. No setup fee. Month-to-month. Google ad spend separate. For service businesses across Australia. Google Ads Guys serves Australian businesses. Overseas readers can use the same comparison process with local quotes.',
          'Take a garage door repairer in Perth. A useful launch brief names the suburbs covered, the faults the crew handles and when dispatch can answer calls. Ask to see which search terms the provider would exclude, where an owner would request a repair and how dispatch would recognise a new enquiry.',
          'For ongoing work, request a sample report with an explanation of a decision. If people keep calling about spare parts, who reviews the searches, changes the exclusions and checks whether the next calls are suitable repair jobs?'
        ],
        links: [['Review Google Ads management tasks', '/google-ads-management'], ['Check partner prices', '/pricing']]
      },
      {
        heading: 'How much should you allow for fees and ad spend together?',
        body: [
          'Add the GST-inclusive management fee to your planned Google ad spend and any separately quoted services. With an illustrative A$1,000 Google payment and the actual A$299 Google Ads Guys monthly fee, the combined monthly outlay is A$1,299. Replace the assumed payment with your own budget.',
          'Each illustrative Google amount below represents the total cash payment assumed for advertising, including any applicable tax on that payment. The examples assume no additional services. They show the arithmetic at different spending levels and make no prediction about how many jobs the campaign will win.',
          'Google uses average daily budgets for campaigns, so daily costs can vary. Ask the manager to show the settings across all active campaigns. Agree on a total spending authority and who can change it when the business opens another area or adds a seasonal service.'
        ],
        table: {
          caption: 'Illustrative monthly totals in Australian dollars using the published Google Ads Guys fee',
          headers: ['Assumed Google payment', 'Management inc GST', 'Combined outlay'],
          rows: [['A$500', 'A$299', 'A$799'], ['A$1,000', 'A$299', 'A$1,299'], ['A$2,000', 'A$299', 'A$2,299']]
        },
        links: [['Estimate spend from a lead target', '/tools/google-ads-budget-calculator'], ['Understand what drives Google Ads costs', '/guides/how-much-does-google-ads-cost']]
      },
      {
        heading: 'Should you hire an agency, use a freelancer or manage ads yourself?',
        body: [
          'Choose an agency when you need several skills coordinated, a freelancer when you can define a specific responsibility and DIY when someone on staff can review searches and follow up enquiries. Compare the work each option leaves with your team, especially during holidays and busy periods.',
          'Ask each candidate to walk through a broken quote form on a Friday afternoon. Establish who notices the drop in enquiries, who can pause ads, who can edit the page and who tests the repair. A contract for campaign management may leave website maintenance with your developer.'
        ],
        table: {
          caption: 'Responsibilities to confirm before choosing a provider',
          headers: ['Task', 'Agency', 'Freelancer', 'DIY'],
          rows: [
            ['Setup and research', 'Name the launch lead and reviewer', 'Agree on research and build deliverables', 'Learn settings and check search intent'],
            ['Landing pages', 'Check writing, build and hosting scope', 'Confirm developer availability', 'Edit and test your own site'],
            ['Management', 'Identify the day-to-day manager', 'Arrange leave cover', 'Reserve time to check spend and searches'],
            ['Reporting', 'Request calls, quotes and decisions', 'Agree on a review format', 'Reconcile records with invoices']
          ]
        },
        links: [['Compare agencies and freelancers', '/compare/agency-vs-freelancer'], ['Build a Search campaign yourself', '/guides/google-ads']]
      },
      {
        heading: 'How do pricing models and contracts change the bill?',
        body: [
          'A flat fee stays predictable within its stated scope. A percentage fee changes with eligible advertising spend, while hourly billing depends on time worked. Ask for a GST-inclusive Australian dollar quote showing the first invoice, an ordinary month and the amount payable if you cancel.',
          'For percentage pricing, check the minimum charge, the spend figure used and how credits affect the calculation. For hourly work, agree on a limit and a written approval process. For a flat fee, ask whether adding a separate installation campaign changes the scope.',
          'Check the notice period alongside the billing interval. Establish whether you can pause ads during a shutdown, whether management continues and what happens to the landing page, call tracking number and reporting history when the arrangement ends.'
        ],
        links: [['Compare management fee calculations', '/compare/google-ads-management-cost'], ['Budget for an Australian website', '/guides/how-much-does-a-website-cost-australia']]
      },
      {
        heading: 'How should an agency target Australian suburbs and time zones?',
        body: [
          'Start with suburbs your team can serve profitably and schedule call ads around staffed hours. Check the Google Ads account time zone against local opening hours for each branch. Review actual enquiry postcodes because location targeting cannot guarantee every caller lives inside your service area.',
          'A Gold Coast installer might cover Tweed Heads across the NSW border. During daylight saving, a customer in Tweed Heads can expect the office to open earlier than the Queensland team does. Publish the time zone beside callback promises and check the schedule when clocks change.',
          'Ask the agency to explain the difference between people in an area and people showing interest in it. Someone interstate organising repairs for a rental property may be a valuable customer. Capture the job suburb before rejecting a lead based on the caller’s location.'
        ],
        links: [['Plan longer-term local search work', '/guides/how-much-does-seo-cost-australia']]
      },
      {
        heading: 'What should you ask before hiring a Google Ads agency?',
        body: [
          'Ask who controls the Google Ads account, who approves spending and how the agency connects phone calls and quote requests to booked work. Request a demonstration using your own enquiry process. Retain business administrator access and agree on what you will receive when the contract ends.',
          'A click on a phone number tells you someone tried to call. The call log tells you whether anyone answered. Your job system can confirm whether the customer accepted a quote. Give the agency a consistent definition of a qualified enquiry so each report measures the same thing.'
        ],
        steps: [
          'Sign in with a business-controlled administrator account. Check billing access and how the agency will connect its manager account.',
          'Submit a test quote and make a test call. Verify each reaches the right office and appears once in reporting.',
          'Ask reception to flag missed calls, duplicates, existing customers and requests outside the service area.',
          'Match accepted quotes to the original enquiries. Keep personal details and free-text messages out of advertising tags.',
          'Review total cost per booked job against the margin left after labour, travel and parts. Agree on the next change and who will check it.'
        ],
        links: [['Calculate cost per lead', '/tools/cost-per-lead-calculator'], ['Prepare a free marketing plan', '/plan']]
      }
    ],
    faqs: [
      ['Can I keep my existing Google Ads account?', 'Ask the agency to review your existing account before proposing a replacement. Check that your business can sign in directly, see past campaigns and manage access. Document any billing or tracking changes needed before giving a new provider permission to edit campaigns.'],
      ['Who pays Google for the clicks?', 'Check the payments profile and the billing arrangement in your proposal. If your business pays Google directly, reconcile those charges with the agency’s separate invoice. If the provider collects both amounts, request an itemised statement showing actual advertising costs, fees and tax treatment.'],
      ['Do I need a separate landing page for every suburb?', 'Use a shared page when customers across suburbs receive the same service and booking options. A separate page can help when a branch has different opening hours, equipment or coverage. Check that the page routes each enquiry to the team that can handle it.'],
      ['How do I compare quotes when one includes call tracking?', 'Ask what the tracking service records, who pays for the number and whether you can keep it after cancellation. Check that missed calls and repeat callers are distinguishable. Add the cost of comparable tracking to the other proposal before comparing monthly totals.']
    ],
    sources: [auSources.fees, auSources.budget, auSources.access, auSources.location, auSources.leads, auSources.pricing]
  },
  {
    category: 'guides', slug: 'how-much-do-instagram-ads-cost',
    title: 'How much do Instagram ads cost?',
    seoTitle: 'How much do Instagram ads cost? Boosts, Reels and budgets',
    hubTitle: 'Instagram ad costs by placement and result',
    industryExamples: ['ecommerce', 'restaurants', 'photographers'],
    description: 'Compare boosting a post with Meta Ads Manager. Plan daily spend, price creative for Feed, Stories and Reels, and calculate the cost of a message, lead or sale.',
    intro: 'You choose what to spend on Instagram ads. The auction determines how often your ad appears for that budget. A boosted restaurant Reel might fill the inbox with questions about opening hours. To price each table filled, add filming and staff costs to ad spend. Divide by bookings from the ad, excluding cancellations and no-shows.',
    datePublished: '2026-12-31', channels: ['meta'], tool: 'facebook-ads-cost-calculator',
    sections: [
      {
        heading: 'Should you boost an Instagram post or use Ads Manager?',
        body: [
          'Boost an eligible post when it already explains the offer and the available goal matches the action you want. Use Meta Ads Manager when you need to test different versions, control eligible placements or measure a purchase on your website. Check the payment summary before approving either route.',
          'Take a restaurant with a new lunch menu. A post showing the dishes, days and suburb could work as a boost for profile visits if the booking link is easy to find. For ticketed dinners, send people straight to the event page and test whether the checkout records a completed purchase.',
        ],
        table: {
          caption: 'Choose the buying route before commissioning artwork',
          headers: ['Decision', 'Boost a post', 'Meta Ads Manager'],
          rows: [
            ['Starting point', 'An eligible post on your profile', 'An existing post or a new ad'],
            ['Before paying', 'Review goal, audience, duration and total payable', 'Check objective, destination, budget and tracking'],
            ['Creative control', 'Check the existing crop and music rights', 'Preview separate versions for eligible placements'],
            ['Time to allow', 'Review the post and prepare replies', 'Build, test and compare the campaign variations'],
          ],
        },
        links: [['Set up a Meta campaign', '/guides/meta-ads'], ['Plan restaurant bookings', '/industries/restaurants']],
      },
      {
        heading: 'What does it cost to make ads for Feed, Stories, Reels and Explore?',
        body: [
          'Creative costs depend on the footage you have, who appears in it and how many edits you need. Ask for a quote covering filming, cropping, captions, revisions and paid usage rights. Preview each placement before paying for a new shoot because one recording may support several useful cuts.',
          'A wedding photographer could start with approved photographs from a wet afternoon. In Feed, use a carousel to show the covered locations. For Stories, cut to a vertical sequence with a date enquiry prompt. For Reels, film a short walk between the locations so couples can see how little time they would spend outside.',
          'Confirm that permission covers paid advertising, including the people, venue and soundtrack. Keep an editable master without music or text. That lets you replace a date or offer without paying for another export of every scene.',
        ],
        table: {
          caption: 'Production brief for Instagram placements',
          headers: ['Placement', 'Asset to prepare', 'Check in the preview'],
          rows: [
            ['Feed', 'Portrait photo or carousel with a clear first frame', 'Can a shopper see the product before opening the caption?'],
            ['Stories', 'Full-screen vertical cut with a short prompt', 'Do interface controls cover the date or booking prompt?'],
            ['Reels', 'Vertical demonstration with readable captions', 'Does the opening make sense with sound off?'],
            ['Explore', 'A recognisable subject and clear context', 'Can someone unfamiliar with the brand tell what is for sale?'],
          ],
        },
        links: [['Plan photography enquiries', '/industries/photographers']],
      },
      {
        heading: 'How do you turn a monthly budget into daily Instagram spend?',
        body: [
          'Start with the total cash available for the month. Reserve production, management and any applicable taxes or fees, then divide the remaining media allowance by the days you plan to advertise. Treat the daily figure as a planning average and check actual spend against the remaining balance.',
          'For an illustrative self-managed campaign, a photographer has A$840 available, allows A$180 for editing and reserves A$60 for staff time. That leaves A$600 for Meta. Running only while the studio can answer messages changes the daily allowance even though the monthly amount stays fixed.',
        ],
        table: {
          caption: 'Illustrative schedules for the same A$600 media allowance',
          headers: ['Schedule', 'Calculation', 'Planned daily average'],
          rows: [
            ['Open throughout the month', 'A$600 ÷ 30 active days', 'A$20'],
            ['Staffed days only', 'A$600 ÷ 20 active days', 'A$30'],
            ['After A$240 has been spent', 'A$360 ÷ 12 remaining active days', 'A$30'],
          ],
        },
        links: [['Try the Facebook Ads cost calculator with your inputs', '/tools/facebook-ads-cost-calculator'], ['Compare monthly Facebook budgets', '/guides/how-much-do-facebook-ads-cost']],
      },
      {
        heading: 'How do you calculate Instagram CPM, CPC and cost per result?',
        body: [
          'Divide Instagram spend by impressions and multiply by a thousand for cost per thousand impressions (CPM). Divide spend by link clicks for link cost per click (CPC). For cost per result, divide by the action you selected. Use the same dates and placement filters throughout.',
          'The illustrative report below follows a studio taking bookings by direct message. A person can visit the profile, click a link and message the studio. Adding those actions together would count the same prospect several times. The figures show the arithmetic only and provide no benchmark for your account.',
        ],
        table: {
          caption: 'Illustrative Instagram campaign in Australian dollars',
          headers: ['Measure', 'Calculation', 'Cost'],
          rows: [
            ['CPM', 'A$600 ÷ 40,000 impressions × 1,000', 'A$15'],
            ['Link CPC', 'A$600 ÷ 400 link clicks', 'A$1.50'],
            ['Profile visit', 'A$600 ÷ 300 visits', 'A$2'],
            ['New message conversation', 'A$600 ÷ 40 conversations', 'A$15'],
            ['Qualified lead', 'A$600 ÷ 12 suitable enquiries', 'A$50'],
            ['Sale from ads', 'A$600 ÷ 4 paid bookings', 'A$150'],
            ['Sale including editing and staff time', 'A$840 ÷ 4 paid bookings', 'A$210'],
          ],
        },
        links: [['Understand Meta billing events', '/compare/meta-ads-pricing']],
      },
      {
        heading: 'When should you choose Instagram-only placements?',
        body: [
          'Choose Instagram-only delivery when the test depends on an Instagram action, such as checking whether visitors use a booking link on your profile. Automatic placements (Advantage+ placements) let Meta distribute spend wherever the campaign can run. Try them when a customer can complete the same purchase or enquiry from several platforms.',
          'A retailer delivering nationwide might care more about contribution per order than where someone saw a demonstration. A local maker launching a collection through Instagram messages needs to know where the reply lands. Check each destination from a customer account before broadening delivery.',
        ],
        steps: [
          'Write down the question you want to answer and choose a single outcome, such as paid orders after refunds.',
          'Check which placements the objective supports. Preview the same offer in every eligible format and fix any cropped text.',
          'Use a controlled test where available. Keep audience, dates, offer and total budget comparable while changing placement eligibility.',
          'Compare total cost per confirmed outcome. A placement breakdown alone cannot tell you what would have happened if you had excluded a placement.',
        ],
        links: [['Check order margins for ecommerce', '/industries/ecommerce']],
      },
      {
        heading: 'How do you tell whether direct messages turn into sales?',
        body: [
          'Record the first conversation, the requested service and the outcome in your booking system. Count a returning customer once for the same request. Separate profile visits, new conversations, qualified leads and paid sales so you can identify where a promising enquiry stalled.',
          'For the studio, a qualified enquiry needs a date the photographer can cover, a venue within reach and interest in an available package. If most messages ask about unavailable dates, put availability in the opening frame. If people disappear after a slow reply, change the roster before buying more traffic.',
        ],
      },
      {
        heading: 'How much does Instagram ad management cost?',
        body: [
          'Meta Ads Guys charges a monthly management fee in the currency of each market. Ad spend paid separately to Meta. No setup fee. Before comparing a quote with your own costs, check who supplies the footage, edits the ads and answers messages from prospective customers.',
          'For a fair comparison with the illustrative studio budget, keep the editing allowance if you still need an editor. Only remove staff time for tasks the provider agrees to take over. Count the time your studio spends confirming dates and taking deposits in either case.',
        ],
        table: {
          caption: 'Meta Ads Guys management fees and service areas',
          headers: ['Market', 'Management fee', 'Who the service covers'],
          rows: [
            ['United States', 'US$299/month', 'US service businesses and online stores'],
            ['Australia', 'A$299/month inc GST', 'Australian trades and service businesses'],
            ['New Zealand', 'NZ$299/month incl GST', 'NZ tradies, service businesses and online stores'],
          ],
        },
        links: [['Review Meta Ads management', '/meta-ads-management'], ['Compare partner pricing', '/pricing'], ['Build a campaign plan', '/plan']],
      },
    ],
    faqs: [
      ['Is there a minimum Instagram ad budget I should use?', 'Check the budget options shown for your campaign, currency and dates. Set your own spending limit from the margin on a sale and what you can afford to risk. If the available settings exceed that limit, reconsider the campaign before publishing.'],
      ['Is boosting cheaper than running a new ad?', 'Boosting can save preparation time if the post is ready and you already have permission to promote it. Compare the final payment summary, production time and cost per paid booking for each route. A quick setup can still produce expensive enquiries.'],
      ['Can I calculate Instagram costs from a combined Meta report?', 'Break the report down by platform and select Instagram spend and results for the same dates. Keep any shared production costs separate until you decide how to allocate them. If a result cannot be split reliably, report it for the campaign as a whole.'],
      ['What should I report if there are no sales?', 'Report the amount spent and show zero sales. Leave cost per sale undefined. Check that a test order reaches the correct report, allow time for open quotes to close and review the last action customers completed before deciding whether to continue.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [
      ['Instagram Help Centre · Advertising on Instagram', 'https://help.instagram.com/537518769659039'],
      ['Meta for Business · Ad objectives and placements', 'https://www.facebook.com/business/ads'],
      ['Meta for Business · Ad auctions', 'https://secure.facebook.com/business/ads/ad-auction'],
      sources.forms, sources.creative, sources.tests,
    ],
  },
  {
    category: 'guides', slug: 'how-to-hire-an-seo-consultant',
    title: 'How to hire an SEO consultant',
    seoTitle: 'How to hire an SEO consultant and check their proposal',
    description: 'Use a short SEO brief, interview questions and a 90-day review plan to compare consultants, freelancers and agencies. Agree who implements fixes and owns your accounts.',
    intro: 'Ask a prospective SEO consultant to walk you through a change they recommended, who made it and how they checked it worked. Their answer will help you decide whether you need expert advice, someone to carry out the work or simply time for your team to act.',
    datePublished: '2026-12-31', channels: ['seo'], tool: 'seo-roi-calculator',
    sections: [
      {
        heading: 'What does an SEO consultant actually do?',
        body: [
          'An SEO consultant investigates how customers find your website in search, identifies obstacles and recommends changes in priority order. Depending on the contract, they may also write copy, brief developers, publish changes or check releases. Ask for an example that follows a problem from diagnosis to verification.',
          'Imagine a joinery business that wants fitted wardrobe enquiries. Its gallery appears for searches about wardrobe interiors, while the page that explains fitting attracts few visitors. A useful consultant checks which searches lead to each page, reads the enquiries and tries the quote process on a phone.',
          'They might recommend a link from each relevant gallery project to the fitting service, with a short explanation of measurement and installation. The brief should identify where that link goes, who supplies a photograph and how the team will recognise an enquiry for fitted work.',
        ],
        links: [['Review the basics of SEO', '/guides/seo'], ['Explore SEO management', '/seo']],
      },
      {
        heading: 'Should you hire a consultant, a freelancer or an agency?',
        body: [
          'Choose a consultant when you need judgement about what to change first. A freelance specialist can take on a defined task, while an agency can coordinate several disciplines. Keep the work in house when someone has the time, access and skills to make and check changes regularly.',
          'A consultant can also be a freelancer. The useful distinction is the work they agree to own. Ask who will attend the first meeting, who will do the work afterwards and who can answer questions when the usual contact is away.',
        ],
        table: {
          caption: 'Match the arrangement to the gap in your team',
          headers: ['Arrangement', 'Good fit', 'Responsibility to check'],
          rows: [
            ['Do it yourself', 'You can edit a small site and answer customer questions', 'Set aside time to publish and review results'],
            ['In-house staff with tools', 'Your team needs to monitor many pages for changes', 'Name someone to investigate alerts and reject false alarms'],
            ['Consultant', 'Your team can ship fixes but disagrees on priorities', 'Agree on follow-up support for developers'],
            ['Freelance specialist', 'A defined collection of pages needs rewriting', 'Confirm who checks facts and uploads the copy'],
            ['Agency', 'A relaunch needs technical, editorial and design work together', 'Ask which specialists are assigned and who signs off'],
          ],
        },
        links: [['Compare agencies and freelancers across marketing tasks', '/compare/agency-vs-freelancer']],
      },
      {
        heading: 'When is a project audit enough to start?',
        body: [
          'Commission a project audit when you have a defined problem and someone ready to implement the findings. Choose an ongoing retainer when priorities change regularly and the provider will keep reviewing results, coordinating releases or completing agreed work. Include a review date and a way to pause.',
          'For the joiner, an audit might cover the gallery, the fitting pages and the enquiry route. Request a prioritised list with affected addresses, evidence, effort and a test for each change. Reserve time in the developer’s calendar before commissioning the report.',
          'An ongoing arrangement could make sense if new projects and services go live throughout the year. Ask what happens during a month when your team cannot approve copy. Agree whether the provider changes tasks, carries work forward or waits until the next billing period.',
          seoOffer,
        ],
        links: [['Compare SEO pricing models', '/compare/seo-pricing'], ['Check Australian SEO quotes', '/guides/how-much-does-seo-cost-australia']],
      },
      {
        heading: 'What should you put in an SEO brief?',
        body: [
          'Give every candidate the same business goal, example pages, known constraints and decision deadline. Identify who can edit the website, what data you can share and which customer actions matter. Ask each provider to return a scope that separates investigation, implementation and checks after publication.',
          'Copy the prompts below into an email. Replace the joinery details with your own and leave unknowns visible. If you cannot tell which page generated a quote, ask candidates how they would establish a starting point before making changes.',
        ],
        table: {
          caption: 'Reusable brief with an illustrative joinery project',
          headers: ['Prompt', 'Example response'],
          rows: [
            ['Which work do we want?', 'Fitted wardrobes in our installation area. Exclude supply-only enquiries.'],
            ['Where should you look?', 'Our project gallery, wardrobe service page and quote confirmation screen.'],
            ['What has changed?', 'We replaced the gallery template and removed the old project navigation.'],
            ['Who can help?', 'The owner approves claims, an editor publishes copy and a developer changes templates.'],
            ['What do we need back?', 'Rank the fixes, quote implementation separately and show how you will check each release.'],
            ['How will we decide?', 'Compare suitable quote requests and accepted jobs against the previous period, allowing for seasonality.'],
          ],
        },
        links: [['Scope an online shop project', '/guides/ecommerce-seo-services'], ['Brief a local search provider', '/guides/local-seo-services']],
      },
      {
        heading: 'Which interview questions reveal how a consultant works?',
        body: [
          'Ask candidates to explain a past recommendation, the evidence behind it and what would have changed their mind. Request an anonymised example or a demonstration on a public page. Look for clear trade-offs, realistic dependencies and a willingness to explain uncertainty before discussing a long contract.',
          'If a candidate guarantees a particular ranking, ask how they could control competitors or changes to search results. Decline proposals to buy links for ranking purposes or hide the sites supplying them. A refusal to document changes also makes it difficult to recover from a mistake.',
        ],
        steps: [
          'Ask “Which customer and which page would you investigate first?” Listen for questions about sales, service area and capacity.',
          'Ask “What might explain the drop besides SEO?” A useful answer considers changes to tracking, demand and the site itself.',
          'Request a sample task for a developer. Look for an affected URL, expected behaviour, an acceptance test and a way to undo the change.',
          'With permission, speak to a previous client. Ask how the consultant handled a delayed release or an idea that failed.',
          'Compare written exclusions and approval arrangements before selecting a provider. Commission a small paid diagnosis if significant uncertainty remains.',
        ],
      },
      {
        heading: 'Who owns Search Console, Analytics and the website?',
        body: [
          'Keep control of Google Search Console, Google Analytics, the domain and the content management system (CMS) inside your business. Invite named users with only the permissions needed for each task. Start with reporting access for diagnosis and approve publishing or administrative access separately when the work requires it.',
          'Put the release process in the contract. Name the person responsible for backups, the person allowed to publish and the person who can reverse a change. Specify who owns finished copy, working files and reports, plus the notice period and charges for work outside scope.',
          'At handover, sign in through a business-controlled account. Collect the change log and outstanding tasks, check integrations and remove redundant users and verification methods. Confirm that scheduled reports still arrive after access changes.',
        ],
      },
      {
        heading: 'How should you measure progress in the first 90 days?',
        body: [
          'Review the first 90 days against agreed work, verified releases and early customer signals. Save a baseline for the pages in scope, record when changes go live and compare relevant searches with qualified enquiries. Treat the review as a decision point because search and sales outcomes can take longer.',
        ],
        table: {
          caption: 'Suggested review schedule for the joinery brief',
          headers: ['Review', 'Evidence to request', 'Decision'],
          rows: [
            ['Days 1–30', 'Search Console queries, landing pages and a tested quote route', 'Agree which problem to fix first'],
            ['Days 31–60', 'Live links, approved copy and a checked form submission', 'Resolve anything blocking publication or measurement'],
            ['Days 61–90', 'Comparable search periods, suitable quotes and accepted work', 'Continue, revise the scope or bring repeatable tasks in house'],
          ],
        },
        links: [['Model the return on SEO work', '/tools/seo-roi-calculator'], ['Plan the first month', '/plan']],
      },
    ],
    faqs: [
      ['Should I pay for an initial SEO audit?', 'Pay when the scope produces something you can use independently, such as a prioritised set of fixes for named pages with evidence and tests. Agree the format and a walkthrough in advance. A general sales conversation may be enough to establish whether the provider fits.'],
      ['Can I hire a consultant if my developer works elsewhere?', 'Yes. Introduce the developer before agreeing to the project and confirm how much time they can reserve. Ask the consultant to write tasks in the system your developer uses and include a review after release so someone checks the live result.'],
      ['Does the consultant need experience in my industry?', 'Relevant experience helps when product language, seasonality or service restrictions are hard to understand. Ask how the consultant would learn from your staff and check factual claims. A candidate who understands a similar buying process may also be able to do the work well.'],
      ['What if rankings improve but enquiries stay flat?', 'Check which searches improved, where visitors arrived and whether they could complete the next step. A gallery may attract people looking for design ideas outside your service area. Review actual requests with the sales team before paying to expand the same type of content.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [
      sources.seo, sources.starter, sources.spam, sources.performance,
      ['Google Search Console · Owners, users and permissions', 'https://support.google.com/webmasters/answer/7687615?hl=en'],
      ['Google Analytics · Manage users and groups', 'https://support.google.com/analytics/answer/9305788?hl=en'],
    ],
  },
  {
    category: 'guides', slug: 'ecommerce-seo-services',
    title: 'What do ecommerce SEO services include?',
    seoTitle: 'What do ecommerce SEO services include? A buyer’s guide',
    hubTitle: 'Ecommerce SEO services for Shopify and other stores',
    industryExamples: ['ecommerce', 'shopify-stores', 'amazon-sellers'],
    description: 'Compare ecommerce SEO providers for Shopify and other stores. Check collection pages, filters, product data, free listings and migration plans, then measure profit after returns.',
    intro: 'Give each ecommerce SEO provider the same test. Ask them to follow a shopper from a search for a waterproof pannier to a bag that fits their bike. A useful quote explains how the shopper finds the range, chooses the right variant and reaches checkout with the correct price.',
    datePublished: '2026-12-31', channels: ['seo'], tool: 'seo-roi-calculator',
    sections: [
      {
        heading: 'What should an ecommerce SEO service deliver?',
        body: [
          'An ecommerce SEO service should identify which categories and products customers need to find, check how search engines reach them and specify what will change in the store. Request examples of revised pages, technical fixes and product data checks, with someone responsible for publishing and verifying each change.',
          'Start with a sample collection that has reliable stock and a mix of profitable items. Give the provider common questions from returns and support. For a bike shop, “Will this bag clip onto a thick rack?” is a better starting point for a product description than a request to add more keywords.',
        ],
        table: {
          caption: 'Evidence to ask for before accepting a deliverable',
          headers: ['Work', 'Example output', 'Acceptance check'],
          rows: [
            ['Category or collection', 'A waterproof pannier range with a fitting guide', 'A visitor can compare attachment systems and follow links to stocked bags'],
            ['Product descriptions', 'Verified rack dimensions, capacity and included fittings', 'Support staff can answer a compatibility question using the page'],
            ['Technical crawl', 'Examples of unreachable products and repeated filter URLs', 'A fresh crawl finds the intended pages through navigation'],
            ['Product data', 'A comparison of page, markup and feed values', 'The same variant, availability and price appear throughout'],
            ['Reporting', 'Orders and contribution grouped by landing collection', 'Refunds and cancelled orders are accounted for'],
          ],
        },
        links: [['Review the wider ecommerce marketing plan', '/industries/ecommerce'], ['Learn SEO fundamentals', '/guides/seo']],
      },
      {
        heading: 'How should a provider handle Shopify collections and product descriptions?',
        body: [
          'Ask a Shopify SEO provider to separate changes your team can make in the store editor from changes that need theme development. A collection helps shoppers compare options. A product page should explain the exact item, its variants and any reason someone might need a different model.',
          'For the pannier collection, group bags by how they attach and link to an explanation of rack types. On an individual product, show the compatible rail diameter, whether adapters come in the box and which photograph shows the selected colour. Check product facts against the supplier specification.',
          'Review the page title, heading, description and image alternatives in the editor, then open the published page. A theme or app may supply additional text or markup. Ask who will fix repeated output and how future theme updates will preserve the change. On another platform, request the equivalent template and extension review.',
        ],
        links: [['Check a Shopify purchase journey', '/industries/shopify-stores'], ['Compare marketplace selling on Amazon', '/industries/amazon-sellers']],
      },
      {
        heading: 'Which filter and duplicate URLs need technical work?',
        body: [
          'Ask the provider to map the URLs created by filters, sorting, pagination and variants. Keep useful routes to products and decide which filtered ranges deserve searchable pages. For duplicates, document the preferred URL and how internal links, canonical tags and sitemap entries will support that choice.',
          'A waterproof range may deserve a permanent link from the bags menu. Sorting those same bags by price offers shoppers a useful control but may create many copies of the same range. Combining colour, rack type and sort order can multiply those addresses further.',
          'Request a sample crawl before and after the proposed change. Check that products beyond the first screen remain reachable through links and that a shopper can still share a selected variant. Blocking a URL from crawling can prevent a search engine from reading a canonical tag on that page. Ask which signal the plan relies on.',
        ],
      },
      {
        heading: 'Do product structured data and Merchant Center feeds cover the same job?',
        body: [
          'Product structured data describes the offer on a page in a format search engines can read. A feed supplies product details separately to Google Merchant Center. Ask who maintains both, checks eligibility for free listings and investigates disagreements about price, currency, availability or the selected variant.',
          'Suppose a red bag sells out while the black bag remains available. Follow the red listing to the store. Check the selected colour, visible stock message, structured offer and feed record. A theme that silently switches to black can make an apparently valid listing frustrating for a shopper.',
          'Request a sample validation result and a list of unresolved Merchant Center issues. Agree how stock updates reach each system during a sale. Eligibility gives products a chance to appear in free listings. It cannot guarantee display or a particular volume of traffic.',
        ],
      },
      {
        heading: 'What drives the price of an ecommerce SEO quote?',
        body: [
          'The cost depends on the number of distinct templates, markets, feeds and product groups that need attention, plus the work required to publish changes safely. Ask providers to separate diagnosis, copywriting, development, testing and ongoing maintenance. Compare quotes against the same catalogue sample and release schedule.',
          'A large range using a consistent template might need a single code change. A smaller catalogue assembled from several suppliers may need manual checks for sizing, identifiers and translations. Ask which edits apply across the store and which carry a charge for each item or market.',
          seoOffer,
          'Confirm ecommerce scope directly before budgeting. A general SEO price alone tells you little about theme code, feed maintenance or migration support.',
        ],
        table: {
          caption: 'Ways to resource the store project',
          headers: ['Option', 'Useful when', 'Check before starting'],
          rows: [
            ['DIY', 'Staff know the catalogue and can improve descriptions', 'Who reviews indexing and technical issues?'],
            ['Freelancer', 'One collection or theme issue needs specialist work', 'Who tests the release when other apps change?'],
            ['One-off audit', 'Developers need a prioritised list ahead of a rebuild', 'Is a follow-up crawl included?'],
            ['Agency', 'Merchandising, engineering and several markets need coordination', 'Who owns each task and approves extra work?'],
          ],
        },
        links: [['Compare SEO pricing', '/compare/seo-pricing'], ['Check an SEO management proposal', '/seo'], ['Interview an SEO consultant', '/guides/how-to-hire-an-seo-consultant']],
      },
      {
        heading: 'How can you protect organic sales during a store migration?',
        body: [
          'Include migration checks in the quote before agreeing to a new platform, theme or URL structure. Save the old catalogue addresses and sales baseline, map changed URLs to relevant replacements and test the new store before launch. Assign someone to investigate missing products and lost orders afterwards.',
        ],
        steps: [
          'Export important category, product and guide URLs from the old store, search reports, sitemaps and links in the feed.',
          'Keep working URLs where possible. Map each moved page to its closest replacement and test permanent redirects without unnecessary intermediate stops.',
          'On the test site, check navigation, variant selection, product data and checkout. Record any indexing restrictions that must change at launch.',
          'After release, check live response codes, canonical URLs, internal links and the new sitemap. Test an order and reconcile it with analytics.',
          'Monitor search visibility, feed errors and sales by collection. Agree who can reverse a broken template release and how to preserve orders taken since launch.',
        ],
      },
      {
        heading: 'How do you measure ecommerce SEO return after refunds?',
        body: [
          'Estimate the additional contribution from organic orders after refunds, product costs, payment fees and fulfilment. Subtract the full cost of SEO and divide the balance by that cost for return on investment. Compare similar trading periods and record changes in promotions, pricing and stock before attributing an increase.',
          'Use Search Console to track non-brand queries separately from searches for your store name. Compare that trend with organic revenue by landing page in analytics and paid orders in the store. Query reports cannot assign each transaction to a search phrase. Label any estimate of non-brand organic revenue and explain the assumptions.',
          'In this illustrative calculation, the shop estimates extra sales against a comparable period for the same range. The project cost is an assumed total for staff and development. If a promotion explains some of the gain, reduce the amount attributed to SEO and recalculate.',
        ],
        table: {
          caption: 'Illustrative return for a collection over one review period',
          headers: ['Measure', 'Calculation', 'Result'],
          rows: [
            ['Additional net revenue', 'A$6,000 additional sales less A$500 refunds', 'A$5,500'],
            ['Contribution', 'A$5,500 less A$3,300 variable costs', 'A$2,200'],
            ['Contribution margin', 'A$2,200 ÷ A$5,500', '40%'],
            ['Net gain', 'A$2,200 less A$1,600 project cost', 'A$600'],
            ['Return on investment', 'A$600 ÷ A$1,600 × 100', '37.5%'],
          ],
        },
        links: [['Try your own SEO ROI calculation', '/tools/seo-roi-calculator'], ['Plan work for the next month', '/plan']],
      },
    ],
    faqs: [
      ['Should I rewrite every supplier description?', 'Start with items where customers struggle to choose or where returns reveal missing information. Add verified measurements, original photographs and practical comparisons. Review the effect on support questions and sales before committing to a rewrite of products with little stock or limited demand.'],
      ['Can an SEO app replace a Shopify specialist?', 'An app can help staff apply a consistent rule or flag missing information. Someone still needs to check whether the rule fits your products and whether another app already handles the same task. Preview changes on a representative collection before applying them across the store.'],
      ['Should sold-out products disappear from search?', 'For a temporary shortage, keep the page useful with accurate availability, a restock option and suitable alternatives. For a discontinued line, check whether a close replacement exists and review links to the old page. Sending every discontinued item to the homepage can confuse shoppers.'],
      ['Who should own the Merchant Center account?', 'Retain business control of Merchant Center and give the provider the access required for agreed tasks. Document where the feed comes from, who receives issue alerts and how updates run. Check that someone on staff can resolve a problem after the contract ends.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [
      ['Shopify Help Centre · How SEO works', 'https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview'],
      ['Shopify Help Centre · Adding keywords to your store', 'https://help.shopify.com/en/manual/promoting-marketing/seo/adding-keywords'],
      ['Google Search Central · Ecommerce best practices', 'https://developers.google.com/search/docs/specialty/ecommerce'],
      ['Google · Managing faceted navigation', 'https://developers.google.com/crawling/docs/faceted-navigation'],
      ['Google Search Central · Product structured data', 'https://developers.google.com/search/docs/appearance/structured-data/product'],
      ['Google Merchant Center · Free listings', 'https://support.google.com/merchants/answer/13889434?hl=en'],
      ['Google Search Central · Site moves with URL changes', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
      sources.performance,
    ],
  },
  {
    category: 'guides', slug: 'local-seo-services',
    title: 'What are local SEO services and do you need them?',
    seoTitle: 'Local SEO services explained — what to check before hiring',
    hubTitle: 'Local SEO services for one location or several branches',
    industryExamples: ['local-businesses', 'plumbers', 'dentists'],
    description: 'Decide which local SEO tasks to handle yourself. Compare packages for Google Business Profile, service areas, listings and reviews, then track calls through to paid work.',
    intro: 'Local SEO services help nearby customers find the right business, check whether it serves them and get in touch. Before buying a package, try booking your own service from a phone. A wrong map pin, closed reception line or vague service boundary gives you a concrete task to fix first.',
    datePublished: '2026-12-31', channels: ['seo'], tool: 'seo-roi-calculator',
    sections: [
      {
        heading: 'What should local SEO services include?',
        body: [
          'A local SEO service should check your Google Business Profile, website, business listings and enquiry routes against how you actually operate. Ask for a list of corrections, useful pages to improve, a process for requesting genuine reviews and a report that connects local visibility to enquiries your team can serve.',
          'Imagine a bicycle workshop that repairs electric bikes but only services certain drive systems. A page saying “all bike repairs” can send a rider across town with a bike the workshop cannot accept. Publishing the supported systems and a way to check an unfamiliar motor could save both parties a wasted trip.',
        ],
        table: {
          caption: 'What to ask for in a local SEO proposal',
          headers: ['Area', 'Work to request', 'How to check it'],
          rows: [
            ['Google Business Profile', 'Verify category, contact details, map pin and hours', 'Try directions and call during a staffed shift'],
            ['Service pages', 'Explain jobs offered, exclusions and booking steps', 'Ask reception to answer a common question using the page'],
            ['Business listings', 'Correct outdated details in relevant directories', 'Follow the listing to the right branch and number'],
            ['Reviews', 'Prepare a neutral request and a response process', 'Check the invitation goes to customers regardless of sentiment'],
            ['Local links', 'Identify useful resources for local organisations', 'Check that a referred visitor reaches relevant information'],
          ],
        },
        links: [['Plan dental service pages and measure first visits','/guides/seo-for-dentists'], ['Explore the local business playbook', '/industries/local-businesses'], ['Learn how SEO works', '/guides/seo']],
      },
      {
        heading: 'Can you manage local SEO yourself?',
        body: [
          'You can manage local SEO yourself if someone can keep opening hours accurate, update the website and follow enquiries through to bookings. Hire help when ownership is unclear, listings conflict, a move has disrupted directions or the same errors return across branches despite your team correcting them.',
          'Start with a real customer journey. Search for the workshop by name and then by repair type. Check what someone sees outside opening hours. Follow the link from Maps, find the supported motors and try requesting a slot. Ask the staff member receiving the request what information was missing.',
          'If the fix is a better explanation of workshop capacity, the mechanic may be the best writer. If an old booking link reappears after every website update, commission a diagnosis of the template and data source. Define a test that proves the next update leaves the link intact.',
        ],
        links: [['Compare in-house work with SEO management', '/seo'], ['Interview an SEO consultant', '/guides/how-to-hire-an-seo-consultant']],
      },
      {
        heading: 'How should a provider manage a Google Business Profile?',
        body: [
          'Keep the business as the profile owner and give the provider appropriate management access. Use the real business name, accurate categories, current hours and a phone number that reaches the right team. Check address and service-area settings against where customers meet you and how the business operates.',
          'A workshop receiving riders at its premises needs a pin at the correct entrance. A mobile repairer who only travels to customers should hide an address where customers are never served. Agree who updates holiday hours, temporary closures and booking links before staff go on leave.',
          'Google describes relevance, distance and prominence as local ranking factors. A provider can help clarify services and improve information about the business. It cannot move a shop closer to every searcher. Ask how the provider will distinguish a location effect from a problem with the listing.',
        ],
        steps: [
          'Record the current listing, owners, public contact routes and any duplicate or outdated entries.',
          'Confirm the real-world name and trading arrangements with the person running the location.',
          'Approve proposed corrections and keep a record of what was submitted and when.',
          'Check what customers can see after the edits appear. Test directions, calls and bookings from a phone.',
        ],
      },
      {
        heading: 'When does a service area need its own page?',
        body: [
          'Create a service-area page when customers in that area face a different decision about availability, travel, access or booking. Use a shared service page if the answer is identical across suburbs. A page earns its place when it helps someone decide whether to call and what to expect.',
          'A plumber might cover a harbour suburb only on scheduled maintenance days because access depends on a ferry. Explain which jobs can wait for that visit, the booking cut-off and how the customer confirms access. Link to the relevant plumbing service and keep urgent call-outs separate.',
          'For a dental practice with a single surgery, a clear directions section explaining accessible parking and the building entrance may help more than a page for each neighbouring suburb. Reject doorway pages that swap place names and funnel everyone to the same generic destination.',
        ],
        links: [['Plan local SEO for roofing jobs', '/guides/seo-for-roofers'], ['Separate plumbing call-outs from planned jobs', '/industries/plumbers'], ['Review a dental practice booking route', '/industries/dentists']],
      },
      {
        heading: 'How do local SEO packages differ across locations?',
        body: [
          'A single location needs one reliable process for keeping its information accurate. Multiple locations need clear responsibility for each eligible profile, local page, phone route and schedule. Pricing depends on the records to reconcile, website work required, number of approval teams and frequency of changes.',
          'Ask for separate prices for the initial clean-up and recurring work. A relocation with conflicting addresses can require more investigation than routine updates for several stable branches. Ask whether the provider will check live corrections or simply send a spreadsheet for your team to action.',
          seoOffer,
          'Ask for written confirmation of locations covered, profile work and any extra website costs before comparing a general SEO offer with a local proposal.',
        ],
        table: {
          caption: 'Compare local work by operating model',
          headers: ['Decision', 'Single location', 'Several locations'],
          rows: [
            ['Approvals', 'Owner confirms changes', 'Branch leads confirm local facts and a central editor checks consistency'],
            ['Phone routing', 'Test the main line and voicemail', 'Check transfers, overflow and after-hours handling by branch'],
            ['Website', 'Give directions and a clear booking route', 'Match each location page to its staff, services and calendar'],
            ['Measurement', 'Review enquiries against available slots', 'Compare booked work by branch and remove duplicate transfers'],
          ],
        },
        links: [['Compare SEO project and retainer costs', '/compare/seo-pricing'], ['Read the Australian SEO cost guide', '/guides/how-much-does-seo-cost-australia']],
      },
      {
        heading: 'Which review and link tactics should you reject?',
        body: [
          'Reject fake reviews, incentives for reviews, requests aimed only at happy customers and keyword-stuffed business names. Ask providers to explain where local links will appear and why a customer would use them. Decline paid links intended to manipulate rankings and packages built around unrelated directory submissions.',
          'A bike workshop could offer a local cycling club a guide to checking equipment before a long ride. If the club finds it useful, it may choose to share the resource. Ask the provider to show the page a rider would reach and explain who keeps the advice current.',
          'After a completed repair, use the same neutral invitation for all customers. For example, “How was your visit to our workshop? You can leave a review here.” Keep complaints and personal details out of public replies and offer a private route for follow-up.',
        ],
      },
      {
        heading: 'How do you measure calls and enquiries from local search?',
        body: [
          'Compare Google Business Profile interactions with answered calls, valid forms and confirmed bookings in your own records. A tap on the call button shows intent. It cannot establish whether anyone answered. Separate new customers from existing bookings and review the work accepted by each branch.',
          'Use a tagged website link for each profile and keep the tags when a customer moves to the booking page. Where the source is unclear, let reception record “unknown”. A customer who looked up directions and phoned later may leave no traceable connection between those actions.',
          'In an illustrative monthly review, a workshop records 18 new enquiries attributed to local search. Three are outside its service area and six concern unsupported motors. That leaves nine suitable requests. If six book, the booking rate among suitable requests is six divided by nine, or about 67%. Review coverage and motor information before paying for more visibility.',
        ],
        links: [['Build a local marketing plan', '/plan'], ['Estimate the return on SEO', '/tools/seo-roi-calculator']],
      },
    ],
    faqs: [
      ['Can a provider guarantee a place in the local map results?', 'No provider controls the searcher’s location or which other businesses Google considers relevant. Ask for a report that shows the service, search area and date alongside actual enquiries. A screenshot from a single street tells you little about coverage across your trading area.'],
      ['Do I need a separate profile in every suburb I cover?', 'Serving a suburb does not by itself create a separate business location. Check Google’s eligibility guidelines against how your team operates. Describe the actual service area on your profile and website, and avoid creating listings at addresses where the business has no eligible presence.'],
      ['What should change when my business moves?', 'Update the existing profile as appropriate, check the map pin and replace old directions on your website, booking confirmations and important listings. Test the journey from the old address search to the new entrance. Allow time for any verification Google requests.'],
      ['Can I stop paying once the listings are correct?', 'A one-off clean-up may be enough if your team can maintain the records. Collect the account access, outstanding edits and a schedule for checking changes. Continue paying for ongoing help only when the provider can describe useful recurring work and show how it is checked.'],
    ],
    sourcesAccessed: '31 December 2026',
    sources: [
      ['Google Business Profile · Improving local ranking', 'https://support.google.com/business/answer/7091?hl=en'],
      ['Google Business Profile · Representing your business', 'https://support.google.com/business/answer/3038177?hl=en'],
      ['Google Business Profile · Getting reviews', 'https://support.google.com/business/answer/3474122?hl=en'],
      ['Google Business Profile · Performance and interactions', 'https://support.google.com/business/answer/9918094?hl=en'],
      sources.spam,
    ],
  },
  {
    category: 'guides', slug: 'website-redesign-services', channels: ['web'],
    title: 'What should website redesign services include?',
    seoTitle: 'Website redesign services — scope, costs and launch checks',
    description: 'Decide whether to fix, refresh or rebuild your website. Use a sample page inventory, a redesign brief and a launch checklist to compare quotes and protect enquiries.',
    datePublished: '2027-01-01', sourcesAccessed: '1 January 2027',
    tool: 'conversion-rate-calculator', industryExamples: ['small-businesses','local-businesses'],
    intro: 'Before you pay for a new homepage, follow a customer from a search result to a confirmed enquiry. A broken booking button and a confusing service catalogue can look identical in a monthly sales report. They need very different quotes.',
    sections: [
      {
        heading: 'Does the website need a fix, a refresh or a full redesign?',
        body: [
          'Choose a small fix when you can reproduce a single fault. Refresh the existing templates when customers can find the right service but struggle to read or trust the page. Commission a full redesign when the navigation, publishing system or booking process prevents several important tasks.',
          'Take a pool maintenance business that has started selling equipment. If customers cannot find the phone number on a mobile, repair the header. If the service pages still show discontinued equipment, update the content and photographs. If every spare part has to be published as a blog post and staff cannot show stock, investigate a different catalogue system.',
        ],
        table: {caption:'Choosing the smallest useful scope',headers:['Scope','Evidence to collect','Acceptance test'],rows:[
          ['Targeted fix','A quote request fails on one browser','A receipt arrives after a successful retry'],
          ['Template refresh','Visitors overlook the service area across several pages','Customers can tell whether their address qualifies'],
          ['Full redesign','Customers must ring to match parts to installed equipment','A buyer can find a compatible part and complete checkout'],
        ]},
      },
      {
        heading: 'How do you diagnose what is losing enquiries?',
        body: [
          'Compare search clicks, landing page visits, completed forms and enquiries received by staff over the same dates. Break the results down by device and service. Find the first point where the numbers change, then repeat that task yourself before deciding which part of the website needs work.',
          'Use Search Console to identify pages that still attract relevant searches. Compare those pages with analytics landing pages and the enquiry register. If form confirmations hold steady while the inbox goes quiet, inspect delivery rules and spam folders. If only mobile visitors disappear, test the page on a phone with the keyboard open.',
          'Save a baseline with the dates, traffic sources, event definitions and any promotions. Record loading speed, responsiveness and layout shifts using Core Web Vitals where field data is available. A large photograph that pushes the booking button away as someone taps it gives a designer a specific fault to investigate.',
        ],
        links:[['Write a brief for your first small business website','/guides/small-business-website-design'], ['Compare enquiry rates for the same traffic source','/tools/conversion-rate-calculator']],
      },
      {
        heading: 'Which existing pages should you keep, merge or remove?',
        body: [
          'Keep pages that answer distinct customer questions or support a working transaction. Merge overlapping pages into the strongest relevant destination and redirect the old addresses. Remove obsolete content without a replacement only after checking incoming links, search visits, sales use and any ongoing customer support needs.',
          'Combine a crawl with the existing sitemap, campaign destinations and links in customer emails. Ask reception which instructions they send after a sale. A page explaining how to reset a pump may generate no leads and still save the team a long support call every week.',
        ],
        table:{caption:'Illustrative content inventory for a pool shop',headers:['Old address','Evidence','Decision and destination','Owner'],rows:[
          ['/pool-servicing','Regular maintenance enquiries','Keep the address and update coverage','Service manager'],
          ['/green-pool-help','Same treatment as algae removal','Merge instructions into /algae-removal and redirect','Editor'],
          ['/summer-draw','Expired competition with no successor','Remove links and return 404 or 410','Developer'],
          ['/pump-reset','Linked in installation emails','Keep and test on a phone','Support lead'],
        ]},
        links:[['Review local service pages before merging them','/guides/local-seo-services']],
      },
      {
        heading: 'What goes into a website redesign brief?',
        body: [
          'A redesign brief should name the customer, the task they need to complete, the current obstacle and the evidence that will show it has been fixed. Attach the page inventory, identify systems that must keep working and say who can approve content, technical changes and launch.',
          'Copy the template below into your request for quotes. Replace the sample details with your own and ask each supplier to mark exclusions against the same rows. If an answer depends on access to the current system, arrange a review before accepting a fixed scope.',
        ],
        table:{caption:'Redesign brief template',headers:['Field to complete','Sample response'],rows:[
          ['Customer and goal','Pool owner requesting a recurring service from a phone'],
          ['Current obstacle','The booking calendar clears the postcode after a date change'],
          ['Content and assets','We supply approved photographs. Quote separately for rewriting service pages.'],
          ['Systems to retain','Domain, email, booking calendar, enquiry history and analytics property'],
          ['Acceptance test','Change the appointment date and confirm the correct postcode reaches dispatch'],
          ['Responsibilities','Operations approves copy. Supplier documents recovery steps. Owner authorises launch.'],
          ['Aftercare','Specify defect cover, response arrangements and ongoing hosting costs'],
        ]},
      },
      {
        heading: 'How do you compare redesign quotes and cost drivers?',
        body: [
          'Compare quotes by the work required to move the existing site safely. Count distinct templates, manual content edits, booking integrations and redirects. Ask who handles testing and repairs after launch. A short website with a custom quoting system can take more work than a large, consistent catalogue.',
          'A DIY refresh suits an owner who can edit a supported theme and restore a backup. A freelancer can handle a defined design or development problem if someone coordinates copy and approvals. An agency can coordinate several specialists when design, data migration and booking software must change together.',
          'Web Guys serves Australian small businesses only. A$29 to start, A$499 on approval, then A$29/month hosting from month two. GST included. Ask whether your existing content, redirects and integrations fit the proposed scope before budgeting for a migration.',
        ],
        links:[['Compare general website build costs in Australia','/guides/how-much-does-a-website-cost-australia'],['Check partner pricing','/pricing']],
      },
      {
        heading: 'How do you launch and check the first 30 days?',
        body: [
          'Launch with a tested backup, a named decision maker and a list of tasks that must work before the team signs off. Repeat the checks on the public domain immediately, review problems during the first month and compare genuine enquiries with the baseline after 30 days.',
        ],
        steps:[
          'Export the old site and database. Rehearse the restore and agree when a failed checkout or booking should trigger a rollback.',
          'Test the private preview with real devices. Check keyboard navigation, validation errors, confirmation emails and staff notifications.',
          'Publish during a staffed period. Check the live HTML and X-Robots-Tag headers for staging noindex directives on pages intended for search. Keep the preview private.',
          'Follow each changed address to its final destination. Fix redirect chains, internal links, canonical URLs and the sitemap.',
          'Submit a marked test enquiry. Confirm delivery to the right person and check that analytics records one successful submission even if the receipt is reloaded.',
          'Review indexing and broken links during the month. After day 30, repeat the form, analytics, redirect and noindex tests, then compare qualified enquiries by landing page and device.',
        ],
        links:[['Plan the next month of work','/plan'],['Review small business marketing priorities','/industries/small-businesses']],
      },
    ],
    faqs:[
      ['Should a redesign change the domain name?', 'Keep the current domain when it still represents the business and customers know it. A domain change adds work across email, printed materials, listings and redirects. If a rebrand requires a move, document every destination and keep control of the old domain so redirects continue working.'],
      ['Can I keep my existing website while the replacement is built?', 'Keep the public site available while the supplier builds a private preview. Agree how to copy orders, bookings and content edits made during development. Before switching over, reconcile the latest records and check that staff can still access older enquiries from the previous system.'],
      ['Who should own the website accounts?', 'The business should retain control of domain registration, hosting, analytics and the publishing system. Give suppliers individual access appropriate to their work. Ask for an account register and a list of licences that need renewal or replacement when the supplier stops maintaining the website.'],
      ['How do I judge a design preview?', 'Give someone unfamiliar with the business a realistic task such as booking a service outside normal hours. Watch where they hesitate without offering instructions. Ask them to explain what will happen after submission, then check that the page actually delivers the outcome they expected.'],
    ],
    sources:[
      ['Google Search Central · Site moves with URL changes','https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=en'],
      ['Google Search Central · Robots meta tags and headers','https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag?hl=en'],
      ['business.gov.au · Set up a business website','https://business.gov.au/online-and-digital/business-website/set-up-a-business-website'],
      ['web.dev · Web Vitals','https://web.dev/articles/vitals'],
    ],
  },
  {
    category:'guides', slug:'seo-for-roofers', channels:['seo'], tool:'seo-roi-calculator',
    title:'SEO for roofers: how roofing businesses can win local enquiries',
    description:'Match roofing searches to repairs, inspections and replacements. Improve your Google Business Profile, publish real projects and calculate how many jobs could cover SEO.',
    datePublished:'2027-01-01', sourcesAccessed:'1 January 2027', industryExamples:['roofers','contractors','hvac'],
    intro:'A homeowner with water coming through the ceiling wants to know who can attend. A strata manager comparing replacement quotes needs evidence that you can handle access and occupied buildings. Start your roofing SEO plan with the questions your estimator hears from each caller.',
    sections:[
      {
        heading:'Which roofing services need their own search pages?',
        body:[
          'Build separate pages when the work changes what customers need to know or how they should enquire. Urgent repairs need a clear contact route and accurate availability. Inspections, replacements, gutter work and commercial projects each deserve a distinct explanation when your team regularly accepts those jobs.',
          'Sort recent quotes by the words the customer used before a roofer diagnosed the problem. Someone describing a damp patch near a skylight may have no idea which flashing has failed. Explain what the crew can investigate and how to request a visit without asking the customer to diagnose the leak.',
        ],
        table:{caption:'Match the search to the estimator’s next step',headers:['Search need','Useful page detail','Next action'],rows:[
          ['Urgent roof leak','Current call hours and dispatch area','Call to check attendance'],
          ['Pre-purchase roof inspection','Access arrangements and report contents','Request an inspection date'],
          ['Roof replacement','Material options, removal and site preparation','Book a measure and quote'],
          ['Overflowing gutters','Repair, replacement and cleaning availability','Describe the affected section'],
          ['Commercial metal roofing','Access planning and examples on occupied premises','Send a project brief'],
        ]},
        links:[['Compare roofing SEO with paid campaigns','/industries/roofers']],
      },
      {
        heading:'When should metal and tiled roofs have different pages?',
        body:[
          'Create a material page when you genuinely work with that roof type and can explain distinct faults, options and examples. Keep materials together on a broader repair page when the only difference would be swapping a product name in the heading and repeating the same instructions.',
          'A tile repair page might explain how the crew checks whether replacement tiles match an older profile. A metal roof page could show what the estimator records around penetrations and sheet joins. Link each example to a relevant completed job. If the crew only replaces metal roofs, make that boundary visible before the form.',
          'Ask the estimator to read the draft and mark any promise that depends on a site visit. Replace blanket statements about curing leaks with the checks the business actually performs. Give customers a safe way to share existing photos without asking them to climb onto a roof.',
        ],
      },
      {
        heading:'How should a mobile roofer set up Google Business Profile?',
        body:[
          'Use the real business name, an accurate category, staffed contact hours and the areas your crews serve. If customers cannot visit your address, hide it and describe the service area. Check the public profile from a phone and follow the website link through to a working enquiry route.',
          'Draw the boundary from dispatch records. You may accept a large replacement further away than a minor gutter repair. Explain those differences on the website so a caller can check their job before waiting for a callback. Avoid creating extra profiles for suburbs where the business has no eligible base.',
          'A list of near-identical suburb pages that funnels everyone to the same generic form risks becoming doorway content. Use a regional service page until you have something useful to add locally, such as a documented project, different attendance arrangements or restrictions on the type of work you accept.',
        ],
        links:[['Review service-area profile management','/guides/local-seo-services'],['Explore SEO support','/seo']],
      },
      {
        heading:'How can completed jobs generate useful searches and reviews?',
        body:[
          'Turn a completed job into a short account of the original concern, what the crew found, the choices offered and the work completed. Use approved photographs and a broad location. Invite customers to describe their own experience honestly, regardless of whether they are likely to leave positive feedback.',
        ],
        steps:[
          'Add a close-out field to the job sheet for the customer’s original wording and the agreed scope.',
          'Obtain permission for publication. Remove identifying details, visible house numbers and private documents from images.',
          'Pair the before and after views with captions explaining the change. Describe any work left for a later visit.',
          'Link the project to the relevant service and add a route to request a similar inspection.',
          'Send a neutral review invitation after handover. Avoid incentives, suggested ratings and screening customers by satisfaction.',
        ],
      },
      {
        heading:'When should roofers prepare for seasonal demand?',
        body:[
          'Work backwards from local weather patterns, previous enquiry dates and crew availability. Prepare inspection and maintenance information before predictable busy periods. During an unexpected surge, update attendance information first so customers can decide whether to wait for your team or seek another available roofer.',
          'In parts of northern Australia, a crew might review gutter and drainage enquiries ahead of the wet season. A southern Australian business could check whether winter rain has previously exposed recurring leaks. In a snowy climate, look at requests around thaw periods. Use the local job diary to decide which pattern actually applies.',
          'Record storm dates alongside website results. If enquiries spike during a storm and fall away afterwards, compare ordinary weeks separately. Check whether callers asked for jobs outside your territory before crediting an optimisation change or expanding the area.',
        ],
      },
      {
        heading:'Should you hire roofing SEO help or do it yourself?',
        body:[
          'Keep profile updates, project notes and customer follow-up in house when someone can maintain them consistently. Hire help when valuable service pages are missing from search, multiple branches compete for the same work or nobody can connect organic enquiries with the inspections your estimator actually books.',
          'SEO Guys serves businesses in Australia only. Basic SEO from A$299/month inc GST, no setup fee. Advanced Growth A$299/week inc GST. Month-to-month. Ask which pages the provider will work on and how they will report a qualified roofing enquiry.',
        ],
        table:{caption:'Allocate the work before requesting a quote',headers:['Task','Roofing team supplies','Ask a provider to demonstrate'],rows:[
          ['Service coverage','Job types and travel limits','A page plan without duplicate suburb copy'],
          ['Project evidence','Approved photos and job notes','A draft that preserves technical accuracy'],
          ['Lead reporting','Quote references and inspection outcomes','A traceable path from landing page to booked visit'],
        ]},
        links:[['Interview an SEO consultant','/guides/how-to-hire-an-seo-consultant'],['Compare Australian SEO costs','/guides/how-much-does-seo-cost-australia']],
      },
      {
        heading:'How many extra roofing jobs would cover the SEO fee?',
        body:[
          'Divide the SEO cost for the period by the contribution from an additional completed job and round up. Use revenue left after materials, labour, travel and other direct costs. Track quote requests, booked inspections, accepted quotes and completed jobs separately so you can check whether extra enquiries paid off.',
          'Illustrative calculation using the Basic starting fee and an assumed A$180 contribution per repair on the same tax basis. A$299 divided by A$180 gives about 1.66, so two extra repairs cover the monthly fee and leave A$61 before overheads. Include internal writing time or additional website costs if they apply.',
          'Give each enquiry a job reference and reconcile repeated calls with the original request. Keep replacement work separate from repairs because a long quoting cycle can make a productive month look quiet. Count only additional work you could fulfil without displacing a more valuable booking.',
        ],
        links:[['Model SEO returns with your margins','/tools/seo-roi-calculator'],['Plan your next month','/plan']],
      },
    ],
    faqs:[
      ['Can a roofer rank outside the town where the business is based?', 'A roofer can attract enquiries from surrounding areas through relevant service information and genuine examples of nearby work. Distance also matters in local results. Adding a town to a service list cannot guarantee a map position, so check actual enquiries from that area before expanding coverage.'],
      ['What should we publish if the customer declines photos?', 'Respect the customer’s decision and keep the job private. Ask the estimator to explain a common question using a demonstration panel or a drawing you own. Label the example clearly and remove any site details that could identify the customer or their property.'],
      ['Should an emergency roofing page promise immediate attendance?', 'State the hours when calls are answered and explain how the dispatcher confirms attendance. If the business only schedules inspections during working hours, say so beside the number. Review the wording whenever weather or existing bookings change what the crew can realistically deliver.'],
      ['Why are organic calls increasing without more inspections?', 'Review a sample of call outcomes with reception. Separate supplier calls, repeat customers, unsupported materials, distant jobs and genuine requests that went unanswered. Compare the landing pages for each group and fix the biggest mismatch before commissioning another batch of service pages.'],
    ],
    sources:[
      ['Google Business Profile · Local ranking','https://support.google.com/business/answer/7091?hl=en'],
      ['Google Business Profile · Representation guidelines','https://support.google.com/business/answer/3038177?hl=en'],
      sources.starter, sources.spam,
      ['Google Business Profile · Getting reviews','https://support.google.com/business/answer/3474122?hl=en'],
    ],
  },
  {
    category:'guides', slug:'how-to-hire-a-google-ads-consultant', channels:['google'], tool:'google-ads-budget-calculator',
    title:'How to hire a Google Ads consultant',
    seoTitle:'How to hire a Google Ads consultant — interview checklist',
    description:'Compare a Google Ads audit with ongoing management. Brief a specialist, test their answers, keep account control and agree what to report in the first 30 days.',
    datePublished:'2027-01-01', sourcesAccessed:'1 January 2027', industryExamples:['small-businesses','contractors'],
    intro:'Give a prospective Google Ads consultant a real problem. Your dashboard says enquiries are up, but your estimator has fewer quotes to send. Ask what they would check before changing bids. Their answer will tell you who understands the business behind the account.',
    sections:[
      {
        heading:'Do you need a Google Ads audit or ongoing management?',
        body:[
          'Buy a one-off audit when you have a specific question and someone capable of implementing the findings. Choose ongoing management when search terms, budgets, lead quality and landing pages need regular attention. Decide who will make each change and check the result before signing a proposal.',
          'An audit for a garage door company might investigate why installation ads attract calls about spare remotes. Ask for examples from the search terms report, the campaigns affected and a proposed correction. A useful audit explains how to check that blocking irrelevant searches still allows valuable repair enquiries through.',
        ],
        table:{caption:'Choose an engagement by the work left to do',headers:['Engagement','What to request','Who acts afterwards'],rows:[
          ['Independent audit','Prioritised findings with evidence and risks','Your account operator implements and checks fixes'],
          ['Defined project','Repaired tracking or a campaign build with acceptance tests','A named employee takes over after handover'],
          ['Ongoing management','Regular reviews, changes and reporting against agreed outcomes','Specialist manages activity while sales confirms lead quality'],
        ]},
        links:[['Review the basics of a Search campaign','/guides/google-ads'],['Compare Google Ads management costs','/compare/google-ads-management-cost']],
      },
      {
        heading:'Is an independent consultant or an agency a better fit?',
        body:[
          'Choose the person or team that can cover your actual workload. An independent consultant may suit a stable account with a developer available internally. An agency may suit several locations requiring simultaneous copy, tracking and landing page changes. Ask who covers urgent issues when the operator is away.',
          'Walk through a real change such as a branch closing temporarily. Find out who can pause the affected ads, change the phone routing, correct the page and confirm that other branches remain live. Record response arrangements and any work charged outside the agreement.',
          'Google Ads Guys serves service businesses across Australia only. A$299/month inc GST. Landing page, campaign build and keyword research included. No setup fee. Month-to-month. Google ad spend separate.',
        ],
        links:[['Review management options','/google-ads-management'],['Compare Australian agency inclusions','/guides/google-ads-agency-cost-australia'],['Check flat fees against percentage fees','/compare/flat-fee-vs-percentage-of-ad-spend']],
      },
      {
        heading:'What should a Google Ads hiring brief include?',
        body:[
          'Give candidates the service you want to sell, the territory you cover, spare capacity, contribution per completed job and the exact conditions for a qualified lead. Include your media budget, separate fee allowance, account history and any restrictions on what the consultant can change without approval.',
          'Illustrative brief for an installer. A completed installation contributes A$600 after direct costs. The owner wants A$400 left for overheads and profit, leaving A$200 for acquisition. If one in four qualified enquiries becomes a completed job, the total allowance is A$50 per qualified enquiry, including management and creative costs.',
          'Describe a good lead in words too. A reachable property owner requesting a fitted door within the installation area qualifies. Someone asking for an instruction manual does not. Ask the candidate what they would do with a missed call that nobody has returned yet.',
        ],
        links:[['Model a media budget','/tools/google-ads-budget-calculator'],['Estimate cost per qualified lead','/tools/cost-per-lead-calculator']],
      },
      {
        heading:'Which interview questions reveal how a specialist works?',
        body:[
          'Ask the specialist to explain a decision using your lead records, search terms and spending limits. Listen for the evidence they need, what they would change first and how they would detect harm. Ask the person who will operate the account to answer using a specific example.',
          'Request a blank report or a demonstration with illustrative data. A candidate should be able to show the structure of their analysis while protecting other advertisers’ information. Be wary of guaranteed sales, vague invoices, pressure to increase spend before testing tracking or refusal to provide direct account access.',
        ],
        table:{caption:'Interview prompts and evidence to request',headers:['Question','Useful answer','Follow-up'],rows:[
          ['What would you exclude?','Shows an irrelevant query and checks related valuable searches','Which match type would you use and why?'],
          ['Why did reported leads double?','Checks duplicate events and reconciles real enquiries','Can we trace a submission to the sales register?'],
          ['When would you raise spend?','Checks contribution, available staff and cost of extra bookings','Who approves the new ceiling?'],
          ['What happens if we leave?','Identifies transferable assets, licences and access','Can we see those terms in writing?'],
        ]},
      },
      {
        heading:'How do you retain control of the Google Ads account?',
        body:[
          'Keep administrative access under business-controlled identities and verify that the business can sign in independently. Give an auditor read-only access where practical. For ongoing work, review standard access or a manager account link and understand any ownership request before approving it. Never share a personal password.',
          'Record the customer ID, billing arrangements, recovery contacts and the names of current administrators. Check the permissions for analytics, tag management, call tracking, the website and the domain separately. Google Ads access alone cannot tell you who controls the number displayed on a landing page.',
          'Ask for a breakdown of media spend, fees and outside services. Agree who receives invoices and how you can reconcile charges to the advertising account. Document any rights to retain landing pages, copy and call recordings when the engagement ends.',
        ],
      },
      {
        heading:'What should happen in the first 30 days?',
        body:[
          'Start with a baseline and an agreed definition of success. Test conversion tracking before making major campaign changes, then review actual search terms and sales outcomes. Ask for a short weekly decision log and a monthly reconciliation showing spend, qualified leads, booked jobs and outstanding sales decisions.',
        ],
        steps:[
          'Days 1–5. Save campaign settings, budgets and historical results. Confirm who can approve spend, publish pages and handle urgent issues.',
          'Days 6–10. Agree which conversions guide bidding and which are diagnostic. Test successful forms, failed forms and calls. Match each test to the sales record and remove duplicates.',
          'Days 11–17. Review locations, schedules and search terms. Document proposed exclusions and check whether any would block profitable work.',
          'Days 18–24. Make a clearly defined change. Record the date, expected effect and conditions for reversing it. Report spend and lead issues each week.',
          'Days 25–30. Reconcile platform totals with sales outcomes and invoices. Separate open quotes from lost work and schedule a later review for jobs with longer decision cycles.',
        ],
        links:[['Set priorities for the first month','/plan']],
      },
      {
        heading:'How do you switch providers without losing account history?',
        body:[
          'Confirm that your business can administer the existing account before ending the old arrangement. Invite the incoming specialist, document dependencies and agree an exact changeover time. Verify billing, live destinations and conversion tracking under the new arrangement before removing obsolete access and checking the change history.',
          'If the outgoing provider supplies a call tracking number or hosts the landing page, arrange a transfer or replacement first. Test each ad destination after the switch. Assign one person to control budgets throughout the handover so two operators cannot independently restart paused campaigns.',
        ],
      },
    ],
    faqs:[
      ['Does a Google Ads certification settle the hiring decision?', 'A certification can help you check familiarity with the platform. Ask the proposed operator to interpret a sample report, explain a tracking fault and describe how they would respond to poor sales feedback. Those tasks show how they apply that knowledge to your account.'],
      ['Can a consultant review an account without making changes?', 'Read-only access lets an auditor examine account information without editing live campaigns. Agree what they may export, how they will protect it and when access ends. If the review includes website tags or sales data, arrange separate permissions or provide a limited demonstration.'],
      ['What should a weekly update contain?', 'Ask for spend against the agreed limit, unusual search terms, tracking faults, changes made and decisions awaiting approval. Include comments from the people answering enquiries. A short note that identifies a broken booking form and assigns a repair is more useful than an unexplained chart.'],
      ['Who decides whether a phone call counts as a lead?', 'The business should define a qualified call with the specialist and reception team. Record the service requested, location and outcome against a reference. Call duration can help prioritise review, but a long conversation with a supplier should never count as a new customer opportunity.'],
    ],
    sources:[sources.access,sources.fees,sources.terms,sources.leads],
  },
  {
    category:'guides', slug:'facebook-lead-ads', channels:['meta'], tool:'facebook-ads-cost-calculator',
    title:'How do Facebook lead ads work and are they worth it?',
    seoTitle:'Facebook lead ads — instant forms, costs and booked jobs',
    description:'Compare Facebook and Instagram instant forms with landing pages, calls and messages. Write qualifying questions, deliver leads to sales and calculate cost per booked job.',
    datePublished:'2027-01-01', sourcesAccessed:'1 January 2027', industryExamples:['local-businesses','small-businesses'],
    intro:'A cheap Facebook enquiry can be expensive if nobody remembers requesting a quote. Before buying more leads, decide what a suitable customer should understand before submitting the form, who will call them and how you will recognise a profitable booking.',
    sections:[
      {
        heading:'How do Facebook and Instagram instant forms work?',
        body:[
          'A lead ad can open an instant form inside Facebook or Instagram. People review contact details that may already be filled in, answer your questions and submit a request. Your team then retrieves the enquiry or receives it through a connected system and follows up as promised.',
          'Consider a mobile car detailer offering a quote for interior cleaning. A short video shows the service and names the suburbs covered. The form asks for the vehicle type and postcode. The confirmation explains when a staff member will ring to discuss condition and availability. A submitted request still needs a confirmed appointment.',
        ],
        links:[['Choose a Facebook ads agency and check access','/guides/how-to-hire-a-facebook-ads-agency'], ['See where lead campaigns fit in Meta Ads','/guides/meta-ads'],['Plan local customer acquisition','/industries/local-businesses']],
      },
      {
        heading:'Should you use an instant form, website, message or call?',
        body:[
          'Use an instant form when a short set of answers lets staff take the next step. Choose a website when buyers need detailed comparisons or a live calendar. Messages suit questions that need a conversation, while calls suit urgent requests when someone is available to answer.',
          'Follow an enquiry through the actual booking process before choosing. A customer who needs to check a vehicle size chart may benefit from visiting the website. Someone unsure whether pet hair removal is available could resolve that question with a message before giving contact details.',
        ],
        table:{caption:'Choose the route your team can support',headers:['Route','Best fit','Failure to watch for'],rows:[
          ['Instant form','Request a callback with a few details','Outdated contact information'],
          ['Website landing page','Compare packages or reserve a time','Slow loading or a broken mobile calendar'],
          ['Messages','Clarify an unusual request','Conversations left unassigned'],
          ['Calls','Check same-day availability','Missed calls during service visits'],
        ]},
        links:[['Estimate Facebook advertising costs','/guides/how-much-do-facebook-ads-cost'],['Compare Instagram costs','/guides/how-much-do-instagram-ads-cost']],
      },
      {
        heading:'How much friction should a lead form add?',
        body:[
          'Start with the shortest form that gives staff enough information to act. Test a higher-intent version with a review step where available or an extra question that changes eligibility. Compare reachable customers, qualified requests and bookings after equal follow-up time before deciding which version earns more budget.',
          'Write each question beside the decision it changes. Replace “Tell us about your needs” with a short choice that routes the enquiry to the right person. Include an unsure option when an honest customer may need advice. Remove any field that nobody checks before the first conversation.',
        ],
        table:{caption:'Qualifying questions for a mobile detailing quote',headers:['Question','Answer format','Action for staff'],rows:[
          ['Where will the vehicle be parked?','Service postcode','Check the travel area before offering times'],
          ['Which vehicle needs cleaning?','Car, SUV, van or other','Select a suitable appointment length'],
          ['What would you like cleaned?','Interior, exterior, both or unsure','Prepare a relevant quote or explain options'],
          ['When can we ring?','Available callback windows','Assign the request to a staffed shift'],
        ]},
      },
      {
        heading:'How do you set up a Facebook lead ad?',
        body:[
          'Choose the leads objective in Ads Manager and select instant forms as the destination where available. Match the advert, form introduction and confirmation to the same offer. Add a privacy notice and test delivery with the person responsible for responding before you commit budget to live traffic.',
        ],
        steps:[
          'Define a qualified request and decide what you can spend to win a completed job. Set a test budget and a review date.',
          'Choose the correct business identity and service territory. Check how the creative appears across your selected Facebook and Instagram placements.',
          'Show the work, name the customer it suits and describe what submitting the form requests. Avoid implying that a quote request reserves a time.',
          'Select the contact fields and qualifying questions. Read the form on a phone and remove any repeated details.',
          'Link to a clear privacy policy. Explain who receives the information, why you collect it and how someone can contact you. Check any additional consent needs for your circumstances.',
          'Write a confirmation with the expected response window. Send a test record, check each field at the destination and confirm that the assigned staff member receives an alert.',
        ],
        links:[['Model a Facebook campaign budget','/tools/facebook-ads-cost-calculator'],['Build a campaign plan','/plan']],
      },
      {
        heading:'How should leads reach the person who follows up?',
        body:[
          'Connect the form to your customer relationship management system or assign someone to download leads securely from Meta and import them on a schedule. Give every request an owner, a due time and a status. Reconcile submissions with received records so a failed connection cannot silently stop follow-up.',
          'Map the form name, submission time, campaign, phone, postcode and answers into the correct fields. Check that phone numbers retain their leading zero and that a repeat customer’s new request does not overwrite an open job. Restrict downloads to authorised staff and follow your data handling policy for local copies.',
          'Open the call with the original request. “You asked about interior cleaning for a van in Preston. Is this still a good time to discuss the quote?” Record unreachable, outside area, qualified, quoted, booked and completed outcomes separately. Assign a backup for staff absences and investigate missing alerts before increasing spend.',
        ],
      },
      {
        heading:'Are Facebook lead ads worth the cost per booked job?',
        body:[
          'Facebook lead ads are worthwhile when the contribution from completed work covers advertising, management and follow-up costs with enough left for your profit target. Divide spend by qualified leads and then by booked jobs. Check cancellations and completed invoices before treating those bookings as earned revenue.',
          'Illustrative comparison in Australian dollars using media spend only. Both campaigns spend A$600. The shorter form produces more submissions, but the extra question helps staff identify suitable work. Track each group for the same length of time and count repeat submissions for the same job once.',
        ],
        table:{caption:'Illustrative results for the same offer and media spend',headers:['Measure','Short form','Extra qualifying question'],rows:[
          ['Enquiries','60','30'],['Cost per enquiry','A$600 ÷ 60 = A$10','A$600 ÷ 30 = A$20'],
          ['Qualified leads','15','20'],['Cost per qualified lead','A$600 ÷ 15 = A$40','A$600 ÷ 20 = A$30'],
          ['Booked jobs','5','8'],['Cost per booked job','A$600 ÷ 5 = A$120','A$600 ÷ 8 = A$75'],
        ]},
        links:[['Calculate your own cost per lead','/tools/cost-per-lead-calculator']],
      },
      {
        heading:'When should you hire someone to manage lead ads?',
        body:[
          'Manage a simple campaign yourself if you can test the form, monitor delivery and review sales outcomes regularly. Consider a specialist when multiple offers, creative tests or integrations compete for staff time. Ask who fixes failed delivery and who reports results beyond the initial form submission.',
          'Meta Ads Guys pricing by market is US$299/month; A$299/month inc GST; NZ$299/month incl GST. Ad spend paid separately to Meta. No setup fee.',
          'Meta Ads Guys serves US service businesses and online stores; Australian trades and service businesses; NZ tradies, service businesses and online stores. Confirm who handles customer callbacks and CRM work before comparing the fee with your own time.',
        ],
        links:[['Explore Meta Ads management','/meta-ads-management'],['Compare Meta Ads pricing models','/compare/meta-ads-pricing']],
      },
    ],
    faqs:[
      ['Do I need a website to collect Facebook leads?', 'An instant form can collect a request without sending the customer to a separate landing page. You still need an accessible privacy policy link and a way to explain the offer. Check that the policy opens on a phone without requiring a customer login.'],
      ['Can I run a campaign without a CRM?', 'A small team can use a controlled download and a restricted enquiry register. Assign someone to collect new records, check for duplicates and log each contact attempt. Move to an integration when manual collection causes delays or staff struggle to see who owns each request.'],
      ['Why do people say they never requested a quote?', 'Check whether the advert clearly explains that submitting triggers a callback. Review any prefilled details, the form introduction and the time between submission and contact. Remind the person which service they enquired about, respect their preferences and record the outcome before changing the campaign.'],
      ['How can I compare Facebook and Instagram lead quality?', 'Keep the offer, eligibility rules and follow-up process consistent. Where reporting allows, group submissions by placement and match them to qualified requests and completed jobs. Keep unassigned records visible and allow the same time for each group to progress before comparing the cost of winning work.'],
    ],
    sources:[
      ['Meta for Business · Lead ads','https://www.facebook.com/business/ads/ad-objectives/lead-generation'],
      ['Meta Business Help Centre · Lead ads (sign-in may be required)','https://www.facebook.com/business/help/1481110642181372'],
      sources.forms,
    ],
  },
  {
    category:'guides', slug:'how-to-hire-a-facebook-ads-agency',
    title:'How to hire a Facebook ads agency',
    seoTitle:'How to hire a Facebook ads agency and keep account control',
    description:'Compare Facebook and Instagram providers, separate creative fees from ad spend and check account ownership. Includes interview questions and a first-month plan.',
    intro:'Ask each shortlisted agency to walk you through a bad week. Leads doubled, the phone barely rang and the diary is empty. The useful answer tells you who checks the form, who calls the leads and who can stop the spend while they investigate.',
    datePublished:'2027-01-02', sourcesAccessed:'2 January 2027', channels:['meta'], tool:'facebook-ads-cost-calculator',
    sections:[
      {
        heading:'Are you ready to hire a Facebook ads agency?',
        body:[
          'Hire a Facebook ads agency when you can describe a profitable sale, supply material for adverts and follow each enquiry through to an outcome. Before requesting proposals, test the route from a mobile advert to a real booking or checkout and assign someone to fix any gaps.',
          'For a fencing business, check that the estimator has space for site visits, the office knows which suburbs qualify and the owner has permission to use project photographs. For a shop, check stock, delivery exclusions, returns and the margin on the particular range being promoted.',
          'Run a dummy request while the usual receptionist is away. If it sits in a personal inbox until their return, arrange cover before paying for more enquiries. Agree who can approve a new advert when the original offer sells out.',
        ],
        links:[['Review the Meta Ads guide','/guides/meta-ads'],['Test the Facebook lead journey','/guides/facebook-lead-ads']],
      },
      {
        heading:'Which kind of provider suits the work?',
        body:[
          'Choose a provider by identifying the work your team cannot do consistently. A business with a photographer and a clear offer may need campaign management alone. A retailer changing ranges frequently may also need someone to plan shoots, edit video and coordinate product pages.',
          'Give everyone the same sample task. Ask how they would replace an advert for an unavailable product before the weekend. Record who changes the destination, who supplies new footage and how long approval takes. Compare that answer with the cover promised in the proposal.',
        ],
        table:{caption:'Who handles a change of offer?',headers:['Option','Good fit','Check before hiring'],rows:[
          ['Agency','Campaign, design and production work overlap','Which people actually work on the account?'],
          ['Freelancer','You need direct contact with one specialist','Who handles leave and technical problems?'],
          ['Managed service','The recurring tasks are well defined','Which edits and reports fall outside scope?'],
          ['In-house','Offers depend on daily stock or roster decisions','Can the team cover both creative and measurement?'],
        ]},
        links:[['Check what Meta Ads management involves','/meta-ads-management'],['Compare staffing costs','/compare/in-house-marketing-vs-agency']],
      },
      {
        heading:'What should the brief and quote include?',
        body:[
          'Write a brief that names the customer, offer, service area, exclusions and maximum spend. Include the action you want after the click and how you recognise a worthwhile enquiry. Request separate figures for management, media and creative production so you can compare equivalent proposals.',
          'A useful brief might read “We quote for new residential fences in our delivery area. We cannot take patch repairs. Show the difference between timber and steel using our approved images. Send requests to the estimator and report accepted projects after the quote window closes.” Attach the suburb list and a sample quote with customer details removed.',
          'Meta Ads Guys serves US service businesses and online stores; Australian trades and service businesses; NZ tradies, service businesses and online stores. US$299/month; A$299/month inc GST; NZ$299/month incl GST. Ad spend paid separately to Meta. No setup fee.',
        ],
        table:{caption:'Separate the invoices before comparing totals',headers:['Cost','Ask for','Watch for'],rows:[
          ['Management','Routine changes, meetings and reporting','Extra charges for new campaigns'],
          ['Media','Approved limit and billing account','Budget increases without approval'],
          ['Production','Shoot, edits, sizes and usage period','Renewals for music, images or talent'],
          ['Technical work','Landing page, form and tracking tests','Ongoing software or integration fees'],
        ]},
        links:[['Compare Meta Ads pricing','/compare/meta-ads-pricing'],['Plan Facebook costs','/guides/how-much-do-facebook-ads-cost'],['Allow for Instagram production','/guides/how-much-do-instagram-ads-cost']],
      },
      {
        heading:'Which interview questions reveal how an agency works?',
        body:[
          'Ask the person who will run your campaign to explain a decision using a sample report. Look for a clear link between the evidence, the proposed change and the result they will check. Ask who has authority to stop an advert or approve extra production.',
          '“What would you check if cheap leads never answer?” Listen for a test submission, a check of the callback delay and a review of what the form promised. “What would you change if every sale came from existing customers?” Look for a way to separate repeat purchases from acquisition.',
          'Ask to see a blank reporting template. Guaranteed returns, pressure to sign before seeing the scope and refusal to show the underlying account are reasons to pause. A responsible candidate should also decline to show identifiable customer records from another client.',
        ],
      },
      {
        heading:'How do you give access and protect customer information?',
        body:[
          'Keep the business portfolio under company control and grant the agency partner access to the assets required for its work. Confirm the partner identity independently, use individual sign-ins and never share passwords or login codes. Keep a second trusted person inside the business able to restore access.',
          'Record the owner and identifier of the ad account, Facebook Page, Instagram account and pixel or dataset. Check your business controls the domain registration, website and billing. If an earlier supplier owns an asset, resolve the arrangement before building another campaign around it.',
          'Ask for a map of browser events sent by Meta Pixel and server events sent through Conversions API. Inspect a test submission for unnecessary fields, sensitive details and duplicate events. Confirm the privacy notice and consent choices cover the proposed use. Keep free-text replies out of tracking and restrict access to downloads.',
        ],
      },
      {
        heading:'What should happen in the first 30 days?',
        body:[
          'Use the first month to verify access, launch a controlled test and reconcile reported results with actual sales. Agree the spending limit and review dates before launch. Give the provider a named contact for lead feedback and a clear rule for pausing a broken campaign.',
        ],
        steps:[
          'Days 1–5. Sign the scope, list account owners and agree cancellation notice, file formats, usage rights and the deadline for returning or deleting lead exports.',
          'Days 6–10. Approve the copy and creative. Submit a test lead on a phone and follow it through the inbox, assignment and callback.',
          'Days 11–20. Launch within the agreed limit. Compare the reasons people are declined with the promise in each advert before changing audiences.',
          'Days 21–30. Review spend, unique requests, qualified contacts, quotes and paid work. Keep undecided quotes visible and set a date to revisit them.',
        ],
      },
      {
        heading:'How do you know whether the agency pays for itself?',
        body:[
          'Compare the contribution from new customers with the full cost of winning them. Deduct labour, materials, fulfilment and refunds from sales before subtracting media, management and production. Use customers acquired during the same period and allow enough time for their orders to settle.',
          'Illustrative example in Australian dollars. Six new jobs contribute A$350 each after delivery costs, or A$2,100. Media costs A$1,200, management A$299 and production A$301. The remaining A$300 must still cover overheads. Losing one booking cuts contribution to A$1,750 and leaves a shortfall of A$50.',
          'At exit, confirm which campaigns will stop, download reports and collect editable creative files covered by the agreement. Test your own access, redirect new leads, settle outstanding invoices and remove partner and integration access that is no longer needed.',
        ],
        links:[['Calculate customer acquisition cost','/tools/customer-acquisition-cost-calculator'],['Check revenue against media spend','/tools/roas-calculator']],
      },
    ],
    faqs:[
      ['Should I hire separate Facebook and Instagram agencies?', 'Start by asking whether one team can adapt the offer for each placement and report meaningful outcomes separately. Separate providers can make sense when production needs differ substantially. Assign one person to coordinate budgets, resolve overlapping claims for sales and keep account access current.'],
      ['Can I keep my existing ad account?', 'Ask the provider to inspect the existing account with you before proposing a replacement. Check ownership, billing status and whether your staff can still see previous campaigns. If a new account is necessary, document the reason and what history will remain available.'],
      ['Who owns the videos after the agreement ends?', 'Check the signed licence and production agreement before assuming the files are yours to reuse. Specify whether you receive raw footage, editable projects or finished adverts. Confirm where you may run them, for how long and whether another editor may adapt them.'],
      ['How should I check an agency reference?', 'Ask for a reference who has agreed to speak about a comparable assignment. Ask how quickly problems were reported, what the client had to supply and whether invoices matched the proposal. A useful reference can describe the working relationship without disclosing confidential performance figures.'],
    ],
    sources:[
      ['Meta Blueprint · Setting up a business portfolio','https://www.facebookblueprint.com/student/path/219702-business-portfolio-course'],
      ['Meta for Business · Agency partner access','https://en-gb.facebook.com/business/m/managed-meta-accounts/faq/organization-manager'],
      ['Meta for Business · Meta Pixel','https://www.facebook.com/business/tools/meta-pixel'],
      ['Meta for Business · Conversions API','https://www.facebook.com/business/tools/conversions-api'],
    ],
  },
  {
    category:'guides', slug:'google-ads-for-small-business',
    title:'How can a small business use Google Ads profitably?',
    seoTitle:'Google Ads for small business — plan a profitable first test',
    description:'Choose one local service, work out your maximum cost per lead and match Search ads to staffed hours. Follow a 30-day plan and decide when to hire help.',
    intro:'A locksmith on a ladder cannot take an urgent call. A property manager arranging a lock change next week may happily wait for a written quote. Start your Google Ads campaign by choosing which request you can handle well this week.',
    datePublished:'2027-01-02', sourcesAccessed:'2 January 2027', channels:['google'], tool:'google-ads-budget-calculator',
    industryExamples:['small-businesses','local-businesses','hvac'],
    sections:[
      {
        heading:'Is the business ready to pay for enquiries?',
        body:[
          'Run a first campaign when you have spare capacity for a specific service, a reliable way to answer enquiries and enough margin to fund a test. Check the next available appointment, travel time and who can confirm a booking while the owner is on site.',
          'Draw two columns in the diary for urgent and planned work. An urgent lockout needs someone to answer immediately and a technician close enough to attend. A scheduled rekey needs a clear list of doors, an access arrangement and time to quote. Reserve slots for existing commitments first.',
          'If the same person handles both types of work, start with the one that survives interruptions. Pause urgent promotion when dispatch closes. A planned work form can remain useful after hours if the page states when someone will reply and the team can keep that promise.',
        ],
        links:[['Review the small business playbook','/industries/small-businesses'],['Compare local marketing options','/industries/local-businesses'],['Separate seasonal repairs and quotes','/industries/hvac']],
      },
      {
        heading:'How much can you afford to pay per lead?',
        body:[
          'Start with the contribution from a completed job after labour, parts and travel. Reserve enough for overheads and profit, then deduct any non-media acquisition costs per job. Multiply the remaining allowance by the share of unique enquiries that become paid jobs to find your media limit per lead.',
          'Illustrative example. A scheduled job brings in A$480 and costs A$280 to deliver. Keep A$100 for overheads and profit. Allow A$20 per job for management and other acquisition work. That leaves A$80 for advertising. If one in four enquiries becomes paid work, the media ceiling is A$20 per enquiry.',
          'At an illustrative A$2 per click, you need an enquiry from one in ten clicks to meet that ceiling. If only one in eight enquiries closes, the ceiling falls to A$10. Recalculate the management allocation using actual completed jobs because fixed fees continue through slow periods.',
        ],
        links:[['Estimate the Google Ads budget','/tools/google-ads-budget-calculator'],['Set a target conversion rate','/tools/conversion-rate-calculator'],['Understand Google Ads costs','/guides/how-much-does-google-ads-cost']],
      },
      {
        heading:'Which Google Ads campaign should you start with?',
        body:[
          'Start with Search when you can name a service people actively request and want to review the searches behind enquiries. Consider Performance Max when you can provide useful creative assets and reliable conversion goals across channels. Choose the format that lets you answer your immediate business question.',
          'For the locksmith, the first question is whether local requests for planned lock changes turn into profitable visits. A narrow Search test makes it easier to discuss specific enquiries with the person answering calls. Keep other campaigns separate while you establish what qualifies as a booking.',
        ],
        table:{caption:'Choose the first test by what you can measure',headers:['Campaign','How it reaches people','Check before starting'],rows:[
          ['Search','Text adverts against relevant searches','Can you match each job to a useful page?'],
          ['Performance Max','A goal-based campaign across Google inventory including Search, YouTube and Display','Can you distinguish a completed request from a casual click?'],
          ['Display','Visual adverts on participating sites and apps','Do you have suitable images and a clear reason to reach people while browsing?'],
        ]},
        links:[['Read the Google Ads campaign guide','/guides/google-ads']],
      },
      {
        heading:'How do you limit the first campaign to nearby jobs?',
        body:[
          'Choose a service area you can reach profitably during the advertised hours. For customers who need to be nearby, review the Presence option, which targets people in or regularly in your selected locations. The broader Presence or Interest setting can also reach people interested in those places.',
          'Draw the boundary using actual routes. A suburb across a toll bridge might take longer to reach than a more distant suburb along the same road. Compare the job postcode collected at booking with the campaign area. Google uses location signals, so targeting cannot guarantee every job is inside the boundary.',
          'An interstate property manager may book a local lock change. Keep a record of those requests before excluding remote decision makers. If they justify a separate test, name the property location in the advert and ask for the job suburb early in the form.',
        ],
      },
      {
        heading:'How should keywords, calls and landing pages fit together?',
        body:[
          'Group keywords around one job and use the same language in the advert and landing page. Give urgent callers a working phone number during answered hours. For planned jobs, show what the quote covers, request the minimum useful information and confirm when the customer can expect a response.',
          'Start with terms such as “rental lock change” and “rekey locks after moving”. Exact match can cover searches with the same meaning or intent. Phrase match can cover searches that include the meaning of the keyword. Neither requires every search to reproduce the words you typed.',
          'Open the page on a phone. Check the call goes to the right desk, the suburb field accepts the service area and a failed form preserves the answers. Record successful requests separately from phone taps. Where call measurement is available, check answered conversations against bookings before treating calls as qualified leads.',
        ],
      },
      {
        heading:'What should you do in the first 30 days?',
        body:[
          'Spend the first month checking whether the campaign brings suitable work at a sustainable cost. Review search terms every week, trace enquiries through to invoices and change one important variable at a time. Pause promptly if the phone stops working or the team runs out of appointments.',
        ],
        steps:[
          'Days 1–5. Choose one service and location. Write the maximum cost per lead beside the available slots and agree a total amount you can risk.',
          'Days 6–10. Build the ad group, set hours and check location options. Test a successful form, a rejected form and a call. Verify the successful request counts once.',
          'Days 11–17. Read the available search terms with whoever answers the phone. Mark relevant jobs, unrelated searches and uncertain cases. Exclude clear mismatches such as training courses if you sell no training.',
          'Days 18–24. Repeat the review. Check that a negative keyword would not also block profitable requests. Compare missed calls by hour before expanding the schedule.',
          'Days 25–30. Reconcile costs with paid jobs and list open quotes separately. Decide whether to keep the test running, fix the booking path or stop. Revisit pending quotes after the normal decision period.',
        ],
        links:[['Draft negative keywords for review','/tools/negative-keyword-generator']],
      },
      {
        heading:'When should a small business hire Google Ads help?',
        body:[
          'Manage a straightforward campaign yourself if you can check tracking, read search terms weekly and act on missed calls. Hire help when setup errors or competing demands prevent those checks. Keep responsibility for margins, service availability and booking feedback inside the business whichever arrangement you choose.',
          'Google Ads Guys serves service businesses across Australia only. A$299/month inc GST. Landing page, campaign build and keyword research included. No setup fee. Month-to-month. Google ad spend separate.',
        ],
        table:{caption:'Choose who will do the work',headers:['Approach','Best use','Owner still needs to'],rows:[
          ['DIY','One job type and regular review time','Maintain the page and test tracking'],
          ['One-off specialist','Uncertain call tracking or account setup','Run weekly checks after handover'],
          ['Ongoing management','Frequent changes to budgets, areas or offers','Approve spend and report paid work'],
        ]},
        links:[['Check the management scope','/google-ads-management'],['Compare agency costs in Australia','/guides/google-ads-agency-cost-australia'],['Interview a Google Ads consultant','/guides/how-to-hire-a-google-ads-consultant']],
      },
    ],
    faqs:[
      ['Can I advertise if I work alone?', 'Yes, provided customers can reach you in the way the advert promises. If you cannot take calls on site, start with scheduled quotes and a realistic reply window. Review the diary before opening more hours and check how often callers leave without a response.'],
      ['Should I advertise my own business name?', 'Separate searches for your name from searches for the service. Check whether existing customers are using paid links to find directions or rearrange appointments. Compare total new bookings across paid and unpaid routes before deciding whether to keep spending on your name.'],
      ['What if the campaign gets clicks but no enquiries?', 'Test the destination on a mobile connection and submit the form yourself. Check whether the office received it and whether the conversion appeared. Then compare the visible searches with the service, location and availability on the page before buying more traffic.'],
      ['How do I handle jobs that take weeks to close?', 'Group enquiries by the week they arrived and keep each group open through the usual quotation period. Report bookings, cancellations and payments as separate stages. Compare groups of similar age so a recent batch of undecided quotes does not look like a failed campaign.'],
    ],
    sources:[
      sources.search, sources.terms,
      ['Google Ads · Location options','https://support.google.com/google-ads/answer/1722038?hl=en'],
      ['Google Ads · Keyword matching','https://support.google.com/google-ads/answer/7478529?hl=en'],
      ['Google Ads · Conversion measurement','https://support.google.com/google-ads/answer/1722022?hl=en'],
      ['Google Ads · Performance Max','https://support.google.com/google-ads/answer/10724817?hl=en'],
      ['Google Ads · Campaign types','https://support.google.com/google-ads/answer/2567043?hl=en'],
    ],
  },
  {
    category:'guides', slug:'seo-for-dentists',
    title:'SEO for dentists: how dental practices can attract new patients',
    description:'Plan dental service pages, check clinic and practitioner Google profiles and measure attended first visits privately. Includes Australian advertising guidance.',
    intro:'A parent checking whether siblings can visit together and a new resident searching for an urgent appointment have different questions. Try both journeys on your phone. If they end at the same long list of treatments, start by making the next step clearer for each visitor.',
    datePublished:'2027-01-02', sourcesAccessed:'2 January 2027', channels:['seo'], tool:'seo-roi-calculator',
    industryExamples:['dentists','healthcare','chiropractors'],
    sections:[
      {
        heading:'Which pages should a dental practice build first?',
        body:[
          'Start with the appointments the practice can accept and the questions reception answers before booking them. Give each substantially different visit its own page. Explain who provides the service, which clinic offers it, how the first appointment works and how a new patient can request a time.',
          'Ask reception to tally recurring questions without recording patient details. If callers keep asking whether an online slot is suitable for a first visit, put that answer beside the booking link. A useful page can prevent a wasted trip as well as help someone find the practice.',
        ],
        table:{caption:'Plan a different route for each kind of dental visit',headers:['Page','Question to answer','Next step'],rows:[
          ['General dentistry','What happens at a first check-up and how are fees explained?','Choose a new-patient appointment'],
          ['Emergency dental care','Who answers during opening hours and what happens after closing?','Call the clinic to check availability'],
          ['Children’s dentistry','Which ages does the practice see and can siblings visit together?','Ask reception about family bookings'],
          ['Elective treatments','Who assesses suitability and discusses alternatives, costs and risks?','Request an initial consultation'],
        ]},
        links:[['Compare dental marketing channels','/industries/dentists'],['Review SEO fundamentals','/guides/seo']],
      },
      {
        heading:'How should clinics and dentists use Google Business Profile?',
        body:[
          'Check the clinic listing against the name on the door, the telephone reception answers and the hours patients can actually attend. Review practitioner eligibility separately. Google distinguishes a practice with several public-facing dentists from a branded location where one dentist is the only public-facing practitioner.',
          'For a shared clinic, keep the organisation profile distinct from eligible individual profiles. A practitioner should be public-facing and directly contactable at the verified location during the stated hours. Use the practitioner’s name without adding the clinic name to that individual listing. Avoid creating profiles for each treatment.',
          'For a sole public-facing practitioner representing a branded organisation, Google recommends a shared profile combining the brand and practitioner name. Check for an existing listing before creating another. Keep control with the practice and review access whenever a dentist or supplier leaves.',
        ],
        links:[['Check a local SEO proposal','/guides/local-seo-services']],
      },
      {
        heading:'What changes when the practice has several locations?',
        body:[
          'Build a page for each real clinic that helps patients choose where to attend. Include the local team, available services, opening hours, accessible entrance, transport and the correct booking destination. Link each eligible location profile to the corresponding page and test the entire journey on mobile.',
          'Suppose the town centre clinic has a lift and accepts Saturday bookings while a second surgery offers weekday appointments near a school. Explain those differences near the top of each page. A parent selecting the second surgery should see its calendar even if the booking system usually opens at the town centre.',
          'Create one central page for a treatment offered across the group. Link to the locations that provide it and explain meaningful differences there. Avoid copying the same treatment page for every surrounding suburb. Assign someone at each branch to flag changed hours, departing clinicians and temporary closures.',
        ],
      },
      {
        heading:'How can readers check who reviewed the information?',
        body:[
          'Give each dentist a profile with their actual qualifications, role, locations and appointment types. Link clinical explanations to the person who reviewed them and show the review date. Use a reviewer byline only after that clinician has checked the published wording, including headings and booking prompts.',
          'Ask the reviewer to mark any wording that assumes suitability, implies a guaranteed outcome or leaves out an important limitation. Have reception check practical instructions separately. Record who will revisit the page if the team, equipment or approach changes.',
          'Add a new-patient page covering arrival time, paperwork, payment arrangements and how to request communication support. Explain how patients receive information following appointments, where to direct questions privately and how to arrange a follow-up. Keep existing patient bookings separate from first visits.',
        ],
        links:[['Review healthcare marketing considerations','/industries/healthcare'],['Compare appointment planning for chiropractors','/industries/chiropractors']],
      },
      {
        heading:'How should Australian dental practices handle reviews?',
        body:[
          'Keep patient feedback separate from promotional copy. Ahpra explains that Australian law prohibits using testimonials or purported testimonials to advertise regulated health services. This includes recommendations about clinical care used in advertising. Check the practice website, embedded review feeds and promotional social pages before publishing or sharing comments.',
          'A patient independently leaving a review is different from the practice selecting praise about a treatment result for its homepage. Check any automatic review widget and remove promotional clinical endorsements from advertising you control. Use Ahpra’s testimonial tool to assess the context and seek qualified advice if the position is unclear.',
          'Avoid confirming that a reviewer attended, naming a procedure or discussing an appointment in public. Give people a private contact route for concerns. Ask the person responsible for advertising to review proposed responses before staff engage with third-party comments.',
        ],
      },
      {
        heading:'How do you measure new appointments without exposing patient details?',
        body:[
          'Count first visits inside the practice system and report aggregate totals alongside search visibility. Keep names, contact details, appointment records, symptoms and treatment choices out of analytics. Separate requests from confirmed appointments and attendance so a high volume of booking clicks cannot mask a full or inaccessible diary.',
          'Illustrative calculation. A practice records 24 requests attributed to search, 18 bookings and 15 attended first visits. An illustrative A$750 of SEO work divided by 15 gives A$50 per attended visit. Dividing by requests would give A$31.25 and obscure the gaps between enquiry and attendance.',
          'That figure describes attributed visits. It cannot establish how many would have happened anyway. Compare periods with similar opening hours and capacity. Keep unknown sources visible and combine small groups where a breakdown could identify someone.',
        ],
        steps:[
          'Review public search queries and landing pages in Search Console. Look for booking questions that the relevant page leaves unanswered.',
          'Test the booking journey with dummy details. Inspect page addresses, embedded forms and tracking requests for accidental disclosure. Disable unnecessary tags on booking and confirmation screens.',
          'Let reception record a broad referral source within the practice system where appropriate. Reconcile duplicate requests, cancellations and returning patients there.',
          'Share only aggregated counts with the SEO provider. Ask for one proposed change tied to an observed obstacle and a date to review it.',
        ],
      },
      {
        heading:'When should a dental practice hire an SEO provider?',
        body:[
          'Keep routine updates with reception when someone can edit pages and verify the booking system. Consider a provider for conflicting listings, indexing problems or coordination across several locations. Retain clinical review and privacy decisions within the practice and require a clear record of every proposed change.',
          'Give candidates a sample task such as tracing a patient from the family dentistry page to the right branch. Ask them to demonstrate the problem without seeing live bookings. A useful proposal states who makes the fix, who approves it and how the team checks it afterwards.',
          seoOffer,
        ],
        table:{caption:'Divide the work without sharing patient records',headers:['Task','Practice responsibility','Possible supplier role'],rows:[
          ['Opening hours','Confirm the roster and holiday cover','Check consistency across public listings'],
          ['Treatment pages','Approve clinical details and limitations','Improve navigation and page titles'],
          ['Booking issues','Test the actual appointment type','Trace public links and redirects'],
          ['Reporting','Count attended first visits privately','Explain changes in aggregate search traffic'],
        ]},
        links:[['Review SEO services','/seo'],['Interview an SEO consultant','/guides/how-to-hire-an-seo-consultant'],['Compare Australian SEO costs','/guides/how-much-does-seo-cost-australia']],
      },
    ],
    faqs:[
      ['Should a dentist publish an emergency page without same-day slots?', 'Publish a page if it can give accurate, clinician-approved contact guidance. State when calls are answered and how availability is checked. Remove any same-day promise the practice cannot keep and review the instructions whenever holiday cover or the duty arrangement changes.'],
      ['What happens to a profile when a dentist moves?', 'Check which profile belongs to the practitioner and which represents the clinic. Coordinate accurate updates with the departing dentist, remove obsolete booking links and review account access. Keep useful location information available for patients looking for the practice that remains at the address.'],
      ['Do we need a separate page for every dental procedure?', 'Create a separate page when the assessment, preparation or booking route needs a distinct explanation. Group closely related options when a patient needs to compare them before a consultation. Ask the reviewing dentist whether the distinction helps someone make an informed appointment choice.'],
      ['Why do search clicks rise while first visits stay flat?', 'Check which pages received the extra clicks. Existing patients may be looking for parking or opening hours. Then test the new-patient calendar for unavailable times, incorrect locations and confusing visit names. Compare reception demand with available appointments before commissioning another round of content.'],
    ],
    sources:[
      ['Google Business Profile · Representation and practitioner guidelines','https://support.google.com/business/answer/3038177?hl=en'],
      ['Google Business Profile · Local ranking','https://support.google.com/business/answer/7091?hl=en'],
      sources.starter, sources.performance,
      ['Ahpra · Testimonials in advertising','https://www.ahpra.gov.au/Resources/Advertising-hub/Resources-for-advertisers/Testimonial-tool.aspx'],
    ],
  },
  {
    category:'guides', slug:'small-business-website-design',
    title:'What should a small business website include?',
    seoTitle:'Small business website design — a five-page brief and checklist',
    description:'Plan your first small business website with a five-page sitemap, a sample brief, ownership checks and a mobile launch test that follows an enquiry to your inbox.',
    intro:'Hand a stranger your phone and ask them to arrange a quote for a side gate. Can they tell whether you work in their suburb, what measurements you need and when you will reply? Those questions give a designer a more useful starting point than a favourite colour.',
    datePublished:'2027-01-02', sourcesAccessed:'2 January 2027', channels:['web'], tool:'conversion-rate-calculator',
    industryExamples:['small-businesses','contractors'],
    sections:[
      {
        heading:'What should visitors be able to do first?',
        body:[
          'Choose the action that starts a useful customer conversation. A mobile repairer might need an immediate phone call, a fabricator might need a quote request and a studio might need a booking. Make that action easy to find wherever a visitor enters the site.',
          'For a gate installer, a phone call during a noisy installation can be difficult. A short quote request can collect the suburb, approximate opening width and preferred contact method. Make dimensions optional for someone who needs a site measure. Explain how the team arranges access and when it can reply.',
          'Give visitors a second route when the main action is unsuitable. A labelled phone number during office hours can help someone who struggles with the form. Use the same wording for the main action throughout the site so people know where each button leads.',
        ],
        links:[['Choose a small business marketing priority','/industries/small-businesses'],['Review contractor enquiry routes','/industries/contractors']],
      },
      {
        heading:'Which pages belong in a first website?',
        body:[
          'Start with a homepage, a page for each main service, an about page and a contact page. Give each page a specific job and a clear route to the next step. Add supporting information when customers need it to decide whether the service fits their situation.',
          'In this illustrative five-page sitemap, the installer makes pedestrian gates and driveway gates. The site separates them because access, hardware and the questions needed for a quote differ. A business with one service could use the extra page for completed projects or a booking guide.',
          'Write a descriptive title for every page and link related pages with meaningful words. A visitor reaching the driveway page from search should be able to find the service area and request a measure without returning home. Include any necessary privacy and legal information alongside the main navigation.',
        ],
        table:{caption:'Illustrative five-page sitemap for a gate installer',headers:['Page','Content to prepare','Next action'],rows:[
          ['Home','What you install, where you travel and a photograph of your work','Choose a gate type'],
          ['Side gates','Materials, access constraints and how to estimate opening width','Request a site measure'],
          ['Driveway gates','Site access, automation options and work excluded from the quote','Describe the driveway'],
          ['About','Who visits, relevant experience and how installation is managed','Meet the team before booking'],
          ['Contact','Hours, coverage, phone, form and expected response time','Send a request and see confirmation'],
        ]},
        links:[['Plan local search information','/guides/local-seo-services']],
      },
      {
        heading:'Should you use a website builder, freelancer or agency?',
        body:[
          'Choose a website builder if someone has time to write, assemble and maintain the pages. A freelancer can help when you need a particular design or technical skill. An agency can coordinate several specialists when content, photography, booking software and development must come together for launch.',
          'Ask each candidate to show you how to change a service area and replace a project photograph. Try the edit yourself on a demonstration site. Include the time spent sourcing images, formatting text and learning the editor when comparing a self-built site with a managed project.',
        ],
        table:{caption:'Compare the same finished website',headers:['Route','Work to allow for','Question before committing'],rows:[
          ['Website builder','Template setup, copy, testing and renewals','Can I export my content if I leave?'],
          ['Freelancer','Briefing, approvals and specialist gaps','Who fixes an urgent problem during leave?'],
          ['Agency','Coordination, feedback rounds and support','Who will train staff and handle future edits?'],
        ]},
        links:[['Compare in-house and agency work','/compare/in-house-marketing-vs-agency']],
      },
      {
        heading:'What makes one website quote cost more than another?',
        body:[
          'Compare the amount of original work, the number of distinct layouts and the systems the website must connect to. A form that sends an email is different from a live calendar that checks staff availability, accepts deposits and handles cancellations. Ask for recurring costs separately.',
          'A supplier working from approved text and correctly sized photographs has a different job from one interviewing the owner, arranging a shoot and writing every page. Ask who crops images, writes alternative text, checks form delivery and fixes defects after approval. Specify how many review rounds the proposal covers.',
          'Web Guys serves Australian small businesses only. A$29 to start, A$499 on approval, then A$29/month hosting from month two. GST included.',
        ],
        links:[['Check Australian website cost drivers','/guides/how-much-does-a-website-cost-australia'],['Review partner pricing','/pricing'],['Assess a site you already have','/guides/website-redesign-services']],
      },
      {
        heading:'How do you write a brief and keep control of the site?',
        body:[
          'Write the brief around a real customer task, the pages needed to complete it and a test that proves it works. Identify who supplies content, who approves the finished site and who controls the domain, hosting, email, editor and measurement accounts after the supplier leaves.',
          'Example brief. “A homeowner on a phone should be able to check our suburbs, choose a gate type and request a measure without uploading a photo. Send the request to the shared quoting inbox. Show confirmation only after success and provide a phone number if delivery fails.”',
        ],
        steps:[
          'Agree the sitemap and the main action on each page. Mark optional features separately so the essential work can be priced on its own.',
          'Collect approved photographs, service limits, contact details and answers to common questions. Record permission to use each image.',
          'Register the domain in the appropriate business name. Use a business-controlled recovery address, enable additional sign-in protection and invite suppliers individually.',
          'Review a mobile draft before approving the remaining layouts. Agree who can change text and how the supplier will handle defects.',
          'Collect account details, renewal dates, source files and licence terms. Ask for a backup and a demonstration of how to restore or export the site.',
        ],
      },
      {
        heading:'How do you check accessibility and mobile usability before launch?',
        body:[
          'Complete the main task on a phone and again using only a keyboard. Check that focus stays visible, text remains legible when enlarged and every form field has a persistent label. Try submitting incomplete information and confirm the error identifies the field and explains the repair.',
          'Use headings that describe the sections beneath them. Check contrast on buttons and text over photographs. Describe useful image details in alternative text and leave decorative images with empty alternative text. A menu that opens by keyboard must also let the visitor leave it.',
          'Try the site on a slower mobile connection. Compress oversized images and make sure a floating call button does not cover the final field. These checks can uncover obvious barriers. Arrange a fuller accessibility review where needed.',
        ],
      },
      {
        heading:'How will you know the website is generating enquiries?',
        body:[
          'Count genuine requests that reach the business and follow them through to quotes and paid work. Check form confirmations against the inbox and distinguish phone link taps from answered calls. Compare similar traffic sources over time before deciding whether a page needs a different offer or layout.',
          'Illustrative example. Of 400 visitors, 16 request a quote and 12 live inside the service area. The enquiry rate is 4%, while the suitable enquiry rate is 3%. If most unsuitable requests come from one page, check whether it clearly names the suburbs before shortening the form.',
          'On launch day, check the secure address, links, page titles and search visibility settings. Send a live test to your own inbox and reply from the usual account. Repeat after changing the domain or email settings. Keep personal form answers out of analytics.',
        ],
      },
    ],
    faqs:[
      ['Do I need a blog when I launch?', 'Start with accurate service and contact pages. Add an article when a recurring question deserves a detailed answer and someone can keep it current. A clear guide to preparing for a site measure may be more useful than a series of short company updates.'],
      ['Can I use my existing business email?', 'Ask the person changing the domain settings to identify and preserve the records that deliver email. Check who has access to the email provider before launch. Test incoming and outgoing mail afterwards, including replies to messages sent through the website form.'],
      ['What if I have no professional photographs?', 'Begin with clear photographs of your own work taken with permission. Check backgrounds for addresses, number plates and personal information. Explain what each photograph shows and ask the designer which image shapes are needed before paying for a shoot or buying licensed stock.'],
      ['What should happen after the site goes live?', 'Assign someone to check form delivery, renewals, software updates and backups. Give staff a simple way to report outdated information. After the first enquiries arrive, compare what customers ask with the information already on the page and improve any instructions they repeatedly miss.'],
    ],
    sources:[
      sources.starter,
      ['W3C Web Accessibility Initiative · Easy checks','https://www.w3.org/WAI/test-evaluate/easy-checks/'],
      ['business.gov.au · Set up a business website','https://business.gov.au/online-and-digital/business-website/set-up-a-business-website'],
    ],
  },
]
