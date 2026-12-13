import assert from 'node:assert/strict'
import {sample} from '../lib/sample.ts'
process.env.SITE_URL='https://example.org'
const {seo,pageMeta,pages,publicPaths}=await import('../lib/seo.ts')
const post={slug:'a-test',author:'Example',published_at:'2026-05-01T00:00:00Z'}
const article=seo('/blog/a-test','Test','Sample',4,post)
assert.equal(article.openGraph.type,'article')
assert.equal(article.openGraph.url,'https://example.org/blog/a-test')
assert.equal(article.twitter.images[0],'https://example.org/images/4.jpg')
assert.equal(publicPaths(sample,[post]).length,15)
for(const path of Object.keys(pages)){
 assert.equal(pageMeta(path).alternates.canonical,'https://example.org'+path)
}
const base='http://127.0.0.1:3000'
const titles=new Set(),descriptions=new Set()
for(const path of publicPaths(sample,[])){
 const response=await fetch(base+path)
 assert.equal(response.status,200)
 const html=await response.text()
 const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
 const text=html.match(/name="description" content="([^"]+)"/)?.[1]
 assert.ok(title&&text&&!titles.has(title)&&!descriptions.has(text),path)
 titles.add(title);descriptions.add(text)
 assert.match(html,/name="robots" content="noindex/)
 assert.match(html,/property="og:title"/)
 assert.match(html,/name="twitter:card"/)
 assert.doesNotMatch(html,/rel="canonical"/)
 if(path.startsWith('/meal-plans/')){
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
 assert.equal(data.itemListElement.length,4)
 }
}
for(const path of ['/api/plans','/api/posts','/meal-plans?saved=1','/meal-plans?q=rice','/meal-plans?search=1']){
 assert.match((await fetch(base+path)).headers.get('x-robots-tag'),/noindex/)
}
for(const path of ['/robots.txt','/sitemap.xml','/icon.svg']){
 const response=await fetch(base+path)
 assert.equal(response.status,200)
 assert.doesNotMatch(await response.text(),/localhost|127\.0\.0\.1/)
}
console.log('Passed preview metadata for '+titles.size+' pages, structured data, headers and production URL helpers.')

