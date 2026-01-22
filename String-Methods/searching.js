// includes() method
const str = "Hello, welcome to the world of JavaScript.";

if (str.includes("JavaScript")) {
    console.log("The string contains 'JavaScript'.");
} else {
    console.log("The string does not contain 'JavaScript'.");
}

// indexOf() method 
const position = str.indexOf("welcome");
if (position !== -1) {
    console.log(`'welcome' found at index: ${position}`);
} else {
    console.log("'welcome' not found in the string.");
}

// toLowerCase() and toUpperCase() methods
const mixedCaseStr = "JavaScript Is Fun!";
console.log(mixedCaseStr.toLowerCase()); // "javascript is fun!"
console.log(mixedCaseStr.toUpperCase()); // "JAVASCRIPT IS FUN!"