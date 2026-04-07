console.log("Hello")

const sum = (a, b) => {
    console.log("yes, I am Running" +(a,b))
    a + b
}
setTimeout(sum, 1000,1,2)

let a= setTimeout(function (){
    alert("i am inside of settimetout ")
}, 5000)

let b = prompt("Do you want to run the setTimeout? ")
 if("n" == b){
     clearTimeout(a)
 }

// clearTimeout(a)
console.log(a)

// setInterval(function () {
//     alert("setInterval")
// },3000)