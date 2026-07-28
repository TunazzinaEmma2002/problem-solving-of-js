// FizzBuzz (1 to N)
// loop through numbers from  1 to n. if a number is divisible by 3 , print "fizz" ; if divisible by print "Buzz" ; if divisible by both , print "FizzBuzz" ; otherwise , print the number itself;
let number = 15;
for (let i = 1; i <= number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}