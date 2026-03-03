import { useState,useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function MyTmr() {
  const [count,setCount]=useState(0);

/*  function my_tmr_func(){
    setTimeout(()=>(setCount(++count)),1000);
  }
    */

  function my_tmr_func(){
    setTimeout(()=>{setCount((count) => count + 1);},1000);
  }
  
  useEffect(my_tmr_func);

  return (
    <>
    <h1> OM SRI RAM, My Count Value is {count}</h1>
    
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <MyTmr />
);

                    