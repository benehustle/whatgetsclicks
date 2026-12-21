import {createHash} from 'node:crypto'
import {compose,enquirySchema} from '@/lib/enquiry'
import {canDeliver,failure,readPost} from '@/lib/enquiry-server'
import {address} from '@/lib/plans'

export async function POST(req:Request){
 const raw=await readPost(req).catch(()=>failure(400))
 if(raw instanceof Response)return raw
 const result=enquirySchema.safeParse(raw)
 if(!result.success)return failure(400)
 if(!canDeliver())return failure(503)
 const {subject,body}=compose(result.data)
 const payload=JSON.stringify({from:process.env.ENQUIRY_FROM,to:[address],subject,text:body,reply_to:result.data.email})
 try {
  const res=await fetch('https://api.resend.com/emails',{
   method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
   headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.RESEND_API_KEY,
    'Idempotency-Key':createHash('sha256').update(payload).digest('hex')},body:payload
  })
  if(!res.ok)return failure(502)
  const response=await res.json()
  if(typeof response?.id!=='string'||!response.id)return failure(502)
  return Response.json({ok:true})
 }catch{return failure(502)}
}
