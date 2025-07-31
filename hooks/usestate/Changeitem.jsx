
import React, { useState } from "react";
const Changeitem =()=> {
const details = "Student Details";

//   let marks = 80;

  const [name, setname] = useState('Raju');
  const [marks, setmarks] = useState(80)
  let newname = "abishek";
 return (
  <>
  <h1>{details}</h1>
  <h3>Name: {name}</h3>
  <h3>Marks: {marks}</h3>
  <button onClick={()=>setname(newname) }>Change name</button>
  <button onClick={()=>setmarks( marks + 1)}>add to  cart</button>
  <button onClick={()=>setmarks( marks - 1)}>remove from cart</button>


  
  </>

 )
}
export default Changeitem;
