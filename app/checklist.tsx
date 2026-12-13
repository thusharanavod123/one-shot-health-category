'use client'
import {useState,useEffect} from 'react'

export default function Checklist({items,slug}:{items:string[],slug:string}){
 const key='aescend-list-'+slug
 const [checked,set]=useState<string[]>([])
 useEffect(()=>{
 try{
 const saved=JSON.parse(localStorage.getItem(key)||'[]')
 if(Array.isArray(saved))set(items.filter(item=>saved.includes(item)))
 }catch{}
 },[key,items])
 function update(next:string[]){
 set(next)
 try{localStorage.setItem(key,JSON.stringify(next))}catch{}
 }
 return <aside id="groceries">
 <h2>Grocery list</h2>
 <div className="progress">{checked.length} of {items.length} checked<button disabled={!checked.length} onClick={()=>update([])}>Reset</button></div>
 {items.map((item,i)=><label key={i}><input type="checkbox" checked={checked.includes(item)} onChange={e=>update(e.target.checked?[...checked,item]:checked.filter(x=>x!==item))}/><span>{item}</span></label>)}
 </aside>
}
