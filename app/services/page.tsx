import {Intro,Callout,Rows} from '@/components/Common'
import Services from '@/components/Services'
import {meta} from '@/lib/seo'
export const metadata=meta('Google Ads, Meta Ads and SEO management','Get expert help with Google Ads, Meta Ads and SEO management. See deliverables, compare channels and choose a monthly plan.','/services')
export default function Page(){return <>
<Intro title="Let us manage it." text="Start with the channel most likely to win your next customer. Add another when you can see where it fits." items={[['Services','/services']]}/>
<Services/>
<section className="wrap section twocol"><div><h2>Before you choose</h2><p>See how we work, what you’ll pay and how to decide where to start.</p></div>
<Rows rows={[[ '/how-it-works','Onboarding and reporting'],['/pricing','Compare monthly fees'],['/plan','Build a free plan']]}/></section>
<Callout label="Monthly pricing" title="Pick one, two or all three." text="US$299 for one channel, US$499 for two or US$699 for all three each month. Ad spend is separate."/></>}
