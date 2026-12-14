import type {Metadata} from 'next'

function siteOrigin(value?:string){
 if(!value?.trim())return undefined
 const url=new URL(value.trim())
 if(url.protocol!=='https:' || url.pathname!=='/' || url.search || url.hash ||
    url.username || url.password || ['localhost','127.0.0.1','[::1]'].includes(url.hostname)){
   throw Error('SITE_URL must be the HTTPS origin of the public website, or blank for local previews.')
 }
 return url.origin
}
const productionUrl = process.env.VERCEL_ENV === 'production'
 ? 'https://one-shot-health-category.vercel.app'
 : undefined
export const origin = process.env.VERCEL_ENV === 'preview'
 ? undefined
 : siteOrigin(process.env.SITE_URL?.trim() || productionUrl)
export const absolute=(path:string)=>origin ? origin+path : undefined

export const pages={
 '/shop':['Digital Shop','Browse PDF guides and printable meal planners from Aescend. Purchases and downloads are handled by Gumroad.',3],
 '/privacy':['Privacy Policy','Learn how Aescend handles saved plans, grocery checklists, browsing information and editor sign-ins.',0],
 '/contact':['Contact Aescend','Get in touch about a meal plan correction, website issue or privacy request.',4],
 '/disclaimer':['Nutrition Disclaimer','Read how to interpret example portions, prep times and ingredient substitutions in Aescend meal plans.',5],
 '/': ['Gym Meal Plans for Adults','Plan a full day of eating around your workout with simple breakfasts, lunches, snacks and dinners. Save favorites and print a grocery list for one.',4],
 '/meal-plans':['One-Day Gym Meal Plans & Grocery Lists','Browse morning, evening and plant-forward gym menus. Compare active prep times, search ingredients and check off groceries as you shop.',7],
 '/blog':['Meal Prep Blog for Gym Days','Explore practical ideas for planning meals around training, packing lunches and making grocery shopping easier for one adult.',0],
 '/prep-guide':['How to Prep Meals for a Gym Day','Plan breakfast around your workout, shop for cooked portions and pack lunch so crunchy toppings stay crisp until you eat.',5],
 '/about':['About Aescend','Learn how Aescend plans four meals for one adult using US grocery ingredients, and how to save a menu or print its shopping list.',8]
} as const

export function pageMeta(path:keyof typeof pages){
 const [title,description,image]=pages[path]
 return seo(path,title,description,image)
}
export function seo(path:string,name:string,description:string,image:number,article?:{author:string,published_at:string}):Metadata{
 const title=path==='/about'?name:name+' | Aescend'
 const url=absolute(path)
 const photo=absolute('/images/'+image+'.jpg')
 const images=photo?[photo]:undefined
 return {
  title,description,
  alternates:url?{canonical:url}:undefined,
  authors:article?[{name:article.author}]:undefined,
  openGraph:{
   siteName:'Aescend',locale:'en_US',title,description,url,images,
   ...(article?{type:'article' as const,publishedTime:article.published_at,authors:[article.author]}:{type:'website' as const})
  },
  twitter:{card:'summary_large_image',title,description,images}
 }
}

export function publicPaths(plans:{slug:string}[],posts:{slug:string}[],products:{slug:string}[]=[]){
 return [...Object.keys(pages),...products.map(p=>'/shop/'+p.slug),...plans.map(p=>'/meal-plans/'+p.slug),...posts.map(p=>'/blog/'+p.slug)]
}
