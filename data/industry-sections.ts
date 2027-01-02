type Section = {id:string,label:string,heading:string,answer:string,steps:string[]}
export const sections:Record<string,Section[]>={
  hvac:[{
    id:'seasonal',label:'Seasonal timing',heading:'When should you change heating and cooling campaigns?',
    answer:'Plan backwards from the first busy weeks in your own dispatch records. Offer servicing before the seasonal rush, reserve technician time for urgent faults and keep replacement estimates on a separate calendar. Use local weather and actual appointment capacity to decide when to switch the message.',
    steps:[
      'In temperate Australia, prepare cooling service offers in September and October before summer. Review heating maintenance in March and April before winter.',
      'In temperate Northern Hemisphere markets, review cooling in March and April and heating in September and October. In tropical areas use local wet and dry seasons and service history.',
      'When a heatwave or cold snap arrives, check dispatch capacity each morning. Pause same-day promises as slots fill and keep estimator availability visible on the replacement page.'
    ]
  }],
  'med-spas':[{
    id:'consultations',label:'Consultation quality',heading:'How can a med spa improve lead quality and follow-up?',
    answer:'Define a useful lead as a new enquiry for an available consultation from someone who understands the fee and next step. Give reception responsibility for the reply and leave clinical suitability to the practitioner. Compare requested, booked and attended first visits using aggregate counts.',
    steps:[
      'Before launch, check current platform policies and local advertising rules for the service, audience, imagery and destination. Record who approved the wording and revisit it when offers change.',
      'Confirm the preferred contact method and reply window. Offer an available appointment, repeat the fee and provide a private path for questions. Respect requests to stop contact.',
      'If bookings rise but attendance falls, test the confirmation and rescheduling links. Keep medical details and identifiable booking records out of advertising and analytics tools.'
    ]
  }],
  ecommerce:[{
    id:'shopping',label:'Shopping margins',heading:'How do you compare Google Shopping with paid search for ecommerce?',
    answer:'Use Google Shopping to show products with a clear image, price and matching stock details. Test Search text ads when a buyer needs help choosing between options. Compare the contribution left per order after product costs, delivery, returns and advertising before shifting budget between campaigns.',
    steps:[
      'For Shopping, check the Merchant Center feed against the exact variant in the basket. For Search, match category queries to a page that helps shoppers compare suitable products.',
      'Illustrative comparison in Australian dollars. A backpack sells for A$120 with A$80 in variable costs. A Shopping order costing A$24 to acquire leaves A$16 before overheads.',
      'A Search order for a different A$120 backpack with A$100 in variable costs and A$18 in advertising leaves A$2. The cheaper acquisition contributes less. Compare the same products across channels before attributing the difference to the ads.'
    ]
  }],
  hotels:[{
    id:'paid-search',label:'Paid search',heading:'How should hotels measure paid search against commission?',
    answer:'Separate searches for the hotel name from non-brand searches for a stay near a venue or destination. Match direct reservations to completed stays and compare advertising, booking fees and direct perks with the commission payable for the same room, dates and cancellation terms through a travel agent.',
    steps:[
      'Report brand spend alongside all direct bookings. Check whether paid clicks replaced free visits from guests who already knew the property.',
      'For non-brand searches, check sold room nights on the arrival dates you wanted to fill. Remove cancellations and duplicate reservations.',
      'Illustrative comparison for equivalent stays. A$600 in ads across ten completed stays costs A$60 each. Add A$12 per stay for extra direct costs. Against A$85 commission per stay, the saving is A$13 only if the alternative was an agency booking.'
    ]
  }],
  veterinarians:[
    {
      id:'capacity',label:'Clinic capacity',heading:'How should veterinary groups advertise across multiple clinics?',
      answer:'Route new clients to a branch that has suitable first appointments available. Give each location its own booking destination and check capacity by appointment type. When a clinic fills, pause the relevant ads and explain how owners can contact a nearby branch with space.',
      steps:[
        'Ask each reception team to confirm its next available routine appointments.',
        'Match the campaign area, phone number and calendar to the same branch.',
        'Check that owners actively choose another location before transferring a booking.'
      ]
    },
    {
      id:'first-visits',label:'Booking privacy',heading:'How can vets measure first appointments without sharing clinical details?',
      answer:'Count confirmed first appointments in the practice system and compare aggregate totals with campaign costs. Keep names, symptoms, medical histories and free-text booking notes out of advertising pixels and URLs. Review the booking confirmation page for accidental disclosures before enabling any conversion tracking.',
      steps:[
        'Use dummy details to inspect the booking path and the information sent by tags.',
        'Count a rescheduled first appointment once and remove cancelled bookings from the final tally.',
        'Report totals by branch and campaign only where the group is large enough to protect privacy.'
      ]
    }
  ],
  nonprofits:[
    {
      id:'grants',label:'Grants and paid search',heading:'When should nonprofits use Google Ad Grants or paid Google Ads?',
      answer:'Google Ad Grants can help eligible nonprofits reach people searching for their cause. Check Google’s current eligibility and terms first. Use paid Google Ads for a defined need the grant leaves uncovered, such as testing a separate fundraising campaign with a fixed cash budget.',
      steps:['Assign someone to review grant policies and account alerts.','Separate requests for assistance from volunteer applications and donations.','Check whether paid activity brings in additional donations after costs.']
    },{
      id:'giving',label:'Donation forms',heading:'How can a nonprofit make online donations easier?',
      answer:'Make the amount, payment frequency and purpose of a donation clear before asking for personal details. Let donors choose a single payment or regular support, show how they can stop recurring gifts and remove questions that staff do not need to process the payment.',
      steps:['Try a one-off gift on a small screen using the payment provider’s test mode.','Check the recurring payment schedule on the confirmation screen.','Verify the receipt and follow the cancellation instructions yourself.']
    }
  ],
  apps:[
    {
      id:'events',label:'App events',heading:'How should app developers measure acquisition beyond installs?',
      answer:'Measure the cost of a first useful action and check whether people repeat it after onboarding. An install tells you the app reached a device. For a shared list app, a second shopper editing the list gives you stronger evidence that the household understood the feature.',
      steps:['Define a successful shared edit and exclude internal test accounts.','Check that repeated edits cannot inflate the first-action count.','Compare spend per returning household after equal observation periods.']
    },{
      id:'platforms',label:'Platform reporting',heading:'Why separate iOS and Android app campaigns?',
      answer:'Separate iOS and Android campaigns let developers control store destinations, release timing and budgets independently. Permission choices and attribution rules can affect how quickly conversions appear on each platform. Compare results within each operating system before deciding whether a creative change improved acquisition.',
      steps:['Test each listing link on a supported phone.','Verify the same event definition in both releases.','Allow for reporting delays and document gaps without trying to identify individual users.']
    }
  ],
  doctors:[
    {
      id:'intake',label:'New patients',heading:'How can doctors advertise new-patient registration responsibly?',
      answer:'Doctors should advertise registration only where reception can handle new requests and clinicians have space for first visits. State which surgery is accepting patients, explain the registration process and give a realistic callback window. Display urgent and emergency instructions separately from the routine form.',
      steps:['Confirm first-visit slots with the front desk before scheduling ads.','Match each ad to a surgery with an open list.','Pause intake ads when the remaining appointments are allocated.']
    },{
      id:'profiles',label:'Doctor profiles',heading:'What belongs on an individual doctor’s profile?',
      answer:'A doctor’s profile should identify the clinician, verified qualifications, languages and consulting days at each surgery. Explain whether new patients can register and link to local billing and insurance information. Give a clear route to reception without asking visitors to disclose symptoms on a marketing page.',
      steps:['Check the profile against the current clinical rota.','Link to the correct entrance, reception hours and payment arrangements.','Have the clinician approve the wording and avoid guarantees about treatment.']
    }
  ],
  'insurance-agents':[
    {
      id:'broker-search',label:'Broker campaigns',heading:'How should insurance brokers structure Google Ads?',
      answer:'Insurance brokers should organise Google Ads by policy type and the territories where they can arrange cover. Give each line its own budget and quote page. Separate searches for a new broker from existing policy servicing so claims calls and renewal queries do not distort acquisition costs.',
      steps:['Pick a policy line and check current insurer appetite with the placement team.','Match trade-specific searches to a page explaining the information needed for a quote.','Review rejected risks before raising bids on a busy search term.']
    },{
      id:'product-fit',label:'Product eligibility',heading:'Which insurance products should a broker advertise separately?',
      answer:'Separate products when the risks you can place, the team preparing quotes or the budget differs. A broker arranging public liability for shopkeepers might receive enquiries about building sites that no current insurer will consider. Make that boundary clear before the customer starts a quote.',
      steps:[
        'List the products, occupations and areas each team can handle. Give the person who checks insurer appetite permission to flag changes.',
        'Send shop insurance searches to a retail quote page. If you can also arrange cover for builders, give that work its own page and budget.',
        'Review declined requests by reason. Exclude irrelevant searches narrowly and pause a product when there is no longer a route to a quote.'
      ]
    },{
      id:'quotes',label:'Quote tracking',heading:'How do you track quote requests from insurance leads?',
      answer:'Track quote requests by assigning each enquiry a reference in the brokerage system and recording its campaign source. Follow that reference through a completed request, a quote issued and a policy bound. Count repeat calls about the same risk once and keep underwriting details confidential.',
      steps:['Match phone and web enquiries before counting new requests.','Record when a broker has enough information to approach insurers.','Divide campaign spend by unique completed requests, then by bound policies separately.']
    }
  ],
  therapists:[
    {
      id:'practice-search',label:'Appointment demand',heading:'Does Google Ads work for therapists?',
      answer:'Google Ads can help therapists fill available appointments when searches match the practice location, session format and consulting hours. A weekday opening is little use to someone seeking evening counselling. Publish availability clearly and assess first appointments in aggregate within the practice’s own records.',
      steps:['Ask reception which session times remain open.','Write factual ads about location, availability and fees without implying a diagnosis.','Keep booking data, symptoms and client contact details away from advertising platforms.']
    },{
      id:'agency-choice',label:'Choosing an agency',heading:'When should therapists hire a Google Ads agency?',
      answer:'Hire an agency when nobody at the practice can regularly review searches, adjust spending as diaries fill and check what tracking collects. A therapist with a simple schedule and time for those checks could start with a campaign review and manage routine changes in house.',
      steps:[
        'Give each candidate a sample roster with weekday availability and a full evening schedule. Ask which searches they would prioritise and which ads they would pause.',
        'Request a demonstration with dummy details. Check what the agency can see and keep client information and private intake pages outside advertising reports.',
        'Compare the fee and staff time with the contribution from additional attended first appointments. Keep account ownership and agree how reception can request a pause.'
      ]
    },{
      id:'management',label:'Management fees',heading:'What does managed Google Ads for a therapy practice include?',
      answer:'Managed Google Ads for therapists should cover campaign planning, search term reviews, budget adjustments and privacy checks on enquiry routes. Ask how the manager will match searches to available appointments and keep sensitive details out of reports. Advertising spend is separate.',
      steps:['Agree which practitioners, locations and appointment formats to promote.','Check that booking forms and private pages do not send data to ad platforms.','Review search terms and available hours with reception before moving budget.']
    }
  ],
  plumbers:[
    {
      id:'facebook',label:'Facebook campaigns',heading:'Do Meta ads on Facebook work for plumbers?',
      answer:'Meta ads on Facebook can help plumbers attract planned work such as hot water replacements and bathroom upgrades. A short demonstration gives homeowners time to consider the job and request an estimate. Judge the campaign by accepted quotes and completed installations after allowing for follow-up.',
      steps:['Film an approved installation and explain one decision the owner faced.','Ask for the suburb and preferred installation window.','Compare paid invoices with the advertising and estimating costs.']
    },{
      id:'installation-ads',label:'Installation quote test',heading:'How can plumbers test a Facebook ad for hot water replacements?',
      answer:'Show homeowners what happens between requesting an estimate and booking a hot water replacement. Use a short Facebook video or Instagram Reel to explain access, timing and the quote process. Send planned enquiries to the estimator and give urgent callers a separate route to dispatch.',
      steps:[
        'With permission, show the route from the driveway to a completed installation. Explain why access can affect the quote.',
        'Ask for the suburb, preferred callback time and whether the job can be scheduled. Keep emergency instructions visible before the form.',
        'Compare the cost of accepted installation quotes after travel and estimating time. Check cancelled jobs before committing the next block of crew time.'
      ]
    },{
      id:'urgent',label:'Urgent call-outs',heading:'When should plumbers choose Google Ads instead of Meta Ads?',
      answer:'Choose Google Search when a customer needs a plumber immediately and the crew can respond. Someone searching for a burst pipe repair needs a working phone number, a clear service area and an honest arrival estimate. Reserve planned installation enquiries for a separate campaign.',
      steps:['Check dispatch capacity by suburb and shift.','Send urgent searches to a staffed line and test it on mobile.','Review missed calls and completed call-outs before extending campaign hours.']
    }
  ]
}

export const comparisons:Record<string,[string,string,string]>={
  veterinarians:['Reach owners searching for a first vaccination appointment at a branch with openings.','Show new pet owners how to find the entrance and waiting area before visiting.','Keep branch hours, registration limits and after-hours referral instructions easy to find.'],
  nonprofits:['Reach donors actively looking for a cause or volunteers seeking shifts.','Show a consented appeal update while a specific need remains open.','Keep collection details, accounts and appeal reports easy to find.'],
  apps:['Promote a store listing and optimise towards a verified in-app action.','Demonstrate a feature in motion and deep link returning users to it.','Answer compatibility and setup questions before a download.'],
  doctors:['Match local registration searches to surgeries with capacity.','Introduce a new clinician and consulting days to the community.','Help patients verify a named doctor’s location, hours and billing.']
}
