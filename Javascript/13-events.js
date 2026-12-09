//*==========================================
//*        Event
//*==========================================

//Inline Event
//Dom Event handler
//addEventListener Event handler

//*==========================================
//*         Inline Event
//*==========================================

// 1. Inline Event — mostly avoid
// <button onclick="showMsg()">Click</button>

// HTML aur JS mix ho jaata hai, isliye large projects mein maintain karna difficult ho sakta hai.

//*==========================================
//*         DOM Event Hnadler
//*==========================================

// 2. DOM Event Handler — useful
// document.getElementById("btn").onclick = () => {
//     alert("Hello");
// };

// Small/simple code mein bilkul use kar sakte ho.
// Limitation: ek event property par ek time mein ek handler rakhna awkward ho sakta hai.

//*==========================================
//*       addEventListener Event handler
//*==========================================

//*Practice
//! this code paste HTML SCRIPT

//in Script tag
// const addCartBtn = document.getElementById("addCartBtn");

// addCartBtn.addEventListener("click", () => {
//     alert("item added to cart");
// });

//Than Rap this code in HTML

//<div class="product">
// <h2>Laptop</h2>
// <p>Price: ₹50,000</p>

// <button id="addCartBtn">Add to Cart</button>
//</div>

//*=================================================================
// 3. addEventListener() — ⭐ Best choice
// document.getElementById("btn").addEventListener("click", () => {
//     alert("Hello");
// });

// Isme different events easily handle kar sakte ho:
// btn.addEventListener("click", handleClick);
// btn.addEventListener("mouseover", handleHover);
// btn.addEventListener("mouseout", handleOut);
//*====================================================================

// myButton.addEventListener("dblclick", handleMouseEvents2);
// rectDiv.addEventListener("mouseover", handleMouseEvents3);
// rectDiv.addEventListener("mouseout", handleMouseEvents4);
// rectDiv.addEventListener("mousedown", handleMouseEvents5);
// rectDiv.addEventListener("mouseup", handleMouseEvents6);

// dblclick  → 2 clicks
// mouseover → mouse enters
// mouseout  → mouse leaves
// mousedown → mouse press
// mouseup   → mouse release
