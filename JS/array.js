// Array
// Collection of different datatypes
// Array stores multiple values in a single variable

let a = [12, "hi", true, 15.67];
console.log(a);


// 1. PUSH
// Adds an element at the end

let arr = [10, 20, 30];

arr.push(40);

console.log(arr);


// 2. POP
// Removes the last element

let arr1 = [10, 20, 30];

arr1.pop();

console.log(arr1);


// 3. SHIFT
// Removes the first element

let arr2 = [10, 20, 30, 40];

arr2.shift();

console.log(arr2);


// 4. UNSHIFT
// Adds an element at the beginning

let arr3 = [10, 20, 30];

arr3.unshift(5);

console.log(arr3);


// 5. LENGTH
// Returns the number of elements in an array

let arr4 = [10, 20, 30, 40, 50];

console.log(arr4.length);


// 6. INDEXOF
// Returns the index of an element
// Returns -1 if the element is not found

let arr5 = [10, 20, 30, 40];

console.log(arr5.indexOf(30));
console.log(arr5.indexOf(100));


// 7. INCLUDES
// Checks whether an element exists in an array
// Returns true or false

let arr6 = [10, 20, 30, 40];

console.log(arr6.includes(20));
console.log(arr6.includes(100));


// 8. SLICE
// Returns a portion of an array
// Does not modify the original array

let arr7 = [10, 20, 30, 40, 50];

let result1 = arr7.slice(1, 4);

console.log(result1);
console.log(arr7);


// 9. SPLICE
// Adds, removes, or replaces elements
// Modifies the original array

let arr8 = [10, 20, 30, 40, 50];

arr8.splice(1, 2);

console.log(arr8);


// 10. FIND
// Returns the first element that satisfies the condition

let arr9 = [10, 20, 30, 40, 50];

let result2 = arr9.find(num => num > 25);

console.log(result2);


// 11. MAP
// Performs an operation on every element
// Returns a new array

let arr10 = [10, 20, 30, 40, 50];

let result3 = arr10.map(num => num * 2);

console.log(result3);
console.log(arr10);


// 12. FILTER
// Returns all elements that satisfy the condition

let arr11 = [10, 15, 20, 25, 30, 35];

let result4 = arr11.filter(num => num > 20);

console.log(result4);


// 13. REDUCE
// Reduces all array elements to a single value

let arr12 = [10, 20, 30, 40, 50];

let result5 = arr12.reduce((sum, num) => sum + num, 0);

console.log(result5);


// 14. FOREACH
// Executes a function for each element
// Does not return a new array

let arr13 = [10, 20, 30, 40, 50];

arr13.forEach(num => {
    console.log(num);
});


// 15. SORT
// Sorts array elements
// For numbers, use a comparison function

let arr14 = [50, 10, 40, 20, 30];

arr14.sort((a, b) => a - b);

console.log(arr14);
