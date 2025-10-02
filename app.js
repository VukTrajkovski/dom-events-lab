/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentInput = '';
let firstOperand = null;
let operator = null;
let shouldResetDisplay = false;

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/
calculator.addEventListener('click', (event) => {
  const target = event.target;

  if (!target.classList.contains('button')) return;

  const value = target.innerText;

  if (value === 'C') {
    clearCalculator();
    return;
  }

  if (value === '=') {
    if (firstOperand !== null && operator && currentInput !== '') {
      calculate();
    }
    return;
  }

  if (target.classList.contains('operator')) {
    handleOperator(value);
    return;
  }

  if (target.classList.contains('number')) {
    handleNumber(value);
  }
});

/*-------------------------------- Functions --------------------------------*/
function handleNumber(number) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }

  currentInput += number;
  updateDisplay(currentInput);
}

function handleOperator(op) {
  if (currentInput === '') return;

  if (firstOperand === null) {
    firstOperand = parseFloat(currentInput);
  } else if (operator) {
    calculate();
  }

  operator = op;
  shouldResetDisplay = true;
}

function calculate() {
  const secondOperand = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = firstOperand + secondOperand;
      break;
    case '-':
      result = firstOperand - secondOperand;
      break;
    case '*':
      result = firstOperand * secondOperand;
      break;
    case '/':
      if (secondOperand === 0) {
        updateDisplay('Error');
        clearCalculator();
        return;
      }
      result = firstOperand / secondOperand;
      break;
    default:
      return;
  }

  updateDisplay(result);
  currentInput = result.toString();
  firstOperand = result;
  operator = null;
  shouldResetDisplay = true;
}

function clearCalculator() {
  currentInput = '';
  firstOperand = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay('');
}

function updateDisplay(value) {
  display.innerText = value;
}
