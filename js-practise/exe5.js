/* 
Question:
Check Numbers in Strict or Soft Increasing Mode

Write a JavaScript program to check whether three given numbers are increasing in strict or in soft mode.  
Note: Strict mode -> 10, 15, 31 : Soft mode -> 24, 22, 31 or 22, 22, 31
*/

console.log("Question: Check Numbers in Strict or Soft Increasing Mode. Write a JavaScript program to check whether three given numbers are increasing in strict or in soft mode. Note: Strict mode -> 10, 15, 31 : Soft mode -> 24, 22, 31 or 22, 22, 31");

function check(a, b, c) {
    if (a < b && b < c) {
        return "Strict mode";
    } else if (a <= b && b <= c) {
        return "Soft mode";
    } else {
        return "Not increasing or undefined mode";
    }
}

console.log(check(10, 15, 31)); // Strict mode
console.log(check(24, 22, 31)); // Soft mode
console.log(check(22, 22, 31)); // Soft mode
console.log(check(10, 10, 10)); // Soft mode
console.log(check(31, 15, 10)); // Not increasing or undefined mode