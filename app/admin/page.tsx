import Dashboard from './dashboard'
import './admin.css'

export const metadata={
 title:'Editorial dashboard | Aescend',
 robots:{index:false,follow:false}
}

export default function Admin(){
 return <div className="studio"><Dashboard/></div>
}
