import {NextResponse} from 'next/server'
import {checkoutSchema} from '@/lib/enquiry'
import {canCheckout,checkoutBase,failure,readPost,sessionKey,stripeClient} from '@/lib/enquiry-server'
import {channelNames,channels,price} from '@/lib/plans'

export async function POST(req:Request){
 const raw=await readPost(req).catch(()=>failure(400))
 if(raw instanceof Response)return raw
 const result=checkoutSchema.safeParse(raw)
 if(!result.success)return failure(400)
 if(!canCheckout())return failure(503)
 const {email,requestId}=result.data
 const selected=channels.filter(c=>result.data.channels.includes(c))
 const metadata={site:'whatgetsclicks',channels:selected.join(',')}
 try{
  const base=checkoutBase()
  const back=base+'/get-started?channels='+metadata.channels+'&checkout='
  const session=await stripeClient().checkout.sessions.create({
   mode:'subscription',customer_email:email,metadata,subscription_data:{metadata},
   line_items:[{quantity:1,price_data:{currency:'usd',unit_amount:price(selected.length)*100,
    recurring:{interval:'month'},product_data:{name:'What Gets Clicks — '+selected.map(c=>channelNames[c]).join(' + '),
     description:'Monthly management fee. Advertising spend is separate.'}}}],
   success_url:back+'success',cancel_url:back+'cancel'
  },{idempotencyKey:'wgc-'+requestId})
  if(!session.url?.startsWith('https://checkout.stripe.com/'))return failure(502)
  const res=NextResponse.json({url:session.url},{headers:{'Cache-Control':'no-store'}})
  res.cookies.set(sessionKey,session.id,{httpOnly:true,secure:base.startsWith('https:'),sameSite:'lax',maxAge:86400,path:'/get-started'})
  return res
 }catch{return failure(502)}
}
