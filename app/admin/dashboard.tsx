'use client'
import type {Product} from '../../lib/product'

import {createClient, type SupabaseClient} from '@supabase/supabase-js'
import {useEffect,useState,type FormEvent} from 'react'
import type {Plan} from '../../lib/sample'
import Editor from './editor'
import ProductManager from './product-manager'
import Link,{useLinkStatus} from 'next/link'
import {usePathname} from 'next/navigation'

const sections=[
 ['plans','/admin','Meal plans'],
 ['posts','/admin/posts','Blog posts'],
 ['products','/admin/products','Digital products']
] as const

function SectionLabel({label}:{label:string}){
 const {pending}=useLinkStatus()
 return <span aria-busy={pending}>{label}{pending?'…':''}</span>
}

export type Kind='plans'|'posts'|'products'
type Base={id:number,updated_at:string,title:string,slug:string,summary:string,image:number,published:boolean}
export type Menu=Base & Plan
export type Entry=Base & {body:string,author:string,plan_id:number|null,published_at:string|null}
export type Listing=Base & Product
export type Row=Menu|Entry|Listing
export type Content={plans:Menu[],posts:Entry[]}
function status(row:Row){
 if(!row.published)return 'Draft'
 return 'published_at' in row && row.published_at && Date.parse(row.published_at)>Date.now()?'Scheduled':'Published'
}

export default function Dashboard(){
 const path=usePathname()
 const activeKind=sections.find(([,url])=>url===path)?.[0]??'plans'
 const [db,setDb]=useState<SupabaseClient>()
 const [identity,setIdentity]=useState('')
 const [busy,setBusy]=useState(true)
 const [initial,initialCheck]=useState(true)
 const [error,setError]=useState('')
 useEffect(()=>{
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL
  const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if(!url||!key){initialCheck(false);setError('Connect Supabase to enable the dashboard.');setBusy(false);return}
  const client=createClient(url,key,{global:{fetch:(input,init)=>fetch(input,{...init,signal:init?.signal??AbortSignal.timeout(20000)})},auth:{storage:sessionStorage,storageKey:'aescend-editor',detectSessionInUrl:false}})
  setDb(client)
  let active=true
  let checking=''
  const {data}=client.auth.onAuthStateChange((event,session)=>{
   if(!active)return
   if(!session){initialCheck(false);checking='';setIdentity('');setBusy(false);return}
   if(event==='TOKEN_REFRESHED')return
   const user=session.user
   if(checking===user.id)return
   checking=user.id
   void client.from('editors').select('user_id').eq('user_id',user.id).maybeSingle().then(async result=>{
    if(!active||checking!==user.id)return
    if(result.error||!result.data){
     setError(result.error?'Could not check access. Verify the editor migration and connection.':'This account does not have editor access.')
     await client.auth.signOut({scope:'local'})
    }else{
     initialCheck(false);setError('');setIdentity(user.email||user.id);setBusy(false)
    }
   })
  })
  return ()=>{active=false;data.subscription.unsubscribe();client.auth.stopAutoRefresh()}
 },[])
 async function login(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(!db)return
  const form=new FormData(e.currentTarget)
  setBusy(true);setError('')
  const {error}=await db.auth.signInWithPassword({email:String(form.get('email')).trim(),password:String(form.get('password'))})
  if(error){setError('Sign-in failed. Check your credentials and connection.');setBusy(false)}
 }
 if(identity&&db)return <Workspace key={identity} db={db} identity={identity} active={activeKind}/>
 if(initial)return <p role="status">Checking editor access…</p>
 return <form className="signin" onSubmit={login}>
 <small>{activeKind==='products'?'Digital products':'Editorial dashboard'}</small><h1>Editor sign in</h1>
 <p>Manage meal plans, blog articles and digital products.</p>
 <label>Email<input name="email" type="email" required autoComplete="username"/></label>
 <label>Password<input name="password" type="password" required autoComplete="current-password"/></label>
 {error&&<p role="alert">{error}</p>}
 <button className="primary" disabled={busy||!db}>{busy?'Checking access…':'Sign in →'}</button>
 </form>
}

function Workspace({db,identity,active}:{db:SupabaseClient,identity:string,active:Kind}){
 const [content,setContent]=useState<Content>()
 const [error,fail]=useState('')
 const [loading,setLoading]=useState(true)
 async function refresh(){
  setLoading(true);fail('')
  const [plans,posts]=await Promise.all((['plans','posts'] as const).map(table=>
   db.from(table).select('*').order('updated_at',{ascending:false})))
  setLoading(false)
  if(plans.error||posts.error){fail('Unable to load the library. Check your connection and refresh.');return}
  setContent({plans:plans.data as Menu[],posts:posts.data as Entry[]})
 }
 useEffect(()=>{void refresh()},[db])
 return <>
  <div className="bar"><small>Aescend admin</small>
   <div>{identity} · <button onClick={()=>db.auth.signOut({scope:'local'})}>Sign out</button></div>
  </div>
  <div className="switches" role="navigation" aria-label="Admin sections">
   {sections.map(([kind,path,label])=><Link key={kind} href={path} aria-current={active===kind?'page':undefined}><SectionLabel label={label}/></Link>)}
  </div>
  {error&&<p role="alert">{error} <button onClick={refresh}>Retry</button></p>}
  {loading&&!content&&<p role="status">Loading library…</p>}
  {(['plans','posts'] as const).map(kind=><div key={kind} hidden={active!==kind}>
   <Library db={db} kind={kind} content={content} refresh={refresh} loading={loading}/>
  </div>)}
  <div hidden={active!=='products'}><ProductManager db={db} identity={identity} content={content}/></div>
 </>
}

function Library({db,kind,content,refresh,loading}:{db:SupabaseClient,kind:'plans'|'posts',content?:Content,refresh:()=>void,loading:boolean}){
 const [editing,edit]=useState<Row|null>()
 const [message,setMessage]=useState('')
 const [query,search]=useState('')
 const [filter,select]=useState('All')
 const rows=content?.[kind]||[]
 const list=rows.filter(r=>(filter==='All'||status(r)===filter)&&r.title.toLowerCase().includes(query.trim().toLowerCase()))
 function finish(note:string){edit(undefined);setMessage(note);search('');select('All');void refresh()}
 if(editing!==undefined&&content)return <Editor db={db} kind={kind} row={editing} posts={content.posts} plans={content.plans} finish={finish} cancel={()=>edit(undefined)}/>
 return <>
 <div className="bar"><h1>{kind==='plans'?'Meal plans':'Blog posts'}</h1>
 <button disabled={loading} onClick={refresh}>{loading?'Loading…':'Refresh'}</button>
 <button disabled={loading||!content} className="primary" onClick={()=>edit(null)}>+ New {kind==='plans'?'meal plan':'article'}</button></div>
 {message&&<p role="status">{message}</p>}
 {content&&<div className="counts">{[['Total',rows.length],['Published',rows.filter(r=>status(r)==='Published').length],['Drafts',rows.filter(r=>!r.published).length],kind==='posts'?['Scheduled',rows.filter(r=>status(r)==='Scheduled').length]:['Categories',new Set(content.plans.map(p=>p.tag)).size]].map(([k,v])=><div key={k}>{k}<strong>{v}</strong></div>)}</div>}
 <div className="tools"><input aria-label="Search titles" placeholder="Search titles" value={query} onChange={e=>search(e.target.value)}/>
 <select aria-label="Publication status" value={filter} onChange={e=>select(e.target.value)}>{['All','Published','Draft',...(kind==='posts'?['Scheduled']:[])].map(s=><option key={s}>{s}</option>)}</select></div>

 {content&&!list.length&&<p>No matching content.</p>}
 {list.map(r=><div className="record" key={r.id}>
 <img alt="" src={'/images/'+r.image+'-480.webp'}/>
 <div><strong>{r.title}</strong><p>Updated {new Date(r.updated_at).toLocaleDateString('en-US')}</p></div>
 <span>{status(r)}</span>
 {status(r)==='Published'&&<a href={(kind==='plans'?'/meal-plans/':'/blog/')+r.slug} target="_blank" rel="noopener">View ↗</a>}
 <button disabled={loading} onClick={()=>edit(r)}>Edit</button></div>)}
 </>
}
