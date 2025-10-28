// import React, { useContext } from "react";
// import ApnaContextapi from "../context/ApnaContextapi";

const ApnaContextprop = () => {
  const data = useContext(ApnaContextapi);
  const partner = "Chandu";

  if (!data) return <p>Loading context data...</p>; // 👈 optional safety check

  return (
    <div>
      <h1>{data.BlackListCandidate}</h1>
      <h2>Criminal Name: {data.person.name}</h2>
      <h3>Death: {data.person.death}</h3>
      <h3>Age: {data.person.age}</h3>
      <h2>This is his partner: {partner}</h2>
    </div>
  );
};

export default ApnaContextprop;
