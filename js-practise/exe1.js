/* 
Question:
Sum Two Integers and Return Based on Range
Write a JavaScript program to compute the sum of the two given integers. If the sum is in the range 50..80 return 65 otherwise return 80.
*/


// Call the main function to execute the logic
execute();

// main function to execute the logic
function execute() {

    const RANGE_CONFIG = {
        lowRange: 50,
        highRange: 80,
        returnLowValue: 65,
        returnHighValue: 80,
        returnValues: {
            lowValue: 65,
            highValue: 80
        }
    };

    // get user input
    let sum = RANGE_CONFIG.lowRange + RANGE_CONFIG.highRange; // Example sum, you can replace this with actual user input
    checkSumInRange(sum, RANGE_CONFIG.lowRange, RANGE_CONFIG.highRange, RANGE_CONFIG.returnLowValue, RANGE_CONFIG.returnHighValue)
}

// function to check if the sum is within the specified range and return appropriate values
function checkSumInRange(sum, lowRange, highRange, returnLowValue, returnHighValue) {
    if (sum >= lowRange && sum <= highRange) {
        console.log("The sum is within the range.", true, returnLowValue);
        return returnLowValue;
    } else {
        console.log("The sum is outside the range.", false, returnHighValue);
        return returnHighValue;
    }
}