
alert("hello your Script works")
let a = prompt("Enter the number ")
a = Number.parseInt(a)
alert("You can enterd a of type: " +(typeof  a))
let write = confirm("Do you want to it to it page")
if (write){
    document.write(a)
}
else {
    document.write("plesed all")
}
document.getElementById(a)