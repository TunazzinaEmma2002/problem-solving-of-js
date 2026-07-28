// count vowels in string
// let str = "Programming Hero";
// let vowels = "aeiou" ;
// console.log(vowels.includes("o"));
// let count = 0;
// without fdunction
// for (let i = 0; i < str.length; i++){
//     let letter = str[i];
//     console.log("i, -> letter ->>>", i , letter);   
//     if(vowels.includes(letter)){
//         console.log("vowel");
//         count ++;
//     }
// }
// console.log("count->>",count);
// with function
function countVowels(str){
    let vowels = "aeiou" ;
    let count = 0;
    for (let i = 0; i < str.length; i++){
    let letter = str[i];
    console.log("i, -> letter ->>>", i , letter);   
    if(vowels.includes(letter)){
        console.log("vowel");
        count ++;
    }
}
return count;
}
let phVowelCount = countVowels("Programming Hero")
console.log("programming hreo te vowl ase:", phVowelCount);