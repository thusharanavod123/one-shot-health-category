import {checkoutUrl} from '../../../lib/data'

export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const headers=new Headers({'Cache-Control':'no-store','X-Robots-Tag':'noindex'})
 const url=await checkoutUrl(slug)
 if(!url)return new Response('This product is unavailable.',{status:404,headers})
 headers.set('Location',url)
 return new Response(null,{status:302,headers})
}
