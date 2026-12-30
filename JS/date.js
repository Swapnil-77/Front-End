
// Date

// Get Current Date and Time

let a = new Date();

console.log(a);
console.log(typeof a);


// Specific Date

let b = new Date("2025-01-15");

console.log(b);


// getFullYear()
// Returns the year

let c = new Date();

console.log("Year:", c.getFullYear());


// getMonth()
// Returns the month (0-11)

console.log("Month:", c.getMonth());


// getDate()
// Returns the day of the month

console.log("Date:", c.getDate());


// getDay()
// Returns the day of the week (0-6)

console.log("Day:", c.getDay());


// getHours()
// Returns the hours

console.log("Hours:", c.getHours());


// getMinutes()
// Returns the minutes

console.log("Minutes:", c.getMinutes());


// getSeconds()
// Returns the seconds

console.log("Seconds:", c.getSeconds());


// getTime()
// Returns milliseconds since January 1, 1970

console.log("Milliseconds:", c.getTime());


// setFullYear()
// Changes the year

let d = new Date("2025-01-15");

d.setFullYear(2026);

console.log("Updated Date:", d);
