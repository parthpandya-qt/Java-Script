/*
Array is a data structure used to store multiple values in a single variable.

Arrays in JavaScript can store different types of data such as numbers, strings, objects, and functions.

Elements in an array are stored in indexed positions.

Array indexing starts from 0.

Arrays in JavaScript are dynamic, meaning their size can change.

An array is created using square brackets [].

Elements inside an array are separated by commas.

they are dynamic in nature

thry creat a shallow copy
*/


const temp = [1,23,34,54,45,"Parth Pandya"]

for(let i = 0 ; i<temp.length;i++ ){
    console.log(temp[i])
}

const temp2 = new Array(3,5,6,7,6,4) //other way of declaring array

temp2.push(34) // push the value to the last

temp2.pop() // popthe element from the last
temp2.unshift(155)    //insert the value at the first index and shift the whole array
temp2.shift()// remove the first element 
console.log(temp2)

console.log(temp2.includes(6))
console.log(temp2.indexOf(3))  //return the index of perticular element

console.log(temp2.join()) // convert the array to string


const myArr = [0, 1, 2, 3, 4, 5]
console.log("A ", myArr);

const myn1 = myArr.slice(1, 3)

console.log(myn1);
console.log("B ", myArr);


const myn2 = myArr.splice(1, 3)
console.log("C ", myArr);
console.log(myn2);


//slice : it is used to take a perticular part fron the array without doiing anything to original array,first number is starting index and text number is ending index we exclude it

//spilce : it is used to take perticular part from the array by removing it fromm the array itself ,  first part is starting index and second part is ending index we do not exclude it
// imp 


















// Deep Copy vs Shallow Copy in JavaScript
// In JavaScript, shallow copy and deep copy are two ways of copying objects and arrays.

// The main difference is how they handle nested objects and references.
// 1. Shallow Copy
// A shallow copy creates a new object, but nested objects are still shared between the original and copied objects.

// Example:
// const original = {
//     name: "Parth",
//     age: 22,
//     address: {
//         city: "Indore"
//     }
// };

// // Shallow copy
// const copy = { ...original };

// copy.name = "Rahul";
// copy.address.city = "Mumbai";

// console.log(original.name);         // Parth
// console.log(original.address.city); // Mumbai


// Why did this happen?
// - name is a primitive value, so changing it in the copy does not affect the original.
// - address is an object, so both objects reference the same nested object.
// Shallow copy memory representation
// Original object

// name: Parth

// address: reference A


// Copied object

// name: Rahul

// address: reference A

// Both point to the same nested object

// Shared address object

// city: Mumbai


// Methods to create shallow copies
// // Using spread operator
// const copy1 = { ...original };

// // Using Object.assign()
// const copy2 = Object.assign({}, original);

// // Using array spread
// const arrCopy = [...originalArray];

// // Using slice()
// const arrCopy2 = originalArray.slice();



// 2. Deep Copy
// A deep copy creates a completely independent copy, including nested objects.

// Changes to the copied object do not affect the original.

// Example:
// const original = {
//     name: "Parth",
//     age: 22,
//     address: {
//         city: "Indore"
//     }
// };

// // Deep copy
// const copy = structuredClone(original);

// copy.address.city = "Mumbai";

// console.log(original.address.city); // Indore
// console.log(copy.address.city);     // Mumbai