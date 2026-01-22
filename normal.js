console.log("Start");

// blocks event loop
const start = Date.now();
while (Date.now() - start < 3000) {}

console.log("End");



console.log("Start");

setTimeout(() => {
  console.log("Done");
}, 3000);

console.log("Server still responsive");
