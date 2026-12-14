
const bnt = document.querySelector("#btn");
const output = document.querySelector("#output");


//1sec
const display = (input) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            input = Number(input);
            output.textContent = `Result: ${input}`;
            resolve(input);
        }, 2000)
    })
}

//2 sec
const multiply = (input) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            input = input * 2;
            output.textContent = `Result: ${input}`;
            resolve(input);
        }, 2000)
    })
}

//1 sec
const subtract = (input) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            input = input - 3;
            output.textContent = `Result: ${input}`;
            resolve(input);
        }, 1000)
    })
}

//1 sec
const divide = (input) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            input = input / 2;
            output.textContent = `Result: ${input}`;
            resolve(input);
        }, 1000)
    })
}

//1sec
const add = (input) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            input = input + 10;
            output.textContent = `Final Result: ${input}`;
            resolve(input);
        }, 1000)
    })
}


bnt.addEventListener("click", () => {
    let input = document.querySelector("#ip").value.trim();
    input=Number(input);
    display(input).then((data) => {
        console.log(data)
        return multiply(data);
    }).then((data) => {
        console.log(data)
        return subtract(data);
    }).then((data) => {
        console.log(data)
        return divide(data);
    }).then((data) => {
        console.log(data)
        return add(data)
    }).catch((err) => {
        console.log("error:", err);
    })
})