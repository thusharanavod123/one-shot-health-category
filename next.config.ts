const noIndex=[{key:'X-Robots-Tag',value:'noindex, follow'}]
export default {
 devIndicators:false,
 async headers(){
  return [
   {source:'/images/:file*',headers:[{key:'Cache-Control',value:'public, max-age=86400, stale-while-revalidate=604800'}]},
   {source:'/api/:path*',headers:noIndex},
   ...['saved','search','q'].map(key=>({
    source:'/meal-plans',has:[{type:'query' as const,key}],headers:noIndex
   }))
  ]
 }
}
