import Link from 'next/link'
import {products} from '../../lib/data'
import {pageMeta} from '../../lib/seo'
import {Catalog} from './catalog'
import styles from './shop.module.css'

export const metadata=pageMeta('/shop')
export default async function Shop(){
 const items=await products()
 return <>
  <section className={styles.banner}>
   <div>
    <span>Aescend shop</span>
    <h1>Digital downloads</h1>
    {items[0]?.demo?<p>Preview our sample PDF collection. These demo products are not available for purchase.</p>:items.length?<p>Select a cover or Buy now to check out on Gumroad. Select the title for details.</p>:<>
     <p>Our first collection of PDF guides and meal planners is coming soon. In the meantime, try a free meal plan with a printable grocery list.</p>
     <Link className="cta" href="/meal-plans">Browse free meal plans →</Link>
    </>}
   </div>
   <img src="/images/3.jpg" alt=""/>
  </section>
  <Catalog items={items}/>
 </>
}
