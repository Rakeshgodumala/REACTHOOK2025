import React, { useState } from "react";


const Count = () => {
  const products = "Paragon";
  const type = "Sneakers";

  const [name, setName] = useState("Shoes");
  const [types, setTypes] = useState("Type not shown yet");

  return (
    <div>
      <h1>{name}</h1>
      <h2>{types}</h2>

      <button onClick={() => setName(products)}>Show Shoe Brand</button>
      <br />
      <br />
      <button onClick={() => setTypes(type)}>Show Type</button>
    </div>
  );
};

export default Count;
