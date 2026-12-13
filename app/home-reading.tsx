import Link from 'next/link'
import type {PostSummary} from '../lib/data'
import Photo from './photo'
import styles from './reading.module.css'

const tips=[
 ['Start with one grain','If lunch and dinner both use rice, add up the cooked amounts first. Measure out each portion before adding sauces or toppings.'],
 ['Pack the crunch separately','Keep granola in a small jar and salad dressing in a leakproof container. Add them just before eating.'],
 ['Set up breakfast tonight','Measure oats, milk and yogurt into a jar and refrigerate overnight. Slice a banana over the oats in the morning.']
]
const questions=[
 ['Which plan fits my workout schedule?', 'Choose Morning gym for ideas like overnight oats you can grab on the way out. Choose Evening gym for a packed lunch, an afternoon snack and a quick dinner. You can move the meals around to suit your day.'],
 ['How many people does each plan serve?', 'Each plan covers breakfast, lunch, a snack and dinner for one adult. For two people, start by doubling the grocery quantities and adjust the portions to suit each person.'],
 ['Do I measure rice and pasta before or after cooking?', 'If the ingredient says “cooked,” measure it after cooking. For example, one cup of cooked rice means one cup ready to eat.'],
 ['Does the prep time include overnight chilling?', 'The time shown covers active prep. It assumes cooked grains and proteins are ready and excludes overnight chilling. Check the instructions the evening before if you plan to make oats.'],
 ['Where can I find my saved plans?', 'Tap the bookmark on a meal plan, then open Saved at the top of the site. Bookmarks and checked groceries stay in the same browser on this device. Clearing site data removes them.']
]

export default function HomeReading({articles}:{articles:PostSummary[]}){
 return <div className={styles.reading}>
  <section aria-labelledby="latest">
   <div className={styles.heading}>
    <h2 id="latest">Latest from the blog</h2>
    <Link href="/blog">View all articles →</Link>
   </div>
   <div className={articles.length>1?'grid':styles.feature}>
    {articles.length?articles.map(post=>
     <article key={post.slug}>
      <Link href={'/blog/'+post.slug}>
       <div className="cover"><Photo id={post.image} kind="card"/></div>
       <div>
        <div className="meta"><time dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'UTC'})}</time></div>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
       </div>
      </Link>
     </article>
    ):<article><Link href="/prep-guide">
     <div className="cover"><Photo id={0} kind="card"/></div>
     <div>
      <div className="meta">Kitchen guide</div>
      <h3>Prep for a gym day</h3>
      <p>From a make-ahead breakfast to a lunch that stays crisp, organize a day of meals around your workout.</p>
      <span className={styles.more}>Read the guide →</span>
     </div>
    </Link></article>}
   </div>
  </section>
  <section className={styles.tips} aria-labelledby="tips">
   <h2 id="tips">Meal prep tips</h2>
   <ol>{tips.map(([title,body],i)=><li key={title}>
    <span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{body}</p>
   </li>)}</ol>
  </section>
  <section className={styles.faq} aria-labelledby="questions">
   <h2 id="questions">Frequently asked questions</h2>
   <div>{questions.map(([question,answer])=><details key={question}>
    <summary>{question}</summary><p>{answer}</p>
   </details>)}</div>
  </section>
 </div>
}
