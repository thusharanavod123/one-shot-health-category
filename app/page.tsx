import {Recommendations} from './shop/catalog'
﻿import {plans,posts} from '../lib/data'
import {Hero,Collection} from './ui'
import {pageMeta,absolute} from '../lib/seo'
import Structured from './structured'
import HomeReading from './home-reading'

export const metadata=pageMeta('/')
export default async function Home(){
 const [data,articles]=await Promise.all([plans(),posts(3)])
 return <>
  <Structured data={{'@type':'WebSite',name:'Aescend',url:absolute('/')}}/>
  <Hero plans={data}/>
  <Collection plans={data}/>
  <Recommendations/>
  <HomeReading articles={articles}/>
 </>
}
