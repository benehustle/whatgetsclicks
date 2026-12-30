import {industries} from '@/data/industries'
import {Intro,Callout} from '@/components/Common'
import {meta} from '@/lib/seo'
import Directory from './Directory'
export const metadata=meta('Industry marketing playbooks for Google Ads, Meta & SEO','Search '+industries.length+' playbooks with example ads, keywords, landing page checks and a worked budget for your industry.','/industries')
export default function Industries(){return <>
 <Intro title="Industry playbooks" text="Find the searches your customers might use, ad ideas to test and the fixes to make before spending more." items={[['Industries','/industries']]}/>
 <Directory/><Callout title="Make a plan for another industry" text="Choose your goal and budget to build a free 30-day marketing plan for your business." label="Free planner" href="/plan" action="Make my plan"/></>}
