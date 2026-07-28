// find the smallest number in array
function smallestNumberFromArray(arr){
    let smallest = arr[0];
    for (let i ; i < arr.length; i++){
        let currentElement = arr[i];
        if(currentElement < smallest){
            smallest = currentElement;
        }
        // console.log("currentElement", currentElement);
        
    }
    return smallest;
}
console.log(smallestNumberFromArray([250, 20, 5, 64, 560, 1050, 1]));

