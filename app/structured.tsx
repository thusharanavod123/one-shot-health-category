import {absolute} from '../lib/seo'

export default function Structured({data}:{data:Record<string,unknown>}){
 const json=JSON.stringify({'@context':'https://schema.org',...data})
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json.replace(/</g,'\\u003c')}}/>
}

export function Breadcrumbs({section,title,slug}:{section:'blog'|'meal-plans',title:string,slug:string}){
 const items=[['Home','/'],[section==='blog'?'Meal prep blog':'Meal plans','/'+section],[title,'/'+section+'/'+slug]]
 if(!absolute('/'))return null
 return <Structured data={{'@type':'BreadcrumbList',itemListElement:items.map(([name,path],i)=>({
  '@type':'ListItem',position:i+1,name,item:absolute(path)
 }))}}/>
}
