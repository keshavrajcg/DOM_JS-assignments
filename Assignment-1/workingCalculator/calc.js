// Operations;
let Ac = document.getElementById("AC");
let back = document.getElementById("backspace");
let percentage = document.getElementById("%");
let divide = document.getElementById("/");
let multi = document.getElementById ("X");
let sub = document.getElementById("-");
let add = document.getElementById("+");
let equals = document.getElementById("=");

// Buttons;
const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const zero = document.getElementById("zero");
const power = document.getElementById("pwr");

// Output;
let result = document.getElementById("display");
result.innerHTML="0";

// Storage
let expression = ""


//function for result;
result.addEventListener("mouseover" , rfun)
function rfun(){
    result.innerHTML="Hello world(print)";
    adjustFont();
};
result.addEventListener("mouseout", r2fun)
function r2fun(){
    result.style.fontSize = "4em";
    result.innerHTML = expression || "0";
};


// function for Ac;
Ac.addEventListener("click", acfun)
function acfun(){
    expression="";
    result.innerHTML="Cleared!"
};

// function for backspace;
back.addEventListener("click",backfun)
function backfun(){
    expression = expression.slice(0, -1);
    result.innerHTML = expression || "0";
};

// function for precentage;
percentage.addEventListener("click", percentagefunc)
function percentagefunc(){
    expression = expression + "/100*";
    result.innerHTML=expression;
}

// function for division;
divide.addEventListener("click" , dividefunc)
function dividefunc(){
    expression = expression + "/";
    result.innerHTML=expression;
};

// function for multiply;
multi.addEventListener("click", multifunc)
function multifunc(){
    expression = expression + "*";
    result.innerHTML = expression;
}

// function for substraction;
sub.addEventListener("click", subfunc)
function subfunc(){
    expression = expression+ "-";
    result.innerHTML=expression;
}

// function for addition;
add.addEventListener("click", addfunc)
function addfunc(){
    expression = expression + "+";
    result.innerHTML=expression;
}

// function for equals to;
equals.addEventListener("click" , equalfunc)
function equalfunc(){
    let answer = eval(expression);
    result.innerHTML = answer;
    expression = answer.toString();
}

// function for one;
one.addEventListener("click", onefun)
function onefun(){
    expression = expression + 1;
    result.innerHTML=expression
}

// function for two;
two.addEventListener("click", twofun)
function twofun(){
    expression = expression + 2;
    result.innerHTML=expression
}

// function for three;
three.addEventListener("click", threefun)
function threefun(){
    expression = expression + 3;
    result.innerHTML=expression
}

// function for four;
four.addEventListener("click", fourfun)
function fourfun(){
    expression = expression + 4;
    result.innerHTML=expression
}

// function for five;
five.addEventListener("click", fivefun)
function fivefun(){
    expression = expression + 5;
    result.innerHTML=expression
}

// function for six;
six.addEventListener("click", sixfun)
function sixfun(){
    expression = expression + 6;
    result.innerHTML=expression
}

// function for seven;
seven.addEventListener("click" , sevenfunc)
function sevenfunc(){
    expression = expression + 7;
    result.innerHTML=expression;
};

// function for eight;
eight.addEventListener("click", eightfunc)
function eightfunc(){
    expression = expression + 8;
    result.innerHTML=expression;
};

// function for nine;
nine.addEventListener("click", ninefunc)
function ninefunc(){
    expression = expression + 9;
    result.innerHTML=expression;
};

// function for zero;
zero.addEventListener("click", zerofunc)
function zerofunc(){
    expression = expression + 0;
    result.innerHTML=expression;
};

// function for raised to;
power.addEventListener("click", powerfunc)
function powerfunc(){
    expression = expression + "**";
    result.innerHTML=expression;
}

// Had to take help for this function by ai ngl;
function adjustFont(){
    result.style.fontSize = "4em";

    while (result.scrollWidth > result.clientWidth) {
        let currentSize = parseFloat(getComputedStyle(result).fontSize);
        result.style.fontSize = (currentSize - 1) + "px";
    }
}