const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0';        // Дані, які зараз вводить користувач
let previousInput = null;      // Попереднє число
let operator = null;           // Поточний оператор
let shouldResetInput = false;  // Чи треба очистити поле перед введенням нового числа

// Функція для оновлення дисплея
function updateDisplay() {
    resultInput.value = currentInput;
}

// Обробка натискання кнопок
buttons.addEventListener('click', function(event) {
    const value = event.target.getAttribute('data-value');
    if (!value) return; // Якщо натиснуто не кнопку

    // Якщо натиснуто число або крапку
    if (isDigit(value) || value === '.') {
        handleNumber(value);
    }
    // Якщо натиснуто оператор
    else if (isOperator(value)) {
        handleOperator(value);
    }
    // Якщо натиснуто "="
    else if (value === '=') {
        calculate();
    }
    // Якщо натиснуто "C"
    else if (value === 'C') {
        clearAll();
    }

    updateDisplay();
});

// Перевірка чи натиснуто цифру
function isDigit(value) {
    return !isNaN(value);
}

// Перевірка чи натиснуто оператор
function isOperator(value) {
    return value === '+' || value === '-' || value === '*' || value === '/';
}

// Обробка введення чисел
function handleNumber(value) {
    // Якщо треба очистити поле (після оператора)
    if (shouldResetInput) {
        currentInput = '0';
        shouldResetInput = false;
    }

    // Заборона 2 крапок у числі
    if (value === '.' && currentInput.includes('.')) {
        return;
    }

    // Заборона ведучих нулів
    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
}

// Обробка натискання операторів
function handleOperator(op) {
    // Якщо вже є попереднє число - виконуємо обчислення
    if (previousInput !== null && operator !== null && !shouldResetInput) {
        calculate();
    }

    // Зберігаємо число і оператор
    previousInput = currentInput;
    operator = op;
    shouldResetInput = true; // Щоб наступне число вводилось з чистого поля
}

// Виконання арифметичної операції
function calculate() {
    if (operator === null || previousInput === null) {
        return;
    }

    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let result = 0;

    if (operator === '+') result = num1 + num2;
    if (operator === '-') result = num1 - num2;
    if (operator === '*') result = num1 * num2;
    if (operator === '/') result = num1 / num2;

    currentInput = String(result);
    previousInput = null;
    operator = null;
    shouldResetInput = true;
}

// Очищення всього
function clearAll() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    shouldResetInput = false;
}
