// let num = [2,3,4,5,6,1,9, 0]
// console.log(num.length)
// delete num[0]
// console.log(num.length)
//concat method
// let num2 = [20,30,40,50,60,70,80,90]
// let num3 = [200,300,400,500,600,700,800,900]
// let newArray = num.concat(num2,num3)
// console.log(newArray)
// console.log(num,num2)

//sort method
// let num4 = [90,40,20,50,10,9,30,55,89,91,10]
// num4.sort()
// console.log(num4)

//descending order
// let compare = (a, b) => {
//     return b -a
// }
// let num4 = [90,40,20,50,10,9,30,55,89,91]
// num4.sort(compare)
// console.log(num4)
//
// //reverse method
// num4.reverse()
// console.log(num4)

//splice and slice
let num4 = [90,40,20,50,10,9,30,55,89,91]      //spice 2-3 index elemnt delte karun new element add karto
// num4.splice(2,4,40,99,101)
// console.log(num4)

let newArray2 = num4.slice(3)     //new array create karto old arrya madhun anni tycahe index count karun(3 to end)
let newArray2 = num4.slice(3,6)   //3 to 6 index parayant new arry
console.log(newArray2)


