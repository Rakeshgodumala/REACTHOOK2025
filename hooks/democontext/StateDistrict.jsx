import React from "react";
import OurContext from "../context/OurContext";
import { useContext } from "react";

const StateDistrict = () => {
  const {state, person} = useContext(OurContext)
  return <div>
    <h2>State: {state}</h2>
    <p>Name: {person}</p>
  </div>;
};

export default StateDistrict;
