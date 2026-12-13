import Link from 'next/link'
export default function Missing(){
 return <section className="story"><h1>Page not found</h1><p>This link may be out of date.</p><Link className="cta" href="/meal-plans">Browse meal plans →</Link></section>
}
