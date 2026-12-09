// let age = 20;
// if(age>=18){
//     console.log("you can vote")
// }
// else{
//    console.log( "you cannot vote")
// }



// let email = "user@gmail.com";
// let password = "12345";


// if(email === "user@gmail.com" &&   password ==="12345"){
//     console.log("Login Successful")
// }
// else{
//    console.log( "Invalid Credentials")
// }


// let isStudent = false;
// let age = 65;

// if(isStudent === false || age>=60){
//     console.log("Discount Available")
// }else{
//     "No Discount"
// }
// let age= 85;
// let attendance = 80;


// if(marks>=80 && attendance>=75){
//     console.log("Scholarship Eligible ")
// }
// else{
//     console("warna Not Eligible")
// }



// let cartTotal = 1500;
// let isLoggedIn = true;

// if(cartTotal>=1000 && isLoggedIn === true ){
//     console.log("Discount Applied")
// }else{
//     console.log("No Discount")
// }

// let salary = 50000;
// let experience = 3;

// if(salary>=50000 && experience>=3){
//     console.log("Bonus Eligible")
// }
// else{
//     console.log("Not Eligible")
// }

// 

// let prices = [100, 250, 300, 150, 500];
// console.log(prices.length)

// for(let i = 0; i<=prices.length; i++){

//     console.log(prices[i])

// }


// let prices = [100, 250, 300, 150, 500]

// for(let print = 0; print<=prices.length; print++){

//     if(prices[print] >200){

//          console.log(prices[print])
//     }

   
// }

// let prices = [100, 250, 300, 150, 500];

// let sum = 0;

// for (let i = 0; i < prices.length; i++) {

//     sum = sum + prices[i];

// }

// console.log(sum);



// let prices = [100, 250, 300, 150, 500];




// for(let print = 0; print<prices.length; print++){

//     if(prices[print] >=300){

//          console.log(prices[print])
//     }
// }

// let email = "user@gmail.com";
// let password = "12345";
// let isBlocked = false;

// if (
//     email === "user@gmail.com" &&
//     password === "12345" &&
//     !isBlocked
// ) {
//     console.log("Login Successful");
// } else {
//     console.log("Login Failed");
// }

// let prices = [100, 250, 400, 150, 500];

// prices.forEach(prices => {
//     console.log(prices)
    
// });

// prices.forEach(price => console.log(price));


// let prices = [100, 250, 400, 150, 500];

// prices.forEach(function(price) {
//     console.log(price);
// });

// let prices = [100, 250, 400, 150, 500];

// prices.forEach(prices => {
//     console.log(prices)
    
// });


// let names = ["Rahul", "Aman", "Rohit", "Vikas"];

// names.forEach(names => {
//     console.log("hello " + names )
    
// });

// let prices = [100, 250, 400, 150, 500];

// array.forEach(prices => {
//     console.log(prices `${50}`)
    
// });


// const fruits = ["apple", "mango", "banana"];

// for (const fruit of fruits) {
//   console.log(fruit);
// }

// const numbers = [10, 20, 30, 40, 50];

// for(let num of numbers){

//     if(num === 30){
//      continue;
//     }
//         console.log(num)
// }


// const numbers = [5, 10, 15, 20, 25, 30, 35];
 
// for(let num of numbers){

//     if(num === 25){
//      break;
//     }
//         console.log(num)
// }


// const numbers = [5, 10, 15, 20, 25, 30];

// for(let num of numbers){

//     if(num === 20){
//      continue;
//     }
//         console.log(num)
// }


// const numbers = [5, 10, 15, 20, 25, 30, 35, 40];

// for(let num of numbers){

//     if(num === 20 ){
//      continue;
//     }
//     else if(num === 35){
//         break
//     }


//         console.log(num)
// }


// const numbers = [10, 20, 30, 40];

// numbers.forEach(print => {
//     console.log(print * 2);
// });

// const names = ["rahul", "aman", "rohit"];
// names.forEach(print => {
//     console.log(`Hello ${print}`)
// });

// const numbers = [10, 20, 30, 40];

// numbers.forEach(num => {
    
//     if(num ===20){
        
//          return    
//     }
//       console.log(num)
  
// });




// for (const numskip of numbers) {

//     if(numskip === 20){
//         continue;
//     }
//     console.log(numskip)
// }

// const names = ["Rahul", "Aman", "Rohit", "Vikas"];

// for (const print of names) {

//     console.log (`Hello ${print}`)
    
// }


//   const numbers = [5, 10, 15, 20, 25, 30];
  
// for (const num of numbers) {
//     if(num===20){
//         break
//     }
//     console.log(num)
// }

// const numbers = [5, 10, 15, 20];

// let result = numbers.map((Element)=>{
//    return Element +  10
// })

// console.log(result)

// const names = ["rahul", "aman", "rohit"];

// let Update = names.map((Element)=>{
//     return Element.toUpperCase()
// })
// console.log(Update)


// let prices = [ 'manog', 'Apple', 'Guvava', 'Orange' ]

// prices.sort()
// console.log(prices)


// let prices = [100, 200, 300, 400];

// prices.sort((a,b)=>(a-b){
//     if(a>b) return 1
//     if(b>a) return -1
// })

// function sayhello(callback){
// console.log("Hello world")
// callback()
// }

// function greet(callback){
// console.log("and welcome")
// }
// sayhello(callback)


// function sayhello(callback) {
//     console.log("Hello world");
//     callback();
// }

// function greet() {
//     console.log("and welcome");
// }

// sayhello(greet);

// function hii(callback){
//     console.log("welcome")
//     callback()
// }

// function Hello(){
//     console.log("back to my youtube channel")

// }
// hii(Hello)

// function start(callback){
//     console.log("starting")
//     callback()
// }


// function don(){
//     console.log("Task Task completed!")
    
// }

// start(don)

// const start = (callback) => {
//     console.log("starting");
//     callback();
// };

// const don = () => {
//     console.log("Task completed!");
// };

// start(don);



// const start = (callback) => console.log("Starting"); callback();

// const don = () => console.log("Task completed!");

// start(don);




// function checkNumber(num){

//      if( num%2 === 0){
//         console.log("even")
//      }else{
//         console.log("odd")
//      }


    
// }
//  checkNumber(10)


// function doubleNumber(num){
//     return num*2
// }
// let doble = doubleNumber(10)
// console.log(doble)



// function checkAge(age){
//     if(age>=18){
//         console.log("Eligible")
//     }else{
//         "Not Eligible"
//     }

// }


// checkAge(20)


// function checkAge(age){

// return age >= 18 ? "Eligible" : "Not Eligible";

// }


// checkAge(20)

// function getDay(day) {

//     switch (day) {
//         case 1:
//             return "Monday";
//             case 2:
//             return "Tuesday"

//             case 3:
//             return "Wednesday";

//             case 4:
//             return "Thursday";

//             case 5:
//             return "Friday";

     
//     }
// }
// let days = getDay(5)
// console.log(days)



// const numbers = [10, 20, 30, 40];

// let newArray = [];

// for (let currentElement of numbers) {
//     newArray.push(currentElement * 2);
// }

// console.log(newArray);



// const numbers = [1, 2, 3];

// numbers.forEach(function(number) {
//     console.log(number);
// });

// console.log



// const numbers = [10, 20, 30, 40];

// const result = numbers.find((num) => {
//     return num > 25;
// });

// console.log(result);








let sum =function  (a,b){
    return a+b
}
(10,4,33,35,30)


console.log(sum)
