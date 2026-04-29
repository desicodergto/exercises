/* Question:
Find the Largest of Three Integers
*/

// radline module to read user input from the console
const readLine = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// main function to execute the logic
async function execute() {

    // get user input
    let { x, y, z } = await getUserInput();

    // find the largest of three integers
    // let largest = findLargestOfThree(x, y, z);
    // math.max() method to find the largest of three integers
    let largest = Math.max(x, y, z);
    console.log("The largest number is: ", largest);

    readLine.close();
}

// helper function to ask a question 
function askQuestion(question) {
    return new Promise((resolve) => {
        readLine.question(question, (answer) => {
            resolve(answer);
        });
    });
}

// function to get user input
async function getUserInput() {
    // get user input
    let x = validateNumberInput(await askQuestion('Enter the first number: '));
    let y = validateNumberInput(await askQuestion('Enter the second number: '));
    let z = validateNumberInput(await askQuestion('Enter the third number: '));
    return { x, y, z };
}

// validation check for number input
function validateNumberInput(input) {
    const num = Number(input);
    if (isNaN(num)) {
        console.log("Invalid input. Please enter a valid number.");
    }
    return num;
}

// function to find the largest of three integers
function findLargestOfThree(x, y, z) {
    if (x > y && x > z) {
        console.log("The largest number is: ", x);
        return x;
    } else if (y > x && y > z) {
        console.log("The largest number is: ", y);
        return y;
    } else {
        console.log("The largest number is: ", z);
        return z;
    }
}

// execute funtion
execute();