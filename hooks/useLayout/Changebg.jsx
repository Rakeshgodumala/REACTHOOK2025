import React, { useLayoutEffect, useState } from 'react'

const Changebg = () => {

  const [color, setcolor] = useState("grey")
  useLayoutEffect(() => {

    document.body.style.backgroundColor=color;
  
  }, [color])
  return (
    <div> present color: {color}
    <button onClick={()=>setcolor("red")}>red</button>
    <button onClick={()=>setcolor("green")}>green</button>
    <button onClick={()=>setcolor("blue")}>blue</button>
    <button onClick={()=>setcolor("pink")}>pink</button>
    <button onClick={()=>setcolor("#78733f")}>Diiferent Color</button>

</div>
  )
}

export default Changebg