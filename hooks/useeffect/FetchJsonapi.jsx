import React, { useEffect, useState } from 'react'

const FetchJsonapi = () => {
  const [one, setone] = useState([])
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response)=>response.json())
    .then((json)=>setone(json))
    .catch((error)=> console.log("Fettin Error:", error))

   
   
  })
  
  return ( 
    <>
    <ol>{one.map((details)=>(
      <li key={details.id}>
     <h3>{details.title}</h3>
     <p>{details.body}</p>
      
      </li>
    


    ))}


    </ol>
    </>
  )
}

export default FetchJsonapi














// similar  practice



// import React, {useState, useEffect} from "react";
// const FetchJsonapi = ()=>{
   
//     const [api, setApi] = useState([]);

//    useEffect(()=>{
//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((res)=>res.json())
//     .then((json)=>setApi(json))
//     .catch((error)=> console.log(("Error is ", error)))
   


//    }, [])
    
//     return (
//         <>
//         <h3>API Fecthing</h3>
//        <ol>{api.map((detail)=>(
//         <li key={detail.id}>
//             <h3>{detail.title}</h3>
//             <p>{detail.body}</p>

//         </li>

//        ))}</ol>

        
//         </>
//     )
// }
// export default FetchJsonapi;


































// import React, { useEffect, useState } from "react";

// const FetchJsonapi = () => {
//   const [posts, setPosts] = useState([]);       // Store all API data
//   const [search, setSearch] = useState("");     // Store user input
//   const [filtered, setFiltered] = useState([]); // Store filtered data

//   // Fetch data from API only once
//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then((response) => response.json())
//       .then((data) => setPosts(data))
//       .catch((error) => console.error("Error fetching data:", error));
//   }, []);

//   // Whenever the search value changes, filter the posts
//   useEffect(() => {
//     if (search.trim() === "") {
//       setFiltered([]); // empty if nothing typed
//     } else {
//       const result = posts.filter((item) =>
//         item.title.toLowerCase().includes(search.toLowerCase())
//       );
//       setFiltered(result);
//     }
//   }, [search, posts]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>🔍 Search Posts</h2>

//       {/* Search bar */}
//       <input
//         type="text"
//         placeholder="Type to search..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           padding: "8px",
//           width: "300px",
//           marginBottom: "20px",
//           borderRadius: "5px",
//           border: "1px solid gray",
//         }}
//       />

//       {/* Display results */}
//       <ol>
//         {filtered.map((item) => (
//           <li key={item.id}>
//             <h3>{item.title}</h3>
//             <p>{item.body}</p>
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// };

// export default FetchJsonapi;































// import React, { useEffect, useState } from "react";

// const FetchJsonapi = () => {

//   const [posts, setPosts] = useState([]);       // Store all API data
//   const [filtered, setFiltered] = useState([]); // Store filtered data

//   // Fetch data once from API
//   useEffect(() => {  
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => res.json())
//       .then((data) => setPosts(data))
//       .catch((err) => console.log("Error:", err));
//   }, []);

//   // Handle search
//   const handleSearch = (event) => {
//     const value = event.target.value.toLowerCase();

//     if (value === "") {
//       setFiltered([]); // If empty → clear list
//     } else {
//       const result = posts.filter((item) =>
//         item.title.toLowerCase().includes(value)
//       );
//       setFiltered(result); // Show only matching data
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>🔍 Search Posts</h2>

//       {/* Search bar with onChange event */}
//       <input
//         type="text"
//         placeholder="Type to search..."
//         onChange={handleSearch}
//         style={{
//           padding: "8px",
//           width: "300px",
//           marginBottom: "20px",
//           borderRadius: "5px",
//           border: "1px solid gray",
//         }}
//       />

//       {/* Show results */}
//       <ol>
//         {filtered.map((item) => (
//           <li key={item.id}>
//             <h3>{item.title}</h3>
//             <p>{item.body}</p>
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// };

// export default FetchJsonapi;













 
// import  React, {useState, useEffect} from "react";


// const Api = () =>{

//     const [post , setPost] = useState([]);
//     const [filtered, setFiltered] = useState([]);

//  useEffect(()=>{
//      fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((response)=>response.json())
//     .then((data)=>{
//         setPost(data);       // store all posts
//         setFiltered(data);   // show all posts initially  ← IMPORTANT
//     })
//     .catch((error)=> console.log("Error", error))
// }, [])


//     function handleChange (e){
//        let value =  e.target.value.toLowerCase();

//         if(value === ""){
//             setFiltered(post) 
//         }else{
//             let result = post.filter((item)=> item.title.toLowerCase().includes(value));
//             setFiltered(result)
//         }
        
//     }

    
//     return (
//         <>
            
//             <div>

//                 <input  onChange={handleChange} type="text" placeholder="Search  Here!"  
//                     style={{
//                       padding: "5px",
//                         margin:"10px",
                     
//                 }}></input>


//                 <ol>{filtered.map((items)=>(
//             <li key={items.id}>
//                 <h3>{items.title}</h3>
//                 <p>{items.body}</p>
//             </li>
            
            
//                 ))}</ol>
            
        
//             </div>
            
//         </>
        
//     )
    
// }
// export default Api;











