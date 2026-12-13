import Link from 'next/link'
import {pageMeta} from '../../lib/seo'
export const metadata=pageMeta('/privacy')
export default function Privacy(){
 return <article className="story">
 <h1>Privacy policy</h1>
 <p>Last updated December 13, 2026</p>
 <p>You can read Aescend meal plans and articles without creating an account.</p>
 <h2>Saved plans and shopping lists</h2>
 <p>Your browser stores bookmarks and checked grocery items on this device. They stay there until you remove them or clear the site’s storage. Use the bookmark button to remove a saved plan or Reset to clear a checklist.</p>
 <h2>Search and browsing</h2>
 <p>Search terms and filters can appear in the page address, browser history and shared links. Avoid entering private health information. Our hosting provider may process network details such as IP addresses, requested URLs and browser information to deliver pages and diagnose errors.</p>
 <h2>Site services</h2>
 <p>We use Supabase to store content and authenticate editors. The editor dashboard keeps sign-in information in the browser’s session storage. Aescend currently runs no advertising or visitor analytics scripts.</p>
 <h2>Questions and requests</h2>
 <p>If you email us, your address and message are used to respond to your request. Please <Link className="underline" href="/contact">contact us</Link> with privacy questions or requests to correct or delete correspondence.</p>
 </article>
}
