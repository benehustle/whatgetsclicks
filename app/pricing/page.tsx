import {Intro,Schema,Faq,Title,Callout} from '@/components/Common'
import {meta,base} from '@/lib/seo'
import {price} from '@/lib/plans'
import Bundle from '@/components/Bundle'
import Services from '@/components/Services'
export const metadata=meta('Marketing management pricing | Plans from US$299/month','Choose Google Ads, Meta Ads or SEO for US$299 per month. Any two channels for US$499 or all three for US$699. Ad spend is separate.','/pricing')
export default function Pricing(){return <>
 <Intro title="One monthly fee." text="Google Ads, Meta Ads or SEO. Choose one for US$299 a month, any two for US$499 or all three for US$699. Pay ad spend directly to Google or Meta." items={[['Pricing','/pricing']]}/>
 <Bundle/>
 <Schema data={{'@type':'Service',name:'Marketing management',url:base+'/pricing',provider:{'@id':base+'/#org'},offers:[1,2,3].map(n=>({'@type':'Offer',name:n+' channel'+(n===1?'':'s'),price:price(n),priceCurrency:'USD',url:base+'/pricing',priceSpecification:{'@type':'UnitPriceSpecification',price:price(n),priceCurrency:'USD',billingDuration:'P1M'}}))}}/>
 <div className="wrap rule"><Title title="What’s included"/></div><Services/>
 <div className="wrap section"><Faq faqs={[
 ['Does the fee include advertising spend?','No. Your monthly fee covers management. You set the advertising budget and pay the platforms directly. For example, one channel with US$1,000 in ad spend costs US$1,299 in total before any taxes or separately agreed work.'],
 ['Can I combine advertising with SEO?','Yes. Google Ads and SEO cost US$499 per month together. The same price applies to Meta Ads and SEO, or Google Ads and Meta Ads.'],
 ['What do I need to provide?','Tell us what you sell, where your customers are and what counts as a good enquiry or sale. We’ll confirm access, your budget and the assets we need. Never send a password.'],
 ['Are website builds or shoots included?','No. We plan campaigns around your existing pages and creative assets. If you need development, photography or video production, we’ll agree on the scope and any cost separately.'],
 ['Do you guarantee a number of leads?','No. We agree on the outcome to measure, check lead quality and use the results to decide what to change next.'],
 ['How do I start?','Choose your channels and prepare a brief. You’ll see the full management fee and next steps before making a commitment. We confirm the scope and terms with you before work begins.']
 ]}/>
 <p><a className="jump" href="/pricing.md">Pricing in Markdown</a> for procurement notes and AI agents.</p></div>
 <Callout title="Not sure what to pick?" label="Find your fit" text="Start with a free plan based on your customers, goals and budget." href="/plan" action="Try the planner"/></>}
