
// Map

let a = new Map();

console.log(a);


// set()
// Adds key-value pairs

a.set("name", "Swapnil");
a.set("age", 21);
a.set("city", "Pune");

console.log(a);


// get()
// Returns the value of a key

console.log(a.get("name"));
console.log(a.get("age"));


// has()
// Checks whether a key exists

console.log(a.has("name"));
console.log(a.has("country"));


// Update Value

a.set("age", 23);

console.log(a.get("age"));


// delete()
// Removes an entry

a.delete("city");

console.log(a);


// size
// Returns the number of entries

console.log(a.size);


// Different Types of Keys

let b = new Map();

b.set("name", "Swapnil");
b.set(101, "Student");
b.set(true, "Active");

console.log(b);

console.log(b.get("name"));
console.log(b.get(101));
console.log(b.get(true));


// keys()
// Returns all keys

for (let key of b.keys()) {
    console.log(key);
}


// values()
// Returns all values

for (let value of b.values()) {
    console.log(value);
}


// entries()
// Returns key-value pairs

for (let [key, value] of b.entries()) {
    console.log(key, value);
}


// clear()
// Removes all entries

b.clear();

console.log(b);
console.log(b.size);
