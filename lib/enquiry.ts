import {z} from 'zod'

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
 kind:z.literal('contact'),
 name:line.refine(v=>v.length>0,'Enter your name.'),
 email,website,
 company:line,market:line,
 message:z.string().trim().min(1,'Tell us how we can help.').max(800),
 channels:z.array(z.never()).max(0),
 fax:z.literal('')
}).strict()
export type Enquiry=z.infer<typeof enquirySchema>
export function compose(data:Enquiry){
 const subject='Website enquiry'
 const body=[
  'Name: '+data.name,'Reply email: '+data.email,
  data.company&&'Business: '+data.company,data.website&&'Website: '+data.website,
  data.market&&'Target market: '+data.market,
 ].filter(Boolean).join('\r\n')+'\r\n\r\n'+data.message.replace(/\r?\n/g,'\r\n')
 return {subject,body}
}
