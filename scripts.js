const display = document.querySelector("#display")
const buttons = document.querySelectorAll(".button")

const OPERATORS = ["+", "−", "×", "÷"]
const ERROR_TEXT = "Ошибка"

let currentExpression = "0"

function updateDisplay() {
    display.textContent = currentExpression
}

function isOperator(char) {
    return OPERATORS.includes(char)
}

function calculate(expression) {
    if (expression.includes("%")) {
        const numbers = expression.split("%")
        if (numbers[1] === "") {
            return numbers[0]
        }
        return formatResult((numbers[0] / 100) * numbers[1])
    }

    if (isOperator(expression.at(-1))) {
        expression = expression.slice(0, -1)
    }

    const prepared = expression
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("−", "-")

    try {
        return formatResult(eval(prepared))
    } catch (error) {
        return ERROR_TEXT
    }
}

function formatResult(result) {
    if (!Number.isFinite(result)) {
        return ERROR_TEXT
    }
    return String(Number(result.toFixed(10)))
}

function handleDigit(value) {
    if (currentExpression === "0" || currentExpression === ERROR_TEXT) {
        currentExpression = value
    } else {
        currentExpression += value
    }
}

function handleDecimal() {
    if (currentExpression === ERROR_TEXT) {
        currentExpression = "0"
    }
    const lastNumber = currentExpression.split(/[+−×÷%]/).at(-1)
    if (lastNumber.includes(".")) {
        return
    }
    if (lastNumber === "" || isOperator(currentExpression.at(-1))) {
        currentExpression += "0"
    }
    currentExpression += "."
}

function handleOperator(value) {
    if (currentExpression === ERROR_TEXT || currentExpression.endsWith("%")) {
        return
    }
    if (isOperator(currentExpression.at(-1))) {
        currentExpression = currentExpression.slice(0, -1) + value
    } else {
        currentExpression += value
    }
}

function handleEquals() {
    currentExpression = calculate(currentExpression)
}

function handleClear() {
    currentExpression = "0"
}

function handlePlusMinus() {
    const result = calculate(currentExpression)
    if (result === ERROR_TEXT || result === "0") {
        currentExpression = result
    } else if (result.startsWith("-")) {
        currentExpression = result.slice(1)
    } else {
        currentExpression = "-" + result
    }
}

function handlePercent() {
    const result = calculate(currentExpression)
    currentExpression = result === ERROR_TEXT ? result : result + "%"
}

function handleButton(event) {
    const value = event.target.textContent

    if (value === "=") {
        handleEquals()
    } else if (value === "AC") {
        handleClear()
    } else if (value === "+/-") {
        handlePlusMinus()
    } else if (value === "%") {
        handlePercent()
    } else if (value === ".") {
        handleDecimal()
    } else if (isOperator(value)) {
        handleOperator(value)
    } else {
        handleDigit(value)
    }

    updateDisplay()
}

buttons.forEach((button) => {
    button.addEventListener("click", handleButton)
})
