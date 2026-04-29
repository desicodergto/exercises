/* 
Question:
Write a JavaScript program to check a set of three numbers; 
if the three numbers are the same return 30; otherwise return 20; 
and if two numbers are the same return 40.  
*/

console.log("Question: Write a JavaScript program to check a set of three numbers; if the three numbers are the same return 30; otherwise return 20; and if two numbers are the same return 40.  ");
console.log("Method 1: using if else statements");
function check(a, b, c) {
    // if all three numbers are the same
    if (a === b && b === c) {
        return 30;
    }
    // if two numbers are the same (we can check if a and b are the same, or if b and c are the same, or if a and c are the same) 
    else if (a === b || b === c || a === c) {
        return 40;
    }
    // if all three numbers are different
    else {
        return 20;
    }
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20


// another way to write the same function using ternary operator
console.log("Method 2: using ternary operator");
function check(a, b, c) {
    return (a === b && b === c) ? 30 :
        (a === b || b === c || a === c) ? 40 :
            20;
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20  


console.log("Method 3: using switch statement");
function check(a, b, c) {
    switch (true) {
        case (a === b && b === c):
            return 30;
        case (a === b || b === c || a === c):
            return 40;
        default:
            return 20;
    }
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20


console.log("Method 4: using array and Set");
function check(a, b, c) {
    const arr = [a, b, c];
    const uniqueValues = new Set(arr);
    if (uniqueValues.size === 1) {
        return 30;
    } else if (uniqueValues.size === 2) {
        return 40;
    } else {
        return 20;
    }
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20

console.log("Method 5: using again set");
function check(a, b, c) {
    const uniqueValues = new Set([a, b, c]).size;

    if (uniqueValues === 1) return 30;
    if (uniqueValues === 2) return 40;
    return 20;
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20


console.log("Method 6: using object to count occurrences");
function check(a, b, c) {
    const count = {};
    count[a] = (count[a] || 0) + 1;
    count[b] = (count[b] || 0) + 1;
    count[c] = (count[c] || 0) + 1;

    const values = Object.values(count);
    if (values.includes(3)) {
        return 30;
    } else if (values.includes(2)) {
        return 40;
    } else {
        return 20;
    }
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20


console.log("Method 7: using array and filter");
function check(a, b, c) {
    const arr = [a, b, c];
    const uniqueValues = [...new Set(arr)];
    if (uniqueValues.length === 1) {
        return 30;
    } else if (uniqueValues.length === 2) {
        return 40;
    } else {
        return 20;
    }
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20


console.log("Method 8: usin functional / Config-Based approach");
function check(a, b, c) {
    const config = {
        1: 30, // all three numbers are the same
        2: 40, // two numbers are the same
        3: 20  // all three numbers are different
    };

    const uniqueValuesCount = new Set([a, b, c]).size;
    return config[uniqueValuesCount];
}

console.log(check(1, 1, 1)); // 30
console.log(check(1, 1, 2)); // 40
console.log(check(1, 2, 1)); // 40
console.log(check(2, 1, 1)); // 40
console.log(check(1, 2, 3)); // 20

// Explain the set
// A Set is a built-in JavaScript object that allows you to store unique values of any type, whether primitive values or object references.
// When you create a Set, it automatically removes duplicate values. 
// For example, if you create a Set with the values [1, 2, 2, 3], the Set will only store the unique values [1, 2, 3]. 
// You can use the size property of a Set to determine how many unique values it contains. 
// In our case, we use the size of the Set to determine if all three numbers are the same (size = 1), if two numbers are the same (size = 2), or if all three numbers are different (size = 3).