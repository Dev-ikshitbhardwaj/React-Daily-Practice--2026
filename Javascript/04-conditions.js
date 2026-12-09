// =================================================
//      Condition Thinking Formula (JavaScript)
// =================================================


// 1.Website kya decide kar rahi hai?
// 2.Kis basis par?
// 3.Condition?
// 4.True hua to?
// 5.False hua to?


// ⭐ Golden Rule (Interview)

// if - else if - else likhte waqt conditions ko is order me socho:

// ❌ Invalid Case
// ✅ Valid Success Case
// 🔚 Remaining Default Case



// =================================================
//                 If/else practice:
// =================================================

// 1. Login System (⭐⭐⭐⭐⭐)

// User login tabhi karega jab:

// Password "admin123" ho.

// True → Dashboard

// False → "Invalid Password"

// let userPassword = "admin123"
// if(userPassword === "admin123"){
//     console.log("Dashboard")
// }else{
//     console.log( "Invalid Password")
// }

// ======================================================

// 2. ATM Machine (⭐⭐⭐⭐⭐)

// User cash tabhi nikal sakta hai jab:

// Balance ₹5000 ya usse zyada ho.

// True → "Cash Withdraw"

// False → "Insufficient Balance"

// let balance = 5000
// if(balance>=5000){
//     console.log("cash withdraw")
// }else{
//     console.log("Insufficient Balance")
// }
//=========================================================

// let balance =-100

// if (balance < 0) {
//     console.log("Invalid Balance");
// } else if (balance >= 5000) {
//     console.log("Cash Withdraw");
// } else {
//     console.log("Insufficient Balance");
// }

//=========================================================
// let age = 20;
// let role = "Admin";

// Agar role = "Admin" ho to "Admin Panel" print karo.
// Agar role = "User" ho to "User Panel" print karo.
// Lekin sirf tab, jab age >= 18 ho.
// Warna "Access Denied".

// let age = 20;
// let role = "Admin";

// if(role === "Admin" && age>=18){
//     console.log("Admin Panel")
// }
// else if(role==="user" && age>=18){
//     console.log( "User Panel")
// }
// else{
//     console.log("Access Denied")
// }
//=================================================================


// =================================================
//                 switch practice:
// =================================================

// 📌 Rules
// switch(day) use karna hai.
// Har case me console.log() likhna hai.
// break lagana hai.
// default bhi likhna hai.

// let day = 5
// switch(day){
//     case 1:
//     console.log("monday")
//     break

//     case 2:
//         console.log("Tuesday")
//         break
//         case 3:
//             console.log("Wednesday")
//                 break
//                 default:
//                     console.log("invalid Day")
            
// }
//=================================================================

// Q. Even / Odd

// Agar number even ho to "Even" print karo, warna "Odd".

// let num1 = 17
// let num2=18
// let num3=25

// let num1 = 17;

// if (num1 % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// let num2 = 18;

// if (num2 % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// let num3 = 25;

// if (num3 % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

//====================================================================================
//  🤔 Lekin isme problem kya hai?

// Tum dekh rahe ho ki same code 3 baar likhna pada.

// Agar 100 numbers hote to?

// 😵 100 baar if likhna padta.

// Isliye JavaScript me baad me hum Loops aur Functions seekhenge.

// Jaise:

// for loop
// while loop
// function

// Tab sirf ek baar code likhoge aur jitne bhi numbers honge sab check ho jayenge.
//======================================================================================

// Agar marks >= 90 → "A Grade"

// Warna agar marks >= 80 → "B Grade"

// Warna → "Below B"
// let marks = 85;
// if(marks>=90){
//     console.log("A Grade")
// }else if(marks>=80){
//     console.log("B Grade")
// }else{
//     console.log("Below B")
// }
//=====================================================================================

// let balance = 3000;

// Rules:

// Agar balance < 0 → "Invalid Balance"
// Warna agar balance >= 5000 → "Cash Withdraw"
// Warna → "Insufficient Balance"

// let balance = 3000
// if(balance<0){
//     console.log( "Invalid Balance")
// }else if(balance>=5000){
//     console.log( "Cash Withdraw")
// }else{
//     console.log("Insufficient Balance")
// }

// ===========================================================================================

// 3. E-commerce Checkout (⭐⭐⭐⭐⭐)

// Order place tabhi hoga jab:

// User login ho.

// True → "Order Placed"

// False → "Please Login First"

// let userlogin = 

////===================================================
// ✅ Question Like a pro Devloper
//===================================================