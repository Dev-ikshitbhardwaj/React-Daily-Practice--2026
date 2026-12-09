//📍 Function Roadmap (2026)

// 01. ✅ Function kya hota hai?
// 02. ✅ Function Declaration
// 03. ✅ Parameters and Arguments & Dfualt Parameters
// 04. ✅ Function Expression
// 05. ✅ Anonymous Function
// 06. ✅ Return
// 07. ✅ Arrow Function / Fat Arrow Function
// 08. ✅ Arrow Function — Short Way
// 09. ✅ IIFE (Immediately Invoked Function Expression)
//*========================================================
//* 01. ✅ Function kya hota hai?
//*========================================================
// English - A Function is a reusable block of code that performs a specific task when it is called.
//Hindi - Function code ka ek reusable block (code ka packet) hota hai, jo call karne par ek specific kaam karta hai.

//===========================================================
// ✅Purpose (Kyu Use Karte Hain?)

// Function ka use isliye karte hain kyunki:

// ✅ Code Repeat nahi hota.
// ✅ Code ko baar-baar use kar sakte hain.
// ✅ Code ko padhna aur samajhna aasaan hota hai.
// ✅ Bade projects me code organize rehta hai.
// ✅ Maintenance easy ho jati hai.
//===========================================================
//🔹 Syntax

// function hello() {
//     console.log("Hello World");
// }

//  ✅ Function Call
//hello();
//*=============================================================
//* 02. ✅ Function Declaration
//*=============================================================
//function ko define/declaration karna, jise baad me call karke use kiya ja sakta hai.

// function functionName() {
    // code OR function body bhi bole sakte hai
// }

// ⚠️ Important: Hoisting
// 1. Function Declaration — Hoisted ✅

// greet();

// function greet() {
//     console.log("Hello and welcome");
// }

// Ye chalega.

// JavaScript function declaration ko pehle hi recognize kar leta hai, isliye greet() call ho sakta hai.

//*=============================================================
//* 03. ✅ Parameters and Arguments & Default Parameter
//*=============================================================

// Function declearation ke samay () ke andar agar value pass kare to parameter hota hai
// Function ko call karte samay () ke andar agar value pass kare to Agument kahlata hai
// Exmaple: function add(a,b){           //(a,b) parameters
// console.log(a+b)};
// add(10,20;)                           //(10,20) argument

//? Default Parameter in JavaScript
//? Jab function ko koi value pass nahi ki jaati, tab JavaScript ek default value use kar sakta hai.

// function functionName(parameter = defaultValue) {
//   // code
// }

//🔹 Example:

// function add(a = 10, b = 20) {
//   console.log(a + b);
// }

// add(5, 6); // 11
// add(5);    // 25
// add();     // 30

//*===========================================================
//* 04. ✅ Function Expression
//*===========================================================
// Jab hum function ko ek variable ke andar store/assign karte hain,use Function Expression kehte hain 


//🔹 Syntax
// const functionName = function() {
//     // code
// };

//🔹 Example
// const greet = function() {
//     console.log("Hello World");
// };

// greet();

// 🔹 Parameters ke saath
// const add = function(a, b) {
//     return a + b;
// };

// console.log(add(10, 20));

// ⚠️ Important: Hoisting

// Function Expression ko declare karne se pehle call nahi kar sakte.

// greet(); // ❌ Error

// const greet = function() {
//     console.log("Hello world");
// };
// greet(); // ✅ Hello

// 🧠 Ek line me yaad rakho:

// Function Declaration → pehle call kar sakte ho.
// Function

// 🧠 Exam ke liye yaad rakho:

// Function Expression ko declaration/assignment se pehle call nahi karna chahiye — chahe var, let, ya const use karo.

// Bas var mein error greet is not a function aata hai, jabki let/const mein Cannot access ... before initialization.

//*=============================================================
//* 05. ✅ Anonymous Function
//*=============================================================
// Anonymous Function vah function hota hai jiska koi naam nahi hota hai
// aur use aksar variable me store kiya jata hai

//🔹 Example

// const  greet = function() {
//     console.log("Hello anonymous function");
// };

// greet();

// 🔹 Parameters ke saath:

// const add = function(a, b) {
//     return a + b;
// };

// console.log(add(10, 20));

// ⭐ Anonymous Function ka use kahan hota hai?
// Mostly Function Expression aur Callback mein.

// Bina variable ke bhi anonymous function
// Example:

// setTimeout(function() {
//     console.log("Hello");
// }, 20000);

// Yahan:

// function() {
//     console.log("Hello");
// }

// ek Anonymous Function hai.

//=========================================
//* 06. ✅ Return
//=========================================
// return ka use function ke andar se, kisi value ko bahar bhejne
// ke liye hota hai.

// 🔹 Example
// function add(a, b) {
//     return a + b;
// }

// let result = add(10, 20);

// console.log(result);


// let a =20; let b = 60; let c = 90
// function sum(a,b,c){
//     return a+b+c
// }
// let result =sum(20,60,90)
// // console.log(result)

// console.log(result + 36)

// function sum(a,b) {
//     console.log(a-b)
// }
// sum(60,20)

// function sum(a,b) {
  
//     return a+b
    
// }
// let re=sum(60,20)
// console.log(re)
// console.log(re + " my name iks ikshit bhardwaj")


// let sum = function (a,b) {
//     return a+b
//     console.log("hello my name is ikshit bhardwaj hai")
// }


// 🧠 Short Note
// return → value ko function ke bahar bhejta hai
// return → function ko stop bhi karta hai
// console.log() → sirf value display karta hai

// Yaad rakhne ka easiest example:

// function multiply(a, b) {
//     return a * b;
// }

// let answer = multiply(5, 4);

// console.log(answer); // 20


//*===========================================
//* 07. ✅ Arrow Function / Fat Arrow Function
//*===========================================

// 🔹 Arrow Function kya hota hai?

// Arrow Function JavaScript me function likhne ka short/simpler syntax hai.

// Isme function keyword ki jagah => (arrow) use hota hai.

// Isi => ki wajah se ise Arrow Function ya Fat Arrow Function kehte hain.

// 🔹 Arrow Function ka basic syntax
// const functionName = (parameters) => {
//     // code
// };

// 🔹 Example

// const greet = (name) => {
//     console.log("Hello " + name);
// };

// greet("Aman"); 

// 🔥 One-line Arrow Function
// Agar function ke andar sirf ek expression hai, to {} aur return hata sakte ho.

// Normal:

// const add = (a, b) => {
//     return a + b;
// };

// Short:

// const add = (a, b) => a + b;

// Yahan JavaScript automatically a + b ko return karta hai.

// console.log(add(10, 20)); // 30
// 🧠 Isko yaad rakho:
// (a, b) => a + b
//    ↓       ↓
// parameters  return value

//===========================================
// 08. ✅ Arrow Function — Short Way
//===========================================

// Arrow Function — Short Notes
// 1. Arrow function likhne ka short/modern way hai.
// 2. Syntax: const add = (a, b) => a + b;
// 3. Agar single expression return karna ho, {} aur return hata sakte hain.
// 4. Example: const add = (a, b) => a + b;
// 5. console.log(add(10, 20));  // 30
// 6. Result ko aage use kar sakte hain: const result = add(10, 20);
// 7. result ke andar 30 store hoga, jise baad mein use kar sakte hain.

//=======================================================
// 09. ✅ IIFE (Immediately Invoked Function Expression)
//=======================================================

// 🧠 Sabse easy comparison

// Normal function:

// function greet() {
//     console.log("Hello");
// }
// greet();

// IIFE:

// (function() {
//     console.log("Hello");
// })();

// Difference bas itna samjho:

// Normal function → pehle define, baad mein call.
// IIFE → define hote hi call.

// 📌 Short Note

// IIFE ka main syntax:

// (function() {
//     // code
// })();

// IIFE ka purpose: Aisa code jo sirf ek baar immediately execute karna ho, 
// uske liye useful hai.

//=====================================================
// ✅ IIFE with function expression
//=====================================================

// let result = (function (a,b){
//     console.log (a+b);
//     return a+b
// })(5,10)
// console.log("the sum of tow numbers " + result)

// ========================================
//         JAVASCRIPT - setTimeout()
// ========================================

// 📌 setTimeout() kya hai?
// ----------------------------------------
// setTimeout() JavaScript ka ek function hai
// jo kisi code/function ko given time ke baad
// execute karta hai.


// 📌 BASIC SYNTAX
// ----------------------------------------

// setTimeout(function, time);


// Example:

// setTimeout(function() {
//     console.log("Hello");
// }, 2000);


// 📌 Iska matlab:
// ----------------------------------------

// 2000 milliseconds = 2 seconds

// ➡️ Pehle 2 seconds wait hoga
// ➡️ Phir function execute hoga
// ➡️ Console me "Hello" print hoga


// 📌 IMPORTANT
// ----------------------------------------

// setTimeout() me basic use ke liye 2 cheezein
// important hain:

// 1. Callback Function
// 2. Delay / Time


// Syntax:

// setTimeout(callback, delay);


//* ----------------------------------------
//*         1️⃣ CALLBACK FUNCTION
//*----------------------------------------

// Callback function wo function hai jo
// baad me execute hoga.

// Example:

// setTimeout(function() {
//     console.log("Hello");
// }, 2000);


// Yahan:

// function() {
//     console.log("Hello");
// }

// ➡️ Ye Anonymous Function hai.


// ----------------------------------------
//         2️⃣ DELAY / TIME
// ----------------------------------------

// Time milliseconds (ms) me diya jata hai.

// 1000 ms  = 1 second
// 2000 ms  = 2 seconds
// 5000 ms  = 5 seconds
// 10000 ms = 10 seconds
// 20000 ms = 20 seconds


// 📌 Formula:

// Seconds × 1000 = Milliseconds


// Example:

// 20 × 1000 = 20000


// Isliye 20 seconds ke liye:

// setTimeout(function() {
//     console.log("Hello");
// }, 20000);


// ----------------------------------------
//         📌 COMPLETE EXAMPLE
// ----------------------------------------

// function welcome() {
//     console.log("Welcome!");
// }

// setTimeout(welcome, 3000);


// ➡️ 3 seconds ke baad welcome()
//    function execute hoga.


// ----------------------------------------
//         ⚠️ IMPORTANT DIFFERENCE
// ----------------------------------------

// ✅ CORRECT:

// setTimeout(function() {
//     console.log("Hello");
// }, 2000);


// ❌ WRONG:

// setTimeout(console.log("Hello"), 2000);


// Kyun?

// console.log("Hello") turant execute ho jayega.

// setTimeout ko function ka reference dena hota hai,
// function ko turant execute nahi karna.


// ----------------------------------------
//         🧠 QUICK REVISION
// ----------------------------------------

// setTimeout(function, time);

// function = kya kaam karna hai
// time     = kitne time baad karna hai

// 1000 ms = 1 second

// Example:

// setTimeout(() => {
//     console.log("Hello");
// }, 5000);

// ➡️ 5 seconds baad "Hello" print hoga.


// ========================================
//              END OF NOTES
// ========================================



// let sum = function (a,b){
//     return a*b
// }
// console.log(sum(60,90))



// function functionName(){
//     console.log()
// }


// let print = () => {
//     console.log(" welcome to javaScript")
// }
// print()

// let add = (a,b) => a+b
     
// let result =(add(10,20))
// console.log(result * 5)

//! To Do notes,Practice notes

//! Question 1: Calculator Function
//! Write a JavaScript function calculator that takes two numbers and an operator as parameters and
//! returns the result of the operation, The function should support addition, subtraction, multiplication,
//! and division.

//console.log(calculator(5, 2, '+); // Output: 7
// console.log(calculator(8, 4, -')); // Output: 4
// console.log(calculator(10, 2, '/')); // Output: 5

// function calculator(num1, num2, operator){
// let result;
// switch(operator){
//     case "+":
//     return num1+num2
//     break;

//     case "-":
//      return num1-num2
//     break;

//     case "/":
//    return num1/num2
//     break;
    
//     default:
//         return "this is not found"
// }

// console.log(calculator(5, 2, "="))

// let result = (num1, num2, operator) => {

//     switch(operator){
//     case "+":
//     return num1+num2
//     break;

//     case "-":
//      return num1-num2
//     break;

//     case "/":
//    return num1/num2
//     break;
    
//     default:
//         return "this is not found"
// }

// }
// console.log(result(10,5,"-"))

//! Reverse a String:
//! write a function to reverse a given string without using built-in reverse methods.

//! Palindrome Check:
//! Create a function to determine if a given string is a palindrome (reads the same backward as



