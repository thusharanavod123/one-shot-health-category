function parse(line:string){
 const [raw,unit,...rest]=line.trim().split(/\s+/)
 const qty=Number(raw)
 if(!Number.isFinite(qty)||!unit||!rest.length)return null
 return {qty,unit:unit==='cups'?'cup':unit,name:rest.join(' ')}
}
function format({qty,unit,name}:{qty:number,unit:string,name:string}){
 const fraction=new Map([[.25,'¼'],[.5,'½'],[.75,'¾'],[.625,'⅝'],[.125,'⅛'],[.375,'⅜'],[.875,'⅞']]).get(qty%1)
 const amount=fraction?(Math.floor(qty)||'')+fraction:String(qty)
 if(unit==='whole'){
 if(qty===1&&name==='hard-boiled eggs')name='hard-boiled egg'
 if(qty>1&&['apple','banana','avocado','bagel','large tortilla'].includes(name))name+='s'
 return amount+' '+name
 }
 if(qty>1&&unit==='cup')unit='cups'
 return [amount,unit,name].join(' ')
}
export function ingredient(line:string){
 const parsed=parse(line)
 return parsed?format(parsed):line
}
export function groceries(lines:string[]){
 const totals=new Map<string,{qty:number,unit:string,name:string}>()
 const extras:string[]=[]
 for(const line of lines){
 const item=parse(line)
 if(!item){extras.push(line);continue}
 if(item.unit==='cup'){item.unit='tbsp';item.qty*=16}
 const key=item.unit+' '+item.name
 const current=totals.get(key)
 if(current)current.qty+=item.qty
 else totals.set(key,item)
 }
 return [...Array.from(totals.values(),item=>{
 if(item.unit==='tbsp'&&item.qty>=4&&item.qty%2===0){
 item.unit='cup';item.qty/=16
 }
 return format(item)
 }),...extras]
}

