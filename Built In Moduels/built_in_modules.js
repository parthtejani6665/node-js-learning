//Process module
console.log("Process ID:", process.pid);
console.log("Node Environment:", process.env.NODE_ENV || "development");



// os module
const os = require("os");
console.log("Operating System:", os.platform());
console.log("Total Memory:", os.totalmem());



//path module
const path = require("path");
const filePath = path.join(__dirname, "data.txt");
console.log("File path created:", filePath);



//fs module
const fs = require("fs");
// Create a file
fs.writeFileSync(filePath, "Hello from Node.js built-in modules");
// Read the file
const fileData = fs.readFileSync(filePath, "utf8");
console.log("File content:", fileData);



//crypto module
const crypto = require("crypto");
const password = "Parth@123";
const hash = crypto.createHash("sha256").update(password).digest("hex");
console.log("Encrypted password:", hash);



//events module
const EventEmitter = require("events");
const emitter = new EventEmitter();
// Create an event
emitter.on("userLogin", () => {
  console.log("Event triggered: User logged in");
});
// Trigger event
emitter.emit("userLogin");



//timers module
setTimeout(() => {
  console.log("Timer executed after 2 seconds");
}, 2000);



//url module
const myURL = new URL("http://localhost:3000/profile?user=parth");
console.log("URL Path:", myURL.pathname);
console.log("Query param user:", myURL.searchParams.get("user"));



//http module
const http = require("http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js all built-in modules demo");
});


server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});