// ===============================
// Part 1: Declaring and Invoking Functions
// ===============================

function greet(name = "Guest") {
    return "Hello " + name;
}

let greetingMessage = greet("Nicole");
console.log(greetingMessage);

console.log(greet()); // Bonus default greeting



// ===============================
// Part 2: Parameters and Return Values
// ===============================

function addNumbers(num1, num2) {
    return num1 + num2;
}

let sumResult = addNumbers(5, 7);
console.log("Sum:", sumResult);



// ===============================
// Part 3: Function Scope
// ===============================

let x = 10; // Global variable

function changeValue() {
    let x = 20; // Local variable (different from global)
    console.log("Inside function, x =", x);
}

console.log("Before calling function, x =", x);

changeValue();

console.log("After calling function, x =", x);



// ===============================
// Part 4: Closures
// ===============================

function outerFunction() {
    let count = 0;

    return function() {
        count++;
        console.log("Count is now:", count);
        return count;
    };
}

let counter = outerFunction();

counter();
counter();
counter();



// ===============================
// Bonus Closure Example
// ===============================

function multiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

let double = multiplier(2);
let triple = multiplier(3);

console.log("Double 5:", double(5));
console.log("Triple 5:", triple(5));
