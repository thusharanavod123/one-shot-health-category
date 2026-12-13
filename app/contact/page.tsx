import Link from 'next/link'
import {pageMeta} from '../../lib/seo'
export const metadata=pageMeta('/contact')
export default function Contact(){
 const email=process.env.CONTACT_EMAIL?.trim()
 return <article className="story">
 <h1>Contact Aescend</h1>
 <p>Found a missing ingredient, a broken link or a step that needs a clearer explanation? Include the page address and a short description so we can find it.</p>
 {email?<a className="cta" style={{maxWidth:'100%',overflowWrap:'anywhere'}} href={'mailto:'+email}>{email}</a>:<p>Our public email address is not yet available.</p>}
 <h2>Privacy requests</h2>
 <p>Use “Privacy request” as your subject and tell us what you would like us to review. Please leave out medical records, passwords and other sensitive details.</p>
 <p><Link className="underline" href="/privacy">Read our privacy policy</Link></p>
 </article>
}
