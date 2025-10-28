// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
// import MoneyState from '../hooks/context/MoneyState.jsx'
// import Customer from '../hooks/democontext/customer.jsx'
// import OurState from '../hooks/context/OurState.jsx'
import { StrictMode } from 'react'
// import ApnaContext from '../hooks/context/ApnaContext.jsx'

createRoot(document.getElementById('root')).render(
  // <OurState>
  //   <App />
  // </OurState>


   <StrictMode>
    <App />
  </StrictMode>

  

  // <ApnaContext>
  //   <App />
  // </ApnaContext>
)
