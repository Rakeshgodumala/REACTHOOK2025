import React, { useEffect, useState } from 'react'
import { useFormState } from 'react-dom';

const Counter = () => {
  // let counter = 0;

  const [counter, setcounter] = useState(10);

  const [marks, setmarks] = useState(500)

  const [name, setname] = useState("arbaaz")
  
 

  let  increase = ()=>{
    // counter++;
    console.log("counter inc:", counter); 
    setcounter(counter + 1)
    setmarks(marks * 2)
    setname("rahul")
    
  }

  let  decrease = ()=>{
    // counter--;
    // console.log("counter dec:", counter);

    setcounter(counter - 1)
    setmarks(marks / 2)
    setname("rahulya chavlya")

  }
  return (
    <>
     <div>count : {counter}</div>
    <h2>marks is : {marks}</h2>
    <h2>name is : {name}</h2>  

    

     

     <button onClick={()=> setname(name + 2)}>It is inc</button>
     <button onClick={decrease}>it is dec</button>

    
    
    </>

   
  )
}

export default Counter;





