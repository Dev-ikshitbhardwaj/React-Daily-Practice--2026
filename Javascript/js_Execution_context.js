
//*==========================================
//*        JavaScript EXecution Context   
//*==========================================
//! youtube link - https://www.youtube.com/watch?v=gPKzwAORly8


//Globle EXecution Context
//Function  Execution Context
// Eval Execution Context


//*==========================================
//*        Globle EXecution Context   
//*==========================================

//? Globle execution context is two Phase
// 1.Memory Phase("Pehle memory me store ")  → JavaScript pehle variables aur functions ke liye memory allocate/store  karta hai.
// 2.Code phase(phir code chalta hai) →    → JavaScript code ko line-by-line execute karta hai aur variables ko actual values assign karta hai.

//*==========================================
//*       Function  Execution Context
//*==========================================


//? Function Execution Context tab banta hai jab koi function call hota hai.

//? Iske andar function ke variables, parameters aur code ko
//? execute karne ke liye ek temporary/local environment create hota hai.   


// console.log("Globle Execution Context startts");

// var globleVaribale = "I am a globle variable";
// function globleFunction(){
//     console.log("Inside globle function")

// };

// console.log(globleVaribale);
// globleFunction();
// console.log("Globle Execution Context ends")                                         



// console.log("start of script 2")


// setTimeout(() => {
//     console.log("This is from the Task Queue (setTimeout)")
// }, 0);

// console.log("End of script")