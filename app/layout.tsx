import './style.css'
import Footer from './footer'
import {Header} from './ui'
export const metadata={title:{default:'Aescend | Gym Meal Plans for Adults',template:'%s | Aescend'},description:'Simple full-day meal plans for adults who train. Get prep instructions, US measurements and printable grocery lists.'}
import localFont from 'next/font/local'

const poppins=localFont({
 src:[
  {path:'../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2',weight:'400'},
  {path:'../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2',weight:'600'},
  {path:'../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2',weight:'700'}
 ],
 display:'swap'
})
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en-US"><body id="top" className={poppins.className}><Header/><main>{children}</main><Footer/></body></html>
}


