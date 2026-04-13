import React, {useState} from 'react';




const Color = ()=>{
  const [color, setColor] = useState("black")
  return(
    <>
    <input style={{color:color}} placeholder='Search Here!' type="text" />
    <button onClick={()=>setColor('red')}>Click</button>
    </>
  )

}
export default Color;