import type {MetadataRoute} from 'next'
import {plans,posts} from '../lib/data'
import {origin,publicPaths} from '../lib/seo'

export const dynamic='force-dynamic'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 if(!origin)return []
 const [menus,articles]=await Promise.all([plans(),posts()])
 return publicPaths(menus,articles).map(path=>({url:origin+path}))
}
