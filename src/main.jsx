import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
 import MMain from './MMain.jsx'
import SUB from './SUB.jsx'
// import Serach from './Serach.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
<MMain/> 
<SUB/>
{/* <Serach/> */}
 </StrictMode>,
)
