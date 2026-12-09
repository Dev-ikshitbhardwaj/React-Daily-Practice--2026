// STRING
// │
// ├── 🟢 1. BASICS
// │   ├── ⭐ What is String?
// │   ├── ⭐ Create String
// │   │   ├── Single Quotes ' '
// │   │   ├── Double Quotes " "
// │   │   └── ⭐ Backticks ` `
// │   ├── ⭐ String Index
// │   ├── ⭐ Access Character
// │   ├── ⭐ String length
// │   ├── Empty String
// │   └── ⭐ String Immutability (Basic)
// │
// ├── 🟢 2. ⭐ STRING ACCESS & BASIC METHODS
// │   ├── ⭐ charAt()
// │   ├── charCodeAt()
// │   ├── ⭐ at()
// │   ├── ⭐ [] 
// │   └── ⭐ length
// │
// ├── 🟢 3. ⭐ SEARCH / CHECK
// │   ├── ⭐ includes()
// │   ├── ⭐ startsWith()
// │   ├── ⭐ endsWith()
// │   ├── ⭐ indexOf()
// │   ├── lastIndexOf()
// │   └── search()
// │
// ├── 🟢 4. ⭐ MODIFY / TRANSFORM
// │   ├── ⭐ toUpperCase()
// │   ├── ⭐ toLowerCase()
// │   ├── ⭐ trim()
// │   ├── ⭐ trimStart()
// │   ├── ⭐ trimEnd()
// │   ├── ⭐ replace()
// │   ├── ⭐ replaceAll()
// │   └── repeat()
// │
// ├── 🟢 5. ⭐ EXTRACT / SPLIT
// │   ├── ⭐ slice()
// │   ├── ⭐ substring()
// │   ├── substr() (old / avoid)
// │   └── ⭐ split()
// │
// ├── 🟡 6. ⭐ STRING CONCATENATION
// │   ├── ⭐ + Operator
// │   ├── += Operator
// │   ├── concat()
// │   └── ⭐ Template Literals
// │
// ├── 🟡 7. ⭐ TEMPLATE LITERALS
// │   ├── ⭐ Backticks
// │   ├── ⭐ ${expression}
// │   ├── ⭐ Variable Insert
// │   ├── ⭐ Expression
// │   ├── ⭐ Multi-line String
// │   └── Tagged Templates (Advanced)
// │
// ├── 🟡 8. ⭐ STRING + LOOP
// │   ├── ⭐ for Loop
// │   ├── ⭐ for...of
// │   ├── for...in (understand)
// │   ├── ⭐ Character Traversal
// │   └── ⭐ Reverse String
// │
// ├── 🟡 9. ⭐ STRING + ARRAY
// │   ├── ⭐ split()
// │   ├── ⭐ join()
// │   ├── ⭐ String → Array
// │   ├── ⭐ Array → String
// │   ├── ⭐ String Processing
// │   └── map/filter after split()
// │
// ├── 🟡 10. ⭐ STRING COMPARISON
// │   ├── ⭐ == vs ===
// │   ├── Lexicographical Comparison
// │   ├── < > <= >=
// │   ├── ⭐ localeCompare()
// │   └── ⭐ Case-Sensitive Comparison
// │
// ├── 🟡 11. ⭐ STRING + REGEX
// │   ├── ⭐ What is Regular Expression?
// │   ├── ⭐ Regex Pattern
// │   ├── ⭐ match()
// │   ├── matchAll()
// │   ├── ⭐ replace() + Regex
// │   ├── ⭐ search() + Regex
// │   ├── ⭐ test()
// │   ├── ⭐ Flags
// │   │   ├── g
// │   │   ├── i
// │   │   ├── m
// │   │   └── u
// │   └── ⭐ Common Patterns
// │       ├── Email
// │       ├── Phone
// │       ├── Number
// │       └── Password
// │
// ├── 🟡 12. ⭐ STRING CONVERSION
// │   ├── ⭐ String()
// │   ├── ⭐ toString()
// │   ├── ⭐ Number → String
// │   ├── ⭐ Boolean → String
// │   ├── ⭐ String → Number
// │   ├── ⭐ String → Boolean
// │   └── ⭐ Type Conversion vs Coercion
// │
// ├── 🔴 13. ⭐ STRING IMMUTABILITY & MEMORY
// │   ├── ⭐ Strings are Immutable
// │   ├── ⭐ Why String Cannot be Changed Directly
// │   ├── Creating New String
// │   ├── Primitive String
// │   └── new String() (avoid)
// │
// ├── 🔴 14. UNICODE & CHARACTERS
// │   ├── Unicode
// │   ├── UTF-16
// │   ├── charCodeAt()
// │   ├── codePointAt()
// │   ├── fromCharCode()
// │   ├── fromCodePoint()
// │   ├── Unicode Escape
// │   └── Emoji / Surrogate Pairs
// │
// ├── 🔴 15. ADVANCED STRING FEATURES
// │   ├── String.raw()
// │   ├── Tagged Template Literals
// │   ├── normalize()
// │   ├── localeCompare()
// │   └── Intl APIs
// │
// └── 🔴 16. ⭐ STRING PRACTICE / PROBLEMS
//     ├── ⭐ Reverse String
//     ├── ⭐ Palindrome
//     ├── ⭐ Anagram
//     ├── ⭐ Character Frequency
//     ├── ⭐ Count Characters
//     ├── ⭐ Remove Duplicates
//     ├── ⭐ Find Duplicate Characters
//     ├── ⭐ Capitalize Words
//     ├── ⭐ Remove Extra Spaces
//     └── ⭐ String Manipulation Problems


//*=======================================================================

// STRING — MERN FOCUS
// │
// ├── ⭐ Search
// │   ├── includes()
// │   ├── startsWith()
// │   ├── endsWith()
// │   └── indexOf()
// │
// ├── ⭐ Modify
// │   ├── toUpperCase()
// │   ├── toLowerCase()
// │   ├── trim()
// │   ├── replace()
// │   └── replaceAll()
// │
// ├── ⭐ Extract
// │   ├── slice()
// │   ├── substring()
// │   └── split()
// │
// ├── ⭐ Template Literals
// │   └── `${}`
// │
// ├── ⭐ String + Array
// │   ├── split()
// │   └── join()
// │
// ├── ⭐ Conversion
// │   ├── String()
// │   ├── Number()
// │   ├── Boolean()
// │   └── toString()
// │
// ├── ⭐ Loop
// │   ├── for
// │   ├── for...of
// │   └── Reverse String
// │
// ├── ⭐ Comparison
// │   ├── ===
// │   ├── ==
// │   └── < > <= >=
// │
// ├── ⭐ Regex Basic
// │   ├── test()
// │   ├── match()
// │   ├── replace()
// │   └── search()
// │
// └── ⭐ Problems
//     ├── Reverse
//     ├── Palindrome
//     ├── Frequency
//     ├── Duplicates
//     ├── Capitalize
//     └── Extra Spaces