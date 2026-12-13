import {plans} from '../../lib/data'
import {Collection} from '../ui'
import {pageMeta} from '../../lib/seo'
export const metadata=pageMeta('/meal-plans')
export default async function Page(){return <Collection full plans={await plans()}/>}
