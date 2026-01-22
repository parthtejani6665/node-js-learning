const string1 = "A string primitive";
const string2 = 'Also a string primitive';
const string3 = `Yet another string primitive`;
const string4 = new String("A String object");

console.log(typeof string1); // "string"
console.log(typeof string4); // "object"

console.log("cat".charAt(1)); 
console.log("cat"[1]); 


// Comparing strings
const a = "b";
const b = "b";
if (a < b) {
  console.log(`${a} is less than ${b}`);
} else if (a > b) {
  console.log(`${a} is greater than ${b}`);
} else {
  console.log(`${a} and ${b} are equal.`);
}