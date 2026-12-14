import Link from 'next/link'
import {products} from '../../lib/data'
import {cover,type Product} from '../../lib/product'
import styles from './shop.module.css'

export function Artwork({p}:{p:Product}){
 return <div className={styles.art}>{p.demo?
  <div className={styles.book}>
   <span>AESCEND · PDF</span><strong>{p.title}</strong>
   <img src={cover(p)} alt=""/>
  </div>:<img loading="lazy" src={cover(p)} alt=""/>}</div>
}

export function Catalog({items}:{items:Product[]}){
 return <div className="grid">{items.map(p=>
  <article key={p.slug} className={styles.card}>
   <a href={p.demo?'/shop/'+p.slug:'/buy/'+p.slug} aria-label={(p.demo?'Preview ':'Buy ')+p.title}>
    <Artwork p={p}/>
   </a>
   <div className="meta">{p.demo&&'Demo · '}{p.category}</div>
   <h3><Link href={'/shop/'+p.slug}>{p.title}</Link></h3>
   <p>{p.summary}</p>
   <div className={styles.line}><strong>{p.price}</strong>
    {p.demo?<Link href={'/shop/'+p.slug}>View details →</Link>:
     <a className={styles.buy} href={'/buy/'+p.slug} aria-label={'Buy '+p.title+' on Gumroad'}>Buy now ↗</a>}
   </div>
  </article>
 )}</div>
}

export async function Recommendations({path}:{path?:string}){
 const items=(await products()).filter(p=>path?p.related.includes(path):p.featured)
 if(!items.length)return null
 return <section className={styles.shelf}>
  <div className={styles.line}><h2>{path?'Related downloads':'Featured downloads'}</h2><Link href="/shop">Visit shop →</Link></div>
  <Catalog items={items}/>
 </section>
}
