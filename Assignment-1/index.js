
// Q1
let a1 = document.getElementById("para")
let b1 = document.getElementById("butone")

b1.addEventListener("click", cfunc1)

function cfunc1() {
    b1.textContent = "text changed"
    a1.innerHTML = "This para also changed"
}


// Q2
let a2 = document.getElementById("hed")
let b2 = document.getElementById("butc")

b2.addEventListener("click", cfun2)

function cfun2() {
    a2.style.color = "brown"
    a2.style.backgroundColor = "cyan"
    a2.style.fontSize = "small"
}


// Q3
let t1 = document.getElementById("t1")
let t2 = document.getElementById("t2")
let butt3 = document.getElementById("button1")
let box1 = document.getElementById("box1")
let box2 = document.getElementById("box2")

butt3.addEventListener("click", cfunc3)

function cfunc3() {
    t1.innerHTML = "Changed"

    box1.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`

    t2.innerHTML = "This is also changed"

    box2.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`
}
// ai
// let t1 = document.getElementById("t1")
// let t2 = document.getElementById("t2")
// let butt = document.getElementById("button1")
// let box1 = document.getElementById("box1")
// let box2 = document.getElementById("box2")

// butt.addEventListener("click", cfunc)

// let change = false

// function cfunc() {
//     if (change == false) {
//         t1.innerHTML = "Changed"
//         box1.style.backgroundColor = "lightgreen"

//         t2.innerHTML = "This is also changed"
//         box2.style.backgroundColor = "lightblue"

//         change = true
//     }
//     else {
//         t1.innerHTML = "text 1"
//         box1.style.backgroundColor = "white"

//         t2.innerHTML = "text 2"
//         box2.style.backgroundColor = "white"

//         change = false
//     }
// }



// Q4
let input4 = document.getElementById("inp")
let count4 = document.getElementById("count")

input4.addEventListener("input", ifunc4)

function ifunc4() {
    count4.innerHTML = "Counter :" + input4.value.length

    if (input4.value.length > 40) {
        count4.style.backgroundColor = "red"
    }
    else {
        count4.style.backgroundColor = "white"
    }
}


// Q5
let input5 = document.getElementById("inp5")
let submit5 = document.getElementById("sub")
let fom5 = document.getElementById("fom")

fom5.addEventListener("submit", sfun5)

function sfun5(p) {
    p.preventDefault()

    input5.value = ""

    fom5.innerHTML = "Thank You!!"
    fom5.style.fontSize = "5em"
}


// Q6
let space = document.getElementById("colorbox")

space.addEventListener("keydown" , kfunc)
function kfunc(e){
     if (e.key == " ") {
        space.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`
    }
}

// Q7
let inc = document.getElementById("inc")
let dec = document.getElementById("dec")
let reset = document.getElementById("reset")
let counter = document.getElementById("counters")
let counts = 0

inc.addEventListener("click",ifun)
function ifun(i){
    i.preventDefault()
    counts+=1
    counter.innerHTML=counts
    counter.style.color="green"
}
dec.addEventListener("click",dfun)
function dfun(d){
    d.preventDefault()
    counts-=1
    counter.innerHTML=counts
    counter.style.color="red"
}
reset.addEventListener("click", rfun)
function rfun() {
    counts = 0
    counter.innerHTML = counts
    counter.style.color = "black"
}

// Q8
let mode=document.getElementById("mode")
let body = document.getElementsByTagName("body")[0]

mode.addEventListener("click",mfun)
function mfun(){
    // m.preventDefault();   no use of preventDefault as we use it for form submissions
    if (body.style.backgroundColor=="black"){
        body.style.backgroundColor="white"
    }
    else{
        body.style.backgroundColor="black"
    }
}

// another way;
// let IsDark = false;

// function themeChange(){
// if(!IsDark){

// toggleDark()
// IsDark = true
// }else{
// toggleLight()
// IsDark = false

// // ai
// let change = false

// mode.addEventListener("click", mfun)

// function mfun() {
//     change = !change

//     if (change) {
//         body.style.backgroundColor = "black"
//     }
//     else {
//         body.style.backgroundColor = "white"
//     }
// }

// Q9 ai
let quotes = [
    {quote: "Believe in yourself", author: "Unknown"},
    {quote: "I came, I saw, I CONQUERED", author: "Greeks"},
    {quote: "Honesty is the best policy", author: "Unknown"},
    {quote: "Never give up", author: "Winston Churchill"}
]

let cote = document.getElementById("cote")
let quote = document.getElementById("quote")
let author = document.getElementById("author")

cote.addEventListener("click", cotef)

function cotef() {
    let random = Math.floor(Math.random() * quotes.length)

    quote.innerHTML = quotes[random].quote
    author.innerHTML = quotes[random].author
}

// // or
// let btn = document.getElementById("btn")
// console. log(btn)

// btn.addEventListener("click",randomQoute)

// let q = [{qoute:"Lorem ipsum dolor sit amet consectetu 
// adipisicing elit. Sint, illum?",author :"abc"}, {qoute:"2",
// author: "seccond author"}, {qoute: "3", author:"third
// author"}, {qoute: "4", author:"fourth author"}, {qoute: "5",
// author: "fifth author"}, {qoute:"6", author:"sixth author"}]

// function randomQoute(){
// let ind = Math.floor(Math.random()*6)
// console.log(ind)
// }



// Q10
let inp = document.getElementById("txt1")
let tsk = document.getElementById("task")
let del = document.getElementById("dlt")
let add = document.getElementById("add")

del.addEventListener("click", delf)
function delf(){
    inp.remove(tsk)
}

add.addEventListener("click",afun)
function afun(){
    inp.appendChild(tsk)
}




// Re Q7
let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let reseted = document.getElementById("re");
let area = document.getElementById("area");
let caunt = 0

plus.addEventListener("click", pfun)
function pfun(x){
    x.preventDefault()
    caunt+=1
    area.innerHTML=caunt
    area.style.color="green"
}