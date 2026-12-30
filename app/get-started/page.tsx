import {Intro,PlanningGuides} from '@/components/Common'
import PartnerHandoff from '@/components/PartnerHandoff'
import {brandKeys} from '@/lib/partners'
import {meta} from '@/lib/seo'

export const metadata={...meta('Choose who can help with your marketing','Find the right team for Facebook and Instagram ads, Google Ads, SEO or a website. Check service areas and contact the brand directly.','/get-started'),robots:{index:false,follow:true}}
type Props={searchParams:Promise<{channels?:string|string[]}>}
export default async function GetStarted({searchParams}:Props){
 const {channels}=await searchParams
 const brands=[...brandKeys].sort((a,b)=>Number(b===channels)-Number(a===channels))
 return <>
  <Intro title="Choose who can help" text="Pick the work you need and check the service area. You’ll go straight to that team’s website to discuss your goals." items={[['Get started','/get-started']]}/>
  <div className="wrap section"><PartnerHandoff brands={brands} placement="get-started" variant="cards"/></div>
  <PlanningGuides />
 </>
}
