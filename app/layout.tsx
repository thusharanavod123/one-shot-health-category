import './style.css'
import Footer from './footer'
import {Header} from './ui'
import {origin} from '../lib/seo'
import type {Metadata} from 'next'
export const metadata:Metadata={
 title:'Aescend',
 verification:origin && process.env.GOOGLE_SITE_VERIFICATION?.trim() ? {google:process.env.GOOGLE_SITE_VERIFICATION.trim()} : undefined,
 metadataBase:origin?new URL(origin):null,
 robots:origin?undefined:{index:false,follow:false}
}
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

