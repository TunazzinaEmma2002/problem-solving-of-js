// reverse a string
// let arr = [1,2,3]
// console.log(arr.reverse());
let str = "tunazzina rahman emma";
// without function
console.log(str [10]);
console.log("string length>", str[str.length - 3]);
// let reverseWord = "";
// for(let i = str.length - 1; i >= 0; i--){
//     let letter = str [i]
//     console.log("i->",i, letter);
//     reverseWord += letter;
// }
// console.log(reverseWord);



// with function
function reverseWord (word){
    let reverseWord = "";
    for(let i = word.length - 1; i >= 0; i--){
    let letter = word [i]
    console.log("i->",i, letter);
    reverseWord += letter;
}
return reverseWord;
}
console.log(reverseWord('programming'));
console.log(reverseWord('bangladesh'));

