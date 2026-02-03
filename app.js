//calculator.js

function add() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let answer = Number(a) + Number(b);
    document.getElementById("result").innerText = "ThisIsChance: " + answer;
}

function subtract() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let answer = Number(a) - Number(b);
    document.getElementById("result").innerText = "Result: " + answer;
}

function multiply() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let answer = Number(a) * Number(b);
    document.getElementById("result").innerText = "Result: " + answer;
}

function divide() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (b == 0) {
        document.getElementById("result").innerText = "Cannot divide by zero";
        return;
    }

    let answer = Number(a) / Number(b)
    document.getElementById("result").innerText = "Result: " + answer;
}