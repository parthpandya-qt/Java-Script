// console.log(2>1)
// console.log(2>=1)
// console.log(2<1)
// console.log(2<=1)
// console.log(2==1)
// console.log(2===1)
// console.log(2!=1)

console.log("2">9)  //js automatically convert "2" to number

console.log(2<"9") //js automatically convert "9" to number 


console.log(null>0) // null is converted to 0
console.log(null<0)
console.log(null==0) //null == undefined → true  null == anything else → false
console.log(null>=0)  // 0>=0 True


console.log(undefined>0)  // undefined always gives false 
console.log(undefined<0)  // false
console.log(undefined==0)   // false
console.log(undefined>=0)    // false
console.log(undefined == null)  // true


console.log("2"== 2)  //  True
console.log("2"===2) //strict check answer false