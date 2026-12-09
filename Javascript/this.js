
//* =====================================================
//*    this in javaScript
//* =====================================================

//?this acually current object ka referece deta hai matlab jis object 
// ?me hum kaam kar rahe hai vo bas usi ko access karta hai and arrow function me iska behavior alag hota hai

//?  this ek special JavaScript keyword hai jo function ke current context/reference ko represent karta hai. Object method mein, this usually us object ko refer karta hai jiske through method call hua hai

// let user = {
//     name: "ikshit",
//     age: 27,

//     skill: {
//         name: "MERN",
//         place: "noida",
//         SECTOR: 44
//     },

//     moreDtail: function () {
//         console.log(this.name);
//         console.log(this.skill.name);
//     }
// };

// user.moreDtail();




//* =====================================================
//*    this in Arrow Function
//* =====================================================

//? Arrow function ka apna `this` nahi hota. Ye `this` apne outer scope se leta hai.


// const user = {
// name: "Ikshit",

// ```
// greet: () => {
//     console.log(this.name);
// }
// ```

// };

// user.greet();

// Yahan `this` → `user` nahi hai ❌


// outer ko access karta hai

// const user = {
//     name: "Ikshit",

//     greet() {
//         const arrow = () => {
//             console.log(this.name);
//         };

//         arrow();
//     }
// };

// user.greet();

// user.greet();// ye undefined dega kyu ki iska koi apna this nahi hota hai

// ab agar let name = "rahul"




// ### Important

// Object ki property ko `this` se access karna ho, to generally regular function/method use karo.






