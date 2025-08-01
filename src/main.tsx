import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.tsx'
import Acceuil from './page1.tsx'
import Apropos from './page2.tsx'
import Formulaire  from './page3.tsx'
import Formule from './page4.tsx'
import {  BrowserRouter,Routes,Route} from "react-router";
import Thank from './thanks.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
     <Routes> 
      <Route path='/' element={<Formule />} />
      <Route path='/Apropos' element={<Apropos />} />
      <Route path='/Formulaire' element={<Formulaire />} />
      <Route path='/Acceuil' element={<Acceuil />} />
       <Route path='/Thank' element={<Thank />} />
     </Routes>
    </BrowserRouter>
  </StrictMode>,
)
