import { useContext } from "react";
import MyContext from "../MyContext";

const People = () => {
  const data = useContext(MyContext);

  return (
    <>
      <h1>This is people money ={data.money} </h1>

      <p>Person name: {data.person.name}</p>
      <p>Person email: {data.person.email}</p>
      <p>Person age: {data.person.age}</p>
      <p>Person money: {data.money}</p>
      <p>Person count: {data.count}</p>
    </>
  );
};

export default People;
