# What Gets Clicks

International English-language website for Google Ads, Meta Ads and SEO. Built with Next.js App Router, TypeScript and self-hosted Inter. Canonical domain [whatgetsclicks.com](https://whatgetsclicks.com).

## Local development

Use Node 24 and npm. Install dependencies with `npm ci`, then use `npm run dev`. Run `npm run verify` and `npm start` to test a production build. Vercel builds from the main branch using the project settings in vercel.json.

The default site requires no credentials. Contact and management forms prepare an email addressed to hello@whatgetsclicks.com and provide a copy option. Visitors must send the draft. The planner works locally in the browser and saves only on request.

## Launch configuration

- Confirm the production domain in Vercel, HTTPS, redirects and mailbox delivery. Keep the canonical host in lib/seo.ts consistent with the production domain.
- Management costs US$299 monthly for one channel, US$499 for any two and US$699 for all three. Media spend is separate. Price calculation and service descriptions live in lib/plans.ts. Update the related editorial examples and metadata if fees change.
- See [contact and subscription activation](notes/activation.md) for optional Resend and Stripe setup, verification, cancellations and manual fulfilment. The site does not process live payments by default.
- Optional analytics requires a GA4 measurement ID in NEXT_PUBLIC_GA_ID at build time and visitor consent. Check events in DebugView. Never count an email draft as a delivered lead.
- Verify the domain in Search Console and Bing Webmaster Tools, then submit [/sitemap.xml](https://whatgetsclicks.com/sitemap.xml). Check individual URLs and page indexing reports after release.

## Editorial workflow

The initial set contains 20 industry playbooks, three channel guides, six comparisons, eight calculators, a four-market research report with CSV and an interactive planner. Site search, segmented XML sitemaps and llms.txt use lib/directory.ts. The onboarding page is excluded from the sitemaps.

1. Maintain each industry slug and its market data in data/industries.ts. Keep missing estimates distinct from zero. Search demand is for marketing-related queries, not campaign results.
2. Write the corresponding Playbook record in data/industries-a.ts or data/industries-b.ts. Verify sources, search terms, examples, exclusions, landing page checks and answers. Keep worked budgets clearly illustrative. Publish real results only with evidence and client consent.
3. Review all edited pages at mobile and desktop sizes. The build checks record coverage, overlapping phrases, source links, price logic and asset references. The local verification command also audits emitted static page metadata, JSON-LD, internal links and crawl depth. It uses the local Next.js output layout. On Vercel, check sitemaps and page responses at the deployment URL. Test the dynamic contact and onboarding routes separately.
4. Review indexing and search performance before adding more industries. Wait for 85% of the first batch to be indexed and investigate duplicate or low-value pages before publishing further batches.

Content lives in data/articles.ts and data/tools.ts. Calculator logic lives in lib/calculations.ts. The planner rules and client interface live in components/PlanLogic.tsx and components/PlanBuilder.tsx. Keep marketing claims, dated research and the policy pages current.
