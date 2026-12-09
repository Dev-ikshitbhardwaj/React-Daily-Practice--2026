// JavaScript execution se pehle variables/function declarations ko apne scope ke top par register kar leta hai.

// Example: Hamne ek function Declair kiya

// host()
// function host(){
//     console.log("Hoist in javascript")
// }

//ab function ko call karte he normally declair ke badd call karte hai but hum isko upar decalir karte hai

//ye code chalega, because:JavaScript execution se pehle variables/function declarations ko apne top pe rakhata hai

//*================
//* Var Hoisting :
//*================

// console.log(num)
// var num = 20          //undefined
//ab isme var num top pe ja raha hai like-

// var num = 20
// console.log(num) //20 ana chahiye jaise function me huaa tha but nahi why>kyu ki var ka behaviar kuchh is tarah karta like-

// var num ;    kyu jo hamene value assign ki hai vo top pe nahi leke jata hai var ke case me so undefine araha hai
// console.log(num)

//*======================
//* let/const Hoisting :
//*======================

//  normaly ume log let ko kuchh aise print karte hai
// let fruits =  "mango"
// console.log(fruits)//mango  right

// Now:
//  console.log(fruits)
//  let fruits =  "mango"//ReferenceError: Cannot access 'name' before initialization

//  why? kyu ki Temporal dead zone me chala jata hai

//*============================
//*  Temporal Dead Zone(TDZ) :
//*============================
//? eK Variable ko acces karne me and uske  Declairation ke bich me jo zone hota hai ya time lagta hai use (TDZ)

//*======================================
//* Hoisting with Function Expression :
//*======================================

// fruits()
// var fruits = function(){
//     console.log("Hoisting with function Expression")
// }

// output: fruits is not a function

// why? - kyu ki funtion var fruits me top pe assign hi nahi hui
