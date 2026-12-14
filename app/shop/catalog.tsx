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
   <Link href={'/shop/'+p.slug}>
    <Artwork p={p}/>
    <div className="meta">{p.demo&&'Demo · '}{p.category}</div>
    <h3>{p.title}</h3>
    <p>{p.summary}</p>
    <div className={styles.line}><strong>{p.price}</strong><span>View details →</span></div>
   </Link>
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
