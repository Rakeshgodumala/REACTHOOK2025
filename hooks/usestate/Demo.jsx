import React, { useState } from "react";

const Demo = () => {
  // let count = 0;

  const [count, setcount] = useState(0);
  const [name, setname] = useState("NA");
  const [marks, setmarks] = useState(1);
  // let btnClick = () => {
  //   //   count++;
  //   //   console.log("increase by 1:", count);
  //   setcount(count +50);
  //   setname('Archana')
  //   setmarks(87)
  // };

  // let btn = () => {
  // //   count--;
  // //   console.log(`decrease by 1: ${count}`);
  // setcount("50");
  // setname('Kerti')
  // setmarks(60)
  // };

  return (
    <>
      <h1>Name: {name}</h1>
      <h1>Roll_number: {count}</h1>
      <h1>marks: {marks}</h1>

      <button onClick={() => setcount(count + 1)}> add </button>
      <button onClick={() => setcount(count - 1)}>sub </button>
      <button onClick={() => setmarks(marks + 50)}>marks increase </button>
      <button onClick={() => setmarks(marks - 50)}>marks decrease </button>
      <button onClick={() => setname("Rupika")}>Name change </button>
    </>
  );
};

export default Demo;
