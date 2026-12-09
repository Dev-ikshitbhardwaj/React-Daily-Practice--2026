//🧠 Loop Thinking Formula:

// 1. Question samjho 👀
//    ↓
// 2. Data kya hai?
//    (Numbers? Array? String?)
//    ↓
// 3. Start kahan se?
//    ↓
// 4. End kahan tak?
//    ↓
// 5. Condition kya hogi?
//    (True kab tak rahegi?)
//    ↓
// 6. Work kya hai?
//    (Print? Sum? Count? Multiply?)
//    ↓
// 7. Next kaise jana hai?
//    (i++, i--, i+=2, i+=5...)

// Next value kaise milegi?
// (i++, i--, i+=2...)
// Loops me bas hame yahi follow karna hai 
// Start = ?:

// End = ?

// Work = ?        har bar hme i print karna hai?  yani - console.log(i);

// Next = ?        i++(yani Number bad raha hai )

//*================================
//*for loop
//*================================
//1. for Loop → Jab pehle se pata ho kitni baar chalana hai.
//Yaad rakhne ka formula:
//
// "Count pata hai = for loop."
//syntax:
//  for(initialization; condition; update){
//     // code to execute
//  }

//initializationi:loop ko kis value se start karna hai-example:let i = 1
//condition:Ek check (sawal) jo sirf true ya false hota hai.
//iteration(update) = Har round ke baad variable ki value ko badalna (increase) ya ghatana (decrease).


// /Isme hum wahi cheezein karenge jinke liye for naturally bana hai.

// ✅ Number Printing
// ✅ Even/Odd
// ✅ Sum
// ✅ Multiplication Table
// ✅ Star Patterns
// ✅ Nested Loops
// ✅ Arrays
// ✅ Student List
// ✅ Shopping Cart
// ✅ Reports   

//===================================================
//✅ Number Printing
//===================================================
// 1. Print 1–10
// 2. Print 10–1
// 3. Print 5–50 (+5)
// 4. Print 100–0 (-10)
// 5. Print 1–20 (+3)
// 6. Print A to Z (baad me)


// 1. Print 1–10
// for(let i = 1; i<=10; ++i){
//     console.log(i);

// }

// 2. Print 10–1 tak print karo Reverse.

// for(let i = 10; i>=0; i--){
//     console.log(i)
// }

// 3. Print 5–50 (+5)
//  for(let i = 5; i<=50; i+=5){
// console.log(i)}

// 3. Print 10–100 (+10)
//  for(let i = 10; i<=100; i+=10){
// console.log(i)}

// 4. Print 100–0 (-10)
// for(let i = 100; i>=0; i-=10){
//     console.log(i)
// }

// for(let i = 50; i>=0; i-=5){
//     console.log(i)
// }

// 5. Print 1–20 (+3)

// for(let i = 1; i<=20; i+=3){
//     console.log(i)
// }

// 6. Print A to Z (baad me)

// for(let i = a; i<=z; i++){
//     console.log(i)
// }


//===================================================
// ✅ Even/Odd
//===================================================
// 1. Even Numbers
// 2. Odd Numbers
// 3. Count Even
// 4. Count Odd
// 5. Even/Odd using if

// 1. Even Numbers:

// 1 se 20 tak Even Numbers print karo.
// for(let i = 1; i<=20; i++){
//     if(i%2 === 0){
//     console.log(i)
//     }
// }
//====================================================
//  2. Odd Numbers:

// 1 se 20 tak sirf odd numbers print karo.

// for(let i = 1; i<=20; i++ ){
// if (i % 2 === 1){
//     console.log(i)
//  }
// }
//====================================================
// 3. Count Even:
// 1 se 20 tak total kitne even numbers hain?

// let count = 0
// for(let i = 1; i<=20; i++ ){
// if (i % 2 === 0){
//         count++
//  }
// }
// console.log(count)

//1 se 20 tak total kitne odd numbers hain?
// let count = 0
// for(let i = 1; i<=20; i++ ){
// if (i % 2 !== 0){
//         count++
//  }
// }
// console.log(count)
// 5. Even/Odd using if ka use upar hi ho chuka hai

//===================================================
// ✅ Sum
//===================================================
// 1. Sum 1–10
// 2. Sum Even
// 3. Sum Odd
// 4. Average

// 1. Sum 1–10
// 1 se 10 tak ke numbers ka total (sum) nikalo.
// let sum = 0;
// for (let i = 10; i <= 20; i++) {
//     sum = sum + i;      
// }
// console.log(sum)

// 2. Sum Even

// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     if(i%2 === 0){
//     sum = sum + i; 
//     }     
// }
// console.log(sum)

// 3.Sum of Odd Numbers
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     if(i%2 !== 0){
//     sum = sum + i; 
//     }     
// }
// console.log(sum)

// 4. Average(Average = Total Sum / Total Numbers)
// 1 se 10 tak ke numbers ka average nikalo.


// let sum =0
// for(let i = 1; i<=10; i++){
//     sum = sum + i

// }

// let average = sum/10
// console.log(average)

//===================================================
//✅ Multiplication Table
//===================================================
// 2 ka table
// 5 ka table
// User input table
// 1–10 ke saare tables

// 2 ka table:
// for(let i = 1; i<=10; i++){
//      console.log(`2 * ${i} = ${2*i}`)

// }

// Reverse Table of 5

// for(let i = 10; i>=1; i--){
//      console.log(`5 * ${i} = ${5*i}`)
// }

// ⬜ Table of Any Number (using variable)
//Professional code me hum aisa likhte hain:
// let number = 9
// for(let i = 10; i>=1; i--){
//      console.log(`${number} * ${i} = ${number*i}`)
// }
//Fayda?
// Kal agar 17 ka table chahiye to sirf ek line badalni padegi:
















// 3 se 15 tak 3 ke table wale numbers print karo.

// for(let i = 3; i<=15; i+=3){
//     console.log(i)
// }

// 20 se 5 tak 5 ke table wale numbers print karo.
// for(let i =20; i>=5; i-=5){
//     console.log(i)
// }



//===================================================
// ✅ Nested Loops
//===================================================

// for (let i = 1; i <= 4; i++) {

//     let pattern = "";   // Har row ki shuruaat khali string se

//     for (let j = 1; j <= i; j++) {
//         pattern += "*";
//     }

//     console.log(pattern);
// }

// for(let row = 1; row <= 5; row++){
// let pattern = ""

//     for(let col = 1; col <= 5; col++){
//      pattern = pattern + "*";
//     }
//     console.log(pattern)

// }










// Aur phir difficult patterns.
// *****
// ****
// ***
// **
// *





//===================================================
// ✅Real Projects (student list, cart items, reports)
//===================================================



//================================
//**while loop**
//================================
//while Loop → Jab nahi pata kitni baar chalega.

//syntax:

// initialization; 
// while(condition){
//     //statments
//     iteration(updat);
// }
//========================================================

// ✅ Reverse Number
// ✅ Digit Sum
// ✅ Palindrome Number
// ✅ Password Retry
// ✅ ATM Balance Check
// ✅ Infinite Scroll
// ✅ Load More Button
// ✅ Chat Messages

//================================
//  ✅ Reverse Number
//================================


//================================
//  ✅ Digit Sum
//================================

//================================
//  ✅ Palindrome Number
//================================

//================================
//  ✅ Password Retry
//================================

//================================
//  ✅ ATM Balance Check
//================================

//================================
//  ✅ Infinite Scroll
//================================


//================================
//  ✅ Load More Button
//================================


//================================
// ✅ Chat Messages
//================================

//================================
//  do while loop
//================================
//do...while Loop → Kam se kam ek baar chalana hi hai.

//syntax:
// initialization;
// do{
//     //statement
//     iteration(updat)
// }while(condition)

//================================
// ✅ Login System
//================================

//================================
// ✅ OTP Verification
//================================

//================================
// ✅ Coupon Check
//================================

//================================
//✅ Menu Driven Program
//================================

//================================
// ✅ ATM Menu
//================================

//================================
// ✅ Retry System
//================================


//? Example: Validating User Input with a Do ... While Loop(user need to write a valid number')

// let userInput;
// let positiveNumber;
// do {
// userInput = prompt("enter any positive number");
// positiveNumber = parseFloat(userInput);
// } while (isNaN(positiveNumber) || positiveNumber <0);
// console.log("You entered a valid positive number:", positiveNumber);


//========================================================================================================================

//Yaad rakhne ka shortcut:
//| Website Feature                | Loop                        | Kyon?                                                                           |
// | ------------------------------ | --------------------------- | ------------------------------------------------------------------------------- |
// | Product list dikhana           | `for`                       | Har item par ek baar kaam karna hai                                             |
// | Comments ya posts load karna   | `while`                     | Jab tak aur data mile                                                           |
// | Login, OTP, CAPTCHA check      | `do...while`                | Kam se kam ek baar check karna hi padega                                        |
// | Shopping cart total            | `for`                       | Saare items par loop lagana hai                                                 |
// | Chat me purane messages load   | `while`                     | Jab tak aur messages available hon                                              |
// | Form validation submit ke baad | `do...while` (conceptually) | Pehle validation chalti hai, phir decide hota hai dobara input lena hai ya nahi |


for(let i =2 ; i<=10;i+=2){
    console.log(i)
}

for(let i =1 ; i<=10;i++){
    if(i%2===0)
    console.log(i)
}