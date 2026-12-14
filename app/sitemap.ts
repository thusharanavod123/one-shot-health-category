import type {MetadataRoute} from 'next'
import {plans,posts,products} from '../lib/data'
import {origin,publicPaths} from '../lib/seo'

export const dynamic='force-dynamic'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 if(!origin)return []
 const [menus,articles,items]=await Promise.all([plans(),posts(),products()])
 return publicPaths(menus,articles,items).map(path=>({url:origin+path}))
}
