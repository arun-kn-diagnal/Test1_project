import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// import { init ,setKeyMap}  from '@noriginmedia/norigin-spatial-navigation'

// init({
//  debug:false,
//  visualDebug:false 
// })

// setKeyMap({
//     left:[37,'ArrowLeft'],
//     up:[38,'ArrowUp'],
//     right:[39,'ArrowRight'],
//     down:[40,'ArrowDown'],
//     enter:[13,'ArrowEnter'],
//     back:[8,27,461,10009]
// })
createRoot(document.getElementById('root')!).render(
    <App />

)
