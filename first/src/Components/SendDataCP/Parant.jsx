// import React, { useState } from "react";
// import Child from "./Child";

// export default function Parant() {
//   const [data, setData] = useState([]);

//   return (
//     <>
//       <h1>
//         Props Example: Sending Data from Child to Parent Component (Lifting
//         State Up)
//       </h1>

//       <h2>This is Parent Component</h2>

//       {data.length > 0 ? (
//         <table border={1} cellSpacing={0} cellPadding={10}>
//           <thead>
//             <tr>
//               <th>Id</th>
//               <th>Name</th>
//               <th>Designation</th>
//               <th>City</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((item) => (
//               <tr key={item.id}>
//                 <td>{item.id}</td>
//                 <td>{item.name}</td>
//                 <td>{item.dsg}</td>
//                 <td>{item.city}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : null}

//       <hr />

//       <Child setData={setData} />
//     </>
//   );
// }
