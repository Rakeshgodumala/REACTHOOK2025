
import React, { useEffect, useState } from "react";



const JsoApi = () => {
  const [inf, setinf] = useState([]);
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((json) => setinf(json));
}, []);
  return (
    <>
      <ol>
        {inf.map((apijson) => (
          <li>
        
            <h2>{apijson.title}</h2>
            <p>{apijson.body}</p>
          </li>
        ))}
      </ol>
    </>
  );
};

export default JsoApi;
