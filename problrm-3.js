// // factorial of  a number
// let number = 4;
// let result = 1;
// // without function
// for(let i = 1; i<=number; i++){
//     console.log('i=>', i);
//     result = result * i;
// }
// console.log('result=>',result);
// withn function
function getFactorial(number){
let result = 1;
for(let i = 1; i<=number; i++){
    console.log('i=>', i);
    result = result * i;
}
return result;
}
let factorialOfFour = getFactorial(4);
let factorialOfThree = getFactorial(3);
console.log(factorialOfFour);
console.log(factorialOfThree);