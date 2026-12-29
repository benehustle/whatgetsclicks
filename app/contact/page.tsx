import {Crumbs} from '@/components/Common'
import EnquiryForm from '@/components/Enquiry'
import {canDeliver} from '@/lib/enquiry-server'
import {meta} from '@/lib/seo'

export const dynamic='force-dynamic'
export const metadata=meta('Contact us','Share feedback on a free guide or calculator, report a problem or suggest a correction to What Gets Clicks.','/contact')
export default function Contact(){
 return <section className="wrap"><Crumbs items={[['Contact','/contact']]}/><EnquiryForm delivery={canDeliver()}/></section>
}
