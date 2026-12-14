'use client'
import type {Product} from '../../lib/product'

import {createClient, type SupabaseClient} from '@supabase/supabase-js'
import {useEffect,useState,type FormEvent} from 'react'
import type {Plan} from '../../lib/sample'
import Editor from './editor'

export type Kind='plans'|'posts'|'products'
type Base={id:number,updated_at:string,title:string,slug:string,summary:string,image:number,published:boolean}
export type Menu=Base & Plan
export type Entry=Base & {body:string,author:string,plan_id:number|null,published_at:string|null}
export type Row=Menu|Entry|(Base & Product)
type Content={plans:Menu[],posts:Entry[],products:(Base & Product)[],shopError:boolean}
function status(row:Row){
 if(!row.published)return 'Draft'
 return 'published_at' in row && row.published_at && Date.parse(row.published_at)>Date.now()?'Scheduled':'Published'
}

export default function Dashboard(){
 const [db,setDb]=useState<SupabaseClient>()
 const [identity,setIdentity]=useState('')
 const [busy,setBusy]=useState(true)
 const [error,setError]=useState('')
 useEffect(()=>{
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL
  const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if(!url||!key){setError('Connect Supabase to enable the dashboard.');setBusy(false);return}
  const client=createClient(url,key,{auth:{storage:sessionStorage,storageKey:'aescend-editor',detectSessionInUrl:false}})
  setDb(client)
  let active=true
  const {data}=client.auth.onAuthStateChange((event,session)=>{
   if(!active)return
   if(!session){setIdentity('');setBusy(false);return}
   if(event==='TOKEN_REFRESHED')return
   const user=session.user
   void client.from('editors').select('user_id').eq('user_id',user.id).maybeSingle().then(async result=>{
    if(!active)return
    if(result.error||!result.data){
     setError(result.error?'Could not check access. Verify the editor migration and connection.':'This account does not have editor access.')
     await client.auth.signOut({scope:'local'})
    }else{
     setError('');setIdentity(user.email||user.id);setBusy(false)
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
 if(identity&&db)return <Workspace db={db} identity={identity}/>
 return <form className="signin" onSubmit={login}>
 <small>Editorial dashboard</small><h1>Editor sign in</h1>
 <p>Manage meal plans, blog articles and digital products.</p>
 <label>Email<input name="email" type="email" required autoComplete="username"/></label>
 <label>Password<input name="password" type="password" required autoComplete="current-password"/></label>
 {error&&<p role="alert">{error}</p>}
 <button className="primary" disabled={busy||!db}>{busy?'Checking access…':'Sign in →'}</button>
 </form>
}

function Workspace({db,identity}:{db:SupabaseClient,identity:string}){
 const [content,setContent]=useState<Content>()
 const [kind,setKind]=useState<Kind>('plans')
 const [editing,edit]=useState<Row|null>()
 const [message,setMessage]=useState('')
 const [error,fail]=useState('')
 const [query,search]=useState('')
 const [filter,select]=useState('All')
 async function refresh(){
  fail('')
  const [plans,posts,products]=await Promise.all((['plans','posts','products'] as const).map(table=>
   db.from(table).select('*').order('updated_at',{ascending:false})))
  if(plans.error||posts.error){fail('Unable to load the library. Check your connection and refresh.');return}
  setContent({plans:plans.data as Menu[],posts:posts.data as Entry[],products:(products.data||[]) as (Base & Product)[],shopError:!!products.error})
 }
 useEffect(()=>{void refresh()},[db])
 const rows=content?.[kind]||[]
 const list=rows.filter(r=>(filter==='All'||status(r)===filter)&&r.title.toLowerCase().includes(query.trim().toLowerCase()))
 const all=content?[...content.plans,...content.posts,...content.products]:[]
 function finish(note:string){edit(undefined);setMessage(note);search('');select('All');void refresh()}
 if(editing!==undefined&&content)return <Editor db={db} kind={kind} row={editing} posts={content.posts} plans={content.plans} finish={finish} cancel={()=>edit(undefined)}/>
 return <>
 <div className="bar"><div><small>Editorial dashboard</small><h1>Content library</h1></div>
 <div>{identity} · <button onClick={()=>db.auth.signOut({scope:'local'})}>Sign out</button></div></div>
 {error&&<p role="alert">{error}</p>}
 {message&&<p role="status">{message}</p>}
 {content&&<div className="counts">{[['Meal plans',content.plans.length],['Articles',content.posts.length],['Drafts',all.filter(r=>!r.published).length],['Scheduled',all.filter(r=>status(r)==='Scheduled').length]].map(([k,v])=><div key={k}>{k}<strong>{v}</strong></div>)}</div>}
 <div className="bar">
 <div className="switches">{(['plans','posts','products'] as const).map(k=><button key={k} aria-pressed={k===kind} onClick={()=>{setKind(k);search('');select('All');setMessage('')}}>{k==='plans'?'Meal plans':k==='products'?'Digital products':'Blog posts'}</button>)}</div>
 <button onClick={()=>void refresh()}>Refresh</button>
 <button disabled={!content||(kind==='products'&&content.shopError)} className="primary" onClick={()=>edit(null)}>+ New {kind==='plans'?'meal plan':kind==='products'?'product':'article'}</button></div>
 {kind==='products'&&content?.shopError&&<p role="alert">Cannot load products. Check the connection and apply Supabase migration 004_products.sql.</p>}
 <div className="tools"><input aria-label="Search titles" placeholder="Search titles" value={query} onChange={e=>search(e.target.value)}/>
 <select aria-label="Publication status" value={filter} onChange={e=>select(e.target.value)}>{['All','Published','Draft',...(kind==='posts'?['Scheduled']:[])].map(s=><option key={s}>{s}</option>)}</select></div>
 {!content&&!error&&<p>Loading library…</p>}
 {content&&!list.length&&<p>No matching content.</p>}
 {list.map(r=><div className="record" key={r.id}>
 <img alt="" src={'cover' in r&&r.cover?r.cover:'/images/'+r.image+'-480.webp'}/>
 <div><strong>{r.title}</strong><p>Updated {new Date(r.updated_at).toLocaleDateString('en-US')}</p></div>
 <span>{status(r)}</span>
 {status(r)==='Published'&&<a href={(kind==='plans'?'/meal-plans/':kind==='products'?'/shop/':'/blog/')+r.slug} target="_blank" rel="noopener">View ↗</a>}
 <button onClick={()=>edit(r)}>Edit</button></div>)}
 </>
}
