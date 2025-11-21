const increment = document.getElementById("increment")
const number = document.getElementById("number")
const decrement = document.getElementById("decrement")
const resett = document.getElementById("reset")
const umnojit = document.getElementById("umnojit")
const podelit = document.getElementById("podelit")


let count = 0;

function setNumber () {
    count++;
    
    number.innerHTML = count
}

function setNumber1 () {
    if (count > 0) {
        count--;
    }

    number.innerHTML = count
}

function umno() {
    let a = prompt("умножить")
    count = a * count;
    number.innerHTML = count;
}

function divide() {
    let a = prompt("делить")
    count = a / count;
    number.innerHTML = count;
}

function reset() {
    count = 0;
    number.innerHTML = 0;
}

increment.addEventListener("click", setNumber1)
decrement.addEventListener("click", setNumber)
umnojit.addEventListener("click", umno)
resett.addEventListener("click", reset)
podelit.addEventListener("click", divide)

