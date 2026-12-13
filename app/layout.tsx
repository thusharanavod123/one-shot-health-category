import './style.css'
import Footer from './footer'
import {Header} from './ui'
export const metadata={title:{default:'Aescend | Gym Meal Plans for Adults',template:'%s | Aescend'},description:'Simple full-day meal plans for adults who train. Get prep instructions, US measurements and printable grocery lists.'}
export const dynamic='force-dynamic'
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en-US"><body id="top"><Header/><main>{children}</main><Footer/></body></html>
}

