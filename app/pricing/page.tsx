import {Intro,Faq,Callout} from '@/components/Common'
import PartnerHandoff from '@/components/PartnerHandoff'
import {brandKeys} from '@/lib/partners'
import {meta} from '@/lib/seo'

export const metadata=meta('Partner pricing for Google Ads, Meta Ads, SEO and websites','Compare fees, service areas, setup costs and hosting across Meta Ads Guys, Google Ads Guys, SEO Guys and Web Guys.','/pricing')
export default function Pricing(){return <>
 <Intro title="What does help cost?" text="Our guides and tools are free. Compare the prices below, then confirm the scope and costs directly with the team you choose." items={[['Pricing','/pricing']]}/>
 <div className="wrap section"><PartnerHandoff brands={brandKeys} placement="pricing" variant="cards"/></div>
 <div className="wrap section"><Faq faqs={[
  ['Is advertising spend included?','No. Add the budget you pay Google or Meta to the management fee. Google Ads Guys recommends at least A$40 a day in ad spend.'],
  ['Which currency should I use?','Choose the United States, Australia or New Zealand on the Meta Ads Guys card to see local pricing. The other three brands quote in Australian dollars.'],
  ['How do I compare weekly SEO fees with a monthly budget?','Multiply the weekly fee by 52 and divide by 12 for a monthly average. For SEO Guys, Advanced Growth averages about A$1,296 a month. Basic SEO starts at A$299 a month. Both prices include GST and neither plan has a setup fee.'],
  ['When do I pay for a website?','Web Guys takes a deposit that covers the first month of hosting. You pay the build fee only when you approve the live five-page preview. Hosting continues monthly from month two.']
 ]}/>
 <p><a className="jump" href="/pricing.md">Pricing in Markdown</a> for procurement notes and AI agents.</p></div>
 <Callout title="Not sure what to pick?" label="Find your fit" text="Start with a free plan based on your customers, goals and budget." href="/plan" action="Try the planner"/></>}
