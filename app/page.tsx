import {plans} from '../lib/data'
import {Hero,Collection} from './ui'
export default async function Home(){
 const data=await plans()
 return <><Hero plans={data}/><Collection plans={data}/></>
}
