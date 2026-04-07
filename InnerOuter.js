console.log(document.body.firstChild.nodeName)
console.log(document.body.firstElementChild.nodeName)
let x = document.getElementsByTagName('span')[0]
console.log(x)
let y = document.getElementsByTagName( 'span')[0]
console.dir(y)

//run in web broswer
// first.innerHTML
// first.innerHTML = '<i> Hey I am Sharad'
// first.outerHTML = '<div>Hey </div>'
// document.body.firstChild
// #text
// document.body.firstChild.data
// '\n'

console.log(document.body.textContent)  //body text show