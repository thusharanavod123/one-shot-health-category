import Link from 'next/link'
import {useEffect,useState} from 'react'
import type {SupabaseClient} from '@supabase/supabase-js'
import type {Listing,Content} from './dashboard'
import {demos} from '../../lib/demo-products'
import {cover} from '../../lib/product'
import Editor from './editor'

type Library={items:Listing[],local:boolean}

export default function ProductManager({db,identity,content}:{db:SupabaseClient,identity:string,content?:Content}){
 const [library,setLibrary]=useState<Library>()
 const [editing,edit]=useState<Listing|null>()
 const [message,notify]=useState('')
 const [error,fail]=useState('')
 const [query,search]=useState('')
 const [filter,select]=useState('All')
 const [busy,setBusy]=useState(false)
 const storageKey='aescend-product-demo:'+identity
 async function load(){
  setBusy(true);fail('')
  try{
   const products=await db.from('products').select('*').order('updated_at',{ascending:false})
   const missing=['PGRST205','42P01'].includes(products.error?.code||'')
   const local=missing&&process.env.NODE_ENV==='development'
   if(products.error&&!local)throw Error(missing?'Apply Supabase migration 004_products.sql to enable digital products.':'Could not load products. Check editor permissions and refresh.')

   let items=(products.data||[]) as Listing[]
   if(local){
    const saved=localStorage.getItem(storageKey)
    items=saved?JSON.parse(saved):demos.map((p,i)=>({...p,id:i+1,published:false,updated_at:new Date().toISOString()}))
   }
   setLibrary({items,local})
  }catch(e){fail(e instanceof Error?e.message:'Could not load the catalog.')}
  finally{setBusy(false)}
 }
 useEffect(()=>{void load()},[db,identity])
 function finish(note:string){
  edit(undefined);notify(note);search('');select('All');fail('')
  if(!library?.local)void load()
 }
 function saveLocal(value:Listing|null,current=editing){
  if(!library?.local)return 'Demo mode is unavailable.'
  const rest=library.items.filter(p=>p.id!==current?.id)
  if(value&&rest.some(p=>p.slug===value.slug))return 'That URL slug is already taken.'
  const items=value?[value,...rest]:rest
  try{localStorage.setItem(storageKey,JSON.stringify(items))}
  catch{return 'Could not save to browser storage.'}
  setLibrary({...library,items})
  finish(value?'Demo product saved.':'Demo product deleted.')
  return ''
 }
 async function remove(p:Listing){
  if(!confirm('Delete “'+p.title+'” from this catalog? This cannot be undone. Gumroad is unaffected.'))return
  if(library?.local){fail(saveLocal(null,p));return}
  setBusy(true);notify('')
  const result=await db.from('products').delete().eq('id',p.id).eq('updated_at',p.updated_at).select('id').single()
  setBusy(false)
  if(result.error)fail('Delete failed. Refresh to check for changes or lost access.')
  else finish('Product deleted.')
 }
 if(editing!==undefined&&library&&content)return <Editor db={db} kind="products" row={editing}
  plans={content.plans} posts={content.posts} finish={finish} cancel={()=>edit(undefined)}
  localSave={library.local?saveLocal:undefined}/>
 const items=library?.items||[]
 const published=items.filter(p=>p.published)
 const visible=items.filter(p=>(filter==='All'||(filter==='Featured'?p.featured:filter===(p.published?'Published':'Draft')))
  &&[p.title,p.category,p.slug].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return <>
  <div className="bar"><h1>Digital products</h1>
   <Link href="/shop" target="_blank">View shop ↗</Link>
   <button className="primary" disabled={busy||!library||!content} onClick={()=>edit(null)}>+ New product</button>
  </div>
  {library?.local&&<p role="status"><strong>Local demo.</strong> Only this browser saves these changes. Publishing here does not update the storefront. Apply 004_products.sql in Supabase and refresh to manage live listings. Demo edits will stay separate.</p>}
  {message&&<p role="status">{message}</p>}
  {error&&<p role="alert">{error}</p>}
  {library&&<div className="counts">{[['Products',items.length],['Published',published.length],['Drafts',items.length-published.length],['Featured',items.filter(p=>p.featured).length]].map(([label,n])=><div key={label}>{label}<strong>{n}</strong></div>)}</div>}
  <div className="tools productTools">
   <input aria-label="Search products" placeholder="Search by title, category or slug" value={query} onChange={e=>search(e.target.value)}/>
   <select aria-label="Filter products" value={filter} onChange={e=>select(e.target.value)}>
    {['All','Published','Draft','Featured'].map(s=><option key={s}>{s}</option>)}
   </select>
   <button disabled={busy} onClick={()=>void load()}>{busy?'Loading…':'Refresh'}</button>
  </div>
  {library&&!visible.length&&<p>{items.length?'No matching products.':'Create your first product to start listing downloads.'}</p>}
  {visible.map(p=><div className="record" key={p.id}>
   <img alt="" src={cover(p)}/>
   <div><strong>{p.title}</strong><p>{p.category} · {p.price}{p.featured?' · Featured':''}</p></div>
   <span>{p.published?'Published':'Draft'}</span>
   {p.published&&!library?.local&&<Link target="_blank" href={'/shop/'+p.slug}>View ↗</Link>}
   <button disabled={busy||!content} onClick={()=>edit(p)}>Edit</button>
   <button disabled={busy} className="remove" onClick={()=>void remove(p)}>Delete</button>
  </div>)}
 </>
}
