'use client'
import Photo from './photo'
import {Suspense,useState,useEffect} from 'react'
import Link from 'next/link'
import {usePathname,useSearchParams} from 'next/navigation'
import type {Plan} from '../lib/sample'

const paths={
 bookmark:'M6 3h12v18l-6-4-6 4z',
 search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 menu:'M3 7h18M3 17h18',
 dish:'M3 12h18c0 10-18 10-18 0M6 12q1-7 7-4M13 12l6-9',
 up:'M5 19 19 5M6 5h13v13',
}
function Icon({name}:{name:keyof typeof paths}){return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={paths[name]}/></svg>}
export function Header(){
 const path=usePathname(),[menu,set]=useState(false)
 useEffect(()=>{
 const close=(e:KeyboardEvent)=>{if(e.key==='Escape')set(false)}
 window.addEventListener('keydown',close)
 return ()=>window.removeEventListener('keydown',close)
 },[])
 return <header onClick={e=>{if((e.target as HTMLElement).closest('a'))set(false)}}>
 <Link className="logo" href="/"><svg viewBox="0 0 40 36"><path d="M0 33 17 3h8L8 33zm13 0 14-25 13 25h-9l-4-9-5 9z"/></svg>Aescend</Link>
 <nav className={menu?'visible':''}>{[['/','Home'],['/meal-plans','Meal Plans'],['/blog','Blog'],['/prep-guide','Prep Guide'],['/shop','Shop'],['/about','About']].map(([url,text])=><Link key={url} className={(url===path||(url!=='/'&&path.startsWith(url+'/')))?'active':''} href={url}>{text}</Link>)}</nav>
 <div className="actions"><Link aria-label="Search" href="/meal-plans?search=1"><Icon name="search"/></Link><Link className="pill" href="/meal-plans?saved=1"><Icon name="bookmark"/>Saved</Link><button aria-label="Menu" aria-expanded={menu} className="menu" onClick={()=>set(!menu)}><Icon name="menu"/></button></div></header>
}
export function Hero({plans}:{plans:Plan[]}){
 const slides=[4,0,5].map(id=>plans.find(p=>p.image===id)).filter((p):p is Plan=>!!p)
 const [index,set]=useState(0)
 const p=slides[index]||plans[0]
 if(!p)return null
 return <section className="hero">
 <Photo id={p.image} kind="hero"/>
 <div className="copy"><div className="label">Gym meal plans</div>
 <h1>Eat well.<br/><span>Train stronger.</span></h1>
 <p>Simple, protein-rich meal plans built around your workouts, your schedule, and real life.</p>
 <a className="cta" href="#plans">Browse meal plans <Icon name="arrow"/></a></div>
 <div className="feature"><Link href={'/meal-plans/'+p.slug}>{p.title}<Icon name="up"/></Link>
 {slides.length>1&&<div className="dots">{slides.map((s,i)=><button aria-label={s.title} aria-pressed={index===i} key={s.slug} onClick={()=>set(i)}/>)}</div>}</div>
 </section>
}
function read():string[]{try{const list=JSON.parse(localStorage.getItem('aescend-plans')||'[]');return Array.isArray(list)?list:[]}catch{return []}}
function useSaved(){
 const [saved,set]=useState<string[]>([])
 useEffect(()=>{const update=()=>set(read());update();window.addEventListener('favorites',update);window.addEventListener('storage',update);return ()=>{window.removeEventListener('favorites',update);window.removeEventListener('storage',update)}},[])
 return saved
}
export function Save({slug,large=false}:{slug:string,large?:boolean}){
 const saved=useSaved(),on=saved.includes(slug)
 function toggle(){
 try{localStorage.setItem('aescend-plans',JSON.stringify(on?saved.filter(x=>x!==slug):[...saved,slug]));window.dispatchEvent(new Event('favorites'))}catch{alert('Enable browser storage to save a plan.')}
 }
 return <button onClick={toggle} className={large?'pill':'save'} aria-label={'Save '+slug} aria-pressed={on}><Icon name="bookmark"/>{large&&(on?'Saved':'Save plan')}</button>
}
export function Print(){return <button className="pill" onClick={()=>window.print()}>Print plan & list</button>}
type CollectionProps={plans:Plan[],full?:boolean}
export function Collection(props:CollectionProps){
 return <Suspense fallback={<PlanList {...props} query=""/>}><Filtered {...props}/></Suspense>
}
function Filtered(props:CollectionProps){
 return <PlanList {...props} query={useSearchParams().toString()}/>
}
function PlanList({plans,full=false,query}:CollectionProps & {query:string}){
 const params=new URLSearchParams(query),saved=useSaved(),only=full&&params.has('saved')
 const tag=params.get('tag')||'All plans',q=full?params.get('q')||'':''
 function change(k:string,v:string){
 const next=new URLSearchParams(params.toString())
 if(v)next.set(k,v);else next.delete(k)
 window.history.replaceState(null,'',location.pathname+'?'+next+location.hash)
 }
 const shown=plans.filter(p=>(!only||saved.includes(p.slug))&&(tag==='All plans'||p.tag===tag)&&[p.title,p.tag,...p.meals.flatMap(m=>[m.name,...m.ingredients])].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const Heading=full?'h1':'h2'
 return <section id="plans">
 <div className="row"><Heading>{only?'Saved plans':full?'All meal plans':'Explore meal plans'}</Heading>
 <div className="filters">{['All plans',...Array.from(new Set(plans.map(p=>p.tag))).sort()].map(t=><button key={t} aria-pressed={tag===t} onClick={()=>change('tag',t==='All plans'?'':t)}>{t}</button>)}</div></div>
 {full&&<input type="search" autoFocus={params.has('search')} aria-label="Search meal plans" placeholder="Search by meal or ingredient…" value={q} onChange={e=>change('q',e.target.value)}/>}
 <div className="grid">{shown.map(p=><article key={p.slug}><Link href={'/meal-plans/'+p.slug}>
 <div className="cover"><span>{p.tag}</span><Photo id={p.image} kind="card"/></div>
 <div className="meta"><Icon name="time"/>{p.minutes} min prep · 4 meals</div><h3>{p.title}</h3></Link><Save slug={p.slug}/></article>)}</div>
 {!shown.length&&<p>{only&&!saved.length?'Bookmark a meal plan to save it on this device.':'No matching plans.'} <Link className="underline" href="/meal-plans">Browse all plans</Link></p>}
 </section>
}
