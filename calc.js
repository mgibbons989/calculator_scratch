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
}

function isNumber(val) {
    return !isNaN(val);
}

const operations = ["/", "*", "-", "+"]

function readInput(buttonClicked) {
    if (isNumber(buttonClicked.id)) {
        currNum += buttonClicked.id
    }
    else {
        if (operations.includes(buttonClicked.id)) {
            // if you clicked an operation

            // if there is no operation to be performed, add the number to the stack with the operation
            if (inputStack.isEmpty()) {
                inputStack.push(Number(currNum))
                inputStack.push(buttonClicked.id)
                currNum = ""
            }
            else {
                // check if we're replacing the operation
                if (!isNumber(inputStack.peek())) {
                    inputStack[inputStack.length - 1] = buttonClicked.id
                }
            }
        }
        else {
            if (!inputStack.isEmpty()) {
                checkBtn(buttonClicked)
            }
        }

    }

}

function checkBtn(buttonClicked) {
    switch (buttonClicked) {
        case 'back':
            // this back button should check the end of the inputStack and if not a number, just pop
            // but if is a number, remove the end number from it
            if (isNumber(inputStack.peek())) {
                inputStack[inputStack.length - 1] = inputStack[inputStack.length - 1].slice(0, -1)
            }
            else {
                inputStack.pop()
            }

        case 'neg':
            currNum = '-' + currNum

        case '%':
            let num = Number(currNum) / 100
            currNum = num.toString()
        // IDK IF I WANT TO DISPLAY TO BE A DECIMAL

        case 'clear':
            currNum = ""

        case '.':
            currNum += "."

        case '=':
            inputStack.push(Number(currNum))
            readEquation(inputStack)
    }
}
// figure out the precedence for our equation
function precedence(c) {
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


}

// only happens when the equals sign is pushed
function readEquation(inputStack) {
    // add prev equation to prev equation area, as in put input stack as a string

    // perform the operation

    let equation = infixToPostfix(inputStack)
    // this is a new stack/array with the post fix equation
    // evaluate the expression
    let result = evaluate(equation)

    // display the result

    // eventually make the C button be the AC button here



    // we need to covert the infix to postfix using our stack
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
let currnumDisplay = ""
let currNum = ""


