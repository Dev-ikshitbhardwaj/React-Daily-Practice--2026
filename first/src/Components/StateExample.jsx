//* ===========================
//*   State
//* ===========================
//? React mein State ek aisa data hota hai jo component ke andar store hota hai aur change hone par React UI ko update kar sakta hai.

//? For example, tum React Login Page bana rahe ho. User jab password type karta hai, button click karta hai, ya password show/hide karta hai, tab state useful hoti hai.

//!syntax: const[count, setCount] = useState(o)

// import { useState } from "react";

// export default function StateExample() {
//   let [num2, setnum] = useState(1);
//   function decrement() {
//     setnum(num2 - 1);
//   }
//   function increment() {
//     setnum(num2 + 1);
//   }
//   return (
//     <>
//       <h1>State Example</h1>
//       <h2>num2 = {num2} </h2>
//       <button onClick={decrement}>Decrement</button>
//       <button onClick={increment}>Increment</button>
//     </>
//   );
// }

//! we can also write this code like this
// export default function StateExample() {
//   let [num2, setnum] = useState(1);

//   return (
//     <>
//       <h1>State Example</h1>
//       <h2>num2 = {num2} </h2>
//       <button onClick={() => setnum(num2 - 1)}>Decrement</button>
//       <button onClick={() => setnum(num2 + 1)}>Increment</button>
//     </>
//   );
// }

// export default function StateExample() {
//   const [num1, setNum1] = useState(1);
//   const [num2, setNum2] = useState(1);
//   const [num3, setNum3] = useState(1);

//   return (
//     <>
//       <h1>State Example</h1>

//       <h2>num1 = {num1}</h2>
//       <button onClick={() => setNum1(num1 - 1)}>Decrement</button>
//       <button onClick={() => setNum1(num1 + 1)}>Increment</button>
//       <br />

//       <h2>num2 = {num2}</h2>
//       <button onClick={() => setNum2(num2 - 1)}>Decrement</button>
//       <button onClick={() => setNum2(num2 + 1)}>Increment</button>
//       <br />

//       <h2>num3 = {num3}</h2>
//       <button onClick={() => setNum3(num3 - 1)}>Decrement</button>
//       <button onClick={() => setNum3(num3 + 1)}>Increment</button>
//       <br />
//     </>
//   );
// }
