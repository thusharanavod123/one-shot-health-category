import {Artwork} from '../catalog'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {products} from '../../../lib/data'
import {cover,validImage} from '../../../lib/product'
import {seo} from '../../../lib/seo'
import styles from '../shop.module.css'

type Props={params:Promise<{slug:string}>}
async function find({params}:Props){
 const {slug}=await params
 return (await products()).find(p=>p.slug===slug)??notFound()
}
export async function generateMetadata(props:Props){
 const p=await find(props)
 const meta=seo('/shop/'+p.slug,p.title,p.summary,p.image)
 if(!p.cover)return meta
 return {...meta,openGraph:{...meta.openGraph,images:[cover(p)]},twitter:{...meta.twitter,images:[cover(p)]}}
}
export default async function Detail(props:Props){
 const p=await find(props)
 const images=p.previews.filter(validImage)
 return <>
  <Link href="/shop">← All downloads</Link>
  <section className={styles.detail}>
   {p.demo?<Artwork p={p}/>:<a href={'/buy/'+p.slug} aria-label={'Buy '+p.title+' on Gumroad'}><Artwork p={p}/></a>}
   <div>
    <span>{p.category}</span>
    <h1>{p.title}</h1>
    <p>{p.summary}</p>
    <strong>{p.price}</strong>
    {p.demo&&p.slug==='demo-weekly-prep-planner'?<>
     <p className={styles.notice}>Free sample · 3 printable pages</p>
     <a className="cta" download href="/aescend-weekly-planner.pdf">Download PDF · A4 ↓</a>
     <a className="underline" download href="/aescend-weekly-planner-letter.pdf">Download US Letter PDF ↓</a>
    </>:p.demo?<p className={styles.notice}>Demo product · Checkout unavailable</p>:<>
    <a className="cta" href={'/buy/'+p.slug}>Buy on Gumroad ↗</a>
    <small>Gumroad handles checkout and delivers your download.</small></>}
    {p.description&&<p className={styles.description}>{p.description}</p>}
   </div>
  </section>
  {!!images.length&&<section><h2>Take a look inside</h2>
   <div className="grid">{images.map((src,i)=><a className={styles.art} href={src} key={i} target="_blank" rel="noopener noreferrer">
    <img loading="lazy" src={src} alt={p.title+' preview '+(i+1)}/>
   </a>)}</div>
  </section>}
 </>
}
