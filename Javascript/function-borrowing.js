
// # Function Borrowing in JavaScript

// ## What is Function Borrowing?

// Function Borrowing ka matlab hai:

// **Ek function ko doosre object ke data ke saath use karna.**

// Isme `this` ka use karke function ko different objects ke saath chala sakte hain.

// ---

// ## Example

// ```js
// const user = {
//     name: "Ikshit",
//     age: 28,
//     city: "Noida"
// };

// const admin = {
//     name: "Vipin",
//     age: 28,
//     city: "Delhi"
// };

// const guest = {
//     name: "Rajesh",
//     age: 35,
//     city: "Varanasi"
// };

// function showDetail(dist) {
//     console.log(
//         "My name is " + this.name +
//         " and my age is " + this.age +
//         " my city is " + this.city +
//         " my district is " + dist
//     );
// }
// ```

// Ab `showDetail()` function ko alag-alag objects ke saath use kar sakte hain.


//* # call()


// showDetail.call(user, "Ghazipur");


// Output:

// My name is Ikshit and my age is 28 my city is Noida my district is Ghazipur
// ```


// showDetail.call(admin, "Delhi");


// Yahan:


// this = admin


// ### call() ka syntax


// function.call(object, arg1, arg2, ...)


// Arguments **alag-alag** pass hote hain.



//* # apply()

// ```js
// showDetail.apply(user, ["Ghazipur"]);
// ```

// Yahan:

// ```js
// this = user
// ```

// Aur `"Ghazipur"` function ke `dist` parameter me chala jayega.

// ### apply() ka syntax

// ```js
// function.apply(object, [arg1, arg2, ...])
// ```

// ### Important:

// `apply()` me arguments **array ke andar** dene hote hain.

// ```js
// showDetail.apply(user, ["Ghazipur"]);
// ```

// ---

// # call() vs apply()

// ```js
// // call()
// showDetail.call(user, "Ghazipur");

// // apply()
// showDetail.apply(user, ["Ghazipur"]);
// ```

// Difference:

// ```text
// call()  → arguments separately
// apply() → arguments in an array
// ```

// ---

// # Function Borrowing ka Main Idea

// ```js
// showDetail.call(user, "Ghazipur");
// showDetail.call(admin, "Delhi");
// showDetail.call(guest, "Varanasi");
// ```

// Same function:

// ```js
// showDetail()
// ```

// Different objects:

// ```text
// user  → this = user
// admin → this = admin
// guest → this = guest
// ```

// Isliye same function ko baar-baar likhne ki zarurat nahi padti.

// ## Short Note

// **Function Borrowing:**
// Ek function ko doosre object ke context (`this`) ke saath use karna.

// **call():**
// `this` set karta hai aur arguments separately leta hai.

// **apply():**
// `this` set karta hai aur arguments array me leta hai.


//*============================
//*     Bind Method
//*============================


//  const user = {
//         name:"ravan",    
//          age:28,
//          city:"noida ",

//          greet:function(){
//                console.log(`My name is ${this.name} and my age is ${this.age} my city is ${this.city}`);
                            
//             }
    
//  }

//    const newUser =  user.greet.bind(user)  // aise bhi call kar sakte hao
//    newUser()


//  const newUser =  user.greet
//  newUser.bind(user)()











// // const user = {
// //     name:"ikshit",
// //     age:28,
// //     city:"noida ",

// //         showDetail:function (dist){

// //                 console.log("my name is " + this.name + " and my age is " + this.age + " my city " + this.city + "my Distric is " + dist)

// //         }

// // }

// // // user.showDetail()  // aise hum  normaly use karye hai but  sakte hai but aise hi 
// // // dher sare repeated object ho jaise admin ya guest etc. fir repeated code ho jayega so hum call() ka use karte hai 


// // const admin = {
// //     name:"vipin",
// //     age:28,
// //     city:"Delhi ",
  
// // }

// // const guest = {
// //     name:"rajesh",
// //     age:35,
// //     city:"varanasi ",
  
// // }

// // // user.showDetail.call(guest)


// // //maine upar vale funciton ko bahar nikal ke as as a paramer bhi use kiya hai jisme hmne apply keword use kiya hai 

// //         function showDetail (dist){

// //                 console.log("my name is " + this.name + " and my age is " + this.age + " my city " + this.city + "my Distric is " + dist)

// //         }

// //         showDetail.apply(user,["ghazipur"])

// //     // Note:    apply use karne ke liye hume array lagaan hoga 



// const user = {
//     name: "Rahul",
//     age: 22
// };

// function showUser() {
//     console.log(this.name);
//     console.log(this.age);
// }

// // Is function ko user ke saath call karo
// showUser.call(user)


// const user = {
//     name: "Rahul"
// };

// function introduce(city, job,sector) {
//     console.log(this.name);
//     console.log(city);
//     console.log(job);
//     console.log(sector)
// }

// // call() use karke function run karo

// introduce.call(user,"Delhi","Developer",44)


// const user = {
//     name: "Rahul"
// };

// function introduce(city, job) {
//     console.log(this.name);
//     console.log(city);
//     console.log(job);
// }

// // introduce.apply(user,["Delhi","Devloper"])
// newIntro = introduce.bind(user,"Delhi","Devloper")
// newIntro()

// const user = {
//     name: "Ikshit",
//     role: "Developer"
// };

// function showProfile(city) {
//     console.log(this.name);
//     console.log(this.role);
//     console.log(city);
// }

// showProfile.call(user,"delhi")


// const user = {
//     name: "Ikshit"
// };

// function showUser(city, age) {
//     console.log(this.name);
//     console.log(city);
//     console.log(age);
// }
// showUser.apply(user, ["Delhi", 22]);

// const userData = showUser.bind(user,["Delhi", 22])
// userData()
