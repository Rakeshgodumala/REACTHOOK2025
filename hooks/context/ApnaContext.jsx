import React from "react";
import ApnaContextapi from "./ApnaContextapi";

const ApnaContext = (props) => {
  const BlackListCandidate = "Black List Criminal Information";
  const person = {
    name: "Ajay",
    death: "19 December",
    age: 24,
  };

  return (
    <ApnaContextapi.Provider value={{ BlackListCandidate, person }}>
      {props.children}
    </ApnaContextapi.Provider>
  );
};

export default ApnaContext;
