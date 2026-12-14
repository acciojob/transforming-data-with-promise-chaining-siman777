const button = document.querySelector("#btn");
const inputField = document.querySelector("#ip");
const output = document.querySelector("#output");

const display = (input) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            output.textContent = `Result: ${input}`;
            resolve(input);
        }, 2000);
    });
};

const multiply = (input) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = input * 2;
            output.textContent = `Result: ${result}`;
            resolve(result);
        }, 2000);
    });
};

const subtract = (input) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = input - 3;
            output.textContent = `Result: ${result}`;
            resolve(result);
        }, 1000);
    });
};

const divide = (input) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = input / 2;
            output.textContent = `Result: ${result}`;
            resolve(result);
        }, 1000);
    });
};

const add = (input) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = input + 10;
            output.textContent = `Final Result: ${result}`;
            resolve(result);
        }, 1000);
    });
};

button.addEventListener("click", (event) => {
    event.preventDefault();

    const input = Number(inputField.value.trim());

    display(input)
        .then((data) => {
            return multiply(data);
        })
        .then((data) => {
            return subtract(data);
        })
        .then((data) => {
            return divide(data);
        })
        .then((data) => {
            return add(data);
        })
        .catch((error) => {
            console.log("error:", error);
        });
});