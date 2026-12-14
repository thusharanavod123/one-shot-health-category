import {gumroad,validImage} from '../../lib/product'
import type {SupabaseClient} from '@supabase/supabase-js'
import {useEffect,useState,type FormEvent} from 'react'
import type {Entry,Menu,Row,Kind,Listing} from './dashboard'

const slots=['Breakfast','Lunch','Snack','Dinner']
function slugify(value:string){
 return value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
}
function localDate(value:string){
 const date=new Date(value)
 return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16)
}
type Props={localSave?:(value:Listing|null)=>string,db:SupabaseClient,kind:Kind,row:Row|null,plans:Menu[],posts:Entry[],finish:(note:string)=>void,cancel:()=>void}

export default function Editor({localSave,db,kind,row,plans,posts,finish,cancel}:Props){
 useEffect(()=>{window.scrollTo(0,0)},[])
 const [busy,setBusy]=useState(false)
 const [error,fail]=useState('')
 const [slug,setSlug]=useState(row?.slug||'')
 const [manual,setManual]=useState(!!row)
 const [image,setImage]=useState(row?.image??4)
 const [dirty,mark]=useState(false)
 const product=row&&'gumroad_url' in row?row:null
 const plan=row&&'meals' in row?row:null
 const post=row&&'body' in row?row:null
 const scheduled=post?.published_at&&Date.parse(post.published_at)>Date.now()?localDate(post.published_at):''
 function close(){if(!dirty||confirm('Discard unsaved edits?'))cancel()}
 async function remove(){
  if(!row||!confirm('Permanently delete “'+row.title+'”? This cannot be undone.'))return
  if(localSave){fail(localSave(null));return}
  setBusy(true)
  const result=await db.from(kind).delete().eq('id',row.id).eq('updated_at',row.updated_at).select('id').single()
  if(result.error){fail('Could not delete. Refresh the library and check your access.');setBusy(false)}
  else finish('Deleted.')
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const form=new FormData(e.currentTarget)
  const get=(key:string)=>String(form.get(key)??'').trim()
  const published=(e.nativeEvent as SubmitEvent).submitter?.getAttribute('value')==='publish'
  if(!get('title')||!get('summary')){fail('Add a title and summary.');return}
  const base={title:get('title'),summary:get('summary'),image,slug,published}
  const date=get('schedule')
  if(published&&date&&Date.parse(date)<=Date.now()){fail('Choose a future time or clear the schedule to publish now.');return}
  const previews=get("previews").split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
  if(kind==='products'){
   if((published||get('gumroad_url'))&&!gumroad.test(get('gumroad_url'))){
    fail('Use a Gumroad product link such as https://yourstore.gumroad.com/l/guide before publishing.');return
   }
   if([get('cover'),...previews].some(url=>url&&!validImage(url))){
    fail('Use public HTTPS links for cover and preview images.');return
   }
  }
  const values:Record<string,unknown>=kind==='products'?{
   ...base,description:get('description'),category:get('category'),price:get('price'),
   cover:get('cover'),previews,gumroad_url:get('gumroad_url'),featured:form.has('featured'),
   related:form.getAll('related')
  }:kind==='plans'?{
   ...base,minutes:Number(get('minutes')),tag:get('tag'),
   meals:slots.map(slot=>({name:get(slot+'name'),steps:get(slot+'steps'),ingredients:get(slot+'items').split(/\r?\n/).map(s=>s.trim()).filter(Boolean)}))
  }:{
   ...base,author:get('author'),body:get('body'),plan_id:Number(get('plan'))||null,
   published_at:date?new Date(date).toISOString():scheduled?null:post?.published_at||null
  }
  if(!published&&row?.published&&!confirm('Move this item to drafts and remove it from public pages?'))return
  if(localSave){
   if(!get('category')||!get('price')){fail('Enter a category and display price.');return}
   fail(localSave({...values,id:row?.id??Date.now(),updated_at:new Date().toISOString()} as Listing))
   return
  }
  setBusy(true);fail('')
  const table=db.from(kind)
  const request=row?table.update(values).eq('id',row.id).eq('updated_at',row.updated_at):table.insert(values)
  const {error}=await request.select('id').single()
  setBusy(false)
  if(error){
   fail(error.code==='23505'?'That URL slug is already taken.':error.code==='23514'?'Fill in every required field with valid content.':error.code==='PGRST116'?'This record changed or is no longer available. Refresh before editing.':'Save failed. Check your connection and editor permissions.')
  }else finish(!published?'Draft saved.':date?'Article scheduled.':'Published.')
 }
 return <form className="editor" onSubmit={submit} onChange={()=>mark(true)}>
 <button type="button" disabled={busy} onClick={close}>← {kind==='products'?'Digital products':kind==='plans'?'Meal plans':'Blog posts'}</button>
 <h1>{row?'Edit':'New'} {kind==='plans'?'meal plan':kind==='products'?'product':'article'}</h1>
 {localSave&&<p role="status">Demo mode. Changes stay in this browser and do not affect the shop.</p>}
 <fieldset disabled={busy}>
 <label>Title<input required name="title" defaultValue={row?.title} onChange={e=>{if(!manual)setSlug(slugify(e.target.value))}}/></label>
 <label>URL slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={slug} onChange={e=>{setManual(true);setSlug(e.target.value)}}/></label>
 <label>Summary<textarea required name="summary" defaultValue={row?.summary} rows={3}/></label>
 <p>Cover photo</p><div className="choices">{Array.from(new Set([0,3,4,5,7,8,image])).map(id=>
 <button key={id} type="button" aria-label={'Photo '+id} aria-pressed={image===id} onClick={()=>{setImage(id);mark(true)}}><img src={'/images/'+id+'-480.webp'} alt=""/></button>)}</div>
 {kind==='products'?<>
 <label>Cover image URL (overrides photo above)<input type="url" name="cover" defaultValue={product?.cover}/></label>
 <label>Category<input required name="category" placeholder="Meal planner" defaultValue={product?.category}/></label>
 <label>Display price including currency<input required name="price" placeholder="US$9.99" defaultValue={product?.price}/></label>
 <p>Keep the price in sync with Gumroad. Upload paid files directly to Gumroad.</p>
 <label>Gumroad product URL<input type="url" name="gumroad_url" placeholder="https://yourstore.gumroad.com/l/guide" defaultValue={product?.gumroad_url}/></label>
 <label>Description and contents<textarea name="description" rows={7} defaultValue={product?.description}/></label>
 <label>Preview image URLs, one per line<textarea name="previews" rows={4} defaultValue={product?.previews.join('\n')}/></label>
 <label><input type="checkbox" name="featured" defaultChecked={product?.featured}/> Feature on homepage</label>
 <h2>Recommend on</h2>
 {[...plans,...posts].map(item=>{
  const type='meals' in item?'meal-plans':'blog'
  const path='/'+type+'/'+item.slug
  return <label key={path}><input type="checkbox" name="related" value={path} defaultChecked={product?.related.includes(path)}/> {type==='blog'?'Blog':'Plan'} · {item.title}</label>
 })}
 </>:kind==='posts'?<>
 <label>Author<input name="author" required defaultValue={post?.author}/></label>
 <label>Article text<textarea required rows={15} name="body" defaultValue={post?.body}/></label>
 <p>Separate paragraphs with a blank line. Start a heading with ## followed by a space.</p>
 <label>Related meal plan<select name="plan" defaultValue={post?.plan_id??''}><option value="">None</option>{plans.map(p=><option key={p.id} value={p.id}>{p.title}{!p.published?' (draft)':''}</option>)}</select></label>
 <label>Schedule publication (optional, local time)<input type="datetime-local" name="schedule" defaultValue={scheduled}/></label>
 <p>Choose Publish with a future date to schedule. Leave blank to publish immediately.</p>
 </>:<>
 <label>Training schedule<select name="tag" defaultValue={plan?.tag}>{Array.from(new Set(['Morning gym','Evening gym','Plant-forward',...(plan?[plan.tag]:[])])).map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Active prep minutes<input name="minutes" required type="number" min="1" defaultValue={plan?.minutes}/></label>
 {slots.map((slot,i)=><section key={slot}><h2>{slot}</h2>
 <label>Meal name<input name={slot+'name'} required defaultValue={plan?.meals[i].name}/></label>
 <label>Ingredients, one per line<textarea rows={4} name={slot+'items'} required placeholder="0.5 cup oats" defaultValue={plan?.meals[i].ingredients.join('\n')}/></label>
 <label>Instructions<textarea rows={3} required name={slot+'steps'} defaultValue={plan?.meals[i].steps}/></label></section>)}
 </>}
 {error&&<p role="alert">{error}</p>}
 <div className="bar"><button type="submit" value="draft">{row?.published?'Move to draft':'Save draft'}</button>
 <button className="primary" type="submit" value="publish">{busy?'Saving…':row?.published?'Save changes':'Publish'}</button>
 {row&&<button type="button" className="remove" onClick={remove}>Delete</button>}</div>
 </fieldset></form>
}

