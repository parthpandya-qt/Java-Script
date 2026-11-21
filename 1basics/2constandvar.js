const Name = "Parth Pandya"

//Name = "Parth" not allowed

var city = "Ujjain"
city = "Indore" 

let Pincode = 456443

Hobby  = "Cricket"

let parent;    // when you will console.log it will give you    undefined   because it will not have any data in the let


console.table([Name , city , Pincode , Hobby,parent])

//const remain constant throughout the code

// their is two way to declare variable var and let

// Always prefer to use let not var 




/*

1. var is not block-scoped
A variable declared using var can be accessed outside the block in which it was declared.
if (true) {
    var age = 22;
}

console.log(age); // 22


But with let:
if (true) {
    let age = 22;
}

console.log(age); // ReferenceError


Why is this important?

let prevents accidental access to variables outside their intended block.
2. var allows redeclaration
With var, you can declare the same variable multiple times.
var name = "Parth";
var name = "Rahul";

console.log(name); // Rahul


With let:
let name = "Parth";
let name = "Rahul"; // SyntaxError


Why is this important?

let helps prevent accidental variable redeclaration.
3. Hoisting behaviour
With var:
console.log(x);

var x = 10;


Output:
undefined


With let:
console.log(x);

let x = 10;


Output:
ReferenceError


Why is this important?

let makes it easier to catch mistakes where you try to access a variable before its declaration.

*/