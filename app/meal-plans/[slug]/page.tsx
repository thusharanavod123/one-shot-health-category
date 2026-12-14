import {Recommendations} from '../../shop/catalog'
import {seo,absolute} from '../../../lib/seo'
import Structured,{Breadcrumbs} from '../../structured'
import {planBySlug} from '../../../lib/data'
import {groceries,ingredient} from '../../../lib/ingredients'
import {notFound} from 'next/navigation'
import {Save,Print} from '../../ui'
import Checklist from '../../checklist'
import Link from 'next/link'

import Photo from '../../photo'
type Props={params:Promise<{slug:string}>}
async function find({params}:Props){
 const {slug}=await params
 return await planBySlug(slug)??notFound()
}
export async function generateMetadata(props:Props){
 const plan=await find(props)
 return seo('/meal-plans/'+plan.slug,plan.title+' Meal Plan',
  plan.minutes+' minutes of active prep for one adult. '+plan.summary,plan.image)
}
export default async function Day(props:Props){
 const p=await find(props)
 const items=groceries(p.meals.flatMap(m=>m.ingredients))
 return <><article className="day">
 <Breadcrumbs section="meal-plans" title={p.title} slug={p.slug}/>
 <Structured data={{
   '@type':'ItemList',name:p.title,description:p.summary,url:absolute('/meal-plans/'+p.slug),
   image:absolute('/images/'+p.image+'.jpg'),numberOfItems:p.meals.length,
   itemListElement:p.meals.map((meal,i)=>({'@type':'ListItem',position:i+1,name:meal.name}))
 }}/>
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
 </article><Recommendations path={'/meal-plans/'+p.slug}/></>
}
