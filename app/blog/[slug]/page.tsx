import {Recommendations} from '../../shop/catalog'
﻿import {seo,absolute} from '../../../lib/seo'
import Structured,{Breadcrumbs} from '../../structured'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {postBySlug} from '../../../lib/data'
import Photo from '../../photo'

type Props={params:Promise<{slug:string}>}
async function find({params}:Props){
 const {slug}=await params
 return await postBySlug(slug)??notFound()
}
export async function generateMetadata(props:Props){
 const post=await find(props)
 return seo('/blog/'+post.slug,post.title,post.summary,post.image,post)
}
export default async function Article(props:Props){
 const p=await find(props)
 return <><article className="story">
 <Breadcrumbs section="blog" title={p.title} slug={p.slug}/>
 <Structured data={{
   '@type':'BlogPosting',headline:p.title,description:p.summary,
   mainEntityOfPage:absolute('/blog/'+p.slug),image:absolute('/images/'+p.image+'.jpg'),
   datePublished:p.published_at,author:{'@type':'Person',name:p.author},
   publisher:{'@type':'Organization',name:'Aescend'}
 }}/>
 <Link href="/blog">← Meal prep blog</Link>
 <h1>{p.title}</h1>
 <div className="meta">{p.author} · {new Date(p.published_at).toLocaleDateString('en-US',{dateStyle:'long',timeZone:'UTC'})}</div>
 <p>{p.summary}</p>
 <Photo id={p.image} kind="detail"/>
 {p.body.split(/\r?\n\s*\r?\n/).map((paragraph,i)=>
 paragraph.startsWith('## ')?<h2 key={i}>{paragraph.slice(3)}</h2>:<p key={i}>{paragraph}</p>)}
 {p.plans&&<Link className="cta" href={'/meal-plans/'+p.plans.slug}>{p.plans.title} →</Link>}
 </article><Recommendations path={'/blog/'+p.slug}/></>
}
