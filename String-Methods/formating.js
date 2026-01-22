// toUppercase and toLowerCase() example
const text = "Hello World!";
console.log(text.toUpperCase()); // "HELLO WORLD!"
console.log(text.toLowerCase()); // "hello world!"

// trim() example
const paddedText = "   Hello World!   ";
console.log(paddedText.trim()); // "Hello World!"

// template 
const name = "Alice";
const age = 30;
const greeting = `My name is ${name} and I am ${age} years old.`;
console.log(greeting); // "My name is Alice and I am 30 years old."

// concat() example
const str1 = "Hello, ";
const str2 = "world!";
const combined = str1.concat(str2);
console.log(combined); // "Hello, world!"

// split() example
const csv = "apple,banana,cherry";
const fruits = csv.split(",");
console.log(fruits); // ["apple", "banana", "cherry"]
