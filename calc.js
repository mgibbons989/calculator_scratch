// create and add it to a stack
// there is a built in stack, but I need to use properties like peek and checking if empty
// so we're going to use a constructor
class Stack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        if (this.isEmpty()) {
            return "Stack empty";
        }
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) {
            return "Stack Empty";
        }
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    clear() {
        this.items = []
    }

    join(sep = "") {
        return this.items.join(sep)
    }

    get length() {
        return this.items.length
    }
}

function isNumber(val) {
    return !isNaN(val);
}

function readInput(buttonClicked) {
    if (isNumber(buttonClicked.id)) {

        if (currNum === '0' && inputStack.isEmpty()) {
            currNum = buttonClicked.id
            numDisplay.textContent = buttonClicked.id
        }
        else if (currNum === "0" && !inputStack.isEmpty()) {
            {
                currNum = buttonClicked.id
                numDisplay.textContent += buttonClicked.id
            }
        }
        else {
            if (prevEq.textContent.length > 0) {
                prevEq.textContent = ""
                currNum = buttonClicked.id
                numDisplay.textContent = currNum
                inputStack.clear()
            }
            else {
                currNum += buttonClicked.id
                numDisplay.textContent += `${buttonClicked.id}`
            }

        }
    }
    else {
        if (operations.includes(buttonClicked.id)) {
            // if you clicked an operation

            // if there is no operation to be performed, add the number to the stack with the operation
            if (inputStack.isEmpty()) {
                inputStack.push(Number(currNum))
                inputStack.push(buttonClicked.id)
                currNum = "0"
                numDisplay.textContent += ` ${buttonClicked.id} `
            }
            else {
                // check if we're replacing the operation
                if (!isNumber(inputStack.peek()) && currNum === "0") {
                    inputStack.items[inputStack.length - 1] = buttonClicked.id

                    // numDisplay.textContent.at(-2) = buttonClicked.id
                    let text = numDisplay.textContent
                    numDisplay.textContent = text.slice(0, -2) + buttonClicked.id + text.slice(-1)

                }
                else { //we're not replacing the operation
                    // we need to check the current number for the value at the top of the inputStack
                    if (Number(currNum) !== inputStack.peek()) {
                        inputStack.push(Number(currNum))
                        inputStack.push(buttonClicked.id)
                        currNum = "0"
                        numDisplay.textContent += ` ${buttonClicked.id} `
                    }
                    else {
                        prevEq.textContent = ""
                        inputStack.push(buttonClicked.id)
                        currNum = "0"
                        numDisplay.textContent += ` ${buttonClicked.id} `
                    }

                }
            }
        }
        else {
            checkBtn(buttonClicked)
        }

    }
    console.log("Display: " + numDisplay.textContent + "end")
    console.log("Input Stack: " + inputStack.join(","))
    console.log("Current Number: " + currNum)
    console.log("")

}

function checkBtn(buttonClicked) {

    switch (buttonClicked.id) {
        case 'back':

            // if the current number exists ONLY (as in we're currently writing the number)
            if (currNum !== "0" && Number(currNum) !== inputStack.peek()) {

                prevEq.textContent = ""
                if (numDisplay.textContent.at(-1) === "%") {
                    currNum = (Number(currNum) * 100).toString()
                    numDisplay.textContent = numDisplay.textContent.slice(0, -1)
                    break;
                }

                // then if we have more than one digit

                if (currNum.length > 1) {
                    currNum = currNum.slice(0, -1)
                    numDisplay.textContent = numDisplay.textContent.slice(0, -1)
                }
                else if (currNum.length === 1) {
                    currNum = "0"
                    numDisplay.textContent = numDisplay.textContent.slice(0, -1)
                    if (numDisplay.textContent.length === 0) {
                        numDisplay.textContent = currNum
                    }
                }
            }
            else { //if we're not writing a number, but still want to backspace
                if (!inputStack.isEmpty()) { //if actually something to backspace

                    if (numDisplay.textContent.at(-1) === "%") {
                        inputStack.items[inputStack.length - 1] = inputStack.peek() * 100
                        currNum = inputStack.peek().toString()
                        numDisplay.textContent = numDisplay.textContent.slice(0, -1)
                        break;
                    }

                    if (isNumber(inputStack.peek())) { //if we're backspacing a number

                        const str = String(inputStack.items[inputStack.length - 1]).slice(0, -1)

                        if (str === "") { //check if deleting this number will result in a zero
                            inputStack.pop()
                        }
                        else {
                            // if it doesn't result in a zero, fix it
                            inputStack.items[inputStack.length - 1] = Number(str)
                        }

                    }
                    else { //we're removing an operation

                        inputStack.pop()
                        if (!inputStack.isEmpty()) { //if the stack isn't empty then we need the current number is the previous one
                            currNum = String(inputStack.peek())
                        }
                        else {
                            currNum = "0" //if the stack is empty, we're reset to 0
                        }
                    }
                    numDisplay.textContent = numDisplay.textContent.slice(0, -3)
                }
            }

            break;

        case 'neg':
            if (currNum[0] === '-') {
                let len = currNum.length
                numDisplay.textContent = numDisplay.textContent.slice(0, -len) + numDisplay.textContent.slice(-(len - 1))
                currNum = currNum.slice(1)
            }
            else {
                let len = currNum.length
                numDisplay.textContent = numDisplay.textContent.slice(0, -len) + '-' + numDisplay.textContent.slice(-len)
                currNum = '-' + currNum
            }
            break;

        case '%':
            let num = Number(currNum) / 100
            currNum = num.toString()
            numDisplay.textContent += `${buttonClicked.id}`
            break;
        // IDK IF I WANT TO DISPLAY TO BE A DECIMAL

        case 'clear':
            if (prevEq.textContent === "") {
                console.log("Clear the equation line")
                currNum = "0"
                numDisplay.textContent = currNum
                inputStack.clear()
            }
            else {
                console.log("Clear everything")
                prevEq.textContent = ""
                currNum = "0"
                numDisplay.textContent = currNum
                inputStack.clear()
                document.getElementById("clear").textContent = "C"
            }

            break;

        case '.':
            if (!currNum.includes('.')) {
                currNum += '.'
                numDisplay.textContent += "."
            }

            break;

        case '=':
            if (inputStack.peek() !== Number(currNum)) {
                inputStack.push(Number(currNum))
            }
            readEquation(inputStack)
            break;
    }
}
// figure out the precedence for our equation
function prec(c) {
    if (c === '/' || c === '*') {
        return 2
    }
    else if (c === '+' || c === '-') {
        return 1
    }
    else {
        return -1
    }
}

function infixToPostfix(exp) {
    let stack = []
    let res = []


    for (let c of exp) {

        if (!operations.includes(c)) {
            res.push(c)
        }

        else {
            while (stack.length > 0 && (prec(stack[stack.length - 1]) >= prec(c))) {
                res.push(stack.pop())
            }
            stack.push(c)
        }
    }

    while (stack.length > 0) {
        res.push(stack.pop())
    }

    return res
}

function evaluate(exp) {
    // this is a postfix evaluation
    let evalStack = []

    for (let token of exp) {
        if (!operations.includes(token)) {
            evalStack.push(token)
        }

        else {
            let val1 = evalStack.pop();
            let val2 = evalStack.pop();

            switch (token) {
                case '+':
                    evalStack.push(val2 + val1)
                    break;
                case '-':
                    evalStack.push(val2 - val1)
                    break;
                case '*':
                    evalStack.push(val2 * val1)
                    break;
                case '/':
                    let div = val2 / val1
                    evalStack.push(Number(div.toPrecision(10)))
                    break;
            }
        }
    }

    return String(evalStack.pop())

}

// only happens when the equals sign is pushed
function readEquation(inputStack) {
    // add prev equation to prev equation area, as in put input stack as a string
    prevEq.textContent = inputStack.join(" ")

    // perform and evaluate the operation
    let equ = infixToPostfix(inputStack.items)
    let result = evaluate(equ)
    // replace input stack with the result in case the user wants to continue with the number
    inputStack.clear()
    inputStack.push(Number(result))

    // display the result
    numDisplay.textContent = result
    currNum = result

    // eventually make the C button be the AC button here
    document.getElementById('clear').textContent = "AC"
}

// get the calculator buttons (not actually buttons, might change this later)
const btns = document.getElementById("calc-btns");
// see which button has been clicked
btns.addEventListener('click', function (event) {

    if (event.target.classList.contains('btn')) {
        readInput(event.target)
    }
});

const inputStack = new Stack()

// prev equation class and id is "equation"
// number display is "curr-num"
// document.getELementById(id).innerHTM = new HTML

let numDisplay = document.getElementById("curr-num")
let prevEq = document.getElementById("equation")

const operations = ["/", "*", "-", "+"]
let currNum = "0"
numDisplay.textContent = currNum
prevEq.textContent = ""

