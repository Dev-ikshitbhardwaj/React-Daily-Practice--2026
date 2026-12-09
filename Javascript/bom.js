// ========================================
// JavaScript BOM — window.open()
// ========================================


// 1. window.open()
// URL/page ko browser me open karta hai.

// Syntax:
// window.open(url, target);


// 2. New Tab / Window
window.open("https://google.com", "_blank");

// _blank → New tab/window


// 3. Current Tab
window.open("https://google.com", "_self");

// _self → Current tab


// 4. Function ke saath
function openGoogle() {
    window.open("https://google.com", "_blank");
}


// 5. Real-World Example — E-commerce
function viewProduct() {
    window.open("/product.html", "_blank");
}


// ========================================
// window kya hai?
// ========================================

// window → Browser ka global object

window.open();
window.alert();
window.location;
window.history;


// ========================================
// BOM vs DOM
// ========================================

// BOM → Browser ko control karna

// window.open()
// window.location
// window.history


// DOM → HTML page ko control karna

// document.querySelector()
// document.getElementById()


// ========================================
// QUICK REVISION
// ========================================

// window.open()
//      ↓
//     BOM
//      ↓
// URL / Page Open
//      ↓
// _blank → New Tab
// _self  → Same Tab



// function openGoogle() {
//     window.open("https://google.com", "_blank");
// }


