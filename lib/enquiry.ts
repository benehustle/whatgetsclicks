import {z} from 'zod'
import {channelNames, channels, price} from './plans'

const channelList=z.array(z.enum(channels)).max(3).refine(items=>new Set(items).size===items.length,'Choose each service once.')
const line=z.string().trim().max(120).regex(/^[^\r\n]*$/,'Use a single line.')
const email=z.string().trim().max(200).email('Use a valid email address.')
const website=z.string().trim().max(220).refine(value=>{
 if(!value)return true
 try{
  const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value)
  return url.hostname.includes('.') && !url.username && !url.password && !value.includes(' ') && !value.includes('\n')
 }catch{return false}
},'Use a website like example.com.')
export const enquirySchema=z.object({
 kind:z.enum(['contact','brief']),
 name:line.refine(v=>v.length>0,'Enter your name.'),
 email,website,
 company:line,market:line,
 message:z.string().trim().min(1,'Tell us how we can help.').max(800),
 channels:channelList,
 fax:z.literal('')
}).strict().superRefine((v,ctx)=>{
 if(v.kind==='brief'){
  if(!v.channels.length)ctx.addIssue({code:'custom',path:['channels'],message:'Choose at least one service.'})
  if(!v.company)ctx.addIssue({code:'custom',path:['company'],message:'Add your business name.'})
  if(!v.market)ctx.addIssue({code:'custom',path:['market'],message:'Tell us where your customers are.'})
 } else if(v.channels.length)ctx.addIssue({code:'custom',path:['channels'],message:'Use the management form to select services.'})
})
export type Enquiry=z.infer<typeof enquirySchema>
export const checkoutSchema=z.object({email,channels:channelList.refine(v=>v.length>0),requestId:z.string().uuid()}).strict()
export function compose(data:Enquiry){
 const brief=data.kind==='brief'
 const subject=brief?'Management enquiry — '+data.channels.map(c=>channelNames[c]).join(' + '):'Website enquiry'
 const body=[
  'Name: '+data.name,'Reply email: '+data.email,
  data.company&&'Business: '+data.company,data.website&&'Website: '+data.website,
  data.market&&'Target market: '+data.market,
  brief&&'Services: '+data.channels.map(c=>channelNames[c]).join(' + '),
  brief&&'Management: US$'+price(data.channels.length)+'/month. Ad spend is separate.',
 ].filter(Boolean).join('\r\n')+'\r\n\r\n'+data.message.replace(/\r?\n/g,'\r\n')
 return {subject,body}
}
