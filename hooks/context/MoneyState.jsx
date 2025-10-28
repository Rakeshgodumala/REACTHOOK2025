import React, {  useState } from "react";
import MyContext from "./MyContext";

const MoneyState = (props) => {
  let money = 500;
  const person = {
    name: "Rahul",
    age: 20,
    email: "rahul@gmail.com"
  }
  const [count, setCount] = useState(0);



  
  return (
    <MyContext.Provider value={{ person,money, count }}>
      {props.children}
      <button onClick={()=> setCount(count + 1)}>ADD</button>
    </MyContext.Provider>
  );
};

export default MoneyState;
