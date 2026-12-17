"use strict"; // treat all the JS code as newer version

//alert(3+3) // we are using nodejs not browser so error will occure here not on the browser


console.log(3
    +3) // code readability should be high

let name = "parth pandya"  //string

let age=20 //in javascript it is called Number its range is 2^53

let isLoggedIn=false // boolean

// bigint it is type of data type which stores very very high number
// null => standalone value
// undefined => value is not defined

//symbole => used in uniqueness of value


//above all is premetive


//object, array , Dates etc

console.log(typeof(null))   // output will be object
console.log(typeof(undefined)) // output will be undefined











/*
JavaScript has 2 main categories of data types:
1. Primitive Data Types
2. Non-Primitive (Reference) Data Types
1. Primitive Data Types
Primitive data types store individual values.

JavaScript has 7 primitive data types:
Data Type	Description	Example
String	Text	"Parth"
Number	Integers and decimals	25, 10.5
Boolean	True or false	true, false
Undefined	Variable declared but not assigned	let x;
Null	Intentional absence of value	null
BigInt	Very large integers	123456789n
Symbol	Unique identifiers	Symbol("id")

Examples
1. String
let name = "Parth";
console.log(typeof name); // string


2. Number
let age = 22;
let price = 99.50;

console.log(typeof age); // number


3. Boolean
let isStudent = true;
console.log(typeof isStudent); // boolean


4. Undefined
let x;
console.log(x); // undefined


5. Null
let data = null;
console.log(data); // null


6. BigInt
let bigNumber = 12345678901234567890n;
console.log(typeof bigNumber); // bigint


7. Symbol
let id = Symbol("id");
console.log(typeof id); // symbol


2. Non-Primitive (Reference) Data Types
These are used to store collections of values or more complex data.
Data Type	Description
Object	Stores data in key-value pairs
Array	Stores multiple values
Function	Stores reusable executable code

Examples
1. Object
let user = {
    name: "Parth",
    age: 22
};

console.log(user.name); // Parth


2. Array
let numbers = [10, 20, 30, 40];

console.log(numbers[0]); // 10


3. Function
function add(a, b) {
    return a + b;
}

console.log(add(10, 20)); // 30

*/









console.log(typeof 10);       // number
console.log(typeof 10.5);     // number
console.log(typeof "10");     // string
console.log(typeof true);     // boolean
console.log(typeof 123n);     // bigint
console.log(typeof undefined); // undefined
console.log(typeof null);     // object




let arr = [10, 20, 30];
let obj = { name: "Parth", age: 21 };

function greet() {
    console.log("Hello");
}

console.log(typeof arr);  //object
console.log(typeof obj);  //object
console.log(typeof greet);  //function