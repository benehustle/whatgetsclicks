import {createHash} from 'node:crypto'
import Stripe from 'stripe'
import {base} from './seo'

export const canDeliver=()=>Boolean(process.env.RESEND_API_KEY?.trim() && process.env.ENQUIRY_FROM?.trim())
export const canCheckout=()=>process.env.STRIPE_CHECKOUT_ENABLED==='true' && Boolean(process.env.STRIPE_SECRET_KEY?.trim())
export function stripeClient(){
 if(!canCheckout())throw Error('Checkout disabled')
 return new Stripe(process.env.STRIPE_SECRET_KEY!,{timeout:10000,maxNetworkRetries:1})
}
export const sessionKey='wgc_checkout'
export function checkoutBase(){
 const origin=new URL(process.env.CHECKOUT_ORIGIN||base)
 if(origin.protocol!=='https:'&&!(origin.protocol==='http:'&&['localhost','127.0.0.1'].includes(origin.hostname)))throw Error('Invalid checkout origin')
 return origin.origin
}
export async function paymentState(id?:string){
 if(!id||!/^cs_(test|live)_[a-zA-Z0-9]{8,190}$/.test(id)||!canCheckout())return null
 try{
  const session=await stripeClient().checkout.sessions.retrieve(id)
  if(session.metadata?.site!=='whatgetsclicks'||session.mode!=='subscription')return null
  return {paid:session.status==='complete'&&session.payment_status==='paid',
   retry:session.status==='open'&&session.url?.startsWith('https://checkout.stripe.com/')?session.url:null}
 } catch {return null}
}

export function failure(status:number){return Response.json({ok:false},{status})}
// Per-instance backstop. Production traffic should also be limited at the edge.
const hits=new Map<string,{until:number,count:number}>()
export async function readPost(req:Request):Promise<unknown>{
 const origin=req.headers.get('origin')
 if(!origin || new URL(origin).host!==req.headers.get('host') || req.headers.get('sec-fetch-site')==='cross-site')return failure(403)
 if(req.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return failure(415)
 if(!req.body||Number(req.headers.get('content-length'))>12288)return failure(413)
 const ip=req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',')[0]||'unknown'
 const key=createHash('sha256').update(ip+new URL(req.url).pathname).digest('hex')
 const now=Date.now()
 if(hits.size>4096)for(const [k,v] of hits)if(v.until<now)hits.delete(k)
 const row=hits.get(key)
 if(row && row.until>now){
  if(++row.count>10)return failure(429)
 }else if(hits.size>=8192)return failure(429)
 else hits.set(key,{until:now+60000,count:1})
 const reader=req.body.getReader()
 const decoder=new TextDecoder()
 let size=0,body=''
 while(true){
  const {value,done}=await reader.read()
  if(done)break
  size+=value.length
  if(size>12288){await reader.cancel();return failure(413)}
  body+=decoder.decode(value,{stream:true})
 }
 return JSON.parse(body+decoder.decode())
}
