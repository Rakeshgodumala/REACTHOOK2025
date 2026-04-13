import React, { useContext } from 'react'
import Information from '../Information'


const CustomerInformation = () => {

  const data = useContext(Information);
  
  return (
   <>
   <h1>Game Name: {data.details}</h1>
 
<p>Players Name : {data.person.name}</p>
<p>Players age : {data.person.age}</p>
<p>Total Game played : {data.person.Game}</p>
<p>Players Count : {data.total}</p>


   </>
  )
}

export default CustomerInformation