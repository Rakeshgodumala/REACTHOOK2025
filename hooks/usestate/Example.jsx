import React, { useState } from 'react'

const Example = () => {
  const name = "State Management in Usestate";
  const [head, setHead] = useState("Hi");

  return (
    <div>
      <h1 style={{ color: "red", backgroundColor: "blue" }}>{head}</h1>
      <button onClick={() => setHead(name )}>Change Text</button>
    </div>
  )
}

export default Example;
