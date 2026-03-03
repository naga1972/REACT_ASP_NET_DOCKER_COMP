import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useState } from 'react'


function MyForm(){
const [name1,setName1]=useState("Rama");
  return(
   <>
   <h1>FORM EXAMPLE</h1>
  <form>
    <label> Enter Name:
      <input type="text" value={name1} onChange={(e)=>setName1(e.target.value)}/>
      
     </label>
    <p>Current Name: {name1}</p>
   </form>
   </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyForm />
  </StrictMode>,
)
