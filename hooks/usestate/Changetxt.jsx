import React, { useState } from 'react'

const Changetxt = () => {


  const [firsttxt, setfirsttxt] = useState("Hello!")

  let name = "Akil";
  return (
    <>
    <div>{firsttxt}</div>
    <button onClick={()=>setfirsttxt('Hello!' + " "+name)}>change</button>

    </>
  )
   
}

export default Changetxt