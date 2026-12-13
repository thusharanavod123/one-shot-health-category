import Link from 'next/link'
import {pageMeta} from '../../lib/seo'
export const metadata=pageMeta('/disclaimer')
export default function Disclaimer(){
 return <article className="story">
 <h1>Nutrition disclaimer</h1>
 <p>Aescend provides general meal ideas for adults. Our menus do not account for your medical history, individual energy needs or training goals. They do not replace advice from a clinician or registered dietitian.</p>
 <h2>Portions and preparation</h2>
 <p>Serving sizes are examples. Prep times are estimates and may assume ingredients are already cooked. We do not guarantee changes in weight, strength or performance.</p>
 <h2>Allergies and substitutions</h2>
 <p>We cannot guarantee that any plan is free of allergens. Check the labels of the products you use, including sauces and substitutes, and consider possible cross-contact.</p>
 <p>Spot an error? <Link className="underline" href="/contact">Let us know</Link> which meal and step need attention.</p>
 </article>
}
