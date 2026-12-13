export default function Photo({id,kind}:{id:number,kind:'hero'|'card'|'detail'}){
 const base='/images/'+id
 const sizes={
  hero:'(max-width:760px) 91vw, (max-width:1400px) 58vw, 810px',
  card:'(max-width:559px) 91vw, (max-width:960px) 45vw, (max-width:1400px) 30vw, 412px',
  detail:'(max-width:760px) 91vw, (max-width:1200px) 42vw, 500px'
 }
 return <img alt="" className={kind==='hero'?'heroPic':undefined}
   src={base+'-960.webp'} sizes={sizes[kind]}
   srcSet={[480,960,1440].map(w=>base+'-'+w+'.webp '+w+'w').join(', ')}
   loading={kind==='card'?'lazy':'eager'} fetchPriority={kind==='card'?'auto':'high'}/>
}

