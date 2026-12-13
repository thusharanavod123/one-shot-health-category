import {plans} from '../../../lib/data'
export async function GET(){
 try{return Response.json(await plans())}
 catch{return Response.json({error:'Meal plans unavailable'},{status:503})}
}
