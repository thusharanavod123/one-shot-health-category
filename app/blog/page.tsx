import Link from 'next/link'
import {posts} from '../../lib/data'
import Photo from '../photo'
import {pageMeta} from '../../lib/seo'
export const metadata=pageMeta('/blog')
export default async function Blog(){
 const articles=await posts()
 return <section id="plans">
 <div className="row"><h1>Meal prep blog</h1></div>
 <div className="grid">
 {articles.map(p=><article key={p.slug}>
 <Link href={'/blog/'+p.slug}>
 <div className="cover"><Photo id={p.image} kind="card"/></div>
 <div className="meta">{p.author} · {new Date(p.published_at).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'})}</div>
 <h3>{p.title}</h3></Link><p>{p.summary}</p></article>)}
 <article><Link href="/prep-guide">
 <div className="cover"><Photo id={0} kind="card"/></div>
 <div className="meta">Kitchen guide</div><h3>Prep for a gym day</h3></Link>
 <p>Plan breakfast around your workout, shop once, and pack lunch so it stays crunchy.</p></article>
 </div></section>
}
