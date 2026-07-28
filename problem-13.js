// loop through an Oblects properties
let monitor = {
    color: "Black",
    brand: "LG",
    display: "Something",
    size: "Something",
    test: "Dummy",  
};
console.log(monitor["color"]); /**bracket notation */
console.log(monitor.brand);/**dot notation */
// for in loop
for (let key in monitor){
    console.log(key, ":", monitor[key]);
    
}
// using keys method
let objKeys = Object.keys(monitor);
console.log(objKeys);
for (let key of objKeys){
    console.log(key, ": " , monitor[key]);
    
}


