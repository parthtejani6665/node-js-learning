// split() method example
const data = "name:John Doe,age:30,city:New York";
const entries = data.split(",");

const result = {};
entries.forEach(entry => {
    const [key, value] = entry.split(":");
    result[key] = value;
});

console.log(result); 


// substring() / slice()
const str = "Hello, World!";
const sub1 = str.substring(0, 5); // "Hello"
const sub2 = str.slice(7, 12);    // "World"

console.log(sub1);
console.log(sub2);


// replace() method
const original = "The quick brown fox jumps over the lazy dog.";
const modified = original.replace("fox", "cat");

console.log(modified);