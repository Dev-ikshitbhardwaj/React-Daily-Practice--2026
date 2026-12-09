// Nitin Sir started Dom 13-07-2026


//*==========================================
//*        DOM(Document Object Model)  
//*==========================================
//? The Document Object Model (DOM) is a tree-like representation of the HTML document. It provides a way to interact with the HTML document using JavaScript. The DOM provides multiple properties and methods to dynamically change the content of the HTML document using JavaScript

// DOM HTML document ka tree-like structure hota hai.
// Browser HTML ko DOM mein convert karta hai.
// JavaScript DOM ki help se HTML elements ko access aur manipulate kar sakti hai.
// DOM se hum HTML ka content, style, attributes, elements etc. dynamically change kar sakte hain.

    //                 🌳 HTML (Root)
    //                    │
    //           ┌────────┴────────┐
    //           │                 │
    //        HEAD               BODY
    //           │                 │
    //     ┌─────┴─────┐     ┌─────┼─────┐
    //     │           │     │     │     │
    //   TITLE       META    H1     P   BUTTON
    //     │
    // "My Website"

//*    Real HTML se connect karo 👇
// <html>
//   <head>
//     <title>My Website</title>
//   </head>

//   <body>
//     <h1>Hello World</h1>
//     <p>Welcome to my website</p>
//     <button>Click Me</button>
//   </body>
// </html>


//!🧠 Sabse important concept
// HTML
//  ↓
// Browser HTML ko read karta hai
//  ↓
// DOM Tree banta hai
//  ↓
// JavaScript DOM ko access karti hai
//  ↓
// HTML ko change kar sakte hai