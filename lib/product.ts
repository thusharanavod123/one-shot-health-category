export type Product={
 demo?:boolean,
 title:string, slug:string, summary:string, description:string, category:string,
 image:number, cover:string, previews:string[], price:string, gumroad_url:string,
 related:string[], featured:boolean
}
export const gumroad=/^https:\/\/(?:[a-zA-Z0-9-]+\.)?gumroad\.com\/l\/[a-zA-Z0-9_-]+(?:[/?#][^\s]*)?$/
export function validImage(url:string){
 try{return url.startsWith('https://') && !!new URL(url).hostname}catch{return false}
}
export function cover(p:Product){
 return validImage(p.cover)?p.cover:'/images/'+p.image+'.jpg'
}
