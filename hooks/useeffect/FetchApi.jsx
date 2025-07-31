import React, { useEffect, useState } from 'react'

const FetchApi = () => {
const [count, setcount] = useState(0)
useEffect(() => {
document.title = count;
console.log("inc");
console.log("dec");


 
}, [count])


  return (
    <>
    <div>couter = {count}</div>
    <button onClick={()=> setcount(count + 1)}>Increment</button>
    <button onClick={()=> setcount(count - 1)}>decrement</button>
    </>
 
  )
}

export default FetchApi