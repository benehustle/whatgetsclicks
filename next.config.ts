import type { NextConfig } from 'next'
const config: NextConfig = {
 poweredByHeader:false,
 experimental:{cpus: 3, useTypeScriptCli: false},
 async headers(){
 return [{source:'/:path*',headers:[
 {key:'X-Content-Type-Options',value:'nosniff'},
 {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
 {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
 {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'self'"}
 ]},
 ...['/sitemap.xml','/sitemap-:name.xml'].map(source=>({source,headers:[{key:'Content-Type',value:'application/xml; charset=utf-8'}]})),
 {source:'/pricing.md',headers:[{key:'Content-Type',value:'text/markdown; charset=utf-8'}]}]
 }
}
export default config
