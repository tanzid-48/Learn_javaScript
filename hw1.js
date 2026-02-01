// isNan
isNaN(10);        // false
isNaN("10");      // false
isNaN("abc");     // true

// null

let x = null;
console.log(x);        // null
console.log(typeof x); // "object" (JS bug 😅)

let user = null;
user = "Tanzid";
console.log(user);     // "Tanzid"