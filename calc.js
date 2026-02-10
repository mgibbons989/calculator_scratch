// back btn: if there's raw input delete the ones place
// c btn: if there's anything in the curr-num, delete it but keep the prev equation
// if there's nothing in the curr-num, change to "AC" and delete the prev equation if clicked

// percent button interprets the curr num as a decimal
// divides current number by 100 to get a decimal in the system, but not display
// +/- changes the sign to the opposite one
// decimal point adds a decimal point

// we can use a stack or a queue to store the equation and calculate

// PROCESS
// wait for input
// get the button that was clicked
// add it to the stack

// when we press the equal sign
// read the stack/queue and perform the equation
// display the stack in the prev equation area as well

// display the result and store it in the stack unless the AC button is pressed
// wait for input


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
        currnumDisplay += buttonClicked.id
    }
    else {
        if (operations.includes(buttonClicked.id)) {
            // if you clicked an operation

            // if there is no operation to be performed, add the number to the stack with the operation
            if (inputStack.isEmpty()) {
                inputStack.push(Number(currnumDisplay))
                inputStack.push(buttonClicked.id)
            }
            else {
                // check if we're replacing the operation
                if (!isNumber(inputStack.at(-1))) {
                    inputStack.at(-1) = buttonClicked.id
                }
            }

        }
        else {
            checkBtn(buttonClicked)
        }

    }

}

function checkBtn(buttonClicked) {
    switch (buttonClicked) {
        case 'back':
            currnumDisplay = currnumDisplay.slice(0, currnumDisplay.length - 1)

        case 'neg':
            currnumDisplay = '-' + currnumDisplay

        case '%':
            let num = Number(currnumDisplay) / 100
            currnumDisplay = num.toString()
        // IDK IF I WANT TO DISPLAY TO BE A DECIMAL

        case 'clear':
            currnumDisplay = ""

        case '.':
            currnumDisplay += "."

        case '=':
            readEquation(inputStack)
    }
}
// only happens when the equals sign is pushed
function readEquation(inputStack) {
    let result = 0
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



// i need a string current number variable to get the whole number
// when I click 1, store it in the number variable
// then when I click 2, it replaces it with 12
// when I click on a non numerical number, store the current number in the stack
// along with the clicked non numerical number
// if a nonnum is clicked with a nonnum on top of the stack, replace it
