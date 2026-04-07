
let x = function (event) {
    console.log(event.target.value)
    console.log(event.type, event.clientX, event.clientY)
    alert("Hello World!")
}

btn.addEventListener("click", function (x) {
    alert("Hello World!")
})

let y  = function (e) {
    console.log(e.target.value)
    alert("Hello World2!")
}
//
// btn.addEventListener("click", function (y) {
//     alert("Hello World2!")
// })
//
// let a = prompt("Enter a Your Favoirate ? ");
//
//  if (a == "2"){
//     btn.removeEventListener('click' , x)
//  }