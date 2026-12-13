export default {
 devIndicators:false,
 async headers(){
  return [{source:'/images/:file*',headers:[{key:'Cache-Control',value:'public, max-age=86400, stale-while-revalidate=604800'}]}]
 }
}
