// Tumhare liye revision ke liye bas ye 3 lines yaad rakho:

//? Scope → variable kahan accessible hai
//? Hoisting → declaration ke saath JavaScript pehle kya karta hai
//? Closure → inner function outer variable ko yaad rakhta hai

// function outer() {
//     let count = 0;

//     function inner() {
//         count++;
//         console.log(count);
//     }

//     return inner;
// }

// const counter = outer();

// counter(); // 1
// counter(); // 2
// counter(); // 3

// outer()

// function createCounter() {
//     let count = 0;

//     return function () {
//         count++;
//         console.log(count);
//     };
// }

// const counter = createCounter();

// counter();
// counter();
// counter();

//  let a = 10;
//  let b = 20
// function sum(a,b){

//     ( a+b)

// }
// console.log(sum(10,10))

// function createCounter() {
//     let count = 0;

//     return function () {
//         count++;
//         console.log(count);
//     };
// }

// const likeCounter = createCounter();

// likeCounter(); // 1
// likeCounter(); // 2
// likeCounter(); // 3

// 👍 Perfect.

// Scope → variable kahan accessible hai
// Hoisting → declaration ke saath JavaScript pehle kya karta hai
// Closure → inner function outer variable ko yaad rakhta hai

// Aur sabse important:

// Lexical Scope = KAHAN MILEGA 🔍
// Closure = YAAD RAHEGA 🧠

// Ab in topics ko baar-baar theory padhne ki zarurat nahi; kabhi-kabhi output/practical questions solve karna enough hai.

"use strict";

// var a = 10;
// b = 20;
// console.log(a,b)

// function greet(name , name){
//     console.log(name,name)
// }
// greet("ikshit", "raju")

"use strict";
// console.log(this)

// let greet = ()=>{

// console.log(this)

// }
//     greet()

// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// let result = outer();

// result(); // 1
// result(); // 2

function sayHello(name) {
  return `hello ${name}`;
}

const result = sayHello;
console.log(result("ikshit bhardwaj"));
