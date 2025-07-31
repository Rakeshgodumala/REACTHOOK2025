import React, {  useLayoutEffect, useState } from 'react'

const BackgroundChange = () => {

  const [color, setColor] = useState("#555555")
  useLayoutEffect(() => {

    document.body.style.background = color;
    

  }, [color])
  return (
    <>
    <h1>Present Color = {color}</h1>
    <button onClick={()=>setColor("red")}>Red</button>
    <button onClick={()=>setColor("green")}>green</button>
    <button onClick={()=>setColor("purple")}>purple</button>
    <button onClick={()=>setColor("#aaefea")}>unknown</button>
    <button onClick={()=>setColor("#fffeee")}>unknown</button>
    <button onClick={()=>setColor("pink")}>pink</button>

    
    
    
    </>

   
  )
}

export default BackgroundChange