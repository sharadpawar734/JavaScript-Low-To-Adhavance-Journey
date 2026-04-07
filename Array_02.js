
let num = [1, 32, 67, 34, 89]

let b = num.toString()         //number chi String
console.log(b)
let c = num .join("and")
console.log(c, typeof c)
num.pop()                         // last digit remove
console.log(num)

let r = num.push(20)     //push element
console.log(num,r)

let r1 = num.shift()     //remove 1first element
console.log(r1)

 let r2 = num.unshift(55)      //new element add and new array elemt aaray
console.log(r2, num)
