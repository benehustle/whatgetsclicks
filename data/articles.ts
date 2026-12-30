export type Article = {
  category: 'guides' | 'compare'
  slug: string
  title: string
  hubTitle?: string
  description: string
  intro: string
  datePublished?: string
  dateModified?: string
  sections: {
    heading: string
    body: string[]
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
        links: [['Compare Australian Google Ads agency costs', '/guides/google-ads-agency-cost-australia']],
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
    sections: [
      {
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
      ['Do I need professional video for Facebook ads?', 'Start with clear, well-lit footage of a real job and permission to use it. A steady shot that shows how the work is done can answer a customer question more directly than a polished montage.'],
      ['Should I use instant forms or a landing page?', 'Try the shortest route that still lets the customer make an informed request. Compare the cost per qualified inquiry and completed sale for both routes, using the same offer and follow-up process.'],
      ['When should I replace an ad?', 'Look for sustained deterioration in qualified inquiries at comparable spend. First check that tracking, response times, service capacity and the offer have stayed consistent. Then test a different opening or a different customer question.'],
    ],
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
    dateModified: '2026-12-30',
    sections: [
      {
        links: [['Compare Australian SEO quotes', '/guides/how-much-does-seo-cost-australia']],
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
    dateModified: '2026-12-24',
    tool: 'facebook-ads-cost-calculator',
    channels: ['meta'],
    intro: 'Facebook and Instagram share a Meta Ads budget when you run both placements in one campaign. You pay ad spend directly to Meta. The useful cost to track is what you spend to reach someone your sales team can actually help.',
    sections: [
      {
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
        links: [['Compare Australian Google Ads agency costs and inclusions', '/guides/google-ads-agency-cost-australia']]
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
    dateModified: '2026-12-30',
    sections: [
      {
        links: [['Compare Australian SEO quotes', '/guides/how-much-does-seo-cost-australia']],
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
    sources: [sources.seo, sources.starter, sources.performance, sources.spam],
    tool: 'seo-roi-calculator',
    channels: ['seo'],
  },
  {
    category: 'compare',
    slug: 'meta-ads-pricing',
    datePublished: '2026-12-22',
    dateModified: '2026-12-25',
    title: 'What do Facebook ads cost and how does Meta charge?',
    description: 'See how Facebook charges for ads, what clicks and impressions mean for your bill and how to add management fees to your Meta Ads budget.',
    intro: 'Start with two figures. How much will you pay Meta to show your ads, and how much will you pay someone to manage them? Add both before deciding what you can afford to pay for a booked job.',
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
        links: [['Read the Facebook Ads cost guide', '/guides/how-much-do-facebook-ads-cost'], ['Estimate Facebook advertising costs', '/tools/facebook-ads-cost-calculator']],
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
          'Pay Meta directly for advertising through your business ad account. For this example, add an illustrative US$299 management fee to the amount you expect Meta to bill each month, then allow for applicable taxes and separately agreed work.',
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
    title: 'In-house marketer vs agency vs flat-fee management',
    description: 'Compare hiring an in-house marketer, an agency retainer or a flat-fee subscription on total cost, ramp time, channel coverage and day-to-day output.',
    intro: 'List the work waiting for someone on Monday morning. Interviewing customers, approving offers and reviewing search terms need different skills. Decide which tasks need someone inside the business every day and which you can brief to a specialist.',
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
      ['Can an in-house marketer work with a flat-fee provider?', 'Yes. Your marketer can own offers and sales feedback while the provider manages selected channels. Agree who can change budgets and publish edits.'],
      ['Does marketing management include a new website?', 'Check the scope in writing. Ask for a separate breakdown of design, development, hosting and maintenance before comparing quotes.'],
      ['How can I compare two very different agency quotes?', 'Give both providers the same list of tasks. Ask them to identify the person responsible, the output, the approval process and any separate charges for each task.'],
      ['What should I have before a provider leaves?', 'Confirm you can sign in as an administrator, access billing and export reports. Collect agreed assets and outstanding tasks, then remove access that is no longer needed.'],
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
    datePublished: '2026-12-30', channels: ['web'], tool: 'conversion-rate-calculator',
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
        links: [['Plan marketing for a small business', '/industries/small-businesses'], ['Check local customer needs', '/industries/local-businesses']]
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
        body: [
          'Request a custom quote when a booking or order changes what another system must do. Reserving equipment, checking stock across branches or taking a deposit can require additional configuration and testing. Give the developer a normal transaction and a cancellation to demonstrate before agreeing on scope.',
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
]
