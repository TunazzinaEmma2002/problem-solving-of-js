// count words in a sentence 
// without func
let str = "programming hero code habi jabi";
let strSplitArr = str.split(" ");

console.log(strSplitArr.length);
// with function
function wordCount(str){
    let strSplitArr = str.split(" ");
    return strSplitArr.length;
}
console.log(wordCount("Hello Bangladesh"));
console.log(wordCount("Pocha gua Bangladesh"));

