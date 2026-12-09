

/*
====================================================
        JAVASCRIPT SCOPE — IMPORTANT NOTES
====================================================

Scope = Koi variable kis area me accessible hai.

4 Important Types:

1. Global Scope 🌍
2. Function Scope 🔒
3. Block Scope 📦
4. Lexical Scope 🧠
*/


// ==================================================
// 1️⃣ GLOBAL SCOPE 🌍
// ==================================================

/*
Function/block ke bahar declare variable
= Global Scope

Global variable ko andar ke scopes se access
kiya ja sakta hai.
*/

// let username = "Rahul";

// console.log(username); // ✅


// function greet() {

//     console.log(username); // ✅
// }

// greet();


/*
⭐ IMPORTANT:

Global variable:
→ Program ke multiple areas me accessible hota hai.

⚠️ Real project me unnecessary global variables
   avoid karte hain, kyunki code manage karna difficult
   ho sakta hai.
*/



// ==================================================
// 2️⃣ FUNCTION SCOPE 🔒
// ==================================================

/*
Function ke andar banaya variable
= Function Scope
*/

// function test() {

//     let age = 22;

//     console.log(age); // ✅
// }

// test();

// console.log(age); // ❌ Error


/*
⭐ IMPORTANT:

Function ke andar ka variable
function ke bahar accessible nahi hota.

Example:

function test() {
    let x = 10;
}

console.log(x); // ❌
*/



// ==================================================
// 3️⃣ BLOCK SCOPE 📦
// ==================================================

/*
{ } ke andar banaya let/const variable
= Block Scope
*/

// if (true) {

//     let city = "Delhi";
//     const country = "India";

//     console.log(city);    // ✅
//     console.log(country); // ✅
// }

// console.log(city);    // ❌
// console.log(country); // ❌


/*
⭐ IMPORTANT:

let  → Block Scoped
const → Block Scoped

Block examples:

if (true) {
    // Block
}

for (...) {
    // Block
}

while (...) {
    // Block
}
*/


// ==================================================
// ⚠️ var vs let/const
// ==================================================

/*
IMPORTANT INTERVIEW POINT:

let aur const → Block Scope
var           → Function Scope
*/


// if (true) {

//     var a = 10;
//     let b = 20;
//     const c = 30;
// }

// console.log(a); // ✅ 10

// console.log(b); // ❌
// console.log(c); // ❌


/*
var block scoped nahi hota.

let/const block scoped hote hain.

Modern JavaScript me generally
let aur const ko prefer karte hain.
*/



// ==================================================
// 4️⃣ LEXICAL SCOPE 🧠
// ==================================================

/*
Lexical Scope:

Code jahan likha gaya hai,
usi ke according variable ka scope decide hota hai.

Inner scope apne outer scope ke variable
ko access kar sakta hai.
*/

// let name = "Rahul";

// function outer() {

//     function inner() {

//         console.log(name); // ✅ Rahul
//     }

//     inner();
// }

// outer();


/*
⭐ IMPORTANT:

JavaScript variable ko current scope me search karta hai.

Nahi mila?
      ↓
Outer scope me search
      ↓
Wahan bhi nahi mila?
      ↓
Global scope me search
      ↓
Nahi mila → ReferenceError ❌
*/



// ==================================================
// 🔥 SCOPE CHAIN
// ==================================================

/*
Scope Chain = Variable ko find karne ke liye
JavaScript ka bahar ki taraf search karna.
*/


// let x = 100;

// function first() {

//     let y = 200;

//     function second() {

//         let z = 300;

//         console.log(x); // ✅
//         console.log(y); // ✅
//         console.log(z); // ✅
//     }

//     second();
// }

// first();


/*
Search Flow:

second()
   ↓
z → Current Scope ✅

y → Outer Scope ✅

x → Global Scope ✅
*/


// ==================================================
// ⭐ GOLDEN RULE
// ==================================================

/*
🟢 INNER → OUTER variable ko access kar sakta hai.

🔴 OUTER → INNER variable ko access nahi kar sakta.
*/


// function parent() {

//     let parentName = "Rahul";

//     function child() {

//         let childAge = 22;

//         console.log(parentName); // ✅
//         console.log(childAge);   // ✅
//     }

//     child();

//     // console.log(childAge); // ❌
// }


/*
====================================================
        QUICK REVISION
====================================================

🌍 GLOBAL SCOPE
→ Sabse bahar
→ Multiple areas se accessible

🔒 FUNCTION SCOPE
→ Function ke andar
→ Function ke bahar accessible nahi

📦 BLOCK SCOPE
→ { } ke andar
→ let/const block scoped

🧠 LEXICAL SCOPE
→ Code ki location ke according scope
→ Inner scope outer variable ko access kar sakta hai

🔗 SCOPE CHAIN
→ Current → Outer → Global

⭐ GOLDEN RULE
→ Inside can access Outside ✅
→ Outside cannot access Inside ❌


====================================================
        INTERVIEW IMPORTANT ⭐
====================================================

1. Scope = Variable ki accessibility.

2. let aur const = Block Scoped.

3. var = Function Scoped.

4. Function ke andar ka variable
   function ke bahar nahi milta.

5. Inner scope outer scope ke variable
   ko access kar sakta hai.

6. Variable nahi mila to JavaScript
   Scope Chain ke through bahar search karta hai.

7. Global variables ko unnecessarily
   create karna avoid karte hain.

8. Lexical Scope code ki position/location
   par depend karta hai.

====================================================
*/


//===================
//  Practice:
//===================

// let userName = "Rahul";//Globale scope

// function showUser() {
//     console.log(userName);
// }

// showUser();
// console.log(userName);

// let price = 500;

// function showPrice() {
//     console.log(price);
// }

// showPrice();

// let productName = "Laptop";

// function showProduct() {
//     console.log(productName);
// }

// showProduct();

// console.log(productName);



//Funtion Scope:

// function login() {

//     let username = "Rahul";

//     console.log(username);
// }

// login();


// Ab thoda check karte hain ki function ke bahar access hoga ya nahi:



function checkout() {

    let amount = 2000;

    console.log(amount);
}

checkout();

console.log(amount);