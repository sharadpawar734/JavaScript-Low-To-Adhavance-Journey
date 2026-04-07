let num = [3,54,30,60,80]

// for (let i = 0; i<num.length; i++){
//     console.log(num[i])
// }

//for each loop
num.forEach((element) => {
    console.log(element * element)
})

//Array.form (string ch array karne)
let name = "Harry"
let arr = Array.from(name)
console.log(arr)

//for...of loop
for (let i of num){
    console.log(i)
}

//for...in loop (index print hoto fkt)
for (let i in num){
    console.log(i)
}