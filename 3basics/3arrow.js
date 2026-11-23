const user ={
    username:"Parth Pandya",
    email:"parth.pandya1307@gmail.com",
    greeting : function(){console.log(`${this.username} , welcome`);}
}


user.greeting()
console.log(this)  // output will be empty object




// function user1(){
//     const name = "Parth Pandya"
//     console.log(this.name)  // undefined
//     console.log(this) // global object
// }
// user1()


// const user2 = function(){
//         const name2 = "Parth Pandya"
//         console.log(this.name2)     // undefined
//         console.log(this)   // return a global object
// }
// user2()



const user3 = () =>{
    const name3 = "Parth Pandya"
    console.log(this.name3)     // undefined
    console.log(this)   // this will not return a global object intead it will return a empty object
}

user3()


const add =(num1,num2)=>{
    return num1+num2
}
console.log(add(34,54))


//+++++++++++++++++++++++++ if curly brackets is used than return will be needed otherwise it is not needed

const multiply = (num1,num2) => num1*num2   // implicit return  

console.log(multiply(3,3))

//++++++++++++++++++++++++++++++

const devide = (num1,num2)=>(num1/num2)     // no return needed
console.log(devide(4,4))


//+++++++++++++++++++ in a function if you are returning a object than you have to use return other wise it will not work explicit return will not work


const name = ()=>{return {fullname:"Parth Pandya"}  }
console.log(name())








/*
===========================================================================
  ARROW FUNCTIONS (=>) VS. NORMAL FUNCTIONS (function) — QUICK REFERENCE
===========================================================================

  1. `this` BINDING (Core Difference)
     - Normal Function : Dynamic `this` (depends on HOW/WHO calls it).
     - Arrow Function  : Lexical `this` (inherits `this` from enclosing scope).

  2. CONSTRUCTORS (`new`)
     - Normal Function : Can be used with `new` (has `.prototype`).
     - Arrow Function  : Cannot be used with `new` (throws TypeError).

  3. `arguments` OBJECT
     - Normal Function : Has built-in `arguments` object.
     - Arrow Function  : No `arguments` object (use rest params `...args`).

  4. HOISTING
     - Normal Function : Function declarations are hoisted (callable before definition).
     - Arrow Function  : Not hoisted (behaves like const/let variable).

  5. SYNTAX & IMPLICIT RETURN
     - Normal Function : Always requires explicit `return`.
     - Arrow Function  : Implicit return for single expressions without `{}`.

  6. GENERATOR FUNCTIONS
     - Normal Function : Supported (`function*`).
     - Arrow Function  : Not supported.

---------------------------------------------------------------------------
  WHEN TO USE WHICH:
  - Use Arrow Functions  -> Callbacks (.map, .filter, setTimeout), preserving outer `this`.
  - Use Normal Functions -> Object methods, constructors, generators, dynamic `this`.
===========================================================================
*/