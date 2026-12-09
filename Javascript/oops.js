

// ============================================================
// JAVASCRIPT OOP - NOTES
// ============================================================


//* ============================================================
//* 1. OBJECT
//* ============================================================

//? Object ek real-world entity ka actual data aur uske actions ko store karta hai.

// const user = {
//     name: "Ikshit",
//     age: 22,

//     greet() {
//         console.log(`Hello ${this.name}`);
//     }
// };

// name, age -> Properties
// greet() -> Method

// console.log(user.name);
// user.greet();


//* ============================================================
//* 2. CLASS
//* ============================================================

//? Class ek blueprint/template hoti hai jisse objects create kiye jaate hain.

// class User {

//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// const user1 = new User("Ikshit", 22);
// const user2 = new User("Rahul", 25);



// class student{
//     constructor(name,age){
//         this.name =name
//         this.age = age
//     }
// }

// let student1 = new student("iksht",20)
// let student2 = new student("rahul",22)
// let student3 = new student("rajsh",20)
// let student4 = new student("manish",20)
// console.log(student1)
// console.log(student2)
// console.log(student3)
// console.log(student4)



//* ============================================================
//* 3. CONSTRUCTOR
//* ============================================================



//? constructor() ek special method hai jo new se object create hote hi automatically run hota hai.

//? Constructor ka main kaam object ki initial values set karna hai.

// class Student {

//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// const student = new Student("Ikshit", 22);

// name, age -> Parameters
// "Ikshit", 22 -> Arguments

// Parameter aur argument ka order same hona chahiye.

// const student1 = new Student("Ikshit", 22);
//* ==========================
//*   Constructor Function
//* ==========================

// · A constructor function is a special function used to
// create multiple objects with the same structure.
// · Why constructor function useful
// Creating Multiple Similar Objects
// Memory Optimization with Prototype
// Constructor functions are the base of classes.

// function user(name,age){
//     this.name = name
//     this.age = age
// }

// let student = new user("ikshi",20);
// let teacher = new user("nitin sir",40);
// console.log(student)
// console.log(teacher)


// function student(name,age,address){
//     this.name = name
//     this.age = age
//     this.address = address
// }

// let student1 = new student("ikshit",20,"vill Post maudhiya");

// console.log(student1)

 


// function Student(name, age) {
//    return {
//     name:name,
//     age:age
//    }
// }
// let user = Student("Ikshit",20)
// console.log(user)







//* ============================================================
//* 4. METHODS
//* ============================================================

//? Class ke andar defined function ko Method kehte hain.

//? Method object ka koi action / behavior perform karta hai.

// class Student {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     introduce() {
//         console.log("Hello, I am " + this.name);
//     }
// }
// Student.introduce()




// class Account {

//     greet() {
//         console.log("Hello");
//     }
// }

// const account = new Account();

// account.greet();


//* ============================================================
//* 5. this
//* ============================================================

//? this current object ko refer karta hai.

// class Customer {

//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// const customer1 = new Customer("Ikshit", 22);
// const customer2 = new Customer("Rahul", 25);

// this.name -> Current object ki name property
// this.age -> Current object ki age property


//* ============================================================
//* 6. extends
//* ============================================================

//? extends ka use Inheritance ke liye hota hai.

//? Child class parent class ki properties aur methods ko inherit kar sakti hai.

// class NormalUser {

//     login() {
//         console.log("User logged in");
//     }
// }

// class Admin extends NormalUser {

//     deleteUser() {
//         console.log("User deleted");
//     }
// }

// const admin = new Admin();

// admin.login();
// admin.deleteUser();



// class user{

//         login(){
//             console.log("login")

//         }


// }

// class Admin extends user{


//     deleteUser(){
//         console.log("Delete user")

//     }
// }

// const admin = new Admin()
// admin.login()
// admin.deleteUser()




// class Vehicle {
//     start() {
//         console.log("Vehicle started");
//     }
// }

// class Car extends Vehicle {
//     drive() {
//         console.log("Car is driving");
//     }
// }

// const car = new Car();

// car.start();
// car.drive();


// class User {
//     constructor(name) {
//         this.name = name;
//     }

//     login() {
//         console.log(this.name + " logged in");
//     }
// }

// class Admin extends User {

//     deleteUser() {
//         console.log(this.name + " deleted a user");
//     }
// }

// const admin = new Admin("Ikshit");

// admin.login();
// admin.deleteUser();











//* ============================================================
//* 7. super
//* ============================================================

//? super ka use Parent class ke constructor ya methods ko access karne ke liye hota hai.


// -------------------- super() -------------------------------

//? super() Parent class ke constructor ko call karta hai.

// class UserAccount {

//     constructor(name) {
//         this.name = name;
//     }
// }

// class AdminAccount extends UserAccount {

//     constructor(name, role) {

//         super(name);

//         this.role = role;
//     }
// }

// const adminAccount = new AdminAccount("Ikshit", "Admin");


// ---------------- super.method() ----------------------------

//? super.method() Parent class ke method ko call karta hai.

// class UserProfile {

//     greet() {
//         console.log("Hello User");
//     }
// }

// class AdminProfile extends UserProfile {

//     greet() {

//         super.greet();

//         console.log("Hello Admin");
//     }
// }

// const profile = new AdminProfile();

// profile.greet();


//* ============================================================
//* 8. STATIC METHODS
//* ============================================================

//? static method Class se directly call hota hai, Object ke through nahi.

// class Company {

//     static info() {
//         console.log("This is Shopora");
//     }
// }

// Company.info();

// Normal method -> object.method()
// Static method -> Class.method()


//* ============================================================
//* 9. INHERITANCE
//* ============================================================

//? Inheritance ka matlab hai Child class Parent class ki properties aur methods ko reuse kar sakti hai.

// class UserBase {

//     login() {
//         console.log("Login successful");
//     }
// }

// class AdminBase extends UserBase {

//     deleteUser() {
//         console.log("User deleted");
//     }
// }

// const adminBase = new AdminBase();

// adminBase.login();
// adminBase.deleteUser();

