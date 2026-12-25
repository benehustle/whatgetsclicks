export const angles=['Direct','Question','Informative'] as const
export type Brief={service:string,location:string,offer:string,audience:string}
export type Draft={kind:string,text:string,count:number,limit:number|null,over:boolean}

export function characterCount(text:string){
  return Array.from(text.normalize('NFC')).reduce((total,c)=>
    total+(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff01-\uff60]/u.test(c)?2:1),0)
}

export function generateDrafts(input:Brief,angle:typeof angles[number]):Draft[]{
  const clean=(value:string)=>value.trim().replace(/\s+/g,' ')
  const service=clean(input.service),place=clean(input.location),offer=clean(input.offer),audience=clean(input.audience)
  if(!service)return []
  const local=place?' in '+place:''
  const forWhom=audience?' for '+audience:''
  const [lead,action,short]={
    Direct:['Explore '+service,'Check availability','Get Details'],
    Question:['Looking for '+service+'?','Compare options','Ready to Start?'],
    Informative:[service+' Overview','Learn how it works','How It Works']
  }[angle]
  const drafts:Draft[]=[]
  function add(kind:string,limit:number|null,lines:string[]){
    for(const text of new Set(lines.filter(Boolean))){
      const count=characterCount(text)
      drafts.push({kind,text,count,limit,over:limit!==null&&count>limit})
    }
  }
  const sentence=(text:string)=>/[.!?]$/.test(text)?text:text+'.'
  add('Google headlines',30,[service,lead,service+local,service+forWhom,offer,short,'See Your Options'])
  add('Google descriptions',90,[
    sentence(service+local+forWhom)+' '+action+'.',
    offer && sentence(offer)+' Explore '+service+local+'.',
    'Find out what’s included with '+service+forWhom+'.',
    action+' before you decide. See what to expect next.'
  ])
  add('Meta hooks',null,[
    sentence(lead)+' Here’s what to check before you choose.',
    'Comparing options'+local+'? '+sentence(offer||service),
    'What matters most when choosing '+service+forWhom+'?'
  ])
  return drafts
}

export function exportDrafts(drafts:Draft[],format:'txt'|'csv'){
  const rows=drafts.filter(d=>!d.over)
  if(format==='txt')return rows.map(d=>d.kind+' — '+d.text).join('\n')
  const quote=(value:string)=>'"'+value.replace(/^([=+@-])/,"'$1").replaceAll('"','""')+'"'
  return ['Type,Draft,Characters,Limit',...rows.map(d=>[quote(d.kind),quote(d.text),d.count,d.limit].join(','))].join('\r\n')
}
