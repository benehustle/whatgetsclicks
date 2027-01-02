export type ToolField = {key:string,label:string,initial:number,kind:'cash'|'count'|'pct',hint?:string}
export type Tool = {
  slug:string
  title:string
  seoTitle?:string
  description:string
  fields:ToolField[]
  formula:string
  example:string
  tip:string
  faq:[string,string][]
  related:string[]
}
const cash=(key:string,label:string,initial:number,hint?:string):ToolField=>({key,label,initial,kind:'cash',hint})
const count=(key:string,label:string,initial:number,hint?:string):ToolField=>({key,label,initial,kind:'count',hint})
const pct=(key:string,label:string,initial:number,hint?:string):ToolField=>({key,label,initial,kind:'pct',hint})
const cac='customer-acquisition-cost-calculator'
const roas='roas-calculator',cpc='cpc-calculator',conversion='conversion-rate-calculator',google='google-ads-budget-calculator',meta='facebook-ads-cost-calculator',seo='seo-roi-calculator',lead='cost-per-lead-calculator',booked='booked-job-calculator'

export const tools:Tool[]=[
  {
    slug:roas,title:'ROAS calculator',
    seoTitle:'ROAS and ACOS calculator — break-even return',
    description:'Enter ad spend and sales to see ROAS, ACOS and break-even return. Check how much remains after direct costs and how to convert ROAS to ACOS.',
    fields:[cash('revenue','Revenue from ads',6000,'Use attributed sales after refunds.'),cash('spend','Ad spend',1500),cash('cost','Total product costs',3600,'Include direct costs for all the sales above.'),pct('margin','Gross margin',40,'Enter your margin before advertising costs.')],
    formula:'ROAS = revenue ÷ ad spend. Break-even ROAS = 1 ÷ gross margin as a decimal. Profit after ads = revenue − direct costs − ad spend.',
    example:'A store spends $1,500 on ads and sells $6,000 of stock. The stock costs $3,600. That leaves $2,400 before ads and $900 after ads. Its 4× ROAS clears the 2.5× break-even point.',
    tip:'Include shipping subsidies and payment fees in direct costs for a closer estimate of what each sale contributes.',
    faq:[
      ['Is a 3× ROAS good?', 'Compare the return with your margin before advertising. In an illustrative example, a 50% gross margin requires 2× ROAS to cover media, while a 25% margin requires 4×. At 3× the first product contributes towards overheads and the second loses money on the sale.'],
      ['How do I calculate gross margin?', 'Subtract direct costs from sales after refunds, divide the difference by those sales and multiply by 100. Use the same orders and period as your advertising report. Include costs such as packaging and payment fees consistently when comparing different products.'],
      ['Can ACOS exceed 100%?', 'Yes. Advertising cost of sales exceeds 100% when you spend more on advertising than the sales attributed to it. Check that revenue and spend cover the same currency, attribution window and products before deciding whether to pause an advert or change the offer.']
    ],
    related:[conversion,cpc,seo]
  },
  {
    slug:cpc,title:'CPC calculator and click budget estimator',
    seoTitle:'CPC Calculator | Cost per Click and Ad Budget',
    description:'Enter past ad spend and clicks to find your actual average CPC. Switch to Plan clicks to estimate traffic or a future budget using an expected cost per click.',
    fields:[cash('spend','Ad spend',750),count('clicks','Clicks',500),cash('budget','Available budget',750),cash('cpc','Expected cost per click',1.5),count('target','Target clicks',600)],
    formula:'Average CPC = ad spend ÷ clicks. Projected clicks = budget ÷ expected CPC, rounded down. Target spend = target clicks × expected CPC.',
    example:'A $750 campaign gets 500 clicks. That makes each click $1.50 on average. At the same price, reaching 600 clicks costs $900, so you need another $150.',
    tip:'Choose a consistent click type. If your goal is website traffic, count clicks through to the site across all campaigns.',
    faq:[
      ['Why is my CPC different from my bid?', 'A bid tells the platform what you are willing to offer in an auction. Average CPC measures what you actually paid across the clicks you received. Compare spend and clicks for the same dates and campaign before comparing that average with a bid setting.'],
      ['Should I aim for the cheapest clicks?', 'Choose clicks that bring in worthwhile enquiries at a sustainable cost. In an illustrative campaign, a $3 click converting at 10% costs $30 per lead. A $1 click converting at 2% costs $50 per lead. Check how many leads become paying customers before moving budget.'],
      ['How can I estimate clicks before launch?', 'Divide the available advertising budget by an expected average cost per click and round down to whole clicks. Use a comparable campaign or a planning estimate as a starting point. Try a higher click price as well to see how much traffic you could lose.']
    ],
    related:[cac,google,conversion,'ad-headline-generator']
  },
  {
    slug:conversion,title:'Conversion rate calculator',
    seoTitle:'Conversion rate calculator and target planner',
    description:'Enter visitors, conversions and a target conversion rate to see the gap. Use cost per click, margins and allowable acquisition cost to set a practical target.',
    fields:[count('visitors','Unique visitors',2500),count('conversions','Visitors who converted',75,'Count each person once.'),pct('target','Target conversion rate',4)],
    formula:'Conversion rate = converted visitors ÷ total visitors × 100. Required conversions = visitors × target rate, rounded up. Subtract current conversions to find the gap.',
    example:'A landing page gets 2,500 visitors and 75 people request a quote. The conversion rate is 3%. Getting to 4% with the same traffic takes 100 requests, or 25 more.',
    tip:'Try a single change to the enquiry form and compare like-for-like traffic before attributing a change in results to the new page.',
    faq:[
      ['Can I use sessions instead of visitors?', 'Yes, if you count sessions with at least one conversion and divide by all sessions in the same period. A visitor may return several times before requesting a quote. Keep session rates separate from visitor rates when comparing results with your target.'],
      ['Why round the target up?', 'A fraction of a visitor cannot complete a purchase. In an illustrative example, a 5% target across 101 visitors requires 5.05 conversions before rounding. Five conversions would miss the target, so the calculator rounds up to six and then subtracts the conversions already achieved.'],
      ['Should each service have its own target?', 'Use separate targets when margins, click costs or booking rates differ materially. A repair call and a replacement quote can have very different values. Check whether the enquiries turn into paid work before deciding that the higher conversion rate represents the better campaign.']
    ],
    related:[google,meta,seo]
  },
  {
    slug:google,title:'Monthly Google Ads budget and cost calculator',
    seoTitle:'Monthly Google Ads Budget and Cost Calculator',
    description:'Use this free Google Ads budget and cost calculator to estimate monthly ad spend, clicks and cost per lead or sale from your target, conversion rate and CPC.',
    fields:[count('goal','Monthly lead target',40),pct('rate','Click-to-lead rate',5,'Use your own campaign history where possible.'),cash('cpc','Average cost per click',3)],
    formula:'Clicks needed = monthly target ÷ conversion rate as a decimal, rounded up. Monthly spend = clicks × CPC. Expected cost per result = CPC ÷ conversion rate.',
    example:'An electrician wants 40 enquiries a month. With a 5% conversion rate, that takes 800 clicks. At $3 a click the monthly budget is $2,400, or $60 per enquiry.',
    tip:'Run a second scenario with more expensive clicks and a lower conversion rate. Compare the resulting cost per sale with your gross profit per sale.',
    faq:[
      ['How do I choose a conversion rate?','Divide leads or sales by clicks from the same campaign and period, then multiply by 100 to get a percentage. Choose the outcome that matches your monthly target. For a new campaign, test several assumptions and update the estimate once you have enough completed enquiries or sales.'],
      ['Does this include management fees?','The Google Ads budget calculator estimates ad spend alone. Add management, creative and tracking costs separately when planning your monthly cash outlay. Use your quote to check whether the fee changes as you increase your budget. You pay Google separately for advertising.'],
      ['What cost per click should I enter?','Use the average cost per click for the searches and locations you plan to target. Divide campaign spend by clicks over the same period. If you have no history, try a range of estimates from Keyword Planner and see how each changes your monthly budget.']
    ],
    related:[cpc,conversion,booked]
  },
  {
    slug:meta,title:'Facebook Ads cost calculator',
    description:'Estimate how a Meta Ads budget turns into impressions, link clicks and leads on Facebook and Instagram.',
    fields:[cash('budget','Ad budget',1500),cash('cpm','Cost per 1,000 impressions',15),pct('ctr','Link click-through rate',2),pct('rate','Click-to-lead rate',4)],
    formula:'Impressions = budget ÷ CPM × 1,000. Multiply by link CTR for clicks, then by the click-to-lead rate for leads. Cost per acquisition = spend ÷ leads.',
    example:'At a $15 CPM, $1,500 buys 100,000 impressions. A 2% link click-through rate gives 2,000 clicks. If 4% become leads, that is 80 leads at $18.75 each.',
    tip:'Try changing one assumption at a time. A higher click-through rate helps only if the new clicks still turn into enquiries.',
    faq:[['Do impressions equal people reached?','A person can see an ad several times. This calculation counts every impression.'],['Can I use this for instant forms?','Use the form-open rate per impression in the link CTR field and the completion rate per open as your conversion rate.']],
    related:[lead,booked,google]
  },
  {
    slug:seo,title:'SEO ROI calculator',
    description:'Estimate what additional organic traffic could be worth, the number of leads needed to break even and the return on your SEO fee.',
    fields:[cash('investment','Monthly SEO investment',299),count('traffic','Extra organic visits per month',500,'Only include visits above your baseline.'),pct('rate','Visit-to-lead rate',2),cash('value','Expected profit per lead',60,'Multiply the chance of a sale by gross profit per sale.')],
    formula:'Extra leads = additional visits × conversion rate. Monthly value = leads × expected profit per lead. ROI = (value − investment) ÷ investment × 100. Payback = one fee ÷ monthly value. Break-even leads = fee ÷ lead value, rounded up.',
    example:'An extra 500 visits at a 2% conversion rate bring 10 leads. At $60 each that is $600 in monthly value. After an illustrative US$299 investment, the return is $301, or about 101% ROI. Five leads cover the fee.',
    tip:'Compare similar seasons and allow for brand demand. Only assign the lift you can reasonably attribute to SEO.',
    faq:[['How do I value a lead?','If one in five leads buys and each sale contributes $300 before marketing costs, a lead is worth $60 on average.'],['When will the campaign pay for itself?','This estimate covers one month of fees once traffic reaches your scenario. To measure full payback, track cumulative fees and actual incremental profit from the start.']],
    related:[conversion,lead,roas]
  },
  {
    slug:lead,title:'Cost per lead (CPL) calculator',
    seoTitle:'Cost per Lead Calculator | CPL by Quality',
    description:'Enter spend and enquiries to calculate CPL and cost per qualified lead. Management fees count only if you include them in campaign spend.',
    fields:[cash('spend','Campaign spend',1800),count('leads','Total leads',60),count('qualified','Qualified leads',36,'Use your sales team’s definition of a good fit.')],
    formula:'CPL = spend ÷ total leads. Qualified CPL = spend ÷ qualified leads. Qualification rate = qualified leads ÷ total leads × 100.',
    example:'A campaign spends $1,800 for 60 enquiries. Of those, 36 are in the service area and match the job type. That is $30 per enquiry, $50 per qualified lead and a 60% qualification rate.',
    tip:'Compare campaigns using the same spend definition and give your team time to contact the leads before judging quality.',
    faq:[
      ['Should I include agency fees?', 'Include agency fees and creative costs when you want the full cost of generating enquiries. Use media spend alone to reconcile results with the ad platform. Label each calculation and split shared costs consistently so a change in accounting does not look like a change in performance.'],
      ['What makes a lead qualified?', 'A qualified lead meets the requirements your sales team sets before reviewing enquiries. For a trades business, that might mean a reachable homeowner inside the service area requesting work the crew offers. Record why leads fail the test so you can improve targeting or follow-up.'],
      ['How should I count repeat enquiries?', 'Count a call and a form submission from the same person about the same job as one lead. Keep a reference in your sales records so later messages update that enquiry. Apply the same rule to every channel before calculating the cost per lead.']
    ],
    related:[cac,booked,google,meta,cpc]
  },
  {
    slug:booked,title:'Cost per booked job calculator',
    description:'Compare Google Ads and Meta Ads using jobs booked, lead quality and optional management fees for the same period.',
    fields:[cash('gSpend','Ad spend',3000),count('gLeads','Leads',40),count('gJobs','Jobs booked',10),cash('gFee','Management fee',299),cash('mSpend','Ad spend',3000),count('mLeads','Leads',100),count('mJobs','Jobs booked',6),cash('mFee','Management fee',299)],
    formula:'Cost per job = (ad spend + selected management fee) ÷ booked jobs. Booking rate = first bookings ÷ unique leads × 100. Compare each channel over the same period.',
    example:'Google brings 40 leads and 10 jobs. Meta brings 100 leads and six jobs. With $3,000 in ads and an illustrative US$299 management fee per channel, each Google booking costs $329.90 and each Meta booking costs $549.83.',
    tip:'Enter your actual management fees, or switch them off to compare ad spend alone. Count each customer once and attribute each booking to a single source. Allow enough time for recent leads to book.',
    faq:[['Why does the platform with cheaper leads cost more per job?','A smaller share of those enquiries may book. Follow-up speed, service area and customer intent can all change the outcome.'],['Does a lower cost per job mean higher profit?','Job size, cancellations and direct delivery costs also matter. Compare the expected gross profit from a booking with its acquisition cost.']],
    related:[lead,google,meta]
  },
  {
    slug:'negative-keyword-generator',title:'Negative keyword generator',
    seoTitle:'Negative Keyword Generator for Google Ads',
    description:'Find exclusions by industry with this free negative keyword tool. Review your Google Ads list, choose a match type and export as CSV or TXT. No sign-up.',
    fields:[],
    formula:'A Google Ads negative keyword list is a reusable set of search terms that can prevent your ads from appearing. Attach a shared list to campaigns that need the same exclusions. For example, several plumbing campaigns could exclude recruitment searches while a separate hiring campaign stays eligible.',
    example:'Negative broad match blocks searches containing every specified word in any order. Negative phrase match requires the words together in the same order. Negative exact match blocks only the complete search with no extra words. Negative keywords do not automatically cover every close variant, so check singular and plural forms separately.',
    tip:'Test each proposed exclusion against searches that have generated worthwhile sales or enquiries. Start with exact negatives for ambiguous queries and reserve shared lists for terms that are irrelevant across every attached campaign. A phrase like “free” could block “free roof repair quote” and lose a paying customer.',
    faq:[
      ['How do I add the generated list to Google Ads?', 'Copy the preview or open the TXT file and paste its contents into a new negative keyword list in the Google Ads shared library. Give the list a descriptive name, save it and apply it to selected campaigns. For CSV review, use the Keyword column without its heading.'],
      ['Should I exclude competitor names and reviews?', 'Exclude a competitor name only when the search conflicts with your campaign goal. Someone comparing providers or reading reviews may be close to buying. Inspect the actual query and sales outcome first, then consider excluding a specific support or login search while keeping comparison searches eligible.'],
      ['Do I need both singular and plural negative keywords?', 'Add both forms when each would attract unwanted traffic. For example, a negative for “job” can leave “jobs” eligible. Check the Search terms report for related words and synonyms too. Review each variation separately because a small wording change can also signal a different buying intention.']
    ],
    related:[cpc,google,'ad-headline-generator']
  },
  {
    slug:'ad-headline-generator',title:'Google Ads headline generator',
    seoTitle:'Google Ads Headline and Description Generator',
    description:'Generate Google Ads headlines and matching descriptions for your service. Check character counts, then copy your drafts or download a CSV or TXT file.',
    fields:[],
    formula:'A good Google Ads headline names the product or service a customer searched for and gives them a reason to look closer. Choose a concrete detail such as the service area, the type of customer you help or a buying option the landing page explains.',
    example:'A Google responsive search ad headline can contain up to 30 characters. Each description can contain up to 90 characters. Spaces and punctuation count towards those limits. Google counts double-width characters in languages such as Japanese, Chinese and Korean as two characters each.',
    tip:'Write down the conditions that make a click worth paying for. Put the most useful condition into a headline, such as the property type you service or the location you cover. Make sure a visitor can confirm that condition immediately on the destination page.',
    faq:[
      ['Can I use this headline generator without an account?', 'You can generate and download ad drafts without creating an account. The tool combines your inputs with writing templates in your browser. Start with an example or enter your own service, then review the wording and confirm each offer before copying anything into an advertising account.'],
      ['Why does a draft exceed the character limit?', 'A template can combine a long business name with a location or audience and run out of space. The count shows how much to remove. Try the service name alone and move the location into a separate headline. Bulk exports skip drafts that exceed the Google limits.'],
      ['Can I reuse Google Ads headlines on Facebook?', 'Use a search headline as a starting point for a Facebook hook. Someone scrolling through a feed may need more context than a person who just searched for the service. Pair the opening line with an image or demonstration that explains why the offer is relevant.']
    ],
    related:['negative-keyword-generator',cpc,google]
  },
  {
    slug:cac,title:'Customer acquisition cost calculator',
    seoTitle:'Customer Acquisition Cost Calculator (CAC)',
    description:'Calculate CAC, ad spend per new customer, LTV:CAC and payback in months using sales costs and gross margin. Try an illustrative example or enter your figures.',
    fields:[
      cash('spend','Advertising spend',1500),
      cash('salesCosts','Other marketing and sales costs',900,'Include management, staff, software and commissions. Exclude the ad spend above.'),
      count('customers','New paying customers',20,'Count each first-time buyer once.'),
      cash('lifetime','Lifetime gross margin per customer',360,'Expected lifetime revenue less direct costs.'),
      cash('monthly','Monthly gross margin per customer',30)
    ],
    formula:'CAC = (advertising spend + other marketing and sales costs) ÷ new customers. Advertising-only cost = ad spend ÷ new customers. LTV:CAC = lifetime gross margin per customer ÷ CAC. Payback in months = CAC ÷ monthly gross margin per customer.',
    example:'In one month a business spends $1,500 on ads and $900 on other acquisition costs. Its 20 new customers cost $2,400 ÷ 20 = $120 each, including $75 in advertising. Lifetime gross margin of $360 per customer gives a 3× ratio. At $30 gross margin per month, payback takes four months.',
    tip:'A ratio below one means expected lifetime gross margin falls short of acquisition cost. Above one, the remainder still has to cover overheads. Test shorter retention and slower payback against your cash reserves before increasing spend.',
    faq:[
      ['Which costs belong in CAC?', 'Include advertising, management, commissions and the share of salaries and software used to win new customers. Allocate shared costs using a consistent rule, such as time spent on new sales. Keep delivery costs in gross margin and exclude spending devoted solely to retaining existing buyers.'],
      ['Can I use revenue for lifetime value?', 'Use lifetime gross margin in this calculator so the ratio reflects what remains after direct costs. For a store, subtract product and fulfilment costs from expected sales after refunds. For a subscription, allow for direct service costs and the time customers typically stay.'],
      ['How do I handle a long sales cycle?', 'Match acquisition spending to the customers it helped win where your records allow. Group prospects by the month they first enquired and wait for deals to close. If you use calendar totals instead, label the result clearly and compare several periods before drawing conclusions.']
    ],
    related:[lead,cpc,google,roas]
  }
]
