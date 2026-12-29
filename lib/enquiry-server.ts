import {createHash} from 'node:crypto'

export const canDeliver=()=>Boolean(process.env.RESEND_API_KEY?.trim() && process.env.ENQUIRY_FROM?.trim())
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
