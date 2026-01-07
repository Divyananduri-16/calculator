let input = document.querySelector("input");
let memory = document.querySelector("memory");
let grandTotal = document.querySelector("grandTotal");

function append(a) {
    input.value += a;
}

function clearAll() {
    input.value = "0";
}

function del() {
    input.value = input.value.slice(0, input.value.length-1);
}

function calculate() {
    try {
        let result = eval(input.value);
        input.value = result;
        grandTotal += result;
    } catch {
        input.value = "Error";
    }
}

// Memory functions
function memoryAdd() {
    memory += Number(input.value);
}

function memorySub() {
    memory -= Number(input.value);
}

function memoryRecall() {
    input.value = memory;
}

function memoryClear() {
    memory = 0;
}

// GT function
function gt() {
    input.value = grandTotal;
}