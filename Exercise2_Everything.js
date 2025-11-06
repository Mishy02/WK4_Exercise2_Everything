function sum(n) {
    if (typeof n !== 'number' || n !== Math.floor(n)) {
        return "The value passed is not a number";
    }
    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}

// Test cases
console.log(sum(5));      
console.log(sum("test")); 
console.log(sum(3.5));    


function factorial(num) {
    if (typeof num !== 'number' || num < 0 || num !== Math.floor(num)) {
        return "Please enter a positive integer";
    }
    let result = 1;
    for (let i = num; i > 1; i--) {
        result *= i;
    }
    return result;
}

// Test cases
console.log(factorial(4));  
console.log(factorial(-1)); 


function funkyMath(a, b, c, d) {
    if (arguments.length === 2) {
        return b - a;
    } else if (arguments.length === 3) {
        return a + b + c;
    } else if (arguments.length === 4) {
        return (a + b) / (c + d);
    } else {
        return "Invalid input";
    }
}

// Test cases
console.log(funkyMath(8, 2));       
console.log(funkyMath(1, 2, 3));     
console.log(funkyMath(8, 2, 3, 5));  

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let num of numbers) {
    if (num % 2 !== 0) {
        oddNumbers.push(num);
    }
}

oddNumbers.sort((a, b) => a - b);

console.log("Odd numbers sorted:", oddNumbers); 

let me = {
    firstName: "Mish-al",
    lastName: "Ismail",
    age: 23,
    favouriteColour: "Black",
    dreamCar: "BMW M"
};

me.favouriteFood = "Sushi";

delete me.age;

console.log(me);