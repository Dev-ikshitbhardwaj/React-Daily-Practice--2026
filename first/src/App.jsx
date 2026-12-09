// React with thapa Technical
//!https://www.youtube.com/watch?v=4z9bvgTlxKw&list=PLwGdqUZWnOp1Rab71vx2zMF6qpwGDB2Z1
//react commod- npm create vite@latest cd file name -- --template react
//-- --template this means that it is dirct react create without asked like framwork and TypeScript/javaScript

//* ===================================================
//* why React.js? Date:12/08/2026
//* ===================================================
// . React is the Most Popular JavaScript library for building user interfaces.
// . Component-Based Architecture
// . Declarative UI
// . Rich Ecosystem - npm packages
// . Strong Community Support - Online / Github

//* ===================================================
//* use with  <React.Fragment> hello </React.Fragment>
//* ===================================================
// import React from "react";

// export default function App(){
//   return(

//   <React.Fragment>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   </React.Fragment>

//   )
// }

//* ===================================================
//* use without <div></div> like <> hello </>
//* ===================================================

// export default function App(){
//   return(

//   <>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   <h2>Hello world!</h2>
//   </>

//   )
// }

import { Employees } from "./Components//ModulesEx";

// export default function App() {
//   return (
//     <>
//       <h1>Employee Dashboard</h1>
//       <h2>Name:{Employees[1].name}</h2>
//       <h2>Role:{Employees[0].role}</h2>
//       <h2>Salery:{Employees[0].salary}</h2>
//       <h2>Actice status:{Employees[0].isActive}</h2>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <>
//       <h1>Employee Dashboard</h1>

//       {Employees.map((employee) => (
//         <div key={employee.id}>
//           <h2>{employee.name}</h2>
//           <p>Role: {employee.role}</p>
//           <p>Salary: ₹{employee.salary}</p>
//           <p>Status: {employee.isActive ? "Active" : "Inactive"}</p>
//         </div>
//       ))}
//     </>
//   );
// }

export default function App() {
  return (
    <>
      <h1>Employee Dashbaord</h1>
      {Employees.map((Employee) => {})}
    </>
  );
}
