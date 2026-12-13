import {connection} from 'next/server'
import {createClient} from '@supabase/supabase-js'
import {cache} from 'react'
import {sample, type Plan} from './sample'

export const plans=cache(async ():Promise<Plan[]>=>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL
 const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
 if(!url&&!key)return sample
 if(!url||!key)throw Error('Incomplete Supabase configuration')
 await connection()
 const db=createClient(url,key,{auth:{persistSession:false}})
 const {data,error}=await db.from('plans').select('slug,title,image,tag,minutes,summary,meals').eq('published',true).order('id')
 if(error) throw Error(error.message)
 return data
})

