import React from "react";
import OurContext from "./OurContext";

const OurState = (props) => {
  const state = "Maharashtra";
  const person ={
    name:'ajay died',
    age: "24",
    height:"5.5inch"
  }

 
  return (
    <OurContext.Provider value={{ state ,person}}>
      {props.children}
    </OurContext.Provider>
  );
};

export default OurState;
