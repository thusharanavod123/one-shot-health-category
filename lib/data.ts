import {connection} from 'next/server'
import {createClient} from '@supabase/supabase-js'
import {cache} from 'react'
import {sample, type Plan} from './sample'

const database=cache(async ()=>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
 if(!url&&!key)return null
 if(!url||!key)throw Error('Incomplete Supabase configuration')
 await connection()
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},
   global:{fetch:(input,init)=>fetch(input,{...init,cache:'no-store'})}})
})

const fields='slug,title,image,tag,minutes,summary,meals'
export const plans=cache(async ():Promise<Plan[]>=>{
 const db=await database()
 if(!db)return sample
 const {data,error}=await db.from('plans').select(fields).eq('published',true).order('id')
 if(error)throw Error(error.message)
 return data
})

export const planBySlug=cache(async (slug:string):Promise<Plan|null>=>{
 const db=await database()
 if(!db)return sample.find(plan=>plan.slug===slug)??null
 const {data,error}=await db.from('plans').select(fields).eq('published',true).eq('slug',slug).maybeSingle()
 if(error)throw Error(error.message)
 return data
})

export type PostSummary={slug:string,title:string,summary:string,author:string,image:number,published_at:string}
type Post=PostSummary & {body:string,plans:{slug:string,title:string}|null}
const postFields='slug,title,summary,author,image,published_at'
export const posts=cache(async (limit?:number):Promise<PostSummary[]>=>{
 const db=await database()
 if(!db)return []
 const query=db.from('posts').select(postFields).eq('published',true).order('published_at',{ascending:false})
 const {data,error}=await (limit?query.limit(limit):query)
 if(error)throw Error(error.message)
 return data
})

export const postBySlug=cache(async (slug:string):Promise<Post|null>=>{
 const db=await database()
 if(!db)return null
 const {data,error}=await db.from('posts').select('slug,title,summary,author,image,published_at,body,plans(slug,title)')
   .eq('published',true).eq('slug',slug).maybeSingle().overrideTypes<Post|null,{merge:false}>()
 if(error)throw Error(error.message)
 return data
})

