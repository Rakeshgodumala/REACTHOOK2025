
// import React, { useState } from "react";
// const Changeitem =()=> {
// const details = "Student Details";

// //   let marks = 80;

//   const [name, setname] = useState('Raju');
//   const [marks, setmarks] = useState(80)
//   let newname = "abishek";
//  return (
//   <>
//   <h1>{details}</h1>
//   <h3>Name: {name}</h3>
//   <h3>Marks: {marks}</h3>
//   <button onClick={()=>setname(newname) }>Change name</button>
//   <button onClick={()=>setmarks( marks + 1)}>add to  cart</button>
//   <button onClick={()=>setmarks( marks - 1)}>remove from cart</button>


  
//   </>

//  )
// }
// export default Changeitem;




































// import React, {useState} from "react";

// const Changeitem = () => {

// let details = "Employee Information";

//  const [name ,setname] = useState("Oliva");
//  const [marks, setMarks] = useState(0);


// return (
//   <>
//   <h1>{details}</h1>

//   <p>Name: {name}</p>
//   <p>Marks: {marks}</p>
//   <button onClick={()=>setname("Kajol")}>name change</button>
// <button onClick={()=>setMarks(marks + 1) }>Increase</button>
// <button onClick={()=>setMarks(marks - 1) }>Decrease</button>

  
//   </>
// )
// }
// export default Changeitem;


























import React, { useState } from "react";

const Changeitem = () => {

  let details = "Employee Information";

  const [name ,setname] = useState("Oliva");
  const [marks, setMarks] = useState(0);
  const [color, setColor] = useState("black");

  return (
    <>
      <h1>{details}</h1>

      <p>Name: {name}</p>
      <p>Marks: {marks}</p>

      <button
        style={{ color: color }}
        onClick={() => {
          setname("Kajol");
          setColor("red");
        }}
      >
        name change
      </button>

      <button
        style={{ color: color }}
        onClick={() => {
          setMarks(marks + 1);
          setColor("green");
        }}
      >
        Increase
      </button>

      <button
        style={{ color: color }}
        onClick={() => {
          setMarks(marks - 1);
          setColor("blue");
        }}
      >
        Decrease
      </button>
    </>
  );
};

export default Changeitem;
