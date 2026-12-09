//* ========================
//*  Components
//* ========================
//? React components are reusable, independent pieces of UI (User Interface) that are used to build a website or web application. They are created using JavaScript functions and return JSX to describe what appears on the screen.

//?React Components chhote-chhote reusable aur independent parts hote hain, jinki help se hum website ya web application ka UI (User Interface) banate hain.

//* =========================
//*  Class Components
//* =========================

// import { Component } from "react";

// class First extends Component {
//   render() {
//     return (
//       <>
//         <h1>Class Component Example</h1>
//         <h2>This is First Component</h2>
//       </>
//     );
//   }
// }

// export default First;

//! “We can also write this code like this.”
//  export default class First extends Component {
//   render() {
//     return (
//       <>
//         <h1>Class Component Example</h1>
//         <h2>This is First Component</h2>
//       </>
//     );
//   }
// }

//* ========================================
//*  Regular Functional Components
//* ========================================

// function First(){
//   return(
//     <>
//     <h1>Functinal Component Example</h1>
//     <h2>This is First Component</h2>

//     </>
//   )
// }
// export default First

//* =======================================
//*  Anonymous Functional Components
//* =======================================

// const First = function (){
//   return(
//     <>
//     <h1> Anonymous Functinal Component Example</h1>
//     <h2>This is First Component</h2>

//     </>
//   )
// }
// export default First

//!we can also write this code like this.
// export default function (){
//   return(
//     <>
//     <h1>We can also write this code </h1>
//     <h2> Anonymous Functinal Component Example</h2>
//     <h3>This is First Component</h3>

//     </>
//   )
// }

//* ===================================
//*  Fat Arrow Functional Components
//* ===================================

// const First = () => {
//   return (
//     <>
//       <h2> Fat Arrow Functinal Component Example</h2>
//       <h3>This is First Component</h3>
//     </>
//   );
// };
// export default First;
