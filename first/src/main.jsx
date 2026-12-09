//* ===============================================
//*       ArrayOfObjectsExample.jsx
//* ===============================================
// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// import Parent from "./Components/SendDataPC_props/Parent";
// createRoot(document.getElementById("root")).render(
//   <StrictMode>{/* <Parent/> */}</StrictMode>,
// );

//* ===============================================
//*       StateExample.jsx
//* ===============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// import App from "./App";
import ArrayOfObject from "./Components/ArrayOfObject";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ArrayOfObject />
  </StrictMode>,
);

//* ===============================================
//*       ModuleExample.jsx
//* ===============================================
// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// import ModuleExample, { name, arr, emp, first } from "./Components/ModulesEx";

// function App() {
//   return (
//     <>
//       <ModuleExample />

//       <hr />

//       <h2>Name</h2>
//       <p>{name}</p>

//       <h2>Array</h2>
//       <ul>
//         {arr.map((num, index) => (
//           <li key={index}>{num}</li>
//         ))}
//       </ul>

//       <h2>Employee Details</h2>
//       <p>ID: {emp.id}</p>
//       <p>Name: {emp.name}</p>
//       <p>Salary: ₹{emp.salary}</p>
//       <p>City: {emp.city}</p>
//       <p>State: {emp.state}</p>

//       <hr />

//       <h2>Class Example</h2>
//       {first.show()}
//     </>
//   );
// }

// createRoot(document.getElementById("root")).render(
// <StrictMode>
//   {/* <App /> */}
// </StrictMode>
// );

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// // import ArrayOfObject from "./Components/ArrayOfObject";
// import Parent from "./Components/SendDataPC/Parent";
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     {/* <StateExample /> */}
//     <Parent />
//   </StrictMode>,
// );

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// // import Parant from "./Components/SendDataCP/Parant";
// import CssExample from "./Components/CssExample";
// import InputExample from "./Components/InputExample";
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     {/* <Parant /> */}
//     {/* <CssExample /> */}
//     <InputExample />
//   </StrictMode>,
// );

// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// import App from "./RoutingExample/App";
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// );

//* ===============================================
//*       HooksExample.jsx
//* ===============================================
// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";

// import UseEffectHookExample from "./HooksExample/useEffectHokkExample";
// import Parent from "./Components/SendDataPC_props/Parent";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <UseEffectHookExample />
//   </StrictMode>,
// );
