/* 
check if difference or sum is 8 then return true else false
*/
function check(a, b) {
    // if (Math.abs(a - b) === 8) {
    //     return true;
    // } else {
    //     return false;
    // }

    if (a - b === 8 || b - a === 8 || a + b === 8) {
        return true;
    } else {
        return false;
    }
}

console.log(check(1, 9)); // true
console.log(check(1, 8)); // false
console.log(check(10, 2)); // true
console.log(check(5, -3)); // true
console.log(check(0, 8)); // true
console.log(check(-4, 4)); // true
console.log(check(3, 3)); // false
console.log(check(7, 1)); // true