import {plans} from '../../lib/data'
import {Collection} from '../ui'
export const metadata={title:'Explore gym meal plans'}
export default async function Page(){return <Collection full plans={await plans()}/>}
