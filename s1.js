console.log(console)
console.error("It's Created the Error")
console.assert(5 < 23);
// console.clear()
obj = {a:1,b:2,c:3,d:5}
console.table(obj)
console.warn("Care fully read")
console.info("This lecture inmportant ")
console.error("err")
console.assert("err" != false)
console.assert("err"== false)

console.time("forloop")
for (let i =0; i < 5; i++){
    console.log(233)
}
console.timeEnd("forloop")

//while loop
console.time("whileloop")
let i = 0;
while (i < 5 ){
    console.log(233)
    i++;
}
console.timeEnd(whileloop)