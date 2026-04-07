
//old javascript function
function onePlusAvg(x, y){
    console.log("Agerage for number");
    return 1 + (x+ y)/2
}

let a = 2;
let b = 4;
let c = 3

//Arrow function
const sum = (a, b) => {
    return a + b ;
}

//Without argument function
const hellow = () =>{
    console.log("Hello World!")
}

console.log("Average", onePlusAvg(a,b))
console.log("Average b and c", 1 + (b +c)/2 )
console.log("Sum of Average", +sum(20,30))
hellow();  //make explict function