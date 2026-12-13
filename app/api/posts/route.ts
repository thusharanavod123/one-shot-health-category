import {posts} from '../../../lib/data'
export async function GET(){
 try{return Response.json(await posts())}
 catch{return Response.json({error:'Articles unavailable'},{status:503})}
}
