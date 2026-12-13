import {plans} from '../lib/data'
import {Hero,Collection} from './ui'
import {pageMeta,absolute} from '../lib/seo'
import Structured from './structured'
export const metadata=pageMeta('/')
export default async function Home(){
 const data=await plans()
 return <><Structured data={{'@type':'WebSite',name:'Aescend',url:absolute('/')}}/><Hero plans={data}/><Collection plans={data}/></>
}
