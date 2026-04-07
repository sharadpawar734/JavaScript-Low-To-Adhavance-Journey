// let arr = [20,30,10,50,40,80]
// arr.map(value => {
//     console.log(value + 2)        //new array created zala ye sgalya value madhi 2 add zala ye
// })
//
// let arr1 = [20,30,10,50,40,80]
// arr.map((value,index) => {
//     console.log(value, index,arr)        //new array pn print hoto ani index pn
//     return value + 2
// })
// console.log(arr1);

//filter method
// let arr = [45,23,21,0,3,5]
// let a2 = arr.filter((a) => {            //less than 10 numer fkt print hoil
//     return a < 10;
// })
// console.log(a2)

//reduces method
let arr3 = [1,2,3,5,2,1]                              //reduced values return karto 1+2 =3 , 3+3=6 as sagalchi sum hote
let newarr = arr3.reduce((h1,h2) => {
    return h1 + h2
})
console.log(newarr)