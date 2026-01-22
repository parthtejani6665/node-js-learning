console.log("Request started");

// Blocking operation (BAD)
const start = Date.now();
while (Date.now() - start < 5000) {          // at this position code is blocking and not allowing any other operation to run         
  // busy waiting for 5 seconds
  console.log("Blocking...");
}

console.log("Request finished");




// Here is the solution of this problem using async programming
console.log("Request started");

setTimeout(() => {
  console.log("Slow task finished");
}, 5000);

console.log("Server is free for other users");



// using async/await
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function process() {
  console.log("Step 1");
  await wait(1000);
  console.log("Step 2");
}

process();
