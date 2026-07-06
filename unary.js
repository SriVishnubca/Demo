// let n=25;
// let m = --n;
// let l = m--;
// let y = --n;
// console.log(m);
// console.log(l);
// console.log(y);

// let n=25;
// let m = --n;
// let l = m--;
// let y = --n;
// console.log(n);
// console.log(m);
// console.log(l);
// console.log(y);

// let str = "Hello JavaScript World";
// console.log(str.includes("JavaScript"));
// console.log(str.indexOf("World"));
// console.log(str.lastIndexOf("o")); 


let str = "Hello JavaScript World";
console.log(str.split('').reverse().join(''));




// let str = "apple,banana,orange";
// let fruits = str.split(",");
// console.log(fruits);
// console.log(fruits.length);
// let newStr = fruits.join(",");
// console.log(newStr);
// 1. Even or Odd
let num = 17;

if (num % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}


// 2. Largest of Three Numbers
let a = 45;
let b = 78;
let c = 62;

if (a >= b && a >= c) {
    console.log("Largest Number is " + a);
} else if (b >= a && b >= c) {
    console.log("Largest Number is " + b);
} else {
    console.log("Largest Number is " + c);
}


// 3. Password Strength Check
let password = "Ganesh123";

if (password.length < 8) {
    console.log("Weak Password");
} else if (password.length <= 12) {
    console.log("Strong Password");
} else {
    console.log("Very Strong Password");
}


// 4. Divisible by 3 and 5
num = 30;

if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both 3 and 5");
} else {
    console.log("Not Divisible by both 3 and 5");
}


// 5. Temperature Category
let temperature = 32;

if (temperature < 15) {
    console.log("Cold");
} else if (temperature <= 30) {
    console.log("Pleasant");
} else {
    console.log("Hot");
}


// 6. Traffic Signal
let signal = "Green";

if (signal === "Red") {
    console.log("Stop");
} else if (signal === "Yellow") {
    console.log("Ready");
} else if (signal === "Green") {
    console.log("Go");
} else {
    console.log("Invalid Signal");
}


// 7. Login Validation
let username = "admin";
let enteredPassword = "12345";

if (username === "admin" && enteredPassword === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}


// 8. Age Category
let age = 25;

if (age >= 0 && age <= 12) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else if (age <= 59) {
    console.log("Adult");
} else {
    console.log("Senior Citizen");
}


// 9. Vowel or Consonant
let ch = "e";

if (
    ch === "a" ||
    ch === "e" ||
    ch === "i" ||
    ch === "o" ||
    ch === "u" ||
    ch === "A" ||
    ch === "E" ||
    ch === "I" ||
    ch === "O" ||
    ch === "U"
) {
    console.log("Vowel");
} else {
    console.log("Consonant");
}


// 10. Shopping Discount
let bill = 3500;

if (bill >= 5000) {
    console.log("30% Discount");
} else if (bill >= 1000) {
    console.log("20% Discount");
} else if (bill >= 500) {
    console.log("10% Discount");
} else {
    console.log("No Discount");
}


// 11. Electricity Bill Category
let units = 250;

if (units <= 100) {
    console.log("Low Usage");
} else if (units <= 300) {
    console.log("Medium Usage");
} else {
    console.log("High Usage");
}


// 12. Leap Year
let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}


// 13. Calculator
let num1 = 10;
let num2 = 5;
let operator = "*";

if (operator === "+") {
    console.log(num1 + num2);
} else if (operator === "-") {
    console.log(num1 - num2);
} else if (operator === "*") {
    console.log(num1 * num2);
} else if (operator === "/") {
    console.log(num1 / num2);
} else {
    console.log("Invalid Operator");
}


// 14. BMI Category
let bmi = 27;

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi <= 24.9) {
    console.log("Normal");
} else if (bmi <= 29.9) {
    console.log("Overweight");
} else {
    console.log("Obese");
}


// 15. Prime Numbers Between 1 and 30
console.log("Prime numbers between 1 and 30:");

for (let i = 2; i <= 30; i++) {
    let isPrime = true;

    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(i);
    }
}
