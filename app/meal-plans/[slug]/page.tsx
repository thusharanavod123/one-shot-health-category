import {plans} from '../../../lib/data'
import {groceries,ingredient} from '../../../lib/ingredients'
import {notFound} from 'next/navigation'
import {Save,Print} from '../../ui'
import Checklist from '../../checklist'
import Link from 'next/link'

import Photo from '../../photo'
import {sample} from '../../../lib/sample'
export function generateStaticParams(){
 if(process.env.NEXT_PUBLIC_SUPABASE_URL)return []
 return sample.map(({slug})=>({slug}))
}
type Props={params:Promise<{slug:string}>}
async function find({params}:Props){
 const {slug}=await params
 return (await plans()).find(p=>p.slug===slug)??notFound()
}
export async function generateMetadata(props:Props){
 const plan=await find(props)
 return {title:plan.title,description:plan.summary}
}
export default async function Day(props:Props){
 const p=await find(props)
 const items=groceries(p.meals.flatMap(m=>m.ingredients))
 return <article className="day">
 <Link className="back" href="/meal-plans">← All meal plans</Link>
 <div className="intro">
 <div><b>{p.tag}</b><h1>{p.title}</h1>
 <div className="meta">{p.minutes} min active prep · 4 meals · 1 adult</div>
 <p>{p.summary}</p>
 <div className="actions"><Save slug={p.slug} large/><Print/><a href="#groceries">Grocery list ↓</a></div>
 </div>
 <Photo id={p.image} kind="detail"/>
 </div>
 <div className="schedule">
 <div>{p.meals.map((m,i)=><section key={i}><b>{['Breakfast','Lunch','Snack','Dinner'][i]}</b><h2>{m.name}</h2>
 <ul>{m.ingredients.map(x=><li key={x}>{ingredient(x)}</li>)}</ul><p>{m.steps}</p></section>)}
 <p className="note">Portions are examples for one adult. Adjust them to your needs. Prep times assume cooked grains and proteins and exclude overnight chilling.</p></div>
 <Checklist key={p.slug} items={items} slug={p.slug}/>
 </div>
 </article>
}

